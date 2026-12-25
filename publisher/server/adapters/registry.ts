import { InstagramAdapter } from './instagram.js';
import { TikTokAdapter } from './tiktok.js';
import type { PlatformAdapter, PlatformCatalogEntry } from './types.js';
import { YouTubeAdapter } from './youtube.js';

const builtInAdapters: PlatformAdapter[] = [
  new YouTubeAdapter(),
  new InstagramAdapter(),
  new TikTokAdapter(),
];

export function getBuiltInAdapters(): PlatformAdapter[] {
  return builtInAdapters;
}

export function getAdapter(platformId: string): PlatformAdapter | undefined {
  return builtInAdapters.find((a) => a.id === platformId);
}

export const PLATFORM_CATALOG: PlatformCatalogEntry[] = [
  {
    id: 'facebook',
    name: 'Facebook Reels',
    description: 'Publish Reels langsung ke Facebook Page lewat Meta Graph API.',
    status: 'coming_soon',
    notes: 'Menggunakan Meta App yang sama dengan Instagram Reels.',
  },
  {
    id: 'threads',
    name: 'Threads',
    description: 'Post video pendek ke Threads via Threads Publishing API.',
    status: 'coming_soon',
    notes: 'Gratis via Meta Developers (ekosistem yang sama).',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn Video',
    description: 'Upload video edukasi ke profil atau Company Page LinkedIn.',
    status: 'coming_soon',
    notes: 'Butuh produk Share on LinkedIn di LinkedIn Developers.',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    description: 'Upload video pendek ke timeline X.',
    status: 'coming_soon',
    notes: 'Perhatikan limit API tier gratis X untuk upload media.',
  },
];
