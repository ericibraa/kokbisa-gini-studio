import type { CustomPlatformRow } from '../db/index.js';
import type { MediaHostProvider } from '../services/mediaHost.js';

export interface WebhookPublishInput {
  platform: CustomPlatformRow;
  videoPath: string;
  videoFilename: string;
  title: string;
  caption: string;
  hashtags: string;
  mediaHost: MediaHostProvider;
  onProgress: (progress: number, stageMessage: string) => void;
}

export async function publishToCustomWebhook(input: WebhookPublishInput) {
  const { platform, videoPath, videoFilename, title, caption, hashtags, mediaHost, onProgress } = input;
  let publicUrl: string | undefined;
  let cleanup: (() => Promise<void>) | undefined;

  if (mediaHost.getStatus().configured) {
    onProgress(20, 'Menyiapkan URL publik sementara untuk webhook...');
    const exposed = await mediaHost.exposeFile(videoPath, videoFilename);
    publicUrl = exposed.publicUrl;
    cleanup = exposed.cleanup;
  }

  try {
    onProgress(60, `Mengirim payload ke ${platform.name}...`);
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (platform.auth_header?.trim()) {
      headers['Authorization'] = platform.auth_header.trim();
    }

    const res = await fetch(platform.webhook_url, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        platformId: platform.id,
        platformName: platform.name,
        title,
        caption,
        hashtags,
        videoFilename,
        videoPath,
        videoPublicUrl: publicUrl,
        sentAt: new Date().toISOString(),
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Webhook error (${res.status}): ${errText}`);
    }

    onProgress(100, `Terkirim ke ${platform.name}`);
    return {
      status: 'published' as const,
      stageMessage: `Payload berhasil dikirim ke webhook ${platform.name}`,
    };
  } finally {
    if (cleanup) {
      await cleanup();
    }
  }
}
