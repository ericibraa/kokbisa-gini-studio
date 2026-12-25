import crypto from 'node:crypto';
import fs from 'node:fs';
import { getAdapter } from '../adapters/registry.js';
import type { AccountCredentials } from '../adapters/types.js';
import { publishToCustomWebhook } from '../adapters/webhook.js';
import { db, type AccountRow, type CustomPlatformRow, type PublishJobItemRow, type PublishJobRow } from '../db/index.js';
import { decryptSecret, encryptSecret } from '../lib/crypto.js';
import { mediaHost } from './mediaHost.js';

export interface TargetSelection {
  platformId: string;
  accountId: string;
  platformOptions?: Record<string, unknown>;
  scheduledAt?: number | null;
}

export interface CreateJobInput {
  videoSource: 'out' | 'upload';
  videoPath: string;
  videoFilename: string;
  thumbnailPath?: string;
  thumbnailFilename?: string;
  title: string;
  caption: string;
  hashtags: string;
  scheduledAt?: number | null;
  targets: TargetSelection[];
}

const SCHEDULE_THRESHOLD_MS = 30 * 1000;
const SCHEDULER_POLL_MS = 15 * 1000;
let schedulerTimer: NodeJS.Timeout | null = null;

function formatScheduleTime(ms: number): string {
  return new Date(ms).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function updateItem(
  itemId: string,
  patch: Partial<Pick<PublishJobItemRow, 'status' | 'progress' | 'stage_message' | 'published_url' | 'external_id' | 'error_message'>>,
) {
  const existing = db.prepare('SELECT * FROM publish_job_items WHERE id = ?').get(itemId) as PublishJobItemRow | undefined;
  if (!existing) return;

  db.prepare(
    `UPDATE publish_job_items
     SET status = ?, progress = ?, stage_message = ?, published_url = ?, external_id = ?, error_message = ?, updated_at = ?
     WHERE id = ?`,
  ).run(
    patch.status ?? existing.status,
    patch.progress ?? existing.progress,
    patch.stage_message !== undefined ? patch.stage_message : existing.stage_message,
    patch.published_url !== undefined ? patch.published_url : existing.published_url,
    patch.external_id !== undefined ? patch.external_id : existing.external_id,
    patch.error_message !== undefined ? patch.error_message : existing.error_message,
    Date.now(),
    itemId,
  );
}

function toAccountCredentials(row: AccountRow): AccountCredentials {
  return {
    id: row.id,
    platformId: row.platform_id,
    accountLabel: row.account_label,
    externalAccountId: row.external_account_id,
    accessToken: row.access_token_enc ? decryptSecret(row.access_token_enc) : '',
    refreshToken: row.refresh_token_enc ? decryptSecret(row.refresh_token_enc) : null,
    expiresAt: row.expires_at,
    metadata: row.metadata_json ? (JSON.parse(row.metadata_json) as Record<string, unknown>) : {},
  };
}

async function runSingleItem(
  job: PublishJobRow,
  item: PublishJobItemRow,
  platformOptions: Record<string, unknown>,
  jobMeta?: { thumbnailPath?: string; thumbnailFilename?: string },
) {
  try {
    if (!fs.existsSync(job.video_path)) {
      throw new Error(`File video tidak ditemukan: ${job.video_filename}`);
    }

    updateItem(item.id, {
      status: 'running',
      progress: 5,
      stage_message: 'Mempersiapkan upload...',
      error_message: null,
    });

    if (item.platform_id.startsWith('custom:')) {
      const customId = item.platform_id.replace(/^custom:/, '');
      const custom = db.prepare('SELECT * FROM custom_platforms WHERE id = ?').get(customId) as CustomPlatformRow | undefined;
      if (!custom) {
        throw new Error('Custom webhook platform tidak ditemukan');
      }

      const customCaption =
        typeof platformOptions.caption === 'string' && platformOptions.caption.trim()
          ? platformOptions.caption.trim()
          : job.caption;

      const result = await publishToCustomWebhook({
        platform: custom,
        videoPath: job.video_path,
        videoFilename: job.video_filename,
        title: job.title,
        caption: customCaption,
        hashtags: job.hashtags,
        mediaHost,
        onProgress: (progress, stageMessage) => {
          updateItem(item.id, { progress, stage_message: stageMessage });
        },
      });

      updateItem(item.id, {
        status: result.status,
        progress: 100,
        stage_message: result.stageMessage,
      });
      return;
    }

    const adapter = getAdapter(item.platform_id);
    if (!adapter) {
      throw new Error(`Adapter tidak ditemukan untuk platform: ${item.platform_id}`);
    }
    if (!adapter.isConfigured()) {
      throw new Error(`Env vars belum lengkap (${adapter.getMissingEnvVars().join(', ')})`);
    }

    const accountRow = db.prepare('SELECT * FROM accounts WHERE id = ?').get(item.account_id) as AccountRow | undefined;
    if (!accountRow) {
      throw new Error('Akun belum terhubung. Hubungkan akun di tab Platforms.');
    }

    let credentials = toAccountCredentials(accountRow);

    // Refresh token if expiring within 5 minutes
    if (credentials.expiresAt && credentials.expiresAt < Date.now() + 5 * 60 * 1000) {
      updateItem(item.id, { stage_message: 'Memperbarui OAuth token...' });
      const refreshed = await adapter.refreshToken(credentials);
      if (refreshed) {
        credentials = {
          ...credentials,
          accessToken: refreshed.accessToken,
          refreshToken: refreshed.refreshToken ?? credentials.refreshToken,
          expiresAt: refreshed.expiresAt ?? credentials.expiresAt,
        };
        db.prepare(
          `UPDATE accounts SET access_token_enc = ?, refresh_token_enc = ?, expires_at = ?, updated_at = ? WHERE id = ?`,
        ).run(
          encryptSecret(credentials.accessToken),
          credentials.refreshToken ? encryptSecret(credentials.refreshToken) : null,
          credentials.expiresAt,
          Date.now(),
          credentials.id,
        );
      }
    }

    const result = await adapter.publish({
      videoPath: job.video_path,
      videoFilename: job.video_filename,
      thumbnailPath: jobMeta?.thumbnailPath,
      thumbnailFilename: jobMeta?.thumbnailFilename,
      title: job.title,
      caption: job.caption,
      hashtags: job.hashtags,
      platformOptions,
      scheduledAt: item.scheduled_at,
      account: credentials,
      mediaHost,
      onProgress: (progress, stageMessage) => {
        updateItem(item.id, { progress, stage_message: stageMessage });
      },
    });

    updateItem(item.id, {
      status: result.status,
      progress: 100,
      stage_message: result.stageMessage || 'Selesai',
      published_url: result.publishedUrl || null,
      external_id: result.externalId || null,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    updateItem(item.id, {
      status: 'failed',
      error_message: message,
      stage_message: 'Gagal',
    });
  }
}

export function createAndRunJob(input: CreateJobInput): string {
  const jobId = crypto.randomUUID();
  const now = Date.now();
  const optionsMap: Record<string, Record<string, unknown>> = {
    __job: {
      thumbnailPath: input.thumbnailPath,
      thumbnailFilename: input.thumbnailFilename,
    },
  };
  for (const t of input.targets) {
    optionsMap[t.platformId] = t.platformOptions || {};
  }

  db.prepare(
    `INSERT INTO publish_jobs (id, video_source, video_path, video_filename, title, caption, hashtags, options_json, scheduled_at, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    jobId,
    input.videoSource,
    input.videoPath,
    input.videoFilename,
    input.title,
    input.caption,
    input.hashtags,
    JSON.stringify(optionsMap),
    input.scheduledAt ?? null,
    now,
  );

  const itemsToRunNow: PublishJobItemRow[] = [];
  for (const target of input.targets) {
    const itemId = crypto.randomUUID();
    let platformName = target.platformId;

    if (target.platformId.startsWith('custom:')) {
      const customId = target.platformId.replace(/^custom:/, '');
      const custom = db.prepare('SELECT name FROM custom_platforms WHERE id = ?').get(customId) as { name: string } | undefined;
      platformName = custom?.name || 'Custom Webhook';
    } else {
      platformName = getAdapter(target.platformId)?.name || target.platformId;
    }

    const effectiveScheduledAt = target.scheduledAt ?? input.scheduledAt ?? null;
    const isFutureSchedule = Boolean(effectiveScheduledAt && effectiveScheduledAt > now + SCHEDULE_THRESHOLD_MS);
    const isYouTubeNativeSchedule = isFutureSchedule && target.platformId === 'youtube';

    const initialStatus = isFutureSchedule && !isYouTubeNativeSchedule ? 'scheduled' : 'queued';
    const initialMessage = isYouTubeNativeSchedule
      ? `Mengupload untuk jadwal native YouTube (${formatScheduleTime(effectiveScheduledAt!)})...`
      : isFutureSchedule
        ? `Dijadwalkan tayang ${formatScheduleTime(effectiveScheduledAt!)} (scheduler lokal)`
        : 'Dalam antrean...';

    db.prepare(
      `INSERT INTO publish_job_items (id, job_id, platform_id, account_id, platform_name, status, progress, stage_message, scheduled_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(
      itemId,
      jobId,
      target.platformId,
      target.accountId,
      platformName,
      initialStatus,
      0,
      initialMessage,
      isFutureSchedule ? effectiveScheduledAt : null,
      now,
    );

    const row = db.prepare('SELECT * FROM publish_job_items WHERE id = ?').get(itemId) as unknown as PublishJobItemRow;
    if (initialStatus === 'queued') {
      itemsToRunNow.push(row);
    }
  }

  if (itemsToRunNow.length > 0) {
    const jobRow = db.prepare('SELECT * FROM publish_jobs WHERE id = ?').get(jobId) as unknown as PublishJobRow;
    const jobMeta = optionsMap.__job as { thumbnailPath?: string; thumbnailFilename?: string } | undefined;

    // Execute immediate & YouTube native-scheduled uploads in parallel
    void Promise.allSettled(
      itemsToRunNow.map((item) => runSingleItem(jobRow, item, optionsMap[item.platform_id] || {}, jobMeta)),
    );
  }

  return jobId;
}

export function retryJobItem(jobId: string, itemId: string): void {
  const job = db.prepare('SELECT * FROM publish_jobs WHERE id = ?').get(jobId) as PublishJobRow | undefined;
  const item = db
    .prepare('SELECT * FROM publish_job_items WHERE id = ? AND job_id = ?')
    .get(itemId, jobId) as PublishJobItemRow | undefined;

  if (!job || !item) {
    throw new Error('Job atau item tidak ditemukan');
  }

  const optionsMap = job.options_json ? (JSON.parse(job.options_json) as Record<string, Record<string, unknown>>) : {};
  const jobMeta = optionsMap.__job as { thumbnailPath?: string; thumbnailFilename?: string } | undefined;
  updateItem(item.id, {
    status: 'queued',
    progress: 0,
    stage_message: 'Mengulang upload...',
    error_message: null,
  });

  void runSingleItem(job, item, optionsMap[item.platform_id] || {}, jobMeta);
}

export function cancelJobItem(jobId: string, itemId: string): void {
  const item = db
    .prepare('SELECT * FROM publish_job_items WHERE id = ? AND job_id = ?')
    .get(itemId, jobId) as PublishJobItemRow | undefined;

  if (!item) {
    throw new Error('Item jadwal tidak ditemukan');
  }
  if (item.status !== 'scheduled') {
    throw new Error(`Item dengan status "${item.status}" tidak bisa dibatalkan`);
  }

  updateItem(item.id, {
    status: 'cancelled',
    progress: 0,
    stage_message: 'Jadwal dibatalkan',
  });
}

export function rescheduleJobItem(jobId: string, itemId: string, newScheduledAt: number): void {
  const item = db
    .prepare('SELECT * FROM publish_job_items WHERE id = ? AND job_id = ?')
    .get(itemId, jobId) as PublishJobItemRow | undefined;

  if (!item) {
    throw new Error('Item jadwal tidak ditemukan');
  }
  if (!['scheduled', 'cancelled', 'failed'].includes(item.status)) {
    throw new Error(`Item dengan status "${item.status}" tidak bisa dijadwalkan ulang`);
  }
  if (newScheduledAt <= Date.now() + SCHEDULE_THRESHOLD_MS) {
    throw new Error('Waktu jadwal baru harus di masa depan');
  }

  db.prepare(
    `UPDATE publish_job_items
     SET status = 'scheduled', scheduled_at = ?, progress = 0, stage_message = ?, error_message = NULL, updated_at = ?
     WHERE id = ?`,
  ).run(newScheduledAt, `Dijadwalkan tayang ${formatScheduleTime(newScheduledAt)} (scheduler lokal)`, Date.now(), item.id);
}

export function runJobItemNow(jobId: string, itemId: string): void {
  const job = db.prepare('SELECT * FROM publish_jobs WHERE id = ?').get(jobId) as PublishJobRow | undefined;
  const item = db
    .prepare('SELECT * FROM publish_job_items WHERE id = ? AND job_id = ?')
    .get(itemId, jobId) as PublishJobItemRow | undefined;

  if (!job || !item) {
    throw new Error('Job atau item tidak ditemukan');
  }
  if (item.status !== 'scheduled') {
    throw new Error(`Item dengan status "${item.status}" bukan jadwal aktif`);
  }

  const claimed = db
    .prepare(
      `UPDATE publish_job_items
       SET status = 'queued', scheduled_at = NULL, progress = 0, stage_message = 'Menjalankan sekarang...', updated_at = ?
       WHERE id = ? AND status = 'scheduled'`,
    )
    .run(Date.now(), item.id);

  if (claimed.changes === 0) return;

  const refreshedItem = db.prepare('SELECT * FROM publish_job_items WHERE id = ?').get(item.id) as unknown as PublishJobItemRow;
  const optionsMap = job.options_json ? (JSON.parse(job.options_json) as Record<string, Record<string, unknown>>) : {};
  const jobMeta = optionsMap.__job as { thumbnailPath?: string; thumbnailFilename?: string } | undefined;

  void runSingleItem(job, refreshedItem, optionsMap[refreshedItem.platform_id] || {}, jobMeta);
}

function processDueScheduledItems() {
  const now = Date.now();
  const dueItems = db
    .prepare(
      `SELECT * FROM publish_job_items
       WHERE status = 'scheduled' AND scheduled_at IS NOT NULL AND scheduled_at <= ?
       ORDER BY scheduled_at ASC`,
    )
    .all(now) as unknown as PublishJobItemRow[];

  for (const item of dueItems) {
    // Atomic claim so a slow upload can never be triggered twice
    const claimed = db
      .prepare(
        `UPDATE publish_job_items
         SET status = 'queued', progress = 0, stage_message = 'Jadwal tiba, memulai upload...', updated_at = ?
         WHERE id = ? AND status = 'scheduled'`,
      )
      .run(now, item.id);

    if (claimed.changes === 0) continue;

    const job = db.prepare('SELECT * FROM publish_jobs WHERE id = ?').get(item.job_id) as PublishJobRow | undefined;
    if (!job) {
      updateItem(item.id, {
        status: 'failed',
        error_message: 'Job induk tidak ditemukan',
        stage_message: 'Gagal',
      });
      continue;
    }

    const optionsMap = job.options_json ? (JSON.parse(job.options_json) as Record<string, Record<string, unknown>>) : {};
    const jobMeta = optionsMap.__job as { thumbnailPath?: string; thumbnailFilename?: string } | undefined;
    console.log(`[scheduler] Triggering due item ${item.id} (${item.platform_name}) for "${job.title}"`);
    void runSingleItem(job, item, optionsMap[item.platform_id] || {}, jobMeta);
  }
}

export function startScheduler() {
  if (schedulerTimer) return;
  console.log(`[scheduler] Started (polling every ${SCHEDULER_POLL_MS / 1000}s)`);
  processDueScheduledItems();
  schedulerTimer = setInterval(processDueScheduledItems, SCHEDULER_POLL_MS);
}

export function listScheduledItems() {
  return db
    .prepare(
      `SELECT i.*, j.title AS job_title, j.video_filename AS video_filename
       FROM publish_job_items i
       INNER JOIN publish_jobs j ON j.id = i.job_id
       WHERE i.status = 'scheduled'
       ORDER BY i.scheduled_at ASC`,
    )
    .all() as unknown as Array<PublishJobItemRow & { job_title: string; video_filename: string }>;
}

export function getJobWithItems(jobId: string) {
  const job = db.prepare('SELECT * FROM publish_jobs WHERE id = ?').get(jobId) as PublishJobRow | undefined;
  if (!job) return null;
  const items = db
    .prepare('SELECT * FROM publish_job_items WHERE job_id = ? ORDER BY rowid ASC')
    .all(jobId) as unknown as PublishJobItemRow[];
  return { ...job, items };
}

export function listJobsWithItems(limit = 30) {
  const jobs = db
    .prepare('SELECT * FROM publish_jobs ORDER BY created_at DESC LIMIT ?')
    .all(limit) as unknown as PublishJobRow[];

  return jobs.map((job) => {
    const items = db
      .prepare('SELECT * FROM publish_job_items WHERE job_id = ? ORDER BY rowid ASC')
      .all(job.id) as unknown as PublishJobItemRow[];
    return { ...job, items };
  });
}
