import { useState } from 'react';
import { Ban, CalendarClock, Film, Play, RefreshCw } from 'lucide-react';
import { formatDate, type ScheduledItem } from '../types.ts';

interface Props {
  items: ScheduledItem[];
  onRefresh: () => void;
  onCancelItem: (jobId: string, itemId: string) => void;
  onRunNowItem: (jobId: string, itemId: string) => void;
  onRescheduleItem: (jobId: string, itemId: string, scheduledAt: number) => Promise<void>;
}

function toDatetimeLocalValue(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function ScheduleView({ items, onRefresh, onCancelItem, onRunNowItem, onRescheduleItem }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTime, setDraftTime] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function saveReschedule(item: ScheduledItem) {
    setError(null);
    const parsed = new Date(draftTime).getTime();
    if (!draftTime || Number.isNaN(parsed) || parsed <= Date.now() + 30_000) {
      setError('Waktu jadwal baru harus di masa depan.');
      return;
    }
    try {
      await onRescheduleItem(item.job_id, item.id, parsed);
      setEditingId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-zinc-100">Antrean Jadwal Upload</h2>
          <p className="text-sm text-zinc-400">
            Item Instagram Reels, TikTok Draft, dan Webhook yang menunggu waktu tayang (pastikan server publisher aktif).
            YouTube yang dijadwalkan langsung di-upload pakai native <code className="font-mono text-xs">publishAt</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Refresh
        </button>
      </div>

      {error && <div className="rounded-lg bg-rose-950/60 px-3 py-2 text-xs text-rose-300">{error}</div>}

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 py-14 text-center text-sm text-zinc-500">
          Tidak ada jadwal upload yang menunggu. Buat jadwal baru di tab Publish.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <div key={item.id} className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                        <CalendarClock className="h-3.5 w-3.5" />
                        {item.scheduled_at ? formatDate(item.scheduled_at) : '-'}
                      </span>
                      <span className="rounded-md bg-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-200">
                        {item.platform_name}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-zinc-100">{item.job_title}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <Film className="h-3.5 w-3.5 text-zinc-500" />
                      <span className="truncate">{item.video_filename}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        if (isEditing) {
                          setEditingId(null);
                        } else {
                          setEditingId(item.id);
                          setDraftTime(
                            toDatetimeLocalValue(item.scheduled_at || Date.now() + 60 * 60 * 1000),
                          );
                        }
                      }}
                      className="rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700"
                    >
                      {isEditing ? 'Tutup' : 'Ubah Jam'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRunNowItem(item.job_id, item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-2.5 py-1.5 text-xs font-medium text-indigo-300 hover:bg-indigo-500/20"
                    >
                      <Play className="h-3.5 w-3.5" /> Run Now
                    </button>
                    <button
                      type="button"
                      onClick={() => onCancelItem(item.job_id, item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:bg-rose-950/60 hover:text-rose-300"
                    >
                      <Ban className="h-3.5 w-3.5" /> Cancel
                    </button>
                  </div>
                </div>

                {isEditing && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-800 pt-3">
                    <input
                      type="datetime-local"
                      value={draftTime}
                      onChange={(e) => setDraftTime(e.target.value)}
                      className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-100 focus:border-indigo-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => void saveReschedule(item)}
                      className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500"
                    >
                      Simpan Jadwal
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
