export interface LocalVideo {
  filename: string;
  path: string;
  size: number;
  modifiedAt: number;
}

export interface MediaHostStatus {
  configured: boolean;
  mode: 'r2' | 'tunnel' | 'unconfigured';
  detail: string;
}

export interface ConnectedAccount {
  id: string;
  platform_id: string;
  account_label: string;
  external_account_id: string | null;
  expires_at: number | null;
  created_at: number;
  updated_at: number;
}

export interface BuiltInPlatform {
  id: string;
  name: string;
  description: string;
  capabilities: {
    supportsDirectPublish: boolean;
    supportsDraftMode: boolean;
    requiresPublicUrl: boolean;
    maxCaptionLength: number;
    notes?: string;
  };
  configured: boolean;
  missingEnvVars: string[];
  accounts: ConnectedAccount[];
}

export interface CustomPlatform {
  id: string;
  name: string;
  type: string;
  webhook_url: string;
  created_at: number;
}

export interface CatalogEntry {
  id: string;
  name: string;
  description: string;
  status: 'available' | 'coming_soon';
  notes: string;
}

export interface PlatformsResponse {
  builtIn: BuiltInPlatform[];
  customPlatforms: CustomPlatform[];
  catalog: CatalogEntry[];
  mediaHost: MediaHostStatus;
}

export interface PublishJobItem {
  id: string;
  job_id: string;
  platform_id: string;
  account_id: string;
  platform_name: string;
  status: 'scheduled' | 'queued' | 'running' | 'published' | 'draft_sent' | 'failed' | 'cancelled';
  progress: number;
  stage_message: string | null;
  published_url: string | null;
  external_id: string | null;
  error_message: string | null;
  scheduled_at: number | null;
  updated_at: number;
}

export interface PublishJob {
  id: string;
  video_source: 'out' | 'upload';
  video_path: string;
  video_filename: string;
  title: string;
  caption: string;
  hashtags: string;
  scheduled_at: number | null;
  created_at: number;
  items: PublishJobItem[];
}

export interface ScheduledItem extends PublishJobItem {
  job_title: string;
  video_filename: string;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDate(ms: number): string {
  return new Date(ms).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
