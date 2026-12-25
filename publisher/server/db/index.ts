import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'publisher.db');

fs.mkdirSync(DATA_DIR, { recursive: true });

export const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS accounts (
    id TEXT PRIMARY KEY,
    platform_id TEXT NOT NULL,
    account_label TEXT NOT NULL,
    external_account_id TEXT,
    access_token_enc TEXT,
    refresh_token_enc TEXT,
    expires_at INTEGER,
    metadata_json TEXT,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS custom_platforms (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    webhook_url TEXT NOT NULL,
    auth_header TEXT,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS publish_jobs (
    id TEXT PRIMARY KEY,
    video_source TEXT NOT NULL,
    video_path TEXT NOT NULL,
    video_filename TEXT NOT NULL,
    title TEXT NOT NULL,
    caption TEXT NOT NULL,
    hashtags TEXT NOT NULL,
    options_json TEXT,
    scheduled_at INTEGER,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS publish_job_items (
    id TEXT PRIMARY KEY,
    job_id TEXT NOT NULL,
    platform_id TEXT NOT NULL,
    account_id TEXT NOT NULL,
    platform_name TEXT NOT NULL,
    status TEXT NOT NULL,
    progress INTEGER DEFAULT 0,
    stage_message TEXT,
    published_url TEXT,
    external_id TEXT,
    error_message TEXT,
    scheduled_at INTEGER,
    updated_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS oauth_states (
    state TEXT PRIMARY KEY,
    platform_id TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );
`);

function ensureColumn(table: string, column: string, definition: string) {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all() as Array<{ name: string }>;
  if (!cols.some((c) => c.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

ensureColumn('publish_jobs', 'scheduled_at', 'INTEGER');
ensureColumn('publish_job_items', 'scheduled_at', 'INTEGER');
db.exec('CREATE INDEX IF NOT EXISTS idx_job_items_scheduled ON publish_job_items(status, scheduled_at)');

export interface AccountRow {
  id: string;
  platform_id: string;
  account_label: string;
  external_account_id: string | null;
  access_token_enc: string | null;
  refresh_token_enc: string | null;
  expires_at: number | null;
  metadata_json: string | null;
  created_at: number;
  updated_at: number;
}

export interface CustomPlatformRow {
  id: string;
  name: string;
  type: string;
  webhook_url: string;
  auth_header: string | null;
  created_at: number;
}

export interface PublishJobRow {
  id: string;
  video_source: string;
  video_path: string;
  video_filename: string;
  title: string;
  caption: string;
  hashtags: string;
  options_json: string | null;
  scheduled_at: number | null;
  created_at: number;
}

export interface PublishJobItemRow {
  id: string;
  job_id: string;
  platform_id: string;
  account_id: string;
  platform_name: string;
  status: string;
  progress: number;
  stage_message: string | null;
  published_url: string | null;
  external_id: string | null;
  error_message: string | null;
  scheduled_at: number | null;
  updated_at: number;
}
