import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Link2, Plus, Trash2, Unlink, Webhook } from 'lucide-react';
import type { PlatformsResponse } from '../types.ts';
import { AddPlatformModal } from './AddPlatformModal.tsx';

interface Props {
  data: PlatformsResponse | null;
  onRefresh: () => void;
}

export function PlatformsView({ data, onRefresh }: Props) {
  const [modalOpen, setModalOpen] = useState(false);

  async function handleDisconnect(accountId: string) {
    await fetch(`/api/accounts/${accountId}`, { method: 'DELETE' });
    onRefresh();
  }

  async function handleDeleteCustom(id: string) {
    await fetch(`/api/platforms/custom/${id}`, { method: 'DELETE' });
    onRefresh();
  }

  if (!data) {
    return <div className="py-12 text-center text-sm text-zinc-400">Memuat daftar platform...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-zinc-100">Koneksi Platform</h2>
          <p className="text-sm text-zinc-400">
            Hubungkan akun OAuth sekali saja, token otomatis tersimpan terenkripsi dan di-refresh.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" /> Add Platform
        </button>
      </div>

      {/* Media Host status */}
      <div
        className={`rounded-xl border p-4 ${
          data.mediaHost.configured
            ? 'border-emerald-800/60 bg-emerald-950/20'
            : 'border-amber-800/60 bg-amber-950/20'
        }`}
      >
        <div className="flex items-start gap-3">
          {data.mediaHost.configured ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          ) : (
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          )}
          <div>
            <div className="text-sm font-medium text-zinc-100">
              Temporary Public URL (Wajib untuk Instagram Reels):{' '}
              <span className="font-semibold uppercase text-zinc-200">{data.mediaHost.mode}</span>
            </div>
            <p className="mt-0.5 text-xs text-zinc-400">{data.mediaHost.detail}</p>
          </div>
        </div>
      </div>

      {/* Built-in Platforms */}
      <div className="grid gap-4 md:grid-cols-3">
        {data.builtIn.map((platform) => {
          const connected = platform.accounts[0];
          return (
            <div
              key={platform.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/70 p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-zinc-100">{platform.name}</h3>
                  {connected ? (
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                      Connected
                    </span>
                  ) : platform.configured ? (
                    <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
                      Siap Connect
                    </span>
                  ) : (
                    <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-400">
                      Butuh .env
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs text-zinc-400">{platform.description}</p>

                {platform.capabilities.notes && (
                  <p className="mt-2 rounded-lg bg-zinc-950/60 p-2.5 text-[11px] text-zinc-400">
                    {platform.capabilities.notes}
                  </p>
                )}

                {!platform.configured && (
                  <div className="mt-3 rounded-lg border border-amber-900/50 bg-amber-950/30 p-2.5 text-xs text-amber-300">
                    Isi di <code className="font-mono">publisher/.env</code>:{' '}
                    <span className="font-mono">{platform.missingEnvVars.join(', ')}</span>
                  </div>
                )}

                {connected && (
                  <div className="mt-3 rounded-lg border border-zinc-800 bg-zinc-950/70 px-3 py-2 text-xs text-zinc-300">
                    Akun: <span className="font-semibold text-white">{connected.account_label}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center gap-2">
                {platform.configured ? (
                  <a
                    href={`/api/auth/${platform.id}/start`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-2 text-xs font-semibold text-zinc-950 hover:bg-white"
                  >
                    <Link2 className="h-3.5 w-3.5" />
                    {connected ? 'Reconnect' : 'Connect Account'}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-zinc-800 px-3 py-2 text-xs font-medium text-zinc-500"
                  >
                    Lengkapi .env dulu
                  </button>
                )}

                {connected && (
                  <button
                    type="button"
                    onClick={() => handleDisconnect(connected.id)}
                    title="Putuskan koneksi"
                    className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-zinc-300 hover:bg-rose-950/60 hover:text-rose-300"
                  >
                    <Unlink className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Webhooks */}
      {data.customPlatforms.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-zinc-200">Custom Webhook Platforms</h3>
          <div className="grid gap-3 md:grid-cols-2">
            {data.customPlatforms.map((cp) => (
              <div
                key={cp.id}
                className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-medium text-zinc-100">
                    <Webhook className="h-4 w-4 text-indigo-400" /> {cp.name}
                  </div>
                  <p className="mt-1 truncate text-xs text-zinc-400">{cp.webhook_url}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteCustom(cp.id)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-rose-950/60 hover:text-rose-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <AddPlatformModal
        open={modalOpen}
        catalog={data.catalog}
        onClose={() => setModalOpen(false)}
        onAdded={onRefresh}
      />
    </div>
  );
}
