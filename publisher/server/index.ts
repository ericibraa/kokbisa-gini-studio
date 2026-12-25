import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import cors from 'cors';
import express, { type Request, type Response } from 'express';
import multer from 'multer';
import { getAdapter, getBuiltInAdapters, PLATFORM_CATALOG } from './adapters/registry.js';
import { db, type AccountRow, type CustomPlatformRow } from './db/index.js';
import { encryptSecret } from './lib/crypto.js';
import { getTunnelFile, mediaHost } from './services/mediaHost.js';
import {
  cancelJobItem,
  createAndRunJob,
  getJobWithItems,
  listJobsWithItems,
  listScheduledItems,
  rescheduleJobItem,
  retryJobItem,
  runJobItemNow,
  startScheduler,
  type TargetSelection,
} from './services/publishManager.js';

const PORT = Number(process.env.PORT || 4310);
const APP_BASE_URL = (process.env.APP_BASE_URL || 'http://localhost:5173').replace(/\/+$/, '');
const API_BASE_URL = (process.env.API_BASE_URL || `http://localhost:${PORT}`).replace(/\/+$/, '');

const OUT_DIR = path.resolve(process.cwd(), '..', 'out');
const UPLOADS_DIR = path.resolve(process.cwd(), 'data', 'uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
    filename: (_req, file, cb) => {
      const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
      cb(null, `${Date.now()}-${safe}`);
    },
  }),
  limits: { fileSize: 1024 * 1024 * 1024 }, // 1GB
});

function getMediaContentType(filePath: string): string {
  const lower = filePath.toLowerCase();
  if (lower.endsWith('.mov')) return 'video/quicktime';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'video/mp4';
}

function streamVideoFile(req: Request, res: Response, filePath: string) {
  if (!fs.existsSync(filePath)) {
    res.status(404).json({ error: 'File tidak ditemukan' });
    return;
  }
  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const contentType = getMediaContentType(filePath);
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunkSize = end - start + 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': contentType,
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
  } else {
    res.writeHead(200, {
      'Content-Length': fileSize,
      'Content-Type': contentType,
    });
    fs.createReadStream(filePath).pipe(res);
  }
}

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    outDir: OUT_DIR,
    mediaHost: mediaHost.getStatus(),
  });
});

// List rendered videos in ../out
app.get('/api/videos/local', (_req, res) => {
  if (!fs.existsSync(OUT_DIR)) {
    res.json({ videos: [] });
    return;
  }
  const files = fs
    .readdirSync(OUT_DIR)
    .filter((f) => /\.(mp4|mov)$/i.test(f))
    .map((filename) => {
      const fullPath = path.join(OUT_DIR, filename);
      const stat = fs.statSync(fullPath);
      return {
        filename,
        path: fullPath,
        size: stat.size,
        modifiedAt: stat.mtimeMs,
      };
    })
    .sort((a, b) => b.modifiedAt - a.modifiedAt);

  res.json({ videos: files });
});

// Stream video for local preview
app.get('/api/videos/stream/:source/:filename', (req, res) => {
  const { source, filename } = req.params;
  const safeName = path.basename(filename);
  const baseDir = source === 'upload' ? UPLOADS_DIR : OUT_DIR;
  const targetPath = path.resolve(baseDir, safeName);
  if (!targetPath.startsWith(baseDir)) {
    res.status(400).json({ error: 'Invalid path' });
    return;
  }
  streamVideoFile(req, res, targetPath);
});

// Upload a video file via drag-and-drop
app.post('/api/videos/upload', upload.single('video'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'File video wajib diupload' });
    return;
  }
  res.json({
    filename: req.file.filename,
    originalName: req.file.originalname,
    path: req.file.path,
    size: req.file.size,
  });
});

// Upload a cover/thumbnail image
app.post('/api/thumbnails/upload', upload.single('thumbnail'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'File sampul/thumbnail wajib diupload' });
    return;
  }
  if (!/\.(jpe?g|png|webp)$/i.test(req.file.originalname)) {
    fs.unlinkSync(req.file.path);
    res.status(400).json({ error: 'Format thumbnail harus JPG, PNG, atau WEBP' });
    return;
  }
  res.json({
    filename: req.file.filename,
    originalName: req.file.originalname,
    path: req.file.path,
    size: req.file.size,
  });
});

// Preview uploaded thumbnail image
app.get('/api/thumbnails/preview/:filename', (req, res) => {
  const safeName = path.basename(req.params.filename);
  const targetPath = path.resolve(UPLOADS_DIR, safeName);
  if (!targetPath.startsWith(UPLOADS_DIR)) {
    res.status(400).json({ error: 'Invalid path' });
    return;
  }
  streamVideoFile(req, res, targetPath);
});

// Serve temporary tunnel media for Instagram Graph API
app.get('/media/temp/:token', (req, res) => {
  const entry = getTunnelFile(req.params.token);
  if (!entry) {
    res.status(404).send('Not found or expired');
    return;
  }
  streamVideoFile(req, res, entry.localPath);
});

// Platforms, connected accounts, custom webhooks & catalog
app.get('/api/platforms', (_req, res) => {
  const accounts = db
    .prepare('SELECT id, platform_id, account_label, external_account_id, expires_at, created_at, updated_at FROM accounts')
    .all() as unknown as Array<Omit<AccountRow, 'access_token_enc' | 'refresh_token_enc' | 'metadata_json'>>;

  const customPlatforms = db
    .prepare('SELECT id, name, type, webhook_url, created_at FROM custom_platforms ORDER BY created_at DESC')
    .all() as unknown as CustomPlatformRow[];

  const builtIn = getBuiltInAdapters().map((adapter) => ({
    id: adapter.id,
    name: adapter.name,
    description: adapter.description,
    capabilities: adapter.capabilities,
    configured: adapter.isConfigured(),
    missingEnvVars: adapter.getMissingEnvVars(),
    accounts: accounts.filter((a) => a.platform_id === adapter.id),
  }));

  res.json({
    builtIn,
    customPlatforms,
    catalog: PLATFORM_CATALOG,
    mediaHost: mediaHost.getStatus(),
  });
});

// Add custom webhook platform
app.post('/api/platforms/custom', (req, res) => {
  const { name, webhookUrl, authHeader } = req.body as {
    name?: string;
    webhookUrl?: string;
    authHeader?: string;
  };

  if (!name?.trim() || !webhookUrl?.trim()) {
    res.status(400).json({ error: 'Nama dan Webhook URL wajib diisi' });
    return;
  }
  if (!/^https?:\/\//i.test(webhookUrl.trim())) {
    res.status(400).json({ error: 'Webhook URL harus diawali http:// atau https://' });
    return;
  }

  const id = crypto.randomUUID();
  db.prepare(
    `INSERT INTO custom_platforms (id, name, type, webhook_url, auth_header, created_at)
     VALUES (?, ?, 'webhook', ?, ?, ?)`,
  ).run(id, name.trim(), webhookUrl.trim(), authHeader?.trim() || null, Date.now());

  res.status(201).json({ id, name: name.trim(), webhookUrl: webhookUrl.trim() });
});

app.delete('/api/platforms/custom/:id', (req, res) => {
  db.prepare('DELETE FROM custom_platforms WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// Start OAuth flow
app.get('/api/auth/:platformId/start', (req, res) => {
  const { platformId } = req.params;
  const adapter = getAdapter(platformId);
  if (!adapter) {
    res.status(404).json({ error: 'Platform tidak ditemukan' });
    return;
  }
  if (!adapter.isConfigured()) {
    res.status(400).json({
      error: `Env vars belum lengkap: ${adapter.getMissingEnvVars().join(', ')}`,
    });
    return;
  }

  const state = crypto.randomBytes(24).toString('hex');
  db.prepare('INSERT INTO oauth_states (state, platform_id, created_at) VALUES (?, ?, ?)').run(
    state,
    platformId,
    Date.now(),
  );

  const redirectUri = `${API_BASE_URL}/api/auth/${platformId}/callback`;
  const authUrl = adapter.getAuthUrl(state, redirectUri);
  res.redirect(authUrl);
});

// OAuth callback
app.get('/api/auth/:platformId/callback', async (req, res) => {
  const { platformId } = req.params;
  const { code, state, error, error_description } = req.query as Record<string, string | undefined>;

  if (error) {
    res.redirect(`${APP_BASE_URL}/?tab=platforms&error=${encodeURIComponent(error_description || error)}`);
    return;
  }

  if (!code || !state) {
    res.redirect(`${APP_BASE_URL}/?tab=platforms&error=${encodeURIComponent('Missing OAuth code or state')}`);
    return;
  }

  const stateRow = db
    .prepare('SELECT state, platform_id FROM oauth_states WHERE state = ?')
    .get(state) as { state: string; platform_id: string } | undefined;

  if (!stateRow || stateRow.platform_id !== platformId) {
    res.redirect(`${APP_BASE_URL}/?tab=platforms&error=${encodeURIComponent('Invalid OAuth state')}`);
    return;
  }
  db.prepare('DELETE FROM oauth_states WHERE state = ?').run(state);

  const adapter = getAdapter(platformId);
  if (!adapter) {
    res.redirect(`${APP_BASE_URL}/?tab=platforms&error=${encodeURIComponent('Unknown platform')}`);
    return;
  }

  try {
    const redirectUri = `${API_BASE_URL}/api/auth/${platformId}/callback`;
    const result = await adapter.handleOAuthCallback(code, redirectUri, state);
    const now = Date.now();

    const existing = db
      .prepare('SELECT id FROM accounts WHERE platform_id = ? AND external_account_id = ?')
      .get(platformId, result.externalAccountId) as { id: string } | undefined;

    if (existing) {
      db.prepare(
        `UPDATE accounts
         SET account_label = ?, access_token_enc = ?, refresh_token_enc = COALESCE(?, refresh_token_enc), expires_at = ?, metadata_json = ?, updated_at = ?
         WHERE id = ?`,
      ).run(
        result.accountLabel,
        encryptSecret(result.accessToken),
        result.refreshToken ? encryptSecret(result.refreshToken) : null,
        result.expiresAt ?? null,
        result.metadata ? JSON.stringify(result.metadata) : null,
        now,
        existing.id,
      );
    } else {
      db.prepare(
        `INSERT INTO accounts (id, platform_id, account_label, external_account_id, access_token_enc, refresh_token_enc, expires_at, metadata_json, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      ).run(
        crypto.randomUUID(),
        platformId,
        result.accountLabel,
        result.externalAccountId,
        encryptSecret(result.accessToken),
        result.refreshToken ? encryptSecret(result.refreshToken) : null,
        result.expiresAt ?? null,
        result.metadata ? JSON.stringify(result.metadata) : null,
        now,
        now,
      );
    }

    res.redirect(`${APP_BASE_URL}/?tab=platforms&connected=${encodeURIComponent(platformId)}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    res.redirect(`${APP_BASE_URL}/?tab=platforms&error=${encodeURIComponent(msg)}`);
  }
});

// Disconnect account
app.delete('/api/accounts/:id', (req, res) => {
  db.prepare('DELETE FROM accounts WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// Create multi-platform publish job (supports immediate & hybrid scheduled publishing)
app.post('/api/jobs', (req, res) => {
  const { videoSource, videoFilename, thumbnailFilename, title, caption, hashtags, scheduledAt, targets } = req.body as {
    videoSource?: 'out' | 'upload';
    videoFilename?: string;
    thumbnailFilename?: string;
    title?: string;
    caption?: string;
    hashtags?: string;
    scheduledAt?: number | null;
    targets?: TargetSelection[];
  };

  if (!videoFilename || !targets?.length) {
    res.status(400).json({ error: 'Pilih video dan minimal 1 platform tujuan' });
    return;
  }

  if (scheduledAt !== undefined && scheduledAt !== null) {
    if (typeof scheduledAt !== 'number' || Number.isNaN(scheduledAt)) {
      res.status(400).json({ error: 'Format waktu jadwal tidak valid' });
      return;
    }
  }

  const safeName = path.basename(videoFilename);
  const baseDir = videoSource === 'upload' ? UPLOADS_DIR : OUT_DIR;
  const videoPath = path.resolve(baseDir, safeName);
  if (!videoPath.startsWith(baseDir) || !fs.existsSync(videoPath)) {
    res.status(404).json({ error: 'File video tidak ditemukan di disk' });
    return;
  }

  let resolvedThumbPath: string | undefined;
  let resolvedThumbName: string | undefined;
  if (thumbnailFilename?.trim()) {
    const safeThumb = path.basename(thumbnailFilename.trim());
    const candidateThumb = path.resolve(UPLOADS_DIR, safeThumb);
    if (!candidateThumb.startsWith(UPLOADS_DIR) || !fs.existsSync(candidateThumb)) {
      res.status(404).json({ error: 'File sampul/thumbnail tidak ditemukan di disk' });
      return;
    }
    resolvedThumbPath = candidateThumb;
    resolvedThumbName = safeThumb;
  }

  const jobId = createAndRunJob({
    videoSource: videoSource === 'upload' ? 'upload' : 'out',
    videoPath,
    videoFilename: safeName,
    thumbnailPath: resolvedThumbPath,
    thumbnailFilename: resolvedThumbName,
    title: title?.trim() || safeName.replace(/\.[^.]+$/, ''),
    caption: caption?.trim() || '',
    hashtags: hashtags?.trim() || '',
    scheduledAt: scheduledAt ?? null,
    targets,
  });

  res.status(201).json({ jobId, job: getJobWithItems(jobId) });
});

app.get('/api/schedule', (_req, res) => {
  res.json({ items: listScheduledItems() });
});

app.get('/api/jobs', (_req, res) => {
  res.json({ jobs: listJobsWithItems(30) });
});

app.get('/api/jobs/:id', (req, res) => {
  const job = getJobWithItems(req.params.id);
  if (!job) {
    res.status(404).json({ error: 'Job tidak ditemukan' });
    return;
  }
  res.json({ job });
});

app.post('/api/jobs/:jobId/retry/:itemId', (req, res) => {
  try {
    retryJobItem(req.params.jobId, req.params.itemId);
    res.json({ ok: true, job: getJobWithItems(req.params.jobId) });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(404).json({ error: msg });
  }
});

app.post('/api/jobs/:jobId/cancel/:itemId', (req, res) => {
  try {
    cancelJobItem(req.params.jobId, req.params.itemId);
    res.json({ ok: true, job: getJobWithItems(req.params.jobId) });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(400).json({ error: msg });
  }
});

app.post('/api/jobs/:jobId/reschedule/:itemId', (req, res) => {
  const { scheduledAt } = req.body as { scheduledAt?: number };
  if (typeof scheduledAt !== 'number' || Number.isNaN(scheduledAt)) {
    res.status(400).json({ error: 'scheduledAt wajib berupa timestamp number' });
    return;
  }
  try {
    rescheduleJobItem(req.params.jobId, req.params.itemId, scheduledAt);
    res.json({ ok: true, job: getJobWithItems(req.params.jobId) });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(400).json({ error: msg });
  }
});

app.post('/api/jobs/:jobId/run-now/:itemId', (req, res) => {
  try {
    runJobItemNow(req.params.jobId, req.params.itemId);
    res.json({ ok: true, job: getJobWithItems(req.params.jobId) });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(400).json({ error: msg });
  }
});

app.listen(PORT, () => {
  console.log(`Publisher API running at ${API_BASE_URL}`);
  startScheduler();
});
