import crypto from 'node:crypto';
import fs from 'node:fs';
import type {
  AccountCredentials,
  OAuthCallbackResult,
  PlatformAdapter,
  PublishContext,
  PublishResult,
  RefreshTokenResult,
} from './types.js';

const PKCE_TTL_MS = 15 * 60 * 1000;
const pkceStore = new Map<string, { verifier: string; createdAt: number }>();

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class TikTokAdapter implements PlatformAdapter {
  id = 'tiktok';
  name = 'TikTok (Draft Mode)';
  description = 'Upload video langsung ke Inbox / Draft aplikasi TikTok di HP kamu (tanpa perlu audit Direct Post).';
  capabilities = {
    supportsDirectPublish: false,
    supportsDraftMode: true,
    requiresPublicUrl: false,
    maxCaptionLength: 2200,
    notes: 'Video masuk ke Inbox/Draft TikTok. Buka notifikasi di HP untuk edit sound/caption & klik Post.',
  };

  isConfigured(): boolean {
    return this.getMissingEnvVars().length === 0;
  }

  getMissingEnvVars(): string[] {
    const missing: string[] = [];
    if (!process.env.TIKTOK_CLIENT_KEY?.trim()) missing.push('TIKTOK_CLIENT_KEY');
    if (!process.env.TIKTOK_CLIENT_SECRET?.trim()) missing.push('TIKTOK_CLIENT_SECRET');
    return missing;
  }

  getAuthUrl(state: string, redirectUri: string): string {
    const now = Date.now();
    for (const [key, entry] of pkceStore) {
      if (now - entry.createdAt > PKCE_TTL_MS) pkceStore.delete(key);
    }

    const codeVerifier = crypto.randomBytes(32).toString('base64url');
    const codeChallenge = crypto.createHash('sha256').update(codeVerifier).digest('base64url');
    pkceStore.set(state, { verifier: codeVerifier, createdAt: now });

    const params = new URLSearchParams({
      client_key: process.env.TIKTOK_CLIENT_KEY!.trim(),
      response_type: 'code',
      scope: 'user.info.basic,video.upload',
      redirect_uri: redirectUri,
      state,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
    });
    return `https://www.tiktok.com/v2/auth/authorize/?${params.toString()}`;
  }

  async handleOAuthCallback(code: string, redirectUri: string, state?: string): Promise<OAuthCallbackResult> {
    const codeVerifier = state ? pkceStore.get(state)?.verifier : undefined;
    if (state) pkceStore.delete(state);

    const tokenBody = new URLSearchParams({
      client_key: process.env.TIKTOK_CLIENT_KEY!.trim(),
      client_secret: process.env.TIKTOK_CLIENT_SECRET!.trim(),
      code,
      grant_type: 'authorization_code',
      redirect_uri: redirectUri,
      ...(codeVerifier ? { code_verifier: codeVerifier } : {}),
    });

    const tokenRes = await fetch('https://open.tiktokapis.com/v2/oauth/token/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: tokenBody,
    });

    const tokenData = (await tokenRes.json()) as {
      access_token?: string;
      refresh_token?: string;
      expires_in?: number;
      open_id?: string;
      error_description?: string;
      error?: string;
    };

    if (!tokenRes.ok || !tokenData.access_token) {
      throw new Error(tokenData.error_description || tokenData.error || 'Gagal mendapatkan token TikTok');
    }

    let displayName = 'TikTok Creator';
    try {
      const userRes = await fetch('https://open.tiktokapis.com/v2/user/info/?fields=open_id,display_name', {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      });
      const userData = (await userRes.json()) as {
        data?: { user?: { display_name?: string; open_id?: string } };
      };
      if (userData.data?.user?.display_name) {
        displayName = userData.data.user.display_name;
      }
    } catch {
      // Fallback to default label
    }

    return {
      accountLabel: displayName,
      externalAccountId: tokenData.open_id || 'tiktok-user',
      accessToken: tokenData.access_token,
      refreshToken: tokenData.refresh_token || null,
      expiresAt: tokenData.expires_in ? Date.now() + tokenData.expires_in * 1000 : null,
    };
  }

  async refreshToken(account: AccountCredentials): Promise<RefreshTokenResult | null> {
    if (!account.refreshToken) return null;
    const res = await fetch('https://open.tiktokapis.com/v2/oauth/token/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_key: process.env.TIKTOK_CLIENT_KEY!.trim(),
        client_secret: process.env.TIKTOK_CLIENT_SECRET!.trim(),
        grant_type: 'refresh_token',
        refresh_token: account.refreshToken,
      }),
    });
    const data = (await res.json()) as {
      access_token?: string;
      refresh_token?: string;
      expires_in?: number;
      error_description?: string;
    };
    if (!res.ok || !data.access_token) {
      throw new Error(data.error_description || 'Gagal refresh token TikTok');
    }
    return {
      accessToken: data.access_token,
      refreshToken: data.refresh_token || account.refreshToken,
      expiresAt: data.expires_in ? Date.now() + data.expires_in * 1000 : null,
    };
  }

  async publish(ctx: PublishContext): Promise<PublishResult> {
    const fileBuffer = fs.readFileSync(ctx.videoPath);
    const totalSize = fileBuffer.length;

    const singleChunkLimit = 64 * 1024 * 1024;
    const chunkSize = totalSize <= singleChunkLimit ? totalSize : 10 * 1024 * 1024;
    const totalChunkCount = Math.ceil(totalSize / chunkSize);

    ctx.onProgress(10, 'Memulai upload ke TikTok Inbox (Draft)...');
    const initRes = await fetch('https://open.tiktokapis.com/v2/post/publish/inbox/video/init/', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${ctx.account.accessToken}`,
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify({
        source_info: {
          source: 'FILE_UPLOAD',
          video_size: totalSize,
          chunk_size: chunkSize,
          total_chunk_count: totalChunkCount,
        },
      }),
    });

    const initData = (await initRes.json()) as {
      data?: { publish_id?: string; upload_url?: string };
      error?: { code?: string; message?: string };
    };

    if (!initRes.ok || !initData.data?.upload_url || !initData.data?.publish_id) {
      throw new Error(initData.error?.message || `TikTok init error (${initRes.status})`);
    }

    const { publish_id: publishId, upload_url: uploadUrl } = initData.data;

    for (let i = 0; i < totalChunkCount; i++) {
      const start = i * chunkSize;
      const end = Math.min(start + chunkSize, totalSize);
      const chunk = fileBuffer.subarray(start, end);
      const pct = 15 + Math.round(((i + 1) / totalChunkCount) * 55);
      ctx.onProgress(pct, `Mengupload chunk ${i + 1}/${totalChunkCount} ke TikTok...`);

      const putRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'video/mp4',
          'Content-Length': String(chunk.length),
          'Content-Range': `bytes ${start}-${end - 1}/${totalSize}`,
        },
        body: chunk,
      });

      if (!putRes.ok && putRes.status !== 201 && putRes.status !== 206) {
        const errText = await putRes.text();
        throw new Error(`TikTok chunk upload failed (${putRes.status}): ${errText}`);
      }
    }

    ctx.onProgress(80, 'Menunggu konfirmasi Inbox TikTok...');
    for (let attempt = 1; attempt <= 20; attempt++) {
      await sleep(4000);
      const statusRes = await fetch('https://open.tiktokapis.com/v2/post/publish/status/fetch/', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${ctx.account.accessToken}`,
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify({ publish_id: publishId }),
      });
      const statusData = (await statusRes.json()) as {
        data?: { status?: string; fail_reason?: string };
      };
      const status = statusData.data?.status;
      if (status === 'SEND_TO_USER_INBOX' || status === 'PUBLISH_COMPLETE') {
        ctx.onProgress(100, 'Terkirim ke Draft/Inbox TikTok!');
        return {
          status: 'draft_sent',
          externalId: publishId,
          stageMessage: 'Video masuk ke Inbox/Draft TikTok di HP kamu. Buka notifikasi TikTok untuk post.',
        };
      }
      if (status === 'FAILED') {
        throw new Error(statusData.data?.fail_reason || 'TikTok gagal memproses video');
      }
    }

    ctx.onProgress(100, 'Upload selesai (cek Inbox TikTok di HP)');
    return {
      status: 'draft_sent',
      externalId: publishId,
      stageMessage: 'Upload selesai — cek Inbox/Draft di aplikasi TikTok kamu.',
    };
  }
}
