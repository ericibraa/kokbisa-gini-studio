import crypto from 'node:crypto';
import fs from 'node:fs';
import { DeleteObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

export interface ExposedMedia {
  publicUrl: string;
  cleanup: () => Promise<void>;
}

export interface MediaHostStatus {
  configured: boolean;
  mode: 'r2' | 'tunnel' | 'unconfigured';
  detail: string;
}

export interface MediaHostProvider {
  getStatus(): MediaHostStatus;
  exposeFile(localPath: string, filename: string): Promise<ExposedMedia>;
}

interface TunnelEntry {
  localPath: string;
  filename: string;
  expiresAt: number;
}

const tunnelFiles = new Map<string, TunnelEntry>();

export function getTunnelFile(token: string): TunnelEntry | null {
  const entry = tunnelFiles.get(token);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    tunnelFiles.delete(token);
    return null;
  }
  return entry;
}

function getMimeType(filename: string): string {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.mov')) return 'video/quicktime';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'video/mp4';
}

function isR2Configured(): boolean {
  return Boolean(
    process.env.R2_ACCOUNT_ID?.trim() &&
      process.env.R2_ACCESS_KEY_ID?.trim() &&
      process.env.R2_SECRET_ACCESS_KEY?.trim() &&
      process.env.R2_BUCKET_NAME?.trim() &&
      process.env.R2_PUBLIC_BASE_URL?.trim(),
  );
}

function isTunnelConfigured(): boolean {
  const url = process.env.PUBLIC_TUNNEL_URL?.trim();
  return Boolean(url && /^https?:\/\//i.test(url));
}

export const mediaHost: MediaHostProvider = {
  getStatus(): MediaHostStatus {
    const preferredMode = (process.env.MEDIA_HOST_MODE || 'tunnel').toLowerCase();

    if (preferredMode === 'r2' && isR2Configured()) {
      return {
        configured: true,
        mode: 'r2',
        detail: `Cloudflare R2 (${process.env.R2_BUCKET_NAME})`,
      };
    }

    if (preferredMode === 'tunnel' && isTunnelConfigured()) {
      return {
        configured: true,
        mode: 'tunnel',
        detail: `Local Tunnel (${process.env.PUBLIC_TUNNEL_URL})`,
      };
    }

    if (isR2Configured()) {
      return {
        configured: true,
        mode: 'r2',
        detail: `Cloudflare R2 (${process.env.R2_BUCKET_NAME})`,
      };
    }

    if (isTunnelConfigured()) {
      return {
        configured: true,
        mode: 'tunnel',
        detail: `Local Tunnel (${process.env.PUBLIC_TUNNEL_URL})`,
      };
    }

    return {
      configured: false,
      mode: 'unconfigured',
      detail: 'Set PUBLIC_TUNNEL_URL atau Cloudflare R2 di .env untuk upload Instagram Reels',
    };
  },

  async exposeFile(localPath: string, filename: string): Promise<ExposedMedia> {
    const status = this.getStatus();
    if (!status.configured) {
      throw new Error(
        'Public URL untuk video belum dikonfigurasi. Isi PUBLIC_TUNNEL_URL (cloudflared/ngrok) atau Cloudflare R2 (R2_*) di file publisher/.env.',
      );
    }

    if (status.mode === 'r2') {
      const accountId = process.env.R2_ACCOUNT_ID!.trim();
      const accessKeyId = process.env.R2_ACCESS_KEY_ID!.trim();
      const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY!.trim();
      const bucket = process.env.R2_BUCKET_NAME!.trim();
      const publicBaseUrl = process.env.R2_PUBLIC_BASE_URL!.trim().replace(/\/+$/, '');

      const client = new S3Client({
        region: 'auto',
        endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
        credentials: { accessKeyId, secretAccessKey },
      });

      const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
      const key = `temp-publish/${crypto.randomUUID()}-${safeName}`;
      const fileStream = fs.createReadStream(localPath);
      const stat = fs.statSync(localPath);

      await client.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: key,
          Body: fileStream,
          ContentLength: stat.size,
          ContentType: getMimeType(filename),
        }),
      );

      return {
        publicUrl: `${publicBaseUrl}/${key}`,
        cleanup: async () => {
          try {
            await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
          } catch (err) {
            console.warn('Failed to cleanup R2 temp object:', key, err);
          }
        },
      };
    }

    // Tunnel mode
    const token = crypto.randomBytes(24).toString('hex');
    const baseUrl = process.env.PUBLIC_TUNNEL_URL!.trim().replace(/\/+$/, '');
    tunnelFiles.set(token, {
      localPath,
      filename,
      expiresAt: Date.now() + 30 * 60 * 1000, // 30 minutes
    });

    return {
      publicUrl: `${baseUrl}/media/temp/${token}`,
      cleanup: async () => {
        tunnelFiles.delete(token);
      },
    };
  },
};
