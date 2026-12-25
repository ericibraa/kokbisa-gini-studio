import { useEffect, useState } from 'react';
import { CalendarClock, ChevronDown, ChevronUp, Film, FolderOpen, ImagePlus, Rocket, Upload, X } from 'lucide-react';
import { formatBytes, formatDate, type LocalVideo, type PlatformsResponse, type PublishJob } from '../types.ts';
import { JobProgressCard } from './JobProgressCard.tsx';

interface Props {
  platforms: PlatformsResponse | null;
  onGoToPlatforms: () => void;
  onJobCreated: (job: PublishJob) => void;
  activeJob: PublishJob | null;
  onRetryItem: (jobId: string, itemId: string) => void;
  onCancelItem: (jobId: string, itemId: string) => void;
  onRunNowItem: (jobId: string, itemId: string) => void;
}

const HASHTAG_PRESETS = ['#kokbisagini #edukasi #shorts', '#animasi3d #faktaunik #reels', '#fyp #belajar #indonesia'];

function toDatetimeLocalValue(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function getSlot1830(dayOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(18, 30, 0, 0);
  if (dayOffset === 0 && d.getTime() <= Date.now() + 60_000) {
    d.setDate(d.getDate() + 1);
  }
  return toDatetimeLocalValue(d.getTime());
}

export function PublishView({
  platforms,
  onGoToPlatforms,
  onJobCreated,
  activeJob,
  onRetryItem,
  onCancelItem,
  onRunNowItem,
}: Props) {
  const [sourceMode, setSourceMode] = useState<'out' | 'upload'>('out');
  const [localVideos, setLocalVideos] = useState<LocalVideo[]>([]);
  const [selectedFilename, setSelectedFilename] = useState<string>('');
  const [uploadedFilename, setUploadedFilename] = useState<string>('');
  const [uploadingFile, setUploadingFile] = useState(false);

  const [thumbnailFilename, setThumbnailFilename] = useState<string>('');
  const [thumbnailOriginalName, setThumbnailOriginalName] = useState<string>('');
  const [uploadingThumbnail, setUploadingThumbnail] = useState(false);

  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [usePerPlatformCaption, setUsePerPlatformCaption] = useState(false);
  const [platformCaptions, setPlatformCaptions] = useState<Record<string, string>>({});
  const [hashtags, setHashtags] = useState('#kokbisagini #edukasi #shorts');

  const [selectedTargets, setSelectedTargets] = useState<Record<string, boolean>>({});
  const [showOverrides, setShowOverrides] = useState(false);
  const [ytPrivacy, setYtPrivacy] = useState<'public' | 'unlisted' | 'private'>('public');
  const [ytAutoShorts, setYtAutoShorts] = useState(true);
  const [igShareToFeed, setIgShareToFeed] = useState(true);
  const [ytTitleOverride, setYtTitleOverride] = useState('');

  const [scheduleMode, setScheduleMode] = useState<'now' | 'schedule'>('now');
  const [globalScheduleTime, setGlobalScheduleTime] = useState<string>(() => getSlot1830(0));
  const [usePerPlatformSchedule, setUsePerPlatformSchedule] = useState(false);
  const [platformScheduleTimes, setPlatformScheduleTimes] = useState<Record<string, string>>({});

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/videos/local')
      .then((r) => r.json())
      .then((data: { videos?: LocalVideo[] }) => {
        const list = data.videos || [];
        setLocalVideos(list);
        if (list.length > 0 && !selectedFilename) {
          setSelectedFilename(list[0].filename);
          setTitle(list[0].filename.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '));
        }
      })
      .catch(() => {});
  }, []);

  // Auto-select connected platforms on first load
  useEffect(() => {
    if (!platforms) return;
    setSelectedTargets((prev) => {
      if (Object.keys(prev).length > 0) return prev;
      const next: Record<string, boolean> = {};
      for (const p of platforms.builtIn) {
        if (p.accounts.length > 0) {
          next[p.id] = true;
        }
      }
      return next;
    });
  }, [platforms]);

  const activeFilename = sourceMode === 'out' ? selectedFilename : uploadedFilename;
  const previewUrl = activeFilename
    ? `/api/videos/stream/${sourceMode}/${encodeURIComponent(activeFilename)}`
    : null;

  async function handleFileUpload(file: File) {
    setError(null);
    setUploadingFile(true);
    try {
      const formData = new FormData();
      formData.append('video', file);
      const res = await fetch('/api/videos/upload', { method: 'POST', body: formData });
      const data = (await res.json()) as { filename?: string; originalName?: string; error?: string };
      if (!res.ok || !data.filename) {
        throw new Error(data.error || 'Gagal upload file');
      }
      setUploadedFilename(data.filename);
      if (!title.trim() && data.originalName) {
        setTitle(data.originalName.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setUploadingFile(false);
    }
  }

  async function handleThumbnailUpload(file: File) {
    setError(null);
    setUploadingThumbnail(true);
    try {
      const formData = new FormData();
      formData.append('thumbnail', file);
      const res = await fetch('/api/thumbnails/upload', { method: 'POST', body: formData });
      const data = (await res.json()) as { filename?: string; originalName?: string; error?: string };
      if (!res.ok || !data.filename) {
        throw new Error(data.error || 'Gagal upload sampul/thumbnail');
      }
      setThumbnailFilename(data.filename);
      setThumbnailOriginalName(data.originalName || data.filename);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setUploadingThumbnail(false);
    }
  }

  async function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    if (!platforms) return;
    setError(null);

    if (!activeFilename) {
      setError('Pilih video terlebih dahulu.');
      return;
    }

    let globalScheduledAt: number | null = null;
    if (scheduleMode === 'schedule') {
      const parsedGlobal = new Date(globalScheduleTime).getTime();
      if (!globalScheduleTime || Number.isNaN(parsedGlobal) || parsedGlobal <= Date.now() + 60_000) {
        setError('Waktu jadwal harus minimal 1 menit di masa depan.');
        return;
      }
      globalScheduledAt = parsedGlobal;
    }

    const resolveTargetSchedule = (platformKey: string): number | null => {
      if (scheduleMode !== 'schedule') return null;
      if (!usePerPlatformSchedule) return globalScheduledAt;
      const customVal = platformScheduleTimes[platformKey];
      if (!customVal) return globalScheduledAt;
      const parsed = new Date(customVal).getTime();
      if (Number.isNaN(parsed) || parsed <= Date.now() + 60_000) {
        throw new Error(`Waktu jadwal untuk ${platformKey} harus minimal 1 menit di masa depan.`);
      }
      return parsed;
    };

    const targets: Array<{
      platformId: string;
      accountId: string;
      platformOptions?: Record<string, unknown>;
      scheduledAt?: number | null;
    }> = [];

    try {
      for (const p of platforms.builtIn) {
        if (!selectedTargets[p.id]) continue;
        const acc = p.accounts[0];
        if (!acc) {
          setError(`Platform ${p.name} belum terhubung. Hubungkan dulu di tab Platforms.`);
          return;
        }
        const targetScheduledAt = resolveTargetSchedule(p.id);
        if (p.id === 'youtube') {
          targets.push({
            platformId: p.id,
            accountId: acc.id,
            scheduledAt: targetScheduledAt,
            platformOptions: {
              privacyStatus: ytPrivacy,
              autoShortsTag: ytAutoShorts,
              title: ytTitleOverride,
              caption: usePerPlatformCaption ? (platformCaptions.youtube || '') : '',
            },
          });
        } else if (p.id === 'instagram') {
          targets.push({
            platformId: p.id,
            accountId: acc.id,
            scheduledAt: targetScheduledAt,
            platformOptions: {
              shareToFeed: igShareToFeed,
              caption: usePerPlatformCaption ? (platformCaptions.instagram || '') : '',
            },
          });
        } else {
          targets.push({
            platformId: p.id,
            accountId: acc.id,
            scheduledAt: targetScheduledAt,
            platformOptions: {
              caption: usePerPlatformCaption ? (platformCaptions[p.id] || '') : '',
            },
          });
        }
      }

      for (const cp of platforms.customPlatforms) {
        const key = `custom:${cp.id}`;
        if (selectedTargets[key]) {
          targets.push({
            platformId: key,
            accountId: cp.id,
            scheduledAt: resolveTargetSchedule(key),
            platformOptions: {
              caption: usePerPlatformCaption ? (platformCaptions[key] || '') : '',
            },
          });
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      return;
    }

    if (targets.length === 0) {
      setError('Pilih minimal 1 platform tujuan.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoSource: sourceMode,
          videoFilename: activeFilename,
          thumbnailFilename: thumbnailFilename || undefined,
          title,
          caption,
          hashtags,
          scheduledAt: globalScheduledAt,
          targets,
        }),
      });
      const data = (await res.json()) as { job?: PublishJob; error?: string };
      if (!res.ok || !data.job) {
        throw new Error(data.error || 'Gagal memulai publish job');
      }
      onJobCreated(data.job);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Video Picker & Preview */}
      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-zinc-100">1. Pilih Video</h2>
            <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setSourceMode('out')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium ${
                  sourceMode === 'out' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <FolderOpen className="h-3.5 w-3.5" /> Folder out/
              </button>
              <button
                type="button"
                onClick={() => setSourceMode('upload')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium ${
                  sourceMode === 'upload' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Upload className="h-3.5 w-3.5" /> Upload File
              </button>
            </div>
          </div>

          {sourceMode === 'out' ? (
            <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
              {localVideos.length === 0 ? (
                <p className="py-6 text-center text-xs text-zinc-500">
                  Belum ada file .mp4/.mov di folder <code className="font-mono">../out/</code>.
                </p>
              ) : (
                localVideos.map((v) => {
                  const active = selectedFilename === v.filename;
                  return (
                    <button
                      key={v.filename}
                      type="button"
                      onClick={() => {
                        setSelectedFilename(v.filename);
                        setTitle(v.filename.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '));
                      }}
                      className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left transition ${
                        active
                          ? 'border-indigo-500 bg-indigo-500/10 text-white'
                          : 'border-zinc-800 bg-zinc-950/50 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="flex items-center gap-2 truncate text-xs font-medium">
                          <Film className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
                          <span className="truncate">{v.filename}</span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-zinc-500">{formatDate(v.modifiedAt)}</div>
                      </div>
                      <span className="shrink-0 text-[11px] text-zinc-400">{formatBytes(v.size)}</span>
                    </button>
                  );
                })
              )}
            </div>
          ) : (
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-zinc-950/60 px-4 py-8 text-center hover:border-indigo-500">
              <Upload className="mb-2 h-6 w-6 text-zinc-400" />
              <span className="text-xs font-medium text-zinc-200">
                {uploadingFile ? 'Mengupload...' : uploadedFilename || 'Klik atau drop file .mp4 / .mov di sini'}
              </span>
              <input
                type="file"
                accept="video/mp4,video/quicktime,.mp4,.mov"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleFileUpload(f);
                }}
              />
            </label>
          )}
        </div>

        {/* Sampul / Thumbnail Uploader */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-100">Sampul / Thumbnail (Opsional)</h2>
            {thumbnailFilename && (
              <button
                type="button"
                onClick={() => {
                  setThumbnailFilename('');
                  setThumbnailOriginalName('');
                }}
                className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] text-rose-400 hover:bg-rose-950/60"
              >
                <X className="h-3 w-3" /> Hapus
              </button>
            )}
          </div>

          {thumbnailFilename ? (
            <div className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950/60 p-2.5">
              <img
                src={`/api/thumbnails/preview/${encodeURIComponent(thumbnailFilename)}`}
                alt="Preview Thumbnail"
                className="h-20 w-14 shrink-0 rounded object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-medium text-zinc-200">{thumbnailOriginalName}</div>
                <div className="mt-1 text-[11px] text-zinc-400">
                  Dipakai untuk YouTube &amp; cover Instagram Reels.
                </div>
              </div>
            </div>
          ) : (
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-zinc-950/60 px-4 py-5 text-center hover:border-indigo-500">
              <ImagePlus className="mb-1.5 h-5 w-5 text-zinc-400" />
              <span className="text-xs font-medium text-zinc-200">
                {uploadingThumbnail ? 'Mengupload sampul...' : 'Upload gambar sampul (.jpg / .png)'}
              </span>
              <span className="mt-0.5 text-[11px] text-zinc-500">
                Untuk YouTube &amp; cover IG Reels (TikTok Draft pilih di aplikasi)
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleThumbnailUpload(f);
                }}
              />
            </label>
          )}
        </div>

        {/* Vertical 9:16 Video Preview */}
        {previewUrl && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
            <div className="mb-2 text-xs font-medium text-zinc-400">Preview: {activeFilename}</div>
            <div className="mx-auto aspect-[9/16] max-h-[380px] overflow-hidden rounded-lg bg-black">
              <video key={previewUrl} src={previewUrl} controls className="h-full w-full object-contain" />
            </div>
          </div>
        )}
      </div>

      {/* Right: Metadata Composer & Target Platforms */}
      <div className="space-y-4 lg:col-span-7">
        <form onSubmit={handlePublish} className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
          <h2 className="text-sm font-semibold text-zinc-100">2. Metadata & Target Platform</h2>

          {error && <div className="rounded-lg bg-rose-950/60 px-3 py-2 text-xs text-rose-300">{error}</div>}

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">Judul Video (YouTube & Webhook)</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Judul singkat dan menarik..."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label className="text-xs font-medium text-zinc-300">
                Deskripsi / Caption {usePerPlatformCaption ? 'Utama (Fallback)' : '(Semua Platform)'}
              </label>
              <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setUsePerPlatformCaption(false)}
                  className={`rounded-md px-2 py-0.5 font-medium ${
                    !usePerPlatformCaption ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  1 Untuk Semua
                </button>
                <button
                  type="button"
                  onClick={() => setUsePerPlatformCaption(true)}
                  className={`rounded-md px-2 py-0.5 font-medium ${
                    usePerPlatformCaption ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Per Platform
                </button>
              </div>
            </div>
            <textarea
              rows={3}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Tulis deskripsi/caption utama di sini..."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-indigo-500 focus:outline-none"
            />

            {usePerPlatformCaption && platforms && (
              <div className="mt-3 space-y-2.5 rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
                <div className="text-[11px] text-zinc-400">
                  Isi deskripsi khusus tiap platform (kosongkan jika ingin pakai deskripsi utama di atas):
                </div>
                {platforms.builtIn.map((p) => (
                  <div key={p.id}>
                    <div className="mb-1 flex items-center justify-between">
                      <label className="text-xs font-medium text-zinc-300">{p.name}</label>
                      {p.id === 'tiktok' && (
                        <span className="text-[10px] text-sky-400">
                          Draft Mode: caption akhir tetap diisi di aplikasi TikTok
                        </span>
                      )}
                    </div>
                    <textarea
                      rows={2}
                      value={platformCaptions[p.id] || ''}
                      onChange={(e) =>
                        setPlatformCaptions((prev) => ({ ...prev, [p.id]: e.target.value }))
                      }
                      placeholder={`Deskripsi khusus ${p.name} (opsional)...`}
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                ))}
                {platforms.customPlatforms.map((cp) => {
                  const key = `custom:${cp.id}`;
                  return (
                    <div key={key}>
                      <label className="mb-1 block text-xs font-medium text-zinc-300">{cp.name}</label>
                      <textarea
                        rows={2}
                        value={platformCaptions[key] || ''}
                        onChange={(e) =>
                          setPlatformCaptions((prev) => ({ ...prev, [key]: e.target.value }))
                        }
                        placeholder={`Deskripsi khusus ${cp.name} (opsional)...`}
                        className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-xs font-medium text-zinc-300">Hashtags</label>
              <div className="flex flex-wrap gap-1">
                {HASHTAG_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setHashtags(preset)}
                    className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300 hover:bg-zinc-700"
                  >
                    {preset.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
            <input
              type="text"
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              placeholder="#kokbisagini #edukasi #shorts"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {/* Target Platform Checkboxes */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium text-zinc-300">Publish ke Platform:</label>
              <button
                type="button"
                onClick={onGoToPlatforms}
                className="text-xs text-indigo-400 hover:text-indigo-300"
              >
                Kelola Koneksi / + Add Platform
              </button>
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              {platforms?.builtIn.map((p) => {
                const connected = p.accounts[0];
                const checked = Boolean(selectedTargets[p.id]);
                return (
                  <label
                    key={p.id}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 transition ${
                      checked
                        ? 'border-indigo-500 bg-indigo-500/10'
                        : 'border-zinc-800 bg-zinc-950/60 hover:border-zinc-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => setSelectedTargets((prev) => ({ ...prev, [p.id]: e.target.checked }))}
                      className="mt-0.5 accent-indigo-500"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-zinc-100">{p.name}</div>
                      <div className="mt-0.5 truncate text-[11px] text-zinc-400">
                        {connected ? connected.account_label : 'Belum connect'}
                      </div>
                    </div>
                  </label>
                );
              })}

              {platforms?.customPlatforms.map((cp) => {
                const key = `custom:${cp.id}`;
                const checked = Boolean(selectedTargets[key]);
                return (
                  <label
                    key={key}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 transition ${
                      checked
                        ? 'border-indigo-500 bg-indigo-500/10'
                        : 'border-zinc-800 bg-zinc-950/60 hover:border-zinc-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => setSelectedTargets((prev) => ({ ...prev, [key]: e.target.checked }))}
                      className="mt-0.5 accent-indigo-500"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-zinc-100">{cp.name}</div>
                      <div className="mt-0.5 text-[11px] text-zinc-400">Custom Webhook</div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Per-Platform Overrides */}
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/50">
            <button
              type="button"
              onClick={() => setShowOverrides(!showOverrides)}
              className="flex w-full items-center justify-between px-3 py-2 text-xs font-medium text-zinc-300"
            >
              <span>Opsi & Override per Platform</span>
              {showOverrides ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {showOverrides && (
              <div className="space-y-3 border-t border-zinc-800 p-3 text-xs">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-zinc-400">YouTube Privacy</label>
                    <select
                      value={ytPrivacy}
                      onChange={(e) => setYtPrivacy(e.target.value as 'public' | 'unlisted' | 'private')}
                      className="w-full rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-zinc-100"
                    >
                      <option value="public">Public</option>
                      <option value="unlisted">Unlisted</option>
                      <option value="private">Private</option>
                    </select>
                  </div>
                  <div className="flex items-end pb-1.5">
                    <label className="flex items-center gap-2 text-zinc-300">
                      <input
                        type="checkbox"
                        checked={ytAutoShorts}
                        onChange={(e) => setYtAutoShorts(e.target.checked)}
                        className="accent-indigo-500"
                      />
                      Auto tambah #Shorts di YouTube
                    </label>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-zinc-400">Override Judul YouTube (Opsional)</label>
                  <input
                    type="text"
                    value={ytTitleOverride}
                    onChange={(e) => setYtTitleOverride(e.target.value)}
                    placeholder="Kosongkan untuk pakai judul utama"
                    className="w-full rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-zinc-100"
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <label className="flex items-center gap-2 text-zinc-300">
                    <input
                      type="checkbox"
                      checked={igShareToFeed}
                      onChange={(e) => setIgShareToFeed(e.target.checked)}
                      className="accent-indigo-500"
                    />
                    Instagram: Share Reels ke Feed utama
                  </label>
                  <span className="text-[11px] text-sky-400">TikTok: Mode Draft/Inbox aktif</span>
                </div>
              </div>
            )}
          </div>

          {/* 3. Waktu Publish (Unified Hybrid Scheduler) */}
          <div className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-200">
                <CalendarClock className="h-4 w-4 text-indigo-400" />
                <span>3. Waktu Publish</span>
              </div>
              <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-900 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setScheduleMode('now')}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    scheduleMode === 'now' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Sekarang
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setScheduleMode('schedule');
                    if (!globalScheduleTime) setGlobalScheduleTime(getSlot1830(0));
                  }}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    scheduleMode === 'schedule' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Jadwalkan
                </button>
              </div>
            </div>

            {scheduleMode === 'schedule' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="datetime-local"
                    value={globalScheduleTime}
                    onChange={(e) => setGlobalScheduleTime(e.target.value)}
                    className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-100 focus:border-indigo-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setGlobalScheduleTime(getSlot1830(0))}
                    className="rounded-md border border-indigo-500/40 bg-indigo-500/10 px-2.5 py-1.5 text-[11px] font-medium text-indigo-300 hover:bg-indigo-500/20"
                  >
                    18:30 Terdekat
                  </button>
                  <button
                    type="button"
                    onClick={() => setGlobalScheduleTime(getSlot1830(1))}
                    className="rounded-md border border-zinc-700 bg-zinc-800 px-2.5 py-1.5 text-[11px] font-medium text-zinc-300 hover:bg-zinc-700"
                  >
                    Besok 18:30
                  </button>
                </div>

                <label className="flex items-center gap-2 text-[11px] text-zinc-300">
                  <input
                    type="checkbox"
                    checked={usePerPlatformSchedule}
                    onChange={(e) => setUsePerPlatformSchedule(e.target.checked)}
                    className="accent-indigo-500"
                  />
                  Atur jam berbeda per platform (opsional)
                </label>

                {usePerPlatformSchedule && platforms && (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {platforms.builtIn
                      .filter((p) => selectedTargets[p.id])
                      .map((p) => (
                        <div key={p.id} className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2">
                          <label className="mb-1 block text-[11px] font-medium text-zinc-300">{p.name}</label>
                          <input
                            type="datetime-local"
                            value={platformScheduleTimes[p.id] || globalScheduleTime}
                            onChange={(e) =>
                              setPlatformScheduleTimes((prev) => ({ ...prev, [p.id]: e.target.value }))
                            }
                            className="w-full rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-[11px] text-zinc-100 focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                      ))}
                    {platforms.customPlatforms
                      .filter((cp) => selectedTargets[`custom:${cp.id}`])
                      .map((cp) => {
                        const key = `custom:${cp.id}`;
                        return (
                          <div key={key} className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2">
                            <label className="mb-1 block text-[11px] font-medium text-zinc-300">{cp.name}</label>
                            <input
                              type="datetime-local"
                              value={platformScheduleTimes[key] || globalScheduleTime}
                              onChange={(e) =>
                                setPlatformScheduleTimes((prev) => ({ ...prev, [key]: e.target.value }))
                              }
                              className="w-full rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-[11px] text-zinc-100 focus:border-indigo-500 focus:outline-none"
                            />
                          </div>
                        );
                      })}
                  </div>
                )}

                <p className="rounded-lg border border-indigo-900/60 bg-indigo-950/30 px-2.5 py-2 text-[11px] leading-relaxed text-indigo-200/90">
                  <strong>Mode Hybrid:</strong> <strong>YouTube Shorts</strong> langsung di-upload sekarang dengan native{' '}
                  <code className="font-mono">publishAt</code> (tetap tayang walau PC mati). <strong>Instagram Reels</strong>,{' '}
                  <strong>TikTok Draft</strong>, dan <strong>Webhook</strong> disimpan di antrean scheduler lokal (pastikan server publisher aktif saat jam tayang).
                </p>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting || !activeFilename}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {scheduleMode === 'schedule' ? <CalendarClock className="h-4 w-4" /> : <Rocket className="h-4 w-4" />}
            {submitting
              ? scheduleMode === 'schedule'
                ? 'Menyimpan Jadwal...'
                : 'Memulai Publish...'
              : scheduleMode === 'schedule'
                ? 'Jadwalkan Publish'
                : 'Publish All Sekarang'}
          </button>
        </form>

        {activeJob && (
          <JobProgressCard
            job={activeJob}
            onRetryItem={onRetryItem}
            onCancelItem={onCancelItem}
            onRunNowItem={onRunNowItem}
          />
        )}
      </div>
    </div>
  );
}
