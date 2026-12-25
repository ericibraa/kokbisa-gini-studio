import { Ban, CalendarClock, CheckCircle2, Clock, ExternalLink, Loader2, Play, RefreshCw, XCircle } from 'lucide-react';
import { formatDate, type PublishJob, type PublishJobItem } from '../types.ts';

interface Props {
  job: PublishJob;
  onRetryItem: (jobId: string, itemId: string) => void;
  onCancelItem?: (jobId: string, itemId: string) => void;
  onRunNowItem?: (jobId: string, itemId: string) => void;
}

function StatusBadge({ status }: { status: PublishJobItem['status'] }) {
  switch (status) {
    case 'published':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5" /> Published
        </span>
      );
    case 'draft_sent':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-medium text-sky-400">
          <CheckCircle2 className="h-3.5 w-3.5" /> Sent to Draft
        </span>
      );
    case 'scheduled':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
          <CalendarClock className="h-3.5 w-3.5" /> Scheduled
        </span>
      );
    case 'cancelled':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs font-medium text-zinc-400">
          <Ban className="h-3.5 w-3.5" /> Cancelled
        </span>
      );
    case 'failed':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-0.5 text-xs font-medium text-rose-400">
          <XCircle className="h-3.5 w-3.5" /> Failed
        </span>
      );
    case 'running':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-400">
          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Processing
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-zinc-700/60 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
          <Clock className="h-3.5 w-3.5" /> Queued
        </span>
      );
  }
}

export function JobProgressCard({ job, onRetryItem, onCancelItem, onRunNowItem }: Props) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">{job.title}</h3>
          <p className="text-xs text-zinc-400">{job.video_filename}</p>
        </div>
        <span className="text-xs text-zinc-500">Job #{job.id.slice(0, 8)}</span>
      </div>

      <div className="space-y-3">
        {job.items.map((item) => (
          <div key={item.id} className="rounded-lg border border-zinc-800/80 bg-zinc-950/60 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-sm font-medium text-zinc-200">{item.platform_name}</span>
                {item.scheduled_at && (
                  <span className="ml-2 text-[11px] text-indigo-300/90">
                    {formatDate(item.scheduled_at)}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <StatusBadge status={item.status} />
                {item.status === 'scheduled' && onRunNowItem && (
                  <button
                    type="button"
                    onClick={() => onRunNowItem(job.id, item.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-indigo-500/40 bg-indigo-500/10 px-2 py-1 text-xs font-medium text-indigo-300 hover:bg-indigo-500/20"
                  >
                    <Play className="h-3 w-3" /> Run Now
                  </button>
                )}
                {item.status === 'scheduled' && onCancelItem && (
                  <button
                    type="button"
                    onClick={() => onCancelItem(job.id, item.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs font-medium text-zinc-300 hover:bg-rose-950/60 hover:text-rose-300"
                  >
                    <Ban className="h-3 w-3" /> Cancel
                  </button>
                )}
                {item.status === 'failed' && (
                  <button
                    type="button"
                    onClick={() => onRetryItem(job.id, item.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs font-medium text-zinc-200 hover:bg-zinc-700"
                  >
                    <RefreshCw className="h-3 w-3" /> Retry
                  </button>
                )}
              </div>
            </div>

            {(item.status === 'queued' || item.status === 'running') && (
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full bg-indigo-500 transition-all duration-300"
                  style={{ width: `${Math.max(8, item.progress)}%` }}
                />
              </div>
            )}

            {item.stage_message && (
              <p className="mt-1.5 text-xs text-zinc-400">{item.stage_message}</p>
            )}

            {item.error_message && (
              <p className="mt-1.5 rounded bg-rose-950/50 px-2 py-1 text-xs text-rose-300">
                {item.error_message}
              </p>
            )}

            {item.published_url && (
              <a
                href={item.published_url}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-indigo-400 hover:text-indigo-300"
              >
                Buka Postingan <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
