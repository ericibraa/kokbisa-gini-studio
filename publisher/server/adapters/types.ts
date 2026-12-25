import type { MediaHostProvider } from '../services/mediaHost.js';

export interface PlatformCapabilities {
  supportsDirectPublish: boolean;
  supportsDraftMode: boolean;
  requiresPublicUrl: boolean;
  maxCaptionLength: number;
  notes?: string;
}

export interface AccountCredentials {
  id: string;
  platformId: string;
  accountLabel: string;
  externalAccountId: string | null;
  accessToken: string;
  refreshToken: string | null;
  expiresAt: number | null;
  metadata: Record<string, unknown>;
}

export interface PublishContext {
  videoPath: string;
  videoFilename: string;
  thumbnailPath?: string;
  thumbnailFilename?: string;
  title: string;
  caption: string;
  hashtags: string;
  platformOptions: Record<string, unknown>;
  scheduledAt?: number | null;
  account: AccountCredentials;
  mediaHost: MediaHostProvider;
  onProgress: (progress: number, stageMessage: string) => void;
}

export interface PublishResult {
  status: 'published' | 'draft_sent';
  externalId?: string;
  publishedUrl?: string;
  stageMessage?: string;
}

export interface OAuthCallbackResult {
  accountLabel: string;
  externalAccountId: string;
  accessToken: string;
  refreshToken?: string | null;
  expiresAt?: number | null;
  metadata?: Record<string, unknown>;
}

export interface RefreshTokenResult {
  accessToken: string;
  refreshToken?: string | null;
  expiresAt?: number | null;
}

export interface PlatformAdapter {
  id: string;
  name: string;
  description: string;
  capabilities: PlatformCapabilities;
  isConfigured(): boolean;
  getMissingEnvVars(): string[];
  getAuthUrl(state: string, redirectUri: string): string;
  handleOAuthCallback(code: string, redirectUri: string, state?: string): Promise<OAuthCallbackResult>;
  refreshToken(account: AccountCredentials): Promise<RefreshTokenResult | null>;
  publish(ctx: PublishContext): Promise<PublishResult>;
}

export interface PlatformCatalogEntry {
  id: string;
  name: string;
  description: string;
  status: 'available' | 'coming_soon';
  notes: string;
}
