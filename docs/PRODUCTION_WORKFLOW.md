# Production Workflow — Menambah Episode Baru

> **Mulai di [dashboard dokumentasi](README.md)**. Untuk produksi Dunia Ijal gunakan [playbook V2.3](Dunia%20Ijal/studio/PRODUCTION_PLAYBOOK.md) dan [brief](Dunia%20Ijal/studio/PRODUCTION_BRIEF.md); cek [status tayang](RELEASE_STATUS.md) sebelum mengunggah.

Semua episode hidup di dalam **1 workspace** ini (`/home/hotds-eric/Documents/Projects/kokbisa-gini-studio`) sehingga `node_modules`, `.venv`, `.env`, komponen UI, dan aset audio bersama tidak perlu diulang.

---

## Struktur Folder
- `docs/` — Roadmap konten, style guide, dan panduan ini.
- `branding/` — Avatar channel & thumbnail final per episode.
- `src/shared/` — Komponen lintas episode (`fonts.ts`, `CreamExplainerCard.tsx`, `FloatingCaptions.tsx`, `ThumbnailFrame.tsx`, `StudioBase3D.tsx`).
- `src/episodes/epXX-slug/` — Kode spesifik episode (`script.json`, `timing.json`, `data.ts`, `props3D.tsx`, `Video.tsx`, `scenes/Scene01..06.tsx`).
- `public/shared/sfx/` — BGM & SFX umum yang dipakai semua episode.
- `public/episodes/epXX-slug/` — MP3 voiceover & SFX khusus episode.
- `out/` — Hasil render video final (`epXX-slug.mp4`).

---

## Langkah Bikin Episode Baru (Contoh: `ep02-klepon`)

### 1. Siapkan Script Episode
Buat file `src/episodes/ep02-klepon/script.json` berisi daftar 6 scene (`id`, `name`, `text`, `style`, `vo_delay_frames`, `tail_padding_frames`, `transition_after_frames`).

### 2. Generate Voiceover Natural + Timestamp Kata
```bash
.venv/bin/python scripts/generate_audio.py --episode ep02-klepon
```
Script otomatis:
- Memanggil `gemini-3.8-flash-tts` (`id-id-podcaster-1`),
- Memanggil `gemini-3.5-transcribe` untuk word timestamps,
- Menormalisasi audio lewat FFmpeg ke `public/episodes/ep02-klepon/audio/scene1.mp3`..`scene6.mp3`,
- Menyimpan timing tepat ke `src/episodes/ep02-klepon/timing.json`.

### 3. Bangun Scene & Daftarkan di `src/Root.tsx`
- Import komponen bersama dari `../../shared/...`.
- Tambahkan `<Folder name="Ep02-Klepon">` di `src/Root.tsx` berisi komposisi utama + 6 scene individual + `<Still id="Ep02-Thumbnail" />`.

### 4. Lint, Inspeksi Visual Frame & Render Final
```bash
npm run lint
npx remotion compositions
```
Setelah inspeksi sample frame PNG aman (tidak ada overlap teks/tangan):
```bash
npx remotion render Ep02-Klepon out/ep02-klepon.mp4 --concurrency=8
npx remotion still Ep02-Thumbnail branding/thumbnails/ep02-klepon.png
```
*(Config WebGL `swangle` sudah terkunci di `remotion.config.ts`.)*

### 5. Preview Interaktif
```bash
npx remotion studio --no-open
```
Buka `http://localhost:3000` untuk melihat seluruh episode dan thumbnail dalam satu dashboard Studio.
