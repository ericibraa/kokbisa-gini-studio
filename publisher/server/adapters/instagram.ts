import type {
  AccountCredentials,
  OAuthCallbackResult,
  PlatformAdapter,
  PublishContext,
  PublishResult,
  RefreshTokenResult,
} from './types.js';

const GRAPH_VERSION = 'v22.0';

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class InstagramAdapter implements PlatformAdapter {
  id = 'instagram';
  name = 'Instagram Reels';
  description = 'Direct publish Reels ke Instagram Business / Creator via Meta Graph API.';
  capabilities = {
    supportsDirectPublish: true,
    supportsDraftMode: false,
    requiresPublicUrl: true,
    maxCaptionLength: 2200,
    notes: 'Butuh akun IG Business/Creator terhubung FB Page & PUBLIC_TUNNEL_URL atau Cloudflare R2.',
  };

  isConfigured(): boolean {
    return this.getMissingEnvVars().length === 0;
  }

  getMissingEnvVars(): string[] {
    const missing: string[] = [];
    if (!process.env.META_APP_ID?.trim()) missing.push('META_APP_ID');
    if (!process.env.META_APP_SECRET?.trim()) missing.push('META_APP_SECRET');
    return missing;
  }

  getAuthUrl(state: string, redirectUri: string): string {
    const params = new URLSearchParams({
      client_id: process.env.META_APP_ID!.trim(),
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: 'instagram_basic,instagram_content_publish,pages_show_list,pages_read_engagement,business_management',
      state,
    });
    return `https://www.facebook.com/${GRAPH_VERSION}/dialog/oauth?${params.toString()}`;
  }

  async handleOAuthCallback(code: string, redirectUri: string): Promise<OAuthCallbackResult> {
    const appId = process.env.META_APP_ID!.trim();
    const appSecret = process.env.META_APP_SECRET!.trim();

    const shortParams = new URLSearchParams({
      client_id: appId,
      client_secret: appSecret,
      redirect_uri: redirectUri,
      code,
    });
    const shortRes = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/oauth/access_token?${shortParams.toString()}`,
    );
    const shortData = (await shortRes.json()) as {
      access_token?: string;
      error?: { message?: string };
    };
    if (!shortRes.ok || !shortData.access_token) {
      throw new Error(shortData.error?.message || 'Gagal menukar code Meta OAuth');
    }

    // Exchange for 60-day long-lived token
    const longParams = new URLSearchParams({
      grant_type: 'fb_exchange_token',
      client_id: appId,
      client_secret: appSecret,
      fb_exchange_token: shortData.access_token,
    });
    const longRes = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/oauth/access_token?${longParams.toString()}`,
    );
    const longData = (await longRes.json()) as {
      access_token?: string;
      expires_in?: number;
      error?: { message?: string };
    };
    const finalToken = longData.access_token || shortData.access_token;
    const expiresIn = longData.expires_in || 60 * 24 * 60 * 60;

    // Find linked Instagram Business / Creator account via Facebook Pages
    const pagesRes = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/me/accounts?fields=id,name,instagram_business_account{id,username}&access_token=${encodeURIComponent(finalToken)}`,
    );
    const pagesData = (await pagesRes.json()) as {
      data?: Array<{
        id: string;
        name: string;
        instagram_business_account?: { id: string; username?: string };
      }>;
      error?: { message?: string };
    };

    if (pagesData.error?.message) {
      throw new Error(`Meta Graph API error (/me/accounts): ${pagesData.error.message}`);
    }

    const igAccount = pagesData.data?.find((p) => p.instagram_business_account)?.instagram_business_account;
    if (!igAccount?.id) {
      throw new Error(
        'Tidak ditemukan akun Instagram Business/Creator yang terhubung ke Facebook Page kamu. Pastikan IG sudah diubah ke Business/Creator dan ditautkan ke FB Page.',
      );
    }

    return {
      accountLabel: igAccount.username ? `@${igAccount.username}` : `IG ${igAccount.id}`,
      externalAccountId: igAccount.id,
      accessToken: finalToken,
      refreshToken: finalToken,
      expiresAt: Date.now() + expiresIn * 1000,
    };
  }

  async refreshToken(account: AccountCredentials): Promise<RefreshTokenResult | null> {
    const appId = process.env.META_APP_ID?.trim();
    const appSecret = process.env.META_APP_SECRET?.trim();
    if (!appId || !appSecret) return null;

    const params = new URLSearchParams({
      grant_type: 'fb_exchange_token',
      client_id: appId,
      client_secret: appSecret,
      fb_exchange_token: account.accessToken,
    });
    const res = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/oauth/access_token?${params.toString()}`);
    const data = (await res.json()) as { access_token?: string; expires_in?: number };
    if (!res.ok || !data.access_token) return null;

    return {
      accessToken: data.access_token,
      refreshToken: data.access_token,
      expiresAt: data.expires_in ? Date.now() + data.expires_in * 1000 : Date.now() + 50 * 24 * 60 * 60 * 1000,
    };
  }

  async publish(ctx: PublishContext): Promise<PublishResult> {
    const igUserId = ctx.account.externalAccountId;
    if (!igUserId) {
      throw new Error('Instagram User ID tidak ditemukan. Silakan hubungkan ulang akun Instagram.');
    }

    const overrideCaption = typeof ctx.platformOptions.caption === 'string' && ctx.platformOptions.caption.trim()
      ? ctx.platformOptions.caption.trim()
      : ctx.caption.trim();
    const fullCaption = [overrideCaption, ctx.hashtags.trim()].filter(Boolean).join('\n\n').slice(0, 2200);
    const shareToFeed = ctx.platformOptions.shareToFeed !== false;

    ctx.onProgress(10, 'Menyiapkan URL publik sementara untuk video...');
    const { publicUrl, cleanup } = await ctx.mediaHost.exposeFile(ctx.videoPath, ctx.videoFilename);

    let coverUrl: string | undefined;
    let cleanupCover: (() => Promise<void>) | undefined;
    if (ctx.thumbnailPath) {
      try {
        const exposedCover = await ctx.mediaHost.exposeFile(
          ctx.thumbnailPath,
          ctx.thumbnailFilename || 'cover.jpg',
        );
        coverUrl = exposedCover.publicUrl;
        cleanupCover = exposedCover.cleanup;
      } catch {
        // Best-effort cover upload
      }
    }

    try {
      ctx.onProgress(25, 'Membuat Reels container di Instagram...');
      const createRes = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${igUserId}/media`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          media_type: 'REELS',
          video_url: publicUrl,
          ...(coverUrl ? { cover_url: coverUrl } : {}),
          caption: fullCaption,
          share_to_feed: shareToFeed,
          access_token: ctx.account.accessToken,
        }),
      });
      const createData = (await createRes.json()) as {
        id?: string;
        error?: { message?: string };
      };

      if (!createRes.ok || !createData.id) {
        throw new Error(createData.error?.message || 'Gagal membuat Instagram Reels container');
      }

      const creationId = createData.id;

      // Poll container status
      let finished = false;
      for (let attempt = 1; attempt <= 60; attempt++) {
        await sleep(5000);
        const statusRes = await fetch(
          `https://graph.facebook.com/${GRAPH_VERSION}/${creationId}?fields=status_code,status&access_token=${encodeURIComponent(ctx.account.accessToken)}`,
        );
        const statusData = (await statusRes.json()) as {
          status_code?: string;
          status?: string;
          error?: { message?: string };
        };

        const code = statusData.status_code || 'IN_PROGRESS';
        if (code === 'FINISHED') {
          finished = true;
          break;
        }
        if (code === 'ERROR' || code === 'EXPIRED') {
          throw new Error(`Instagram processing failed (${code}): ${statusData.status || 'Cek format video MP4 H.264/AAC'}`);
        }

        const pct = Math.min(85, 30 + attempt * 2);
        ctx.onProgress(pct, `Instagram sedang memproses video (${code})...`);
      }

      if (!finished) {
        throw new Error('Timeout menunggu Instagram memproses container video');
      }

      ctx.onProgress(90, 'Mempublish Reels ke profil...');
      const publishRes = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${igUserId}/media_publish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creation_id: creationId,
          access_token: ctx.account.accessToken,
        }),
      });
      const publishData = (await publishRes.json()) as {
        id?: string;
        error?: { message?: string };
      };
      if (!publishRes.ok || !publishData.id) {
        throw new Error(publishData.error?.message || 'Gagal publish Instagram Reels');
      }

      // Fetch permalink
      let permalink: string | undefined;
      try {
        const linkRes = await fetch(
          `https://graph.facebook.com/${GRAPH_VERSION}/${publishData.id}?fields=permalink&access_token=${encodeURIComponent(ctx.account.accessToken)}`,
        );
        const linkData = (await linkRes.json()) as { permalink?: string };
        permalink = linkData.permalink;
      } catch {
        // Permalink lookup is best-effort
      }

      ctx.onProgress(100, 'Reels berhasil terpublish!');
      return {
        status: 'published',
        externalId: publishData.id,
        publishedUrl: permalink,
        stageMessage: 'Berhasil publish ke Instagram Reels',
      };
    } finally {
      await cleanup();
      if (cleanupCover) await cleanupCover();
    }
  }
}
