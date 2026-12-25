import { RefreshCw } from 'lucide-react';
import { formatDate, type PublishJob } from '../types.ts';
import { JobProgressCard } from './JobProgressCard.tsx';

interface Props {
  jobs: PublishJob[];
  onRefresh: () => void;
  onRetryItem: (jobId: string, itemId: string) => void;
  onCancelItem?: (jobId: string, itemId: string) => void;
  onRunNowItem?: (jobId: string, itemId: string) => void;
}

export function HistoryView({ jobs, onRefresh, onRetryItem, onCancelItem, onRunNowItem }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-zinc-100">Riwayat Publish</h2>
          <p className="text-sm text-zinc-400">Semua log upload multi-platform tersimpan di SQLite lokal.</p>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Refresh
        </button>
      </div>

      {jobs.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 py-14 text-center text-sm text-zinc-500">
          Belum ada riwayat publish. Mulai upload dari tab Publish.
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job.id} className="space-y-1">
              <div className="px-1 text-xs text-zinc-500">{formatDate(job.created_at)}</div>
              <JobProgressCard
                job={job}
                onRetryItem={onRetryItem}
                onCancelItem={onCancelItem}
                onRunNowItem={onRunNowItem}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
