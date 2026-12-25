import fs from 'node:fs';
import type {
  AccountCredentials,
  OAuthCallbackResult,
  PlatformAdapter,
  PublishContext,
  PublishResult,
  RefreshTokenResult,
} from './types.js';

function parseTags(hashtags: string): string[] {
  return hashtags
    .split(/[\s,]+/)
    .map((t) => t.replace(/^#/, '').trim())
    .filter(Boolean)
    .slice(0, 30);
}

export class YouTubeAdapter implements PlatformAdapter {
  id = 'youtube';
  name = 'YouTube Shorts';
  description = 'Direct upload ke YouTube Data API v3 (otomatis terdeteksi sebagai Shorts untuk video vertikal).';
  capabilities = {
    supportsDirectPublish: true,
    supportsDraftMode: false,
    requiresPublicUrl: false,
    maxCaptionLength: 5000,
    notes: 'Default kuota gratis Google Cloud cukup untuk upload harian.',
  };

  isConfigured(): boolean {
    return this.getMissingEnvVars().length === 0;
  }

  getMissingEnvVars(): string[] {
    const missing: string[] = [];
    if (!process.env.YOUTUBE_CLIENT_ID?.trim()) missing.push('YOUTUBE_CLIENT_ID');
    if (!process.env.YOUTUBE_CLIENT_SECRET?.trim()) missing.push('YOUTUBE_CLIENT_SECRET');
    return missing;
  }

  getAuthUrl(state: string, redirectUri: string): string {
    const params = new URLSearchParams({
      client_id: process.env.YOUTUBE_CLIENT_ID!.trim(),
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: [
        'https://www.googleapis.com/auth/youtube.upload',
        'https://www.googleapis.com/auth/youtube.readonly',
      ].join(' '),
      access_type: 'offline',
      prompt: 'consent',
      state,
    });
    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  }

  async handleOAuthCallback(code: string, redirectUri: string): Promise<OAuthCallbackResult> {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.YOUTUBE_CLIENT_ID!.trim(),
        client_secret: process.env.YOUTUBE_CLIENT_SECRET!.trim(),
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenData = (await tokenRes.json()) as {
      access_token?: string;
      refresh_token?: string;
      expires_in?: number;
      error?: string;
      error_description?: string;
    };

    if (!tokenRes.ok || !tokenData.access_token) {
      throw new Error(tokenData.error_description || tokenData.error || 'Gagal mendapatkan token YouTube');
    }

    const channelRes = await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const channelData = (await channelRes.json()) as {
      items?: Array<{ id: string; snippet?: { title?: string } }>;
    };
    const channel = channelData.items?.[0];

    return {
      accountLabel: channel?.snippet?.title || 'YouTube Channel',
      externalAccountId: channel?.id || 'youtube-user',
      accessToken: tokenData.access_token,
      refreshToken: tokenData.refresh_token || null,
      expiresAt: tokenData.expires_in ? Date.now() + tokenData.expires_in * 1000 : null,
    };
  }

  async refreshToken(account: AccountCredentials): Promise<RefreshTokenResult | null> {
    if (!account.refreshToken) return null;
    const res = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: process.env.YOUTUBE_CLIENT_ID!.trim(),
        client_secret: process.env.YOUTUBE_CLIENT_SECRET!.trim(),
        refresh_token: account.refreshToken,
        grant_type: 'refresh_token',
      }),
    });
    const data = (await res.json()) as {
      access_token?: string;
      expires_in?: number;
      error?: string;
    };
    if (!res.ok || !data.access_token) {
      throw new Error(data.error || 'Gagal refresh token YouTube');
    }
    return {
      accessToken: data.access_token,
      refreshToken: account.refreshToken,
      expiresAt: data.expires_in ? Date.now() + data.expires_in * 1000 : null,
    };
  }

  async publish(ctx: PublishContext): Promise<PublishResult> {
    const autoShortsTag = ctx.platformOptions.autoShortsTag !== false;
    const isScheduled = Boolean(ctx.scheduledAt && ctx.scheduledAt > Date.now() + 30 * 1000);
    const privacyStatus = isScheduled ? 'private' : String(ctx.platformOptions.privacyStatus || 'public');
    const publishAtIso = isScheduled && ctx.scheduledAt ? new Date(ctx.scheduledAt).toISOString() : undefined;
    const overrideTitle = typeof ctx.platformOptions.title === 'string' && ctx.platformOptions.title.trim()
      ? ctx.platformOptions.title.trim()
      : ctx.title.trim();
    const overrideCaption = typeof ctx.platformOptions.caption === 'string' && ctx.platformOptions.caption.trim()
      ? ctx.platformOptions.caption.trim()
      : ctx.caption.trim();

    let finalTitle = overrideTitle || ctx.videoFilename.replace(/\.[^.]+$/, '');
    if (autoShortsTag && !/#shorts\b/i.test(finalTitle)) {
      const candidate = `${finalTitle} #Shorts`;
      if (candidate.length <= 100) {
        finalTitle = candidate;
      }
    }

    const descriptionParts = [overrideCaption, ctx.hashtags.trim()];
    if (autoShortsTag && !/#shorts\b/i.test(descriptionParts.join(' '))) {
      descriptionParts.push('#Shorts');
    }
    const description = descriptionParts.filter(Boolean).join('\n\n');
    const tags = parseTags(ctx.hashtags);

    const fileStat = fs.statSync(ctx.videoPath);
    const mimeType = ctx.videoFilename.toLowerCase().endsWith('.mov') ? 'video/quicktime' : 'video/mp4';

    ctx.onProgress(10, 'Memulai sesi upload YouTube...');

    const initRes = await fetch(
      'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${ctx.account.accessToken}`,
          'Content-Type': 'application/json; charset=UTF-8',
          'X-Upload-Content-Length': String(fileStat.size),
          'X-Upload-Content-Type': mimeType,
        },
        body: JSON.stringify({
          snippet: {
            title: finalTitle.slice(0, 100),
            description,
            tags,
            categoryId: '22',
          },
          status: {
            privacyStatus,
            ...(publishAtIso ? { publishAt: publishAtIso } : {}),
            selfDeclaredMadeForKids: false,
          },
        }),
      },
    );

    if (!initRes.ok) {
      const errText = await initRes.text();
      throw new Error(`YouTube init error (${initRes.status}): ${errText}`);
    }

    const uploadUrl = initRes.headers.get('location');
    if (!uploadUrl) {
      throw new Error('YouTube tidak mengembalikan upload location URL');
    }

    ctx.onProgress(35, 'Mengupload video ke YouTube...');
    const fileBuffer = fs.readFileSync(ctx.videoPath);
    const uploadRes = await fetch(uploadUrl, {
      method: 'PUT',
      headers: {
        'Content-Length': String(fileStat.size),
        'Content-Type': mimeType,
      },
      body: fileBuffer,
    });

    if (!uploadRes.ok) {
      const errText = await uploadRes.text();
      throw new Error(`YouTube upload error (${uploadRes.status}): ${errText}`);
    }

    const uploaded = (await uploadRes.json()) as { id?: string };
    const videoId = uploaded.id;
    if (!videoId) {
      throw new Error('YouTube tidak mengembalikan video ID');
    }

    let thumbNote = '';
    if (ctx.thumbnailPath && fs.existsSync(ctx.thumbnailPath)) {
      ctx.onProgress(85, 'Mengupload sampul/thumbnail ke YouTube...');
      const thumbName = (ctx.thumbnailFilename || ctx.thumbnailPath).toLowerCase();
      const thumbMime = thumbName.endsWith('.png')
        ? 'image/png'
        : thumbName.endsWith('.webp')
          ? 'image/webp'
          : 'image/jpeg';
      const thumbBuffer = fs.readFileSync(ctx.thumbnailPath);
      const thumbRes = await fetch(
        `https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${encodeURIComponent(videoId)}&uploadType=media`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${ctx.account.accessToken}`,
            'Content-Type': thumbMime,
            'Content-Length': String(thumbBuffer.length),
          },
          body: thumbBuffer,
        },
      );
      if (!thumbRes.ok) {
        thumbNote = ` (catatan: thumbnail gagal dipasang - status ${thumbRes.status})`;
      } else {
        thumbNote = ' + thumbnail';
      }
    }

    const scheduleLabel = publishAtIso
      ? new Date(ctx.scheduledAt!).toLocaleString('id-ID', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        })
      : null;

    if (scheduleLabel) {
      ctx.onProgress(100, `Terjadwal native di YouTube (${scheduleLabel})`);
      return {
        status: 'published',
        externalId: videoId,
        publishedUrl: `https://youtube.com/shorts/${videoId}`,
        stageMessage: `Sudah di-upload & dijadwalkan native di YouTube (${scheduleLabel})${thumbNote}`,
      };
    }

    ctx.onProgress(100, `Terpublish (${privacyStatus})`);
    return {
      status: 'published',
      externalId: videoId,
      publishedUrl: `https://youtube.com/shorts/${videoId}`,
      stageMessage: `Berhasil publish ke YouTube Shorts (${privacyStatus})${thumbNote}`,
    };
  }
}
