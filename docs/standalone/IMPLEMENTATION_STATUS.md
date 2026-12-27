# Dunia Ijal · Phase 0 — Audit teknis dan baseline render

**27 Desember 2026 · `main` @ `af6597c` · Baseline terverifikasi · Lint dan tipe gagal · Menunggu review Eric**

Perubahan awal tetap utuh (checksum cocok), `src/Root.tsx` +42 baris SW02 dan 13 file SW02 belum terlacak. Hanya dokumen ini baru di luar `out/` (diabaikan Git). Source, API, canon, PRD S4, dependency dan renderer tetap. Tanpa TTS, episode penuh atau commit.

## Bukti render

`remotion compositions` berhasil, 153 entri termasuk still. [Root L1168–1175](../../src/Root.tsx#L1168) menyediakan 0–910. Sampel silent untuk perbandingan Phase 1. Ganti nama output saat mengulang (overwrite aktif).

```sh
npx --no-install remotion render S3Ep05-Scene03-SoreBersamaLole out/phase0-af6597c/baseline.mp4 --frames=0-179 --concurrency=2 --muted --is-production=false
```

| Profil | Hasil satu kali pengukuran |
|---|---|
| ThinkPad E14 Gen 6 · Ryzen 5 7535U · 12 CPU logis · RAM 19,3 GiB | Ubuntu 24.04.5 x64 · Chrome Headless Shell 158.0.8127.2 · `remotion.config.ts` L10–14, Rspack, JPEG, premount 2 dtk, swangle |
| [MP4 lokal](../../out/phase0-af6597c/baseline.mp4) · FFprobe dan dekode penuh | H.264 yuv420p · 1080×1920 · 30 fps · 180 frame · 6,000 dtk · 2.317.977 byte |
| GNU time · concurrency 2 · exit 0 | **126,73 dtk / 180 = 0,704 dtk/frame** termasuk bundling, startup dan encoding. Max RSS 819.576 KiB (800,4 MiB), tanpa penjumlahan seluruh proses Chrome. |

**Frame lokal** · [000](../../out/phase0-af6597c/f000.png) Lole dan gelas terbaca · [145](../../out/phase0-af6597c/f145.png) telinga terpotong di kiri · [146](../../out/phase0-af6597c/f146.png) kamera ke Ijal, label Lole masih tampil · [179](../../out/phase0-af6597c/f179.png) label Ijal dan jambul utuh. Cut 4 frame sebelum giliran Ijal (`timing.json` L5675). Kedua aktor duduk, kontak kaki belum teruji.

## Audit dan risiko regresi

- **Versi** · Node 24.21.0, npm 11.19.0. Dependency langsung cocok dengan lock npm v3 dan instalasi. Remotion 4.0.548, React 19.3.1, Three 0.178.0, Fiber 9.2.0, @types/three 0.170.0, ESLint 10.15.0, TS 5.9.3.
- **Pemeriksaan** · `npm run lint` berhenti di ESLint (exit 1), 12 impor tak terpakai di Root L3–10, 173–174, 250, 255. `node_modules/.bin/tsc --noEmit --pretty false` terpisah (exit 2), 24 diagnostik. Sebelas terkait impor tadi (TS6133/6192), 12 TS5097 di `publisher/src`, satu TS2322 di `WeekendHighlightBanner.tsx` L194 (`smirk` di luar `MouthPreset`).
- **Kamera dan cahaya** · `src/index.ts` → Root → [Scene03](../../src/episodes/s3-ep05-posisi-berbalik/scenes/Scene03SoreBersamaLole.tsx#L39) L39–173 → `src/shared/three/StudioBase3D.tsx` L24–159, 282–364. ThreeCanvas, AA, soft shadows, ACES 1,08. CameraRig (posisi, target, FOV, roll) dan CinematicCameraRig (frame lokal, clamp, easing, drift, shake). Sunset memakai 7 lampu (5 rig + ambient scene + lampu jalan), satu directional shadow 1024².
- **Aset** · Desk, meeting, bedroom dan parking tersedia. `sets/OfficeExteriorStreetSet3D.tsx` L18, 249–665 mengekspor skuter (ParkingLotSet3D L277–304). Bangku inline tersembunyi saat parkir aktif. Hitungan statis set tanpa aktor, 62 mesh (21 RoundedBox), 54 Standard + 8 Basic, 27 caster. Lima tekstur termasuk dua langit saat mount. Geometri RoundedBox dan CanvasTexture memakai memo dan dispose (StudioBase L396–468).
- **Regresi** · KAR/S1, S2, S3, S2 Weekend dan SW02 berbagi CinematicCameraRig. Perubahan default mengancam framing, warna dan kontak properti lintas versi rig. OfficeExtra terbatas pada idle/tepuk tangan (`OfficeCharacters3D.tsx` L1653–1672). S4 belum terdaftar. Hanya sampel S3 diuji visual.

## Usulan Phase 1 setelah persetujuan

1. Pisahkan data shot dari timing dialog secara opt-in di atas rig lama (Scene03 L54–117). Periksa margin wajah, eye-line dan subtitle di kedua sisi cut.
2. Uji wide → tracking → two-shot → CU silent 6 detik, Ijal/Lole `season3Quality`. Reuse fase langkah, kecepatan dan `sitProgress` dari `reels-ijal-qna/Video.tsx` L503–509, 665–705. Cek sliding dan kontak bangku (`ClayCharacterPrimitives.tsx` L446–487).
3. Bandingkan render identik dan diagnostik awal. Profilkan draw call, shadow dan kurva wajah. Array baru alis/kacamata di `IjalCharacter3D.tsx` L1380–1393, 1491–1494 memicu hitung ulang memo `ClaySculptHelpers.tsx` L161–164. Biaya masing-masing belum terukur.
