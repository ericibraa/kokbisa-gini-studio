import { useCallback, useEffect, useState } from 'react';
import { CalendarClock, History, Layers, Send, Sparkles } from 'lucide-react';
import { HistoryView } from './components/HistoryView.tsx';
import { PlatformsView } from './components/PlatformsView.tsx';
import { PublishView } from './components/PublishView.tsx';
import { ScheduleView } from './components/ScheduleView.tsx';
import type { PlatformsResponse, PublishJob, ScheduledItem } from './types.ts';

type Tab = 'publish' | 'schedule' | 'platforms' | 'history';

export default function App() {
  const [tab, setTab] = useState<Tab>('publish');
  const [platforms, setPlatforms] = useState<PlatformsResponse | null>(null);
  const [jobs, setJobs] = useState<PublishJob[]>([]);
  const [scheduledItems, setScheduledItems] = useState<ScheduledItem[]>([]);
  const [activeJob, setActiveJob] = useState<PublishJob | null>(null);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadPlatforms = useCallback(async () => {
    try {
      const res = await fetch('/api/platforms');
      const data = (await res.json()) as PlatformsResponse;
      setPlatforms(data);
    } catch {
      // ignore transient error
    }
  }, []);

  const loadJobs = useCallback(async () => {
    try {
      const res = await fetch('/api/jobs');
      const data = (await res.json()) as { jobs?: PublishJob[] };
      setJobs(data.jobs || []);
    } catch {
      // ignore
    }
  }, []);

  const loadSchedule = useCallback(async () => {
    try {
      const res = await fetch('/api/schedule');
      const data = (await res.json()) as { items?: ScheduledItem[] };
      setScheduledItems(data.items || []);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    const connected = params.get('connected');
    const err = params.get('error');

    if (tabParam === 'platforms' || tabParam === 'history' || tabParam === 'publish' || tabParam === 'schedule') {
      setTab(tabParam);
    }
    if (connected) {
      setBanner({ type: 'success', text: `Berhasil menghubungkan akun ${connected}!` });
      window.history.replaceState({}, '', '/?tab=platforms');
    } else if (err) {
      setBanner({ type: 'error', text: err });
      window.history.replaceState({}, '', '/?tab=platforms');
    }

    void loadPlatforms();
    void loadJobs();
    void loadSchedule();
  }, [loadPlatforms, loadJobs, loadSchedule]);

  // Poll activeJob every 2s while any item is queued/running
  useEffect(() => {
    if (!activeJob) return;
    const isRunning = activeJob.items.some((i) => i.status === 'queued' || i.status === 'running');
    if (!isRunning) return;

    const timer = setInterval(async () => {
      try {
        const res = await fetch(`/api/jobs/${activeJob.id}`);
        const data = (await res.json()) as { job?: PublishJob };
        if (data.job) {
          setActiveJob(data.job);
          const stillRunning = data.job.items.some((i) => i.status === 'queued' || i.status === 'running');
          if (!stillRunning) {
            void loadJobs();
            void loadSchedule();
          }
        }
      } catch {
        // ignore
      }
    }, 2000);

    return () => clearInterval(timer);
  }, [activeJob, loadJobs, loadSchedule]);

  async function handleRetryItem(jobId: string, itemId: string) {
    const res = await fetch(`/api/jobs/${jobId}/retry/${itemId}`, { method: 'POST' });
    const data = (await res.json()) as { job?: PublishJob };
    if (data.job) {
      setActiveJob(data.job);
      void loadJobs();
      void loadSchedule();
    }
  }

  async function handleCancelItem(jobId: string, itemId: string) {
    const res = await fetch(`/api/jobs/${jobId}/cancel/${itemId}`, { method: 'POST' });
    const data = (await res.json()) as { job?: PublishJob; error?: string };
    if (data.error) {
      setBanner({ type: 'error', text: data.error });
      return;
    }
    if (data.job && activeJob?.id === jobId) {
      setActiveJob(data.job);
    }
    void loadJobs();
    void loadSchedule();
  }

  async function handleRunNowItem(jobId: string, itemId: string) {
    const res = await fetch(`/api/jobs/${jobId}/run-now/${itemId}`, { method: 'POST' });
    const data = (await res.json()) as { job?: PublishJob; error?: string };
    if (data.error) {
      setBanner({ type: 'error', text: data.error });
      return;
    }
    if (data.job) {
      setActiveJob(data.job);
    }
    void loadJobs();
    void loadSchedule();
  }

  async function handleRescheduleItem(jobId: string, itemId: string, scheduledAt: number) {
    const res = await fetch(`/api/jobs/${jobId}/reschedule/${itemId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scheduledAt }),
    });
    const data = (await res.json()) as { job?: PublishJob; error?: string };
    if (!res.ok || data.error) {
      throw new Error(data.error || 'Gagal mengubah jadwal');
    }
    if (data.job && activeJob?.id === jobId) {
      setActiveJob(data.job);
    }
    void loadJobs();
    void loadSchedule();
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white">Kokbisa Gini Publisher</h1>
              <p className="text-[11px] text-zinc-400">1-Click Upload ke YouTube, Instagram & TikTok</p>
            </div>
          </div>

          <nav className="flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900 p-1">
            <button
              type="button"
              onClick={() => setTab('publish')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === 'publish' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Send className="h-3.5 w-3.5" /> Publish
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('schedule');
                void loadSchedule();
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === 'schedule' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <CalendarClock className="h-3.5 w-3.5" /> Schedule
              {scheduledItems.length > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                    tab === 'schedule' ? 'bg-white/20 text-white' : 'bg-indigo-500/20 text-indigo-300'
                  }`}
                >
                  {scheduledItems.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setTab('platforms')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === 'platforms' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Layers className="h-3.5 w-3.5" /> Platforms
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('history');
                void loadJobs();
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === 'history' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <History className="h-3.5 w-3.5" /> History
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {banner && (
          <div
            className={`mb-5 flex items-center justify-between rounded-xl border px-4 py-3 text-xs ${
              banner.type === 'success'
                ? 'border-emerald-800 bg-emerald-950/40 text-emerald-300'
                : 'border-rose-800 bg-rose-950/40 text-rose-300'
            }`}
          >
            <span>{banner.text}</span>
            <button type="button" onClick={() => setBanner(null)} className="underline">
              Tutup
            </button>
          </div>
        )}

        {tab === 'publish' && (
          <PublishView
            platforms={platforms}
            onGoToPlatforms={() => setTab('platforms')}
            onJobCreated={(job) => {
              setActiveJob(job);
              void loadJobs();
              void loadSchedule();
            }}
            activeJob={activeJob}
            onRetryItem={handleRetryItem}
            onCancelItem={handleCancelItem}
            onRunNowItem={handleRunNowItem}
          />
        )}

        {tab === 'schedule' && (
          <ScheduleView
            items={scheduledItems}
            onRefresh={() => void loadSchedule()}
            onCancelItem={handleCancelItem}
            onRunNowItem={handleRunNowItem}
            onRescheduleItem={handleRescheduleItem}
          />
        )}

        {tab === 'platforms' && <PlatformsView data={platforms} onRefresh={() => void loadPlatforms()} />}

        {tab === 'history' && (
          <HistoryView
            jobs={jobs}
            onRefresh={() => void loadJobs()}
            onRetryItem={handleRetryItem}
            onCancelItem={handleCancelItem}
            onRunNowItem={handleRunNowItem}
          />
        )}
      </main>
    </div>
  );
}
