import { useState } from 'react';
import { Plus, Webhook, X } from 'lucide-react';
import type { CatalogEntry } from '../types.ts';

interface Props {
  open: boolean;
  catalog: CatalogEntry[];
  onClose: () => void;
  onAdded: () => void;
}

export function AddPlatformModal({ open, catalog, onClose, onAdded }: Props) {
  const [name, setName] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [authHeader, setAuthHeader] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/platforms/custom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, webhookUrl, authHeader }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Gagal menambah platform');
      }
      setName('');
      setWebhookUrl('');
      setAuthHeader('');
      onAdded();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-100">Tambah Platform Baru</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-indigo-300">
            <Webhook className="h-4 w-4" /> Custom Webhook (n8n / Make / API Sendiri)
          </div>
          <p className="text-xs text-zinc-400">
            Langsung aktif di tab Publish. Setiap kali publish, web akan mengirim JSON berisi judul, caption, hashtags, dan URL video ke endpoint ini.
          </p>
          {error && <p className="rounded bg-rose-950/60 px-3 py-1.5 text-xs text-rose-300">{error}</p>}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">Nama Platform</label>
              <input
                type="text"
                required
                placeholder="mis. n8n Facebook / Telegram"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">Webhook URL</label>
              <input
                type="url"
                required
                placeholder="https://..."
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">Authorization Header (Opsional)</label>
            <input
              type="text"
              placeholder="Bearer token..."
              value={authHeader}
              onChange={(e) => setAuthHeader(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" /> {submitting ? 'Menyimpan...' : 'Tambah Custom Platform'}
          </button>
        </form>

        <div className="mt-5">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Katalog Adapter Platform Lainnya
          </h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {catalog.map((item) => (
              <div key={item.id} className="rounded-lg border border-zinc-800 bg-zinc-950/40 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-zinc-200">{item.name}</span>
                  <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                    Coming Soon
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">{item.description}</p>
                <p className="mt-1 text-[11px] text-zinc-500">{item.notes}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
