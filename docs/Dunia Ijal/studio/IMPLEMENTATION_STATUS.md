# Dunia Ijal · Phase 0 — Audit teknis dan baseline render

**27 Desember 2026 · `main` @ `af6597c` · Baseline terverifikasi · Lint dan tipe gagal · Menunggu review Eric**

Perubahan awal tetap utuh (checksum cocok), `src/Root.tsx` +42 baris SW02 dan 13 file SW02 belum terlacak. Hanya dokumen ini baru di luar `out/` (diabaikan Git). Source, API, canon, PRD S4, dependency dan renderer tetap. Tanpa TTS, episode penuh atau commit.

## Bukti render

`remotion compositions` berhasil, 153 entri termasuk still. [Root L1168–1175](../../../src/Root.tsx#L1168) menyediakan 0–910. Sampel silent untuk perbandingan Phase 1. Ganti nama output saat mengulang (overwrite aktif).

```sh
npx --no-install remotion render S3Ep05-Scene03-SoreBersamaLole out/phase0-af6597c/baseline.mp4 --frames=0-179 --concurrency=2 --muted --is-production=false
```

| Profil | Hasil satu kali pengukuran |
|---|---|
| ThinkPad E14 Gen 6 · Ryzen 5 7535U · 12 CPU logis · RAM 19,3 GiB | Ubuntu 24.04.5 x64 · Chrome Headless Shell 158.0.8127.2 · `remotion.config.ts` L10–14, Rspack, JPEG, premount 2 dtk, swangle |
| [MP4 lokal](../../../out/phase0-af6597c/baseline.mp4) · FFprobe dan dekode penuh | H.264 yuv420p · 1080×1920 · 30 fps · 180 frame · 6,000 dtk · 2.317.977 byte |
| GNU time · concurrency 2 · exit 0 | **126,73 dtk / 180 = 0,704 dtk/frame** termasuk bundling, startup dan encoding. Max RSS 819.576 KiB (800,4 MiB), tanpa penjumlahan seluruh proses Chrome. |

**Frame lokal** · [000](../../../out/phase0-af6597c/f000.png) Lole dan gelas terbaca · [145](../../../out/phase0-af6597c/f145.png) telinga terpotong di kiri · [146](../../../out/phase0-af6597c/f146.png) kamera ke Ijal, label Lole masih tampil · [179](../../../out/phase0-af6597c/f179.png) label Ijal dan jambul utuh. Cut 4 frame sebelum giliran Ijal (`timing.json` L5675). Kedua aktor duduk, kontak kaki belum teruji.

## Audit dan risiko regresi

- **Versi** · Node 24.21.0, npm 11.19.0. Dependency langsung cocok dengan lock npm v3 dan instalasi. Remotion 4.0.548, React 19.3.1, Three 0.178.0, Fiber 9.2.0, @types/three 0.170.0, ESLint 10.15.0, TS 5.9.3.
- **Pemeriksaan** · `npm run lint` berhenti di ESLint (exit 1), 12 impor tak terpakai di Root L3–10, 173–174, 250, 255. `node_modules/.bin/tsc --noEmit --pretty false` terpisah (exit 2), 24 diagnostik. Sebelas terkait impor tadi (TS6133/6192), 12 TS5097 di `publisher/src`, satu TS2322 di `WeekendHighlightBanner.tsx` L194 (`smirk` di luar `MouthPreset`).
- **Kamera dan cahaya** · `src/index.ts` → Root → [Scene03](../../../src/episodes/s3-ep05-posisi-berbalik/scenes/Scene03SoreBersamaLole.tsx#L39) L39–173 → `src/shared/three/StudioBase3D.tsx` L24–159, 282–364. ThreeCanvas, AA, soft shadows, ACES 1,08. CameraRig (posisi, target, FOV, roll) dan CinematicCameraRig (frame lokal, clamp, easing, drift, shake). Sunset memakai 7 lampu (5 rig + ambient scene + lampu jalan), satu directional shadow 1024².
- **Aset** · Desk, meeting, bedroom dan parking tersedia. `sets/OfficeExteriorStreetSet3D.tsx` L18, 249–665 mengekspor skuter (ParkingLotSet3D L277–304). Bangku inline tersembunyi saat parkir aktif. Hitungan statis set tanpa aktor, 62 mesh (21 RoundedBox), 54 Standard + 8 Basic, 27 caster. Lima tekstur termasuk dua langit saat mount. Geometri RoundedBox dan CanvasTexture memakai memo dan dispose (StudioBase L396–468).
- **Regresi** · KAR/S1, S2, S3, S2 Weekend dan SW02 berbagi CinematicCameraRig. Perubahan default mengancam framing, warna dan kontak properti lintas versi rig. OfficeExtra terbatas pada idle/tepuk tangan (`OfficeCharacters3D.tsx` L1653–1672). S4 belum terdaftar. Hanya sampel S3 diuji visual.

## Usulan Phase 1 setelah persetujuan

1. Pisahkan data shot dari timing dialog secara opt-in di atas rig lama (Scene03 L54–117). Periksa margin wajah, eye-line dan subtitle di kedua sisi cut.
2. Uji wide → tracking → two-shot → CU silent 6 detik, Ijal/Lole `season3Quality`. Reuse fase langkah, kecepatan dan `sitProgress` dari `reels-ijal-qna/Video.tsx` L503–509, 665–705. Cek sliding dan kontak bangku (`ClayCharacterPrimitives.tsx` L446–487).
3. Bandingkan render identik dan diagnostik awal. Profilkan draw call, shadow dan kurva wajah. Array baru alis/kacamata di `IjalCharacter3D.tsx` L1380–1393, 1491–1494 memicu hitung ulang memo `ClaySculptHelpers.tsx` L161–164. Biaya masing-masing belum terukur.

## Phase 0.5 — Technical cleanup

**27 Desember 2026 · `fix/studio-baseline-phase-0-5` dari `afb1dfa` · Gate lulus · Menunggu review Eric**

Working tree bersih saat audit ulang di `main`. Cleanup menghapus 12 binding impor di `src/Root.tsx`, menambahkan `publisher` ke `exclude` di `tsconfig.json` studio, dan mengganti `smirk` dengan `neutral` di `WeekendHighlightBanner.tsx`. Kedua nilai memakai cabang geometri mulut yang sama pada banner. Pemeriksaan Publisher tetap memakai konfigurasi client dan server miliknya.

| Pemeriksaan | Sebelum | Sesudah |
|---|---|---|
| `node_modules/.bin/eslint src` | Exit 1, 12 `@typescript-eslint/no-unused-vars` | Exit 0, nol error |
| `node_modules/.bin/tsc --noEmit --pretty false` | Exit 2, 24 diagnostik | Exit 0, nol error |
| `npm --prefix publisher run typecheck` | Exit 0, client dan server | Exit 0, client dan server |
| `npm run lint` | Baseline diperiksa terpisah di atas | Exit 0, ESLint dan TSC |
| `tsc --listFilesOnly` | 247 file studio, 21 file Publisher | 247 file studio yang sama, 0 file Publisher di pemeriksaan studio |
| `npx --no-install remotion compositions` | 153 entri termasuk still | 153 entri identik dalam ID, urutan, dimensi, fps dan durasi |

Diagnostik awal yang terselesaikan:

- `src/Root.tsx` · ESLint melaporkan masing-masing binding sebagai “is defined but never used”. TS6133 melaporkan 10 binding sebagai “is declared but its value is never read”. TS6192 melaporkan satu deklarasi impor dengan dua binding sebagai “All imports in import declaration are unused.”
- `publisher/src` · 12 TS5097 pada impor berakhiran `.ts` atau `.tsx` karena pemeriksaan studio memakai konfigurasi tanpa `allowImportingTsExtensions`. Pemeriksaan mandiri Publisher lulus sebelum pemisahan.
- `src/shared/three/WeekendHighlightBanner.tsx` · TS2322, “Type '"smirk"' is not assignable to type 'MouthPreset | undefined'.”

**Bukti visual.** Still `Brand-Weekend-Highlight-Banner` frame 0, PNG 1080×1920, menghasilkan **0 piksel berbeda** dan SHA-256 identik. Render ulang sesudah pendataan komposisi mengatasi konflik cache Rspack saat kedua perintah berjalan bersamaan. [Sebelum](../../../out/phase0-5-C09LEmQL/banner-before.png) · [Sesudah](../../../out/phase0-5-C09LEmQL/banner-after.png).

**Handoff.** Studio dan Publisher siap menjadi baseline Phase 1 setelah review. Patch tersedia di branch cleanup untuk ditinjau sebelum commit.

## Phase 1 — Camera & Character Motion Foundation

**27 Desember 2026 · `feat/ijal-universe-foundation` · Preview terverifikasi, menunggu review Eric**

Branch aktif dan `main` sama-sama di `5fb55ef` (cleanup Phase 0.5), working tree awal bersih. [Video silent 7 detik](../../../out/phase1-x6lIMYj2/meeting.mp4) · [15 frame dari MP4](../../../out/phase1-x6lIMYj2/frames.jpg) · [Frame berhenti](../../../out/phase1-x6lIMYj2/frames/096.png) · [Sapaan Lole](../../../out/phase1-x6lIMYj2/frames/140.png) · [Respons Ijal](../../../out/phase1-x6lIMYj2/frames/181.png).

### Perubahan

- `src/Root.tsx` menambahkan `Shared/Universe-Meeting-Preview`. Tiga file baru berada di `src/shared/three/universe/`.
- `ShotCamera.tsx` memilih `CameraRig` untuk shot tetap dan `CinematicCameraRig` untuk interpolasi. Urutkan `Shot` menurut frame lokal `start`. Cut berikutnya mengakhiri shot satu frame sebelumnya. Target bisa mengikuti posisi aktor atau properti. Offset `from` dan `to` memakai sumbu dunia relatif terhadap target. Preset wide, medium, twoShot, tracking, ots, closeUp menyediakan FOV vertikal awal. Push-in mendekatkan kamera ke target dengan FOV tetap.
- `blocking.ts` menyediakan `walkToStop` dan `progress`. Jarak menggerakkan fase langkah, kecepatan ayun dan perlambatan. Koreksi tinggi mengikuti dimensi sol dan penurunan pinggul Ijal S3.
- `MeetingPreview.tsx` memakai OfficeExteriorStreetSet senja dan dua rig `season3Quality`. Wide 0–35 → tracking 36–73 → two-shot 74–116 (berhenti di 96) → OTS 117–159 saat Lole mengangkat kopi → close-up dengan push-in 160–209 ketika Ijal tersenyum, mengangguk dan mengangkat tangan. Lole duduk sepanjang adegan dengan `sitProgress={1}`.

### Verifikasi dan baseline gerak

- `npm run lint` (ESLint dan TSC) lulus sebelum dan sesudah. Daftar Remotion 153 → 154 entri. Seluruh ID lama, urutan, fps, dimensi dan durasi cocok.
- Render lokal ThinkPad E14 Gen 6, Ryzen 5 7535U, swangle, JPEG, concurrency 2. **141,97 detik** termasuk startup, bundle dan encoding, **0,676 detik/frame**. GNU time max RSS 824,6 MiB per proses. FFprobe dan dekode penuh mengonfirmasi H.264 yuv420p, 1080×1920, 30 fps, 210 frame, 7 detik, tanpa audio. Satu pengukuran khusus preview ini.

```sh
npx --no-install remotion render Universe-Meeting-Preview out/meeting-repeat.mp4 --frames=0-209 --concurrency=2 --muted --is-production=false
```

- Uji lokal 210 frame menghasilkan data pose dan kamera identik saat urutan akses berubah. Batas cut, target kosong, FOV invalid, lintasan nol dan posisi akhir lulus. Pada 15 sampel termasuk kedua sisi tiap cut, wajah utama, telinga dan jambul terbaca. Ijal tetap di kiri Lole saat keduanya terlihat bersama. OTS sengaja memotong Ijal di foreground. Gelas tetap di tangan kiri Lole. Tidak terlihat benturan dengan bangku atau antartokoh.
- **Batas pengujian.** Model geometri sol Ijal memberi selisih vertikal maksimum 0,00008 unit dari tanah dan perpindahan horizontal pusat sol penopang hingga 0,012 unit antar-frame pada kaki yang sama. Sisa geser kecil masih mungkin saat berputar. Kalibrasi berlaku untuk Ijal S3 skala 1 di trotoar datar. Pemeriksaan safe zone memakai proyeksi kepala dan inspeksi visual. Overlay platform, subtitle aktual dan transisi duduk belum diuji.

**Handoff.** Tinjau tempo langkah dan arah tatapan saat sapaan di MP4. Phase 1 berhenti di review ini.

## Phase 2 — Modular Environment Foundation

**27 Desember 2026 · `feat/ijal-universe-foundation` · Basis bersih `67b81bf` (Phase 1 disetujui) · Preview statis terverifikasi, menunggu review**

[Tiga shot ruko pagi](../../../out/phase2-mPjxhPvK/triptych.jpg) · [Sembilan frame uji](../../../out/phase2-mPjxhPvK/final.jpg) · [Fasad rumah senja](../../../out/phase2-mPjxhPvK/home.jpg). Bukti lokal tersimpan di `out/` yang diabaikan Git.

### Aset dan kontrak

- [NeighborhoodStreetSet3D.tsx](../../../src/shared/three/sets/NeighborhoodStreetSet3D.tsx) menyusun satu sudut jalan dengan marka, trotoar, kerb, drainase, fasad, bangku, lampu, papan nama, pot, pohon dan `ClayMotorScooter3D` lama. Modul memakai `useStreetKit` untuk berbagi geometri dan material matte per mount. Tekstur kanvas untuk kaca, papan, langit dan bayangan kontak memakai `useCanvasTexture`. Kit melepas resource saat diganti atau dilepas.
- [neighborhood.ts](../../../src/shared/three/sets/neighborhood.ts) mengekspor `StreetProps`. Pilih `preset` (`shopfront` atau `residential`) atau berikan `layout` lengkap sebagai pengganti. `Placement` memakai `position` XYZ dan `yaw` radian, trotoar y=0, fasad menghadap +Z. Opsi lain mencakup `palette`, `material` (roughness dan bumpScale), `lighting` (morning_bright atau sunset_orange), `density` (full atau sparse untuk pot tambahan), `seed` untuk dedaunan, `showScooter`, `shopName` dan `streetName`. Toko Pagi dan Jl. Melati adalah label contoh.
- `streetAnchors(layout)` menyediakan `standing`, `seat`, `walk`, `benchApproach`, `doorway`, `scooter` dan `cameras`. Posisi duduk dan pendekatan mengikuti transform bangku. [StreetPreview.tsx](../../../src/shared/three/universe/StreetPreview.tsx) memakai Ijal dan Lole S3 skala 1 serta `ShotCamera` Phase 1. [Root.tsx](../../../src/Root.tsx) mendaftarkan satu komposisi silent `Universe-Street-Preview` (120 frame, 30 fps). [Wide 0–39](../../../out/phase2-mPjxhPvK/final/element-000.png) → [two-shot 40–79](../../../out/phase2-mPjxhPvK/final/element-040.png) → [close-up 80–119](../../../out/phase2-mPjxhPvK/final/element-080.png).

### Pengujian dan benchmark

- `npm run lint` (ESLint dan TSC) lulus sebelum dan sesudah. Daftar Remotion 154 → 155 entri. Semua ID, urutan relatif, fps, dimensi dan durasi lama cocok.
- ThinkPad E14 Gen 6, Ryzen 5 7535U, swangle, 1080×1920, PNG headless, concurrency 2. Sembilan frame ruko pagi, seed 17, selesai dalam **10,87 detik** termasuk startup dan bundling (1,21 detik/sampel, GNU time max RSS 619,7 MiB). Kontrol `Universe-Meeting-Preview` Phase 1 dengan opsi dan indeks identik memerlukan 10,88 detik. Satu pengukuran per komposisi mencakup shot dan pose yang berbeda. Angka ini tidak mengisolasi biaya set.

```sh
npx --no-install remotion render Universe-Street-Preview out/street-repeat --frames=0,20,39,40,60,79,80,100,119 --concurrency=2 --image-format=png --muted --is-production=false
```

- PNG 0, 40 dan 80 identik byte demi byte pada render ulang. Fasad rumah diuji pada tiga frame yang sama dengan skala 0,5 (540×960), senja, sparse, seed 29. Inspeksi memperlihatkan wajah dan jambul utuh, kaca kontras dengan rambut, bangku dan gelas terbaca, tanpa tabrakan yang terlihat. Pada close-up rumah, setang motor tampak dekat siluet Ijal di latar.
- Tinggi pintu 2,22 dan permukaan bangku 0,478 unit. Perhitungan sol S3 memberi selisih tanah Ijal ≈0 dan Lole 0,00024 unit. Jarak pusat aktor 1,107 unit. Garis jalan kaki z=1,02 menyisakan sekitar 0,47 unit atau lebih ke batas geometris sederhana bangku, pot pohon, skuter dan tepi trotoar. Ini pemeriksaan statis. Pergerakan, tabrakan sepanjang langkah dan framing dinamis menunggu review Phase 2.

## Phase 3 — Walkable Street Pilot

**27 Desember 2026 · `feat/ijal-universe-foundation` · Basis bersih `1cd81b1` (Phase 2 disetujui)**

[Halte pagi](../../../out/phase3-g7H0n8pE/halte-pagi.mp4) · [Ruko sore](../../../out/phase3-g7H0n8pE/ruko-sore.mp4) · [Contact sheet kedua preset](../../../out/phase3-g7H0n8pE/contact-sheet.jpg). Artefak lokal di `out/`.

### Kontrak dan staging

- [Root.tsx](../../../src/Root.tsx) mendaftarkan satu komposisi `Universe-Street-Pilot`. [StreetPilot.tsx](../../../src/shared/three/universe/StreetPilot.tsx) menerima `preset` bernilai `halte-pagi` (default) atau `ruko-sore`. Halte memakai fasad rumah, bangku lama dan papan bus baru. Ruko memakai fasad toko, cahaya senja dan skuter yang diparkir di belakang jalur. Keduanya memakai tapak, anchor aktor, rig S3 dan kamera yang sama.
- [pilotMotion.ts](../../../src/shared/three/universe/pilotMotion.ts) mengikuti trotoar dari `walk[0]` lalu membelok lewat dua busur bersambung ke `standing.position`. Ijal mengalihkan pandangan ke Lole, mengerem, berhenti di frame 108 lalu tersenyum, mengangguk dan melambaikan tangan. Lole membalas dengan mengangkat kopi. [blocking.ts](../../../src/shared/three/universe/blocking.ts) menerima opsi `minimumSteps` agar pilot dapat memakai 12 langkah pendek.
- Wide 0–39 memperlihatkan kedua tokoh sejak awal. Tracking 40–81 mengikuti langkah. Two-shot 82–119 menangkap pertemuan. Close-up 120–158 menampilkan sapaan Ijal. OTS 159–209 menahan reaksi Lole. Sampel headless diperiksa sebelum render MP4 pada frame awal, kedua sisi empat cut, pengereman, sapaan dan akhir.

### Pemeriksaan

- `npm run lint` (ESLint dan TypeScript) lulus sebelum dan sesudah. Daftar Remotion 155 → 156 entri. Seluruh ID, urutan relatif, fps, dimensi dan durasi lama cocok. Keluaran `walkToStop` Phase 1 sama dengan versi `1cd81b1` pada 210 frame.
- Uji 210 frame menghasilkan data kamera dan pose identik antar-preset dan saat dicari ulang dalam urutan berbeda. Posisi akhir bertahan dari frame 108. Jarak terkecil pusat aktor 1,107 unit. Model sol S3 menunjukkan selisih vertikal kaki penopang ≤0,00008 unit terhadap tanah. Perpindahan maksimum pusat sol antar-frame pada kaki penopang yang sama turun dari 0,0340 (uji 10 langkah) ke 0,0074 unit (12 langkah).
- **Batas uji** · Kontak kaki memakai model geometri sol, sedangkan jarak prop memakai batas sederhana dan inspeksi visual. Sedikit geser saat berbelok masih mungkin. Framing diperiksa pada gambar 9:16 tanpa overlay platform atau subtitle aktual.

### Baseline pilot

ThinkPad E14 Gen 6, Ryzen 5 7535U, swangle, JPEG, concurrency 2. Dua render berurutan dengan setting identik, satu pengukuran per preset. GNU time mencakup bundling, startup dan encoding. Max RSS merupakan puncak per proses.

| Preset | Total | Detik/frame | Max RSS |
|---|---:|---:|---:|
| `halte-pagi` | 139,57 dtk | 0,665 | 811,1 MiB |
| `ruko-sore` | 141,86 dtk | 0,676 | 822,9 MiB |

```sh
npx --no-install remotion render Universe-Street-Pilot out/halte-repeat.mp4 --frames=0-209 --concurrency=2 --muted --is-production=false --props='{"preset":"halte-pagi"}'
npx --no-install remotion render Universe-Street-Pilot out/ruko-repeat.mp4 --frames=0-209 --concurrency=2 --muted --is-production=false --props='{"preset":"ruko-sore"}'
```

FFprobe dan dekode penuh mengonfirmasi dua MP4 H.264 yuv420p, 1080×1920, 30 fps, 210 frame per video, 7 detik, tanpa audio. [Pemeriksaan cut dan frame akhir](../../../out/phase3-g7H0n8pE/cuts.jpg) menunjukkan arah layar konsisten dan wajah pemeran utama terbaca. Papan HALTE terbaca di two-shot dan OTS. Setang skuter melintas di latar tracking dan berada di luar close-up. OTS sengaja memotong sebagian kepala Ijal di foreground.

**Handoff.** Kedua pilot siap direview Eric untuk tempo langkah, sapaan dan keterbacaan lokasi sebelum keputusan Phase 4.

## Phase 3.5 — Location Identity & Art Direction

**Checkpoint 1 · 27 Desember 2026 · `feat/ijal-universe-foundation` dari `bbf755e`**

Working tree awal bersih. Arah desain dipilih berdasarkan siluet dan fungsi ruang. Halte berupa shelter terbuka dengan akses naik bus. Ruko berupa toko roti bertingkat dengan etalase. Rumah memakai halaman berpagar dan teras beratap pelana. Nama dan fungsi toko adalah contoh visual. Tahap ini mencakup still untuk review desain. Dua render pilot gerak menunggu persetujuan atau kuota berikutnya.

Rencana file meliputi `src/shared/three/sets/locations/`, `src/shared/three/universe/LocationPreview.tsx`, registrasi di `src/Root.tsx` dan catatan ini. Tersisa pemodelan, pengecekan sembilan sudut, iterasi, lint, typecheck dan benchmark still.

**Checkpoint 2** · Model awal `Clay.tsx`, `TransitShelter.tsx` dan `Bakery.tsx` sudah ada di `src/shared/three/sets/locations/`. Shelter memakai kanopi lengkung, bangku, peta rute dan akses tepi jalan. Ruko memakai balkon, etalase bertingkat, produk roti, keranjang dan kanopi bergelombang. Tersisa rumah, komposisi review, validasi visual dan teknis.

**Checkpoint 3** · Rumah di `Courtyard.tsx`, pemilih set di `LocationSet.tsx`, `LocationPreview.tsx` dan registrasi `Universe-Location-Review` di `src/Root.tsx` sudah tersedia. [Sembilan still awal](../../../out/phase35-gMAsMOeB/draft.jpg) berhasil dirender pada skala 0,4. Temuan awal meliputi tiang yang segaris dengan kepala Lole dan close-up produk yang belum menampilkan pemeran di ruko. Tersisa iterasi, uji tanpa nama, still final dan pemeriksaan teknis.

**Checkpoint 4** · [Iterasi kedua](../../../out/phase35-gMAsMOeB/study.jpg) memperlihatkan ikon bus dan deretan bangunan di balik kaca halte, area masuk ruko lebih lapang, close-up Ijal di depan etalase, serta tambahan atap teras rumah. Render sembilan PNG skala 0,4 memerlukan 13,41 detik setelah percobaan pertama 13,04 detik. Typecheck pertama menandai empat default import React yang tak terpakai. Import tersebut sudah dihapus. Sudut kamera dan posisi elemen vertikal disesuaikan lagi untuk mengurangi garis yang berimpit dengan rambut dan potongan kacamata di tepi frame. Tersisa verifikasi final dan handoff.

### Checkpoint 5 · Siap untuk review visual

[Lembar sembilan still](../../../out/phase35-gMAsMOeB/contact.jpg) · [Tiga wide tanpa penanda](../../../out/phase35-gMAsMOeB/no-signs.jpg) · [PNG asli](../../../out/phase35-gMAsMOeB/review/)

| Lokasi dan still | Frame wide / medium / close-up | Ciri ruang dan hasil pemeriksaan |
| --- | --- | --- |
| [Halte](../../../out/phase35-gMAsMOeB/halte.jpg) | 0 / 30 / 60 | Kanopi lengkung bertumpu di belakang, panel kaca, bangku memanjang, lampu di bawah atap, jalur pemandu, ramp dan marka area naik bus. Lole terlihat utuh dalam two-shot. Pada close-up, kacamata Ijal sudah keluar dari tepi kiri. |
| [Ruko](../../../out/phase35-gMAsMOeB/ruko.jpg) | 90 / 120 / 150 | Ruko dua lantai dengan balkon, kanopi kain, etalase berlampu, rak kue dan keranjang roti. Pot digeser ke samping agar ada akses menuju pintu dari kanan bangku. Close-up menempatkan Ijal di depan produk saat sore. Nama “Roti Sore” sementara untuk review. |
| [Rumah](../../../out/phase35-gMAsMOeB/rumah.jpg) | 180 / 210 / 240 | Atap pelana bergenteng, halaman berpagar, kotak surat, jalur ke teras bertangga, tanaman gantung, sandal dan paket. Ijal berdiri di antara pagar dan teras. Siluet kepala dan cangkir terlihat jelas. |

**Pemeriksaan visual.** Dengan `showName=false`, ikon bus, peta rute dan papan nama toko hilang. Bentuk ruang tunggu yang terbuka ke arah jalan, deretan produk di fasad komersial dan halaman privat tetap bisa dibedakan pada wide. Pemeriksaan manual still 9:16 tidak memperlihatkan properti menembus tubuh, kepala terpotong atau kaki melayang pada sudut yang menampilkan telapak. Satu garis rangka kaca masih berada di belakang rambut Lole pada wide. Belum ada uji pengenalan oleh penonton atau pemeriksaan tabrakan sepanjang gerak.

**File dan kontrak**
- `src/shared/three/sets/locations/LocationSet.tsx` menerima `location: "halte" | "ruko" | "rumah"` dan `showName?: boolean` (default true). Set menyertakan pencahayaan dan latar. Kamera serta karakter dipasang oleh komposisi.
- `Clay.tsx` di direktori yang sama menyediakan geometri bersama, cache material per warna, kaca, pohon, tanaman dan latar. `TransitShelter.tsx`, `Bakery.tsx` dan `Courtyard.tsx` memodelkan tiga tata ruang terpisah. Halte dan ruko memakai jalan dan bangku lama dengan transform bangku dari `streetLayouts.shopfront`.
- `src/shared/three/universe/LocationPreview.tsx` memakai `ShotCamera`, rig `season3Quality` dan posisi akhir `pilotAnchors` pada halte dan ruko. `src/Root.tsx` menambahkan satu registrasi `Shared / Universe-Location-Review`, 270 frame, 30 fps, 1080×1920. Tiap sudut menempati 30 frame. Tidak ada audio.
- Catatan dan handoff ada di `docs/Dunia Ijal/studio/IMPLEMENTATION_STATUS.md`. Artefak lokal di `out/phase35-gMAsMOeB/` diabaikan Git.

**Benchmark still headless** · Durasi dinding per perintah dari GNU time termasuk bundling dan startup Remotion. Masing-masing satu pengukuran, concurrency 2, PNG, skala 1, 1080×1920. Hasil ini hanya berlaku untuk sampel still.

| Input | Frame | Durasi | Max RSS GNU time |
| --- | --- | --- | --- |
| `showName=true` | 0,30,60,90,120,150,180,210,240 | 13,57 detik | 653396 KiB |
| `showName=false` | 0,90,180 | 7,70 detik | 639628 KiB |

Untuk mengulang dari root proyek gunakan direktori output baru.

```bash
P=$(mktemp -d out/phase35-XXXXXXXX)
npx --no-install remotion render Universe-Location-Review "$P/review" --frames=0,30,60,90,120,150,180,210,240 --scale=1 --image-format=png --concurrency=2 --is-production=false --muted --props='{"showName":true}'
npx --no-install remotion render Universe-Location-Review "$P/anonymous" --frames=0,90,180 --scale=1 --image-format=png --concurrency=2 --is-production=false --muted --props='{"showName":false}'
```

**Validasi teknis.** `npm run lint` menjalankan `eslint src && tsc`, exit 0 tanpa error. `git diff --check` bersih. Semua 12 PNG final terverifikasi berukuran 1080×1920. Perbandingan daftar Remotion sebelum dan sesudah menunjukkan 156 entri lama tetap identik dalam urutan, ID, fps, dimensi dan durasi. Total kini 157. Source episode, S4, SW02, pilot Phase 3, kamera, rig, renderer global dan dependency tetap utuh. Episode lama tidak dirender ulang.

**Titik berhenti.** Menunggu review desain. Setelah persetujuan atau kuota berikutnya, pasang set halte dan ruko pada dua uji gerak dengan blocking dan kamera Phase 3. Periksa jalur masuk, kontak kaki, collision, keterbacaan saat tracking dan cut, lalu render serta ukur kedua pilot. Belum ada video pilot baru, publikasi maupun pekerjaan Phase 4.

## Phase 3.5 — Motion Integration

**Checkpoint integrasi.** Art direction disetujui. Mulai dari branch bersih `feat/ijal-universe-foundation` di `bc0e1e7`. `Universe-Location-Pilot` memakai `LocationSet` untuk kedua preset dan memiliki 210 frame. Staging kaki dan blocking Phase 3 dipakai kembali lewat `pilotMotion.ts`. `PilotPerformers.tsx` menampung koreografi yang dipakai bersama. `StreetPilot.tsx` memanggilnya dengan perilaku Phase 3, sedangkan pilot lokasi baru memilih putaran saat memperlambat dan tatapan lebih langsung ke Lole. Kamera dan environment referensi Phase 3 tetap tersedia di `Universe-Street-Pilot`.

**Checkpoint sampel.** Uji awal mengambil 0, 24, 39/40, 62, 81/82, 107/108, 119/120, 138, 158/159, 179 dan 209 untuk masing-masing preset. Revisi memberi ruang di tepi kiri wide halte, menyesuaikan sudut dan tinggi kamera ruko serta memakai close-up Lole pada frame 159 agar potongan kacamata Ijal tidak masuk di tepi. Uji ulang frame 0, 39, 107/108, 138, 159, 179 dan 209 selesai untuk kedua lokasi. Render video penuh berjalan dengan pengaturan yang sama per preset.

### Hasil motion siap direview

[Halte pagi MP4](../../../out/phase35-motion-xK1gLVgo/halte-pagi.mp4) · [Ruko sore MP4](../../../out/phase35-motion-xK1gLVgo/ruko-sore.mp4) · [Contact sheet kedua lokasi](../../../out/phase35-motion-xK1gLVgo/contact.jpg). Artefak tersimpan lokal di `out/`.

- [Contact sheet halte](../../../out/phase35-motion-xK1gLVgo/contact-halte-pagi.jpg) dan [contact sheet ruko](../../../out/phase35-motion-xK1gLVgo/contact-ruko-sore.jpg) memakai 16 frame dari MP4 final dengan indeks pada checkpoint sampel. Ijal terbaca sejak frame 0. Tracking memperlihatkan langkah utuh sebelum cut. Two-shot mempertahankan arah layar saat Ijal berhenti, lalu close-up memperlihatkan lambaian dan balasan lewat cangkir. Peta rute masuk di belakang Ijal pada close-up halte. Etalase dan kanopi tetap terbaca di close-up ruko.
- [Detail kaki halte](../../../out/phase35-motion-xK1gLVgo/steps-halte-pagi.jpg) dan [detail kaki ruko](../../../out/phase35-motion-xK1gLVgo/steps-ruko-sore.jpg) mencakup setiap frame 96–113. Telapak terlihat menapak saat berhenti. Ada sedikit putaran dan pergeseran sol saat perubahan arah badan menjelang dan sesudah frame 108. Jalur pusat Ijal berada di Z 0,54–1,032 dan berhenti berpindah di frame 108. Jarak horizontal minimum ke pusat Lole 1,107 unit.
- Pemeriksaan visual di entrance, belokan, sapaan dan akhir tidak memperlihatkan penetrasi dengan tiang shelter, rak etalase atau keranjang roti. Jarak badan, arah lawan bicara dan keterbacaan wajah diperiksa dari shot final. Pemeriksaan tabrakan bersifat visual dan memakai lintasan pusat, tanpa simulasi collider atau pengukuran geser sol dalam koordinat dunia.
- `npm run lint` lulus, termasuk `eslint src` dan `tsc`. `git diff --check` bersih. Daftar komposisi 157 → 158 dan semua entri lama cocok dalam urutan, ID, fps, dimensi dan durasi. Kamera, environment dan props akting pada jalur pemanggilan referensi Phase 3 juga cocok melalui perbandingan source. S4 dan SW02 diverifikasi lewat daftar komposisi dan cakupan diff.
- Source yang berubah adalah `src/Root.tsx`, `src/shared/three/universe/StreetPilot.tsx`, serta file baru `LocationPilot.tsx` dan `PilotPerformers.tsx` di direktori yang sama. `Universe-Location-Pilot` menerima `preset` bernilai `halte-pagi` atau `ruko-sore`.

### Benchmark MP4

Kedua MP4 terverifikasi lewat FFprobe dan dekode penuh. H.264 yuv420p, 1080×1920, 30 fps, 210 frame, 7,000 detik dan tanpa stream audio. Render headless berurutan, swangle, gambar JPEG, concurrency 2, skala 1. Durasi GNU time mencakup bundling, startup dan encode. Max RSS adalah puncak proses yang dilaporkan GNU time.

| Preset | Durasi render | Detik/frame | Max RSS |
| --- | ---: | ---: | ---: |
| `halte-pagi` | 148,07 dtk | 0,705 | 832360 KiB |
| `ruko-sore` | 158,23 dtk | 0,753 | 831808 KiB |

Ruko menggunakan waktu percobaan penuh yang berhasil. Percobaan sebelumnya berhenti di frame 83 dengan exit 143.

```sh
p=$(mktemp -d out/phase35-motion-XXXXXXXX)
for preset in halte-pagi ruko-sore; do
  npx --no-install remotion render Universe-Location-Pilot "$p/$preset.mp4" \
    --frames=0-209 --codec=h264 --pixel-format=yuv420p --image-format=jpeg \
    --gl=swangle --concurrency=2 --is-production=false --muted \
    --props="{\"preset\":\"$preset\"}"
done
```

Checkpoint berhenti di review dua pilot Phase 3.5.

## Phase 4 — Character Life & Acting

**Basis** · `0f8f942` di `feat/ijal-universe-foundation`. Brief Phase 4 terbaru menetapkan Character Life & Acting. Dua komposisi di `src/Root.tsx` memakai halte yang sudah disetujui. Outfit untuk preview merupakan pilihan visual sementara.

**Kontrak dan file** · Path berikut relatif terhadap `src/shared/three/`.

- `universe/ActingPreview.tsx` memakai kamera `locationShots` yang diekspor dari `universe/LocationPilot.tsx`, timing cut dan exposure pilot lama untuk perbandingan. `Universe-Acting-Pilot` memakai `outfit="work"` dan `solo=false`. `Universe-Acting-Reaction` memakai `outfit="casual"` dan `solo=true` dengan medium dan close-up khusus Lole.
- `universe/acting.ts` mengatur langkah, pengereman, jeda, tatapan, kedip, alis dan respons torso dari nomor frame. `greetingArm(frame, start, swing)` dan `coffeeToast(frame, start)` menghasilkan konfigurasi sendi untuk `leftArmOverride`. Ekspresi, `mouthPreset` dan lip sync bisa diatur oleh pemanggil. Pose pada 210 frame cocok saat dihitung ulang mundur.
- `CharacterDetails.tsx`, `IjalCharacter3D.tsx` dan `OfficeCharacters3D.tsx` menyediakan `outfit` dan `acting` opsional. Ijal tetap memakai sweater ungu, dengan motif rajut dan badge saat kerja, hoodie bertali dan saku saat santai. Flanel Lole memakai saku dan kancing, dengan kaus bermotif untuk versi santai. Opsi `acting.gripCup` pada Lole S3 memasang jari dan gelas pada pivot pergelangan. Kompensasi rotasi bahu, siku dan torso menjaga gelas tegak. `ClayCharacterPrimitives.tsx` dan `ClaySculptHelpers.tsx` meneruskan `handOpen` ke jari saat melambai.

**Hasil pemeriksaan** · Ijal mengawali sapaan dengan sedikit tarikan lengan, membuka jari, mengangguk dan melepas ayunan. Lole mengamati sekitar, melirik kopi, menoleh setelah matanya bergerak, mengangkat satu alis lalu menjawab dengan gelas. Revisi mengurangi putaran kepala saat lambaian agar kedua mata Ijal terbaca dan menggeser gelas mendekati badan Lole. Jari mengikuti sleeve saat gelas naik. Uji transform pada 330 frame menghasilkan galat panjang vektor sumbu gelas terhadap arah vertikal < 10⁻¹⁰, dengan rotasi root sebatas yaw.

**Kontak kaki** · Pada frame 96–113, pergeseran horizontal kumulatif pusat sol penopang kiri dari model geometri S3 turun dari 0,08208 unit menjadi < 0,000001 unit. Putaran kaki selesai sebelum pijakan terakhir dan orientasi ke Lole diteruskan lewat torso serta leher. Pengukuran berlaku untuk pusat sol pada interval itu. Ujung sepatu tetap bergulir, dan geser di bagian belok lebih awal masih mungkin. Kontak jari, clipping dan tatapan dinilai visual tanpa simulasi fisika.

### Review visual dan benchmark

[Perbandingan sinkron](../../../out/phase4-6Bs0kwwa/Comparison.mp4) · [Kontak sebelum/sesudah](../../../out/phase4-6Bs0kwwa/contact.jpg) · [Sol 96–113, tiga baris atas sebelum dan tiga bawah sesudah](../../../out/phase4-6Bs0kwwa/steps.jpg) · [Reaksi Lole](../../../out/phase4-6Bs0kwwa/reaction-final.jpg) · [Sampel outfit santai](../../../out/phase4-6Bs0kwwa/casual.jpg)

| MP4 lokal | Frame | Durasi render | GNU time Max RSS |
| --- | ---: | ---: | ---: |
| [Halte Phase 3.5](../../../out/phase4-6Bs0kwwa/Before.mp4), salinan master sebelumnya | 210 | 148,07 dtk pada pengukuran Phase 3.5 | 832360 KiB |
| [Pilot Phase 4](../../../out/phase4-6Bs0kwwa/Pilot.mp4) | 210 | 168,93 dtk | 842940 KiB |
| [Lole menunggu](../../../out/phase4-6Bs0kwwa/Reaction.mp4) | 120 | 94,25 dtk | 831664 KiB |

Semua video lolos FFprobe dan dekode penuh, satu stream H.264 yuv420p, silent, 1080×1920, 30 fps. Perbandingan menampilkan master dengan nomor frame yang sama dan potongan detail dari area identik. Encode ulang perbandingan memerlukan 2,65 detik di luar waktu pembuatan panel. Waktu Remotion di tabel mencakup startup, bundling dan encode dari satu percobaan selesai per video. Percobaan pertama pilot terhenti di frame 121 dengan exit 143. Ini pengukuran lokal, beban mesin dapat berbeda antar-run.

**Regresi** · `npm run lint`, `tsc --noEmit` dan `git diff --check` lulus. Daftar komposisi 158 → 160. Urutan relatif dan metadata semua entri lama cocok. Perbandingan RGB PNG skala 0,5 di frame 40, 108, 138 dan 179 pada `Universe-Location-Pilot` dan `S3Ep05-Scene03-SoreBersamaLole` menghasilkan nol piksel berbeda untuk kedelapan pasangan. Cakupan S4 dan SW sebatas registrasi dan diff source.

**Render ulang** · Jalankan dari root. Gunakan `--props='{"outfit":"casual"}'` untuk mencoba versi santai dengan blocking pilot. Artefak review lokal di `out/` diabaikan Git.

```bash
p=$(mktemp -d out/phase4-XXXXXXXX)
for id in Universe-Location-Pilot Universe-Acting-Pilot Universe-Acting-Reaction; do
  npx --no-install remotion render "$id" "$p/$id.mp4" --codec=h264 --pixel-format=yuv420p \
    --image-format=jpeg --gl=swangle --concurrency=2 --is-production=false --muted
done
```

Titik berhenti untuk review Phase 4. Perhatikan kontak mata saat sapaan, tempo balasan Lole dan langkah terakhir.

## Phase 5 — Connected Neighborhood

Basis bersih `12c5890`, branch `feat/ijal-universe-foundation`. [Urutan fase](IMPLEMENTATION_PHASES.md) dan [roadmap aset](WORLD_AND_ASSET_ROADMAP.md) mencatat Phase 4 selesai, Phase 5 untuk kawasan dan Phase 6 untuk Standalone Pilot. Interior rumah/kos, transit dan cast berulang masuk backlog sesuai PRD. **Polish kecil sebelum pilot** · Periksa bentuk dan transisi kelopak mata Lole saat berkedip di close-up.

[Barat, frame 75](../../../out/phase5-n2dLqcUU/West/element-75.png) · [Timur, frame 75](../../../out/phase5-n2dLqcUU/East/element-75.png) · [Dua arah berdampingan](../../../out/phase5-n2dLqcUU/overview.jpg)

### Peta dan struktur aset

Koordinat berikut memakai satuan dunia X dan Z. Sumbu +X mengarah ke jalan niaga, +Z keluar dari pintu. Permukaan utama gang dan pelat penyeberangan berada di Y 0.

| Titik | X | Z | Fungsi |
|---|---:|---:|---|
| Pintu dan awal jalan Ijal | 0 | −1,50 / 0,61 | Teras Y 0,30, awal di jalur halaman |
| Pagar / awal belok | 0 | 1,83 / 1,97 | Dua pilar di X ±1,17 |
| Selokan | sepanjang gang | 2,076–2,40 | Kisi dan pelat penyeberangan di gerbang dan depan teras |
| Gang | sampai 11,75 | 2,40–6 | Belokan berjari-jari 1,36 lalu lurus ke timur |
| Titik sapa Ijal / tetangga | 4,065 / 5,635 | 3,33 / 1,99 | Anggukan dan balasan dari depan teras |
| Pintu tetangga / depan konter | 7,035 / 10 | −0,39 / 1,38 | Rumah beratap datar dan warung buah di sudut |
| Jalan melintang | 11,75–16,25 | sepanjang jalan | Simpang T dengan rumah di seberang |

File di bawah relatif terhadap `src/shared/three/`.

- `sets/lane/map.ts` memuat transform kavling, konversi anchor lokal, batas jalan dan kamera. `sets/lane/Neighborhood.tsx` memiliki satu lingkungan, termasuk material bersama, ground, selokan, langit, fog, lampu dan bayangan. `areas` memilih `home`, `terrace` dan `corner`. Frame 26–221 memakai dua area hunian. Jalan, utilitas dan latar jauh tetap tersedia.
- `sets/locations/Courtyard.tsx` memisahkan `CourtyardHouse` dari apron lama yang mencapai Z 9,54. Pagar pendek dipilih untuk kavling ini. `sets/lane/Frontages.tsx` memuat teras dengan roster, toren, jemuran, warung dan rumah beranda. Skuter memakai `ClayMotorScooter3D`. `sets/lane/Gardener.tsx` memakai tungkai dan lengan clay, wajah dan siluet tersendiri, tunik hijau, kerudung kuning dan gembor. Identitas warga masih terbuka.
- `universe/leaveHome.ts` menghitung posisi dan yaw dari panjang lintasan dan `walkToStop`. `universe/LanePreview.tsx` memakai hoodie santai, rig S3 dan `greetingArm`. Komposisi terdaftar di `src/Root.tsx`. Shot dimulai pada 0 (dua rumah), 26 (tracking), 86 (menyiram), 116 (dua tokoh), 163 (Ijal), 190 (balasan) dan 222 (simpang).

### Hasil pemeriksaan

Iterasi sampel memperbaiki bangunan latar yang menutup warung di sudut timur, posisi pagar terhadap siluet Ijal, ruang kepala saat menyiram dan tiang di belakang jambul. Kedua sudut kawasan memperlihatkan posisi yang sama pada waktu yang sama. Air dan kain menggunakan bentuk clay sederhana. Tetes air mengikuti kurva analitis.

Uji lintasan 261 frame menghasilkan pose yang sama saat dihitung mundur. Pusat Ijal melewati gerbang pada frame 31, mencapai tepi gang pada 45 dan berhenti pada 164. Jarak horizontal minimum ke pusat pilar 1,17 unit dan ke tetangga 2,064 unit. Model geometri sol S3 terhadap bidang Y 0 memberi galat vertikal < 0,000001 unit dan perpindahan maksimum pusat sol penopang yang sama 0,00676 unit per frame. Geser kecil masih mungkin di belokan. Jarak tersebut mengukur pusat objek. Inspeksi visual melengkapi pemeriksaan untuk telapak, celah ubin, badan, gembor dan pot.

`npm run lint`, `tsc --noEmit` dan `git diff --check` lulus. Daftar Remotion 160 → 161 dengan urutan relatif dan metadata lama identik. RGB PNG skala 0,4 cocok piksel demi piksel pada `Universe-Location-Review` frame 180, 210 dan 240 serta `SW02-JebakanOdp150jt` frame 15. S4 hanya tersedia sebagai PRD di checkout ini. Diff S4 kosong.

### Artefak dan benchmark

[Gang Pagi, MP4](../../../out/phase5-n2dLqcUU/Gang-Pagi.mp4) · [Contact sheet dari video](../../../out/phase5-n2dLqcUU/contact.jpg) · [Sampel dua sisi cut](../../../out/phase5-n2dLqcUU/cuts.jpg) · [Validasi revisi tiang](../../../out/phase5-n2dLqcUU/validate.jpg)

FFprobe dan dekode penuh mengonfirmasi satu stream video H.264 yuv420p, 1080×1920, 30 fps, 261 frame, 8,7 detik, tanpa audio. Waktu GNU time untuk satu eksekusi per output mencakup startup dan bundle. MP4 termasuk encoding. Max RSS adalah puncak per proses.

| Output | Durasi | Max RSS |
|---|---:|---:|
| PNG barat, frame 75 | 5,71 dtk | 627592 KiB |
| PNG timur, frame 75 | 5,84 dtk | 635252 KiB |
| MP4, JPEG per frame, swangle | 204,45 dtk (0,783 dtk/frame) | 837608 KiB |

Render ulang dari root proyek. Artefak disimpan lokal di `out/`.

```bash
p=$(mktemp -d out/phase5-XXXXXXXX)
for view in west east; do
  npx --no-install remotion render Universe-Connected-Neighborhood "$p/$view" \
    --frames=75 --scale=1 --image-format=png --muted --is-production=false \
    --concurrency=2 --props="{\"view\":\"$view\"}"
done
npx --no-install remotion render Universe-Connected-Neighborhood "$p/Gang-Pagi.mp4" \
  --codec=h264 --pixel-format=yuv420p --gl=swangle --image-format=jpeg \
  --concurrency=2 --is-production=false --muted
```

Titik berhenti untuk review kawasan, kontinuitas jalur dan interaksi tetangga.

## Phase 6A — Paket Salah Alamat

Basis `c055e32` di `feat/ijal-universe-foundation`. [PRD 40 detik](../pilot-internal/prd_paket_salah_alamat.md) memuat dialog, shot, kebutuhan aset, suara dan checklist. Review ini terbatas pada delapan shot pembuka (f000–449) dan satu still sesudah kedua paket ditaruh. Bapak pemilik warung direncanakan bersuara dari balik konter.

- `src/Root.tsx` mendaftarkan draft dan still di folder Standalone. `src/standalone/paket-salah-alamat/` berisi `Preview.tsx` untuk staging dan subtitle sementara, `staging.ts` untuk jalur, shot dan cue dialog, serta `Parcel.tsx` untuk kardus tersegel dengan dua label fiktif.
- Di `src/shared/three/sets/lane/`, `Gardener.tsx` menerima `cue` opsional untuk waktu siraman, arah tangan dan gerak mulut. `Neighborhood.tsx` meneruskan `clearCounter` ke `Frontages.tsx` untuk melepas peti tengah. Default lama dipertahankan.
- Label WARUNG PAGI terbaca sejak f000, cut wajah f035 dan pertanyaan pembuka selesai f087. Teks sementara berakhir 18% di atas dasar layar. Ijal berhoodie membawa paket di tangan kanan dan bertanya dengan tangan kiri. Ibu berhenti menyiram, menatap Ijal dan menunjukkan arah. Kamera f398 dipindah dari balik atap seberang ke belakang Ijal agar warung dan belokan terbaca. Still memisahkan pita hijau dan ungu di kedua sisi tengah meja.
- Uji numerik f000–528 dalam urutan maju dan mundur menghasilkan pose identik. Jalur melewati pagar f099, berhenti f232–365, lalu melengkung ke `marks.counter` di X=10, Z=1,38 pada f528. Jarak minimum pusat Ijal ke tiang, ibu dan motor masing-masing 1,17 / 1,34 / 1,81 satuan. Model telapak rig memberi selisih vertikal tumpuan < 1e-15 terhadap Y=0. Pergeseran horizontal antarframe saat kaki tumpu sama mencapai 0,0423 satuan (batas atas dibulatkan). Ini estimasi analitis, tanpa simulasi tabrakan mesh atau penguncian kaki penuh.
- `npm run lint`, `node_modules/.bin/tsc --noEmit` dan `git diff --check` lulus. `npx --no-install remotion compositions --is-production=false` menghasilkan 161 → 163 entri. Urutan relatif dan metadata semua komposisi lama identik. RGB PNG `Universe-Connected-Neighborhood` f089, 199 dan 260 pada skala 0,4 identik sebelum dan sesudah, termasuk gesture default ibu dan konter lama.

### Artefak lokal dan reproduksi

Folder `out/phase6a-eQ5kJ5Td/` diabaikan Git. [Draft silent](../../../out/phase6a-eQ5kJ5Td/Draft.mp4) • [Contact sheet 12 frame](../../../out/phase6a-eQ5kJ5Td/contact.jpg) • [Still konter](../../../out/phase6a-eQ5kJ5Td/Konter.png).

```bash
p=$(mktemp -d out/phase6a-XXXXXXXX)
npx --no-install remotion still Paket-Salah-Alamat-Payoff "$p/Konter.png" --is-production=false
npx --no-install remotion render Paket-Salah-Alamat-Draft "$p/Draft.mp4" \
  --frames=0-449 --codec=h264 --pixel-format=yuv420p --gl=swangle --image-format=jpeg \
  --concurrency=3 --scale=0.5 --is-production=false --muted
```

GNU time mencatat 4,96 detik untuk still PNG 1080×1920 dan 339,96 detik untuk draft (0,755 detik/frame termasuk startup dan encoding, Max RSS 649224 KiB). Angka draft dari satu render berhasil dengan sebagian waktu beririsan dengan QA. Percobaan awal terhenti di f165 dan tidak dihitung. FFprobe dan dekode penuh mengonfirmasi satu stream video H.264 yuv420p 540×960, 30 fps, 450 frame, 15,000 detik, tanpa audio. Contact sheet diambil dari MP4 pada f000, 052, 101, 154, 192, 240, 286, 315, 347, 373, 419 dan 449.

**Batas review.** Di two-shot, wajah Ijal lebih banyak terlihat dari belakang agar garis pandang ke ibu terjaga. Pada sudut belakang, badan sesekali menutupi label. F450–528 baru diuji numerik. Perpindahan paket dari tangan ke meja, langkah ke posisi still, reveal, tawa, VO dan sinkronisasi akhir menunggu persetujuan. Tidak ada TTS, render episode penuh atau publikasi.

## Phase 6A.1 — Editorial & Visual Polish

Basis `bfb0c14` di `feat/ijal-universe-foundation`. PRD direvisi menjadi 35 detik (1.050 frame pada 30 fps), dengan reveal kedua sekitar 22,4 detik (f672) dan waktu untuk reaksi serta punchline. Pemilik warung tetap bersuara dari balik konter. Draft pembuka meliputi 13 detik (f000–389). [PRD Paket Salah Alamat](../pilot-internal/prd_paket_salah_alamat.md)

- `staging.ts` dan `Preview.tsx` menyelaraskan subtitle “Bu, ini paket warung ujung, ya?” (f174–241) dan “Iya, Jal. Dekat belokan.” (f246–295) dengan gerak mulut sementara, tatapan, tangan ibu dan anggukan Ijal. Subtitle turun hingga batas Y≈1478 di kanvas 1080×1920. `Root.tsx` membaca durasi dari staging.
- Cut f120 melompati 48 frame perjalanan saat kamera beralih dari teras ke gang. Cut f326 melompati 33 frame perjalanan ketika kamera berpindah dari reaksi Ijal ke arah warung. Kedua cut memakai laju langkah Phase 6A. Uji numerik deterministik f000–430 menemukan posisi diam di stop tetangga f204–299, langkah kontinu maksimal 0,0481 satuan/frame di luar cut, dan tiba di konter pada f430 dengan fase langkah nol.
- Di `IjalCharacter3D.tsx` dan `CharacterDetails.tsx`, opsi `fittedHoodie` khusus Ijal casual S3 di pilot merapikan dua detail. Rim crewneck dan rim hoodie sebelumnya saling memotong di leher. Opsi ini memakai satu rim hoodie yang mengikuti bukaan torso. Saku lama tenggelam ke permukaan torso dan memperlihatkan fragmen gelap. Menaikkan permukaan saku kotak dan mematikan receiveShadow pada sampel belum menghilangkannya. Saku cembung yang menutupi area tersebut menghasilkan tepi bersih pada PNG final tanpa mengubah pencahayaan.
- Kamera pembuka mempertahankan insert label pada f000 lalu mundur sedikit selama close-up agar jambul, wajah dan paket masuk frame pada f087. Transform paket di tangan dan geometri segel dipertahankan. Still konter menggeser pusat kamera dan kedua kardus sehingga label kanan berakhir sekitar X=830, menyisakan sekitar 250 px di sisi kanan kanvas.
- Lint, TypeScript terpisah dan `git diff --check` lulus. Registrasi Remotion tetap 163 entri. Metadata 161 entri legacy dan still payoff identik. Perubahan metadata hanya durasi draft. RGB `Universe-Connected-Neighborhood` f089/199/260 identik pada PNG skala 0,4, termasuk jalur hoodie lama.

### Artefak dan render

[Draft silent](../../../out/phase6a1/Draft.mp4) • [Contact sheet](../../../out/phase6a1/contact.jpg) • [Konter sebelum](../../../out/phase6a1/Konter-before.png) • [Konter sesudah](../../../out/phase6a1/Konter-after.png) • [Detail hoodie](../../../out/phase6a1/Hoodie-detail.png). Kedua still asli 1080×1920. Detail disandingkan dari crop PNG asli. Durasi render still sesudah 9,67 detik.

```bash
mkdir -p out/phase6a1
npx --no-install remotion still Paket-Salah-Alamat-Payoff out/phase6a1/Konter-after.png --is-production=false
npx --no-install remotion render Paket-Salah-Alamat-Draft out/phase6a1/Draft.mp4 \
  --frames=0-389 --codec=h264 --pixel-format=yuv420p --gl=swangle --image-format=jpeg \
  --concurrency=4 --scale=0.5 --is-production=false --muted
```

Review berfokus pada tempo pembuka, hoodie dan keterbacaan still. Aksi setelah detik ke-13, penyerahan paket, reveal bergerak dan timing VO masih berupa rancangan. Draft memperlihatkan prop di tangan hingga cut terakhir. Pemeriksaan pijakan memakai sampel visual dan jalur numerik, tanpa simulasi tabrakan mesh.

GNU time mencatat 292,70 detik untuk draft (0,751 detik/frame termasuk startup dan encode, Max RSS 684840 KiB). FFprobe dan dekode penuh memverifikasi satu stream H.264 yuv420p 540×960, 30 fps, 390 frame, tepat 13 detik dan tanpa audio. Contact sheet final diambil dari frame MP4 000, 087, 119, 120, 173, 204, 256, 275, 288, 325, 326 dan 389.

## Phase 6B — Paket Salah Alamat

Basis `3b83c06` di `feat/ijal-universe-foundation`. [PRD produksi, caption dan komentar pin draf](../pilot-internal/prd_paket_salah_alamat.md). `src/Root.tsx` mendaftarkan `Paket-Salah-Alamat` dan `Paket-Salah-Alamat-Cover` di folder Standalone. Draft 13 detik dan still payoff tetap tersedia.

### Alur produksi V2

- `src/standalone/paket-salah-alamat/Preview.tsx` mengekspor pembuka yang sama untuk draft dan master. Master memberi envelope suara serta mengunci interpolasi delapan shot pertama ke 390 frame. `Episode.tsx` menempatkan enam rekaman pada timeline, memakai waktu kata untuk batas frasa dan RMS suara tiap tokoh untuk gerak mulut. Waktu gabungan di `timing.json` hanya menjumlahkan klip. Durasi tayang mencakup perjalanan, jeda reaksi dan tawa.
- `Counter.tsx` meneruskan jalur di f390 sampai berhenti f430. Prop di tangan mengikuti matriks tulang lengan bawah. Posisi dan orientasinya beralih ke koordinat meja selama gerakan menurunkan paket. Di f510 parent berpindah ke set pada titik tepi (9,755 / 0,9505 / 0,767). Kardus bergeser ke titik akhir di f523. Ijal bergeser ke samping f536–568. Paket IJAL muncul pertama kali di f672 (22,4 detik) dan berhenti f693. Sisakan ruang antara peti buah untuk label dan tangan.
- `src/episodes/paket-salah-alamat/script.json` memakai Gemini 3.8 Flash Lite TTS dan transkripsi kata proyek. Mapping dari `kar-voices.json` memakai Ijal untuk Ijal, preset Bu Sinta untuk ibu dan Pak Hendra untuk Bapak. Nama karakter preset hanya referensi suara. Versi akhir memperjelas “Jal” dan memisah “Pak, ini paket warung” dari “Nyasar ke rumah saya”. Bapak menjawab “Wah, pas banget!” lalu memberi kabar tentang paket Ijal. Punchline dimulai f779.
- Tawa tanpa kata sempat gagal di tahap transkripsi. `scripts/standalone_laughter.py` memakai `laughter.json`, voice proyek, model Gemini 3.8 Flash TTS, cache WAV per fingerprint dan envelope di `reactions.json`. Voice kustom terikat ke akses utama. Reaksi Ijal mulai f903, Bapak menyusul f922. Transkripsi terpisah Bapak menempatkan “Bisa aja, Jal” pada 600–1600 ms dari awal klip. Teks f940–977 memberi sedikit waktu baca ekstra.
- `scripts/paket_foley.py` membuat ambience, motor jauh, burung, percikan air, langkah serta gesekan dan ketukan kardus secara deterministik dari noise dan osilator. Mix WAV sebelum encode terukur −18,1 LUFS terintegrasi, true peak −3,3 dBTP. Musik tidak digunakan.
- Simpan audio di `public/episodes/paket-salah-alamat/audio/` serta cache di `src/episodes/paket-salah-alamat/.audio-cache/` secara lokal. Gunakan kembali file asli untuk reproduksi identik. Sintesis baru dapat mengubah pelafalan, panjang klip dan indeks kata. Periksa ulang cue serta batas potongan reaksi sesudah sintesis baru. Generator membaca semua scene dalam satu slug. `--only` memaksa regenerasi scene tertentu. Untuk revisi gunakan `--use-cache` dan ubah baris yang perlu saja.

### Reproduksi dari root

Jalankan tiga perintah audio bila audio lokal perlu disiapkan. Verifikasi hasil transkripsi dengan naskah sebelum render.

```bash
.venv/bin/python scripts/generate_audio.py --episode paket-salah-alamat --use-cache
.venv/bin/python scripts/standalone_laughter.py --episode paket-salah-alamat
python3 scripts/paket_foley.py
mkdir -p out/phase6b
npx --no-install remotion render Paket-Salah-Alamat out/phase6b/frames \
  --frames=0,34,35,87,89,389,390,429,430,469,470,509,510,523,534,535,609,610,671,672,693,712,713,754,755,826,827,937,938,1019 \
  --scale=0.4 --image-format=png --muted --concurrency=3 --is-production=false
npx --no-install remotion render Paket-Salah-Alamat out/phase6b/audio.wav --codec=wav --is-production=false
npx --no-install remotion still Paket-Salah-Alamat-Cover out/phase6b/Thumbnail.png --is-production=false
npx --no-install remotion render Paket-Salah-Alamat out/phase6b/Paket-Salah-Alamat.mp4 \
  --codec=h264 --crf=16 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k \
  --image-format=png --gl=swangle --concurrency=4 --is-production=false
```

### Pemeriksaan

Sampel awal memperlihatkan celah antara telapak dan paket saat mendekati meja. Sudut kamera baru memperlihatkan tangan kanan, gerak siku mengikuti sisi kardus dan tangan turun setelah kontak. Teks saat menyapa Bapak naik di atas wajah agar label terbaca. Pemeriksaan visual mencakup awal, kedua sisi setiap cut, pijakan, pergantian tumpuan, arah tatapan, gerakan tangan, hoodie dan kedua label. Handoff memakai interpolasi artistik tanpa solver fisika. Pemeriksaan audio menggunakan transkripsi, envelope dan meter. Dengarkan master di ponsel saat review untuk menilai intonasi, ritme tawa dan keseimbangan SFX.

`npm run lint`, `node_modules/.bin/tsc --noEmit` dan `git diff --check` lulus. Registrasi 163 → 165, semua baris lama dan urutan relatifnya cocok. RGB still payoff 1080×1920 dan PNG `Universe-Connected-Neighborhood` skala 0,4 f089, 199 dan 260 identik dengan Phase 6A.1.

### Master lokal untuk review

[MP4 master](../../../out/phase6b/Paket-Salah-Alamat.mp4) • [Contact sheet 20 frame dari MP4](../../../out/phase6b/contact.jpg) • [Thumbnail PNG](../../../out/phase6b/Thumbnail.png)

Satu render penuh, 702,23 detik (11 menit 42 detik, 0,688 detik/frame termasuk startup dan encode). Max RSS GNU time 860856 KiB. Ukuran 22,3 MB menurut Remotion. FFprobe dan dekode penuh memverifikasi H.264 1080×1920 pada 30 fps, 1.020 frame, video 34,000 detik dan AAC 34,005 detik. Hasil EBU R128 pada MP4 terukur −18,1 LUFS terintegrasi, LRA 10,5 LU dan true peak −3,3 dBTP. Artefak dan audio lokal diabaikan Git. Status menunggu review master.

## V2.1A — Living Neighborhood · 31 Desember 2026

**Disetujui Eric** pada `00d5fdd`. Branch `feat/ijal-neighborhood-life-v21` dari `main` @ `35f5ca2`, termasuk S4 Ep5 @ `d9d360f`. Tidak ada perubahan pada episode, audio, wajah Ijal, dependensi atau renderer.

Buka [Shared / Universe-Neighborhood-Life-A](http://localhost:3000/Universe-Neighborhood-Life-A) di Studio (`npm run dev`). Preview pagi tanpa VO, 426 frame, 1080×1920, 30 fps, 14,2 detik. Pada panel Props, matikan `residents` untuk menilai arsitektur saja, lalu matikan `expanded` untuk membandingkan set V2 dari kamera yang sama. Ijal dan waktu geraknya tetap sama. Kedua opsi aktif secara default hanya di preview baru.

### Peta dan pemakaian

Koordinat berikut memakai (X, Z) dunia. Permukaan gang Y=0, Z=2,40–6,00. X bertambah ke arah warung dan simpang X=11,75. [map.ts](../../../src/shared/three/sets/lane/map.ts) mempertahankan `lots`, `marks` dan `views` lama. Pada `lifeLots`, sumbu +Z lokal mengarah keluar dari fasad.

| Lokasi | Origin | Ciri dan akses |
| --- | --- | --- |
| Sisi Ijal | (0, 0), (6,125, 0), (10, 0) | Rumah Ijal, teras ibu, skuter dan warung tetap. Dua modul pelat tambahan menyeberangi selokan dekat beranda barat X=−7. |
| Pelana barat | (−13,28, −0,32) | Perpanjangan gang dan rumah kuning berdaun jendela hijau. Beranda di ujung barat menutup garis pandang. |
| Pelana seberang | (−4,95, 9) | Genteng tanah liat, kisi kayu dan pintu hijau. Jalur belanja melewati dua patok pada X=−5,87. |
| Balkon | (0,20, 8,75) | Dua lantai, jemuran, pagar besi dan toren. Satu segmen tembok bunga dibuka untuk jalur ke pintu di X=−0,40. |
| Teras mint | (4,73, 9,15) | Atap miring, kanopi bergaris, bangku, keset dan pot. Pelataran lama tetap terbuka. Titik sapu (4,37, 7,52). |
| Simpang | (18,60, 4) | Beranda lama tetap, tambahan fasad dan pohon di seberang jalan raya. |

Tambahkan `"frontage"` ke `areas` pada [Neighborhood](../../../src/shared/three/sets/lane/Neighborhood.tsx) bersama `"home", "terrace", "corner"`. [Frontage](../../../src/shared/three/sets/lane/Frontage.tsx) berbagi geometri dan material ClayLibrary dalam blok statis yang di-memoize. Pasang [Residents](../../../src/shared/three/sets/lane/Residents.tsx) sebagai child dan pilih ID lewat `visible`. Contoh `<Residents visible={["gardener", "sweeper"]} />`. Aktor baru adalah kandidat visual, nama serta hubungan belum dikunci.

- `gardener` memakai rig ibu berkerudung kuning dan gembor V2. Cue lokal memperpanjang siraman sebelum ibu mengangkat kepala.
- `shopper` bersanggul, memakai anting dan blus koral bermotif wajik. Ia membawa keranjang sayur dari (2,8, 5,14), melirik Ijal, lalu berbelok mengikuti seperempat lingkaran menuju (−5,87, 7,45) dan berhenti pada f295. Langkah dan rotasi mengikuti jarak tempuh.
- `sweeper` berpeci, berkumis dan berkemeja biru. Ia menyapu daun, melihat Ijal mulai f190, mengangguk dan membalas dengan tangan bebas, kemudian kembali menyapu. Sapu dan telapak berbagi pivot. Keranjang mengikuti tangan pembawa.

### Review kamera dan QA

[LifePreview](../../../src/shared/three/universe/LifePreview.tsx) memakai ShotCamera V2. Wide dari barat f000, pembawa belanja f040, tracking lewat bukaan gerbang f076, reverse dari simpang f138, OTS f185, close-up Ijal f228, balasan dari teras f265, dua tokoh f317 dan pandangan atas seberang gang f366. Lampu pagar sempat menutup Ijal di f091. Lintasan dipindahkan lewat gerbang. Ijal berhenti di (3,31, 3,69), menyapa, lalu lanjut ke arah warung mulai f353.

Bukti lokal di `out/v21a/` (diabaikan Git) mencakup [Studio](../../../out/v21a/studio.png), [V2 kiri dan V2.1A kanan pada f000, 091 dan 366](../../../out/v21a/before-after.jpg), [f366 dari V2 ke fasad baru lalu warga aktif](../../../out/v21a/frontage.jpg) dan [awal, batas shot serta akhir](../../../out/v21a/cuts.jpg). Kamera, pose Ijal dan skala tetap sama untuk perbandingan. Lahan kosong di belakang tembok rendah kini berisi tiga halaman dengan pintu menghadap gang.

- Registrasi `remotion compositions --is-production=false` bertambah dari 178 ke 179. Metadata dan urutan relatif seluruh entri lama identik. Perbandingan PNG skala 0,4 terhadap baseline cocok pada `Universe-Connected-Neighborhood` f089/199/260, `S4-Ep05-TutupBuku` f030 dan `Paket-Salah-Alamat-Payoff` f000.
- Seek f213 → f091 → f213 menghasilkan dua PNG f213 identik. Pemeriksaan koordinat semua 426 frame mengukur jarak horizontal minimum antar pusat aktor 1,45 unit dan jarak minimum kamera ke garis tengah aktor setinggi 1,8 unit sebesar 0,59. Saat melewati patok, pusat pembawa belanja menyimpang kurang dari 0,015 dari sumbu jalan masuk. Ini pemeriksaan jalur dan sampel visual, tanpa pengujian tabrakan tiap segitiga mesh.
- `npm run lint`, `node_modules/.bin/tsc --noEmit`, `git diff --check` dan `git diff --cached --check` lulus. Studio di port 3000 memuat canvas preview dan kedua kontrol. Pada penutup, Ijal berjalan keluar dari pandangan di balik atap depan. Kabel melintas di depan teras saat kamera naik. Nilai ritme gerak dan keterbacaan siluet pada playback Studio.

### Benchmark lokal V2.1A

Remotion `renderFrames`, satu bundle dan browser, swangle, concurrency 1, PNG skala 0,4 (432×768), f098–103 inklusif. Tiga pengukuran berurutan dari komposisi dan kamera yang sama. Waktu mencakup inisialisasi halaman tiap varian, tanpa bundling atau encode video.

| expanded | residents | Enam frame | Rata-rata f099–103 setelah frame pertama |
| --- | --- | ---: | ---: |
| false | false | 9,814 dtk | 0,958 dtk/frame |
| true | false | 15,867 dtk | 1,810 dtk/frame |
| true | true | 16,757 dtk | 1,981 dtk/frame |

Pada sampel ini, total naik 70,7% terhadap set V2 dan 5,6% terhadap fasad baru tanpa warga. Tambahan terbesar berasal dari lingkungan. Render S4 terpisah sedang aktif pada mesin yang sama. Angka ini hanya acuan lokal untuk sudut tracking. Jangan mengekstrapolasi ke 1080p atau seluruh episode. Pengukuran pertama terputus dan diulang dari awal. Saat cleanup percobaan lengkap, Chromium memperingatkan bahwa tab telah tertutup. Proses keluar dengan kode 0 dan seluruh 18 PNG terbaca. Tidak ada render episode penuh untuk V2.1A.

## V2.1B — Living Warung · 31 Desember 2026

**Menunggu review Eric.** Melanjutkan V2.1A yang disetujui di `00d5fdd`, branch `feat/ijal-neighborhood-life-v21`. Buka [Shared / Universe-Neighborhood-Life-B](http://localhost:3000/Universe-Neighborhood-Life-B) lewat Studio (`npm run dev`). Preview 360 frame, 12 detik, 1080×1920 @30 fps, tanpa audio. Tidak ada render episode penuh atau pekerjaan V2.1C.

### Warung Pagi

Ijal datang membawa selembar uang 5.000. Penjual menyambutnya, menerima uang pas, menyimpannya di baki, mengambil sebotol teh dan menyerahkannya. Ijal melihat botol lalu mengangguk. Kandidat pemilik warung berciri rambut ikal pendek beruban, ikat kepala merah muda, anting emas, tahi lalat, baju merah mawar dan celemek hijau bermotif bunga. Ia memperhatikan pembeli lalu melirik tiap benda yang ditangani. Nama dan relasi tokoh belum dikunci.

[CornerShop](../../../src/shared/three/sets/lane/Frontages.tsx) tetap di `lots.shop` (10, 0, 0). Arah lokal +Z menuju pembeli. Papan, tiang, atap dan kanopi lama dipakai bersama. [ServiceBay](../../../src/shared/three/sets/lane/ServiceBay.tsx) memundurkan rak ke Z=−1,33, menambahkan stok kemasan, saset gantung, peti buah, bangku, papan harga, minuman dan baki. Bagian tengah konter lebih tipis untuk jangkauan tangan. Permukaannya tetap Y=0,816, Z=0,14–0,58. Pemilik berada di Z=−0,124 dan pembeli berhenti di Z=0,911. Anchor legacy `marks.counter` tetap utuh.

### Memakai aset

Gunakan [WarungActivity](../../../src/shared/three/sets/lane/Warung.tsx) di dalam Neighborhood. Masukkan `corner` ke daftar area bila memilih area secara manual. `openShop` default mati dan dekorasi lama tetap mengikuti `clearCounter`. Di preview, gunakan frame 0 untuk membandingkan tampak luar. Matikan `activity` untuk melihat ruang pelayanan kosong, lalu matikan `openShop` untuk kembali ke fasad lama. Kamera interior B membutuhkan ruang terbuka.

```tsx
<Neighborhood openShop areas={["corner", "terrace"]}>
  <WarungActivity scene={{
    ...morningSale, start: 30, duration: 300,
    activity: "serve", drink: "JERUK", gesture: "tilt",
    gaze: "auto", from: [-0.55, 3.2], offsetX: 0.04,
  }} />
  <ResidentActivity cue={{
    activity: "water", start: 15, duration: 230,
    position: marks.gardener, yaw: -0.88, gazeYaw: -0.45, gesture: "none",
  }} />
</Neighborhood>
```

- [trade.ts](../../../src/shared/three/sets/lane/trade.ts) mengekspor `Sale`, `morningSale` dan `salePose`. Pilih `serve` (Ijal dan penjual), `arrange` (penjual memindahkan botol ke depan) atau `greet` (sapaan), minuman `TEH` atau `JERUK`, gestur `nod` atau `tilt`. `gaze` menerima `"auto"` atau titik XYZ lokal. `from` menentukan XZ awal pembeli. `offsetX` menggeser pasangan dan titik serah bersama sepanjang konter. Gunakan pergeseran kecil dekat tengah, lalu cek jangkauan ke stok dan baki yang tetap di tempat.
- [Residents.tsx](../../../src/shared/three/sets/lane/Residents.tsx) mengekspor `ResidentActivity` untuk `water`, `carry` atau `sweep` dengan gembor, keranjang atau sapu masing-masing. Posisi dunia dan yaw awal memindahkan seluruh lintasan. `gazeYaw` relatif terhadap badan, sudut dalam radian. `gesture` memilih `wave` atau `none`. API `Residents` lama tetap tersedia.
- Waktu kedua jenis cue relatif ke frame komposisi atau Sequence. Pose aksi tertahan sebelum dan sesudah interval. Gunakan Sequence bila perlu membatasi kemunculan. Sesuaikan kamera secara terpisah saat mengubah timing. [WarungPreview](../../../src/shared/three/universe/WarungPreview.tsx) memakai sembilan shot V2, termasuk OTS penjual f055, two-shot f093, pembayaran f119, baki f157, ambil botol f197, serah botol f231, reverse ke Ijal f277 dan penutup f322. Area seberang hanya dimuat pada reverse.
- Uang dan botol masing-masing satu objek sepanjang transaksi. Transformasi tangan Ijal dikonversi ke koordinat warung, lalu dibaurkan dengan titik pegang [penjual](../../../src/shared/three/sets/lane/Shopkeeper.tsx) selama kedua tangan bertemu. Posisi botol, baki dan uang dihitung dari frame. Tidak ada state yang bergantung pada urutan playback.

### Pemeriksaan V2.1B

- `npm run lint`, `node_modules/.bin/tsc --noEmit` dan `git diff --cached --check` lulus. Studio port 3000 berhasil menampilkan frame awal dan kontrol `openShop` serta `activity`.

- Artefak lokal di `out/v21b/` (diabaikan Git) mencakup [Studio](../../../out/v21b/studio.png), [awal, kedua sisi tiap cut dan akhir](../../../out/v21b/cuts.jpg) serta [pembayaran sampai respons Ijal](../../../out/v21b/trade.jpg). Saat QA, sudut OTS digeser agar pembeli tidak menutup wajah pemilik. Two-shot dijauhkan dari saset, nominal uang diorientasikan ke kamera dan posisi siku disesuaikan agar telapak lewat di atas bibir konter.
- Pemeriksaan numerik seluruh 360 pose memberi hasil identik saat durasi diubah menjadi 719 frame dengan awal f020 dan sampel setiap dua frame. Uji tambahan memakai offset X=0,045, awal f031, durasi 174, pembeli dari kanan, minuman jeruk serta tiga mode aktivitas. Uji konfigurasi tambahan mencakup perhitungan pose saja.
- Pada demo, model kinematika lengan diam Ijal memperkirakan selisih maksimum antara pusat properti yang diproyeksikan dari tangan dan titik serah sebesar 0,003 untuk uang dan 0,007 untuk botol selama perpindahan. Jarak minimum pusat telapak ke tepi konter setelah kedatangan 0,111 unit. Dasar botol di Y=0,816 sebelum diangkat. Uang berhenti di Y=0,849 pada baki. Pemeriksaan tersebut melengkapi still kontak, tanpa simulasi tumbukan mesh per jari.
- Registry `remotion compositions --is-production=false` naik 179 → 180. Metadata dan urutan relatif komposisi lama identik. PNG 0,4× cocok byte demi byte untuk Life A f091/213/366, Connected Neighborhood f199/260, S4 Ep5 f030 dan Paket Salah Alamat Payoff f000.
- Render ulang f143 setelah f267 menghasilkan PNG identik. Pengujian mencakup still terpilih dan rentang pendek, tanpa pemeriksaan setiap frame pada resolusi penuh.

### Benchmark lokal V2.1B

Satu bundle dan browser, `renderFrames` f098–103, swangle, concurrency 1, PNG skala 0,4 (432×768), urutan sesuai tabel. Kamera dan area sama. Ketiga pengukuran mencakup inisialisasi halaman tanpa bundling dan encode. Semua 18 PNG terbaca.

| openShop | activity | Total enam frame | Rata-rata f099–103 |
| --- | --- | ---: | ---: |
| false | false | 15,475 dtk | 1,814 dtk/frame |
| true | false | 14,189 dtk | 1,682 dtk/frame |
| true | true | 18,627 dtk | 2,143 dtk/frame |

Total transaksi aktif bertambah 20,4% dari set lama tanpa aktor dan 31,3% dari ruang baru kosong. Ruang pelayanan berbagi ClayLibrary di blok statis. Rak lama dan rak baru tidak pernah dimuat bersamaan. Render S4 terpisah masih berjalan saat benchmark, sehingga selisih kecil antarvarian kosong perlu diuji ulang di mesin idle sebelum menarik kesimpulan. Perbandingan ini berlaku untuk shot yang sama di Life B, bukan perkiraan biaya episode penuh.

### V2.1B · Revisi uang kertas Rp5.000

Perubahan dari `57b87e1` terbatas pada [Banknote di ServiceBay.tsx](../../../src/shared/three/sets/lane/ServiceBay.tsx) dan catatan ini. Uang fiktif Dunia Ijal memakai palet cokelat, motif kawung, ilustrasi burung, nomor seri rekaan dan nominal di antara kedua genggaman. Geometri tipis dengan tekukan tengah serta sudut melengkung menggantikan blok berlabel. Tekstur dan geometri dibuat sekali per instance.

Untuk cerita lain, pasang `<Banknote />` dalam group tangan atau di atas meja. Ukuran lokal X × Z adalah 0,144 × 0,296, tebal 0,0012. Letakkan origin 0,005 unit di atas permukaan dengan sisi cetak menghadap +Y dan sumbu panjang sejajar Z. Pada baki, origin Y=0,853 dan alas Y=0,848. Titik pegang, transaksi, karakter, lokasi, kamera dan durasi 360 frame tetap.

- [Pembayaran dan baki](../../../out/v21b/banknote.jpg) memperlihatkan f119, f143 dan f196. [Kontak botol](../../../out/v21b/bottle.jpg) memperlihatkan f256 dan f267. Keduanya potongan still 1080×1920. Gambar QA awal V2.1B di atas mendokumentasikan desain lama.
- PNG resolusi penuh f143 dan f196 identik byte demi byte saat diuji ulang dalam urutan terbalik setelah f267. Kontak tangan dengan botol terlihat dari kedua sisi pada f256 dan f267. PNG botol skala 0,4 cocok dengan baseline. Pemeriksaan numerik 360 pose memberi selisih maksimum titik serah 0,003 unit untuk uang dan 0,007 untuk botol.
- [Scrub di Studio](../../../out/v21b/scrub.jpg) pada satu sesi Life B mengikuti f119 → 143 → 196 → 256 → 267 → 196 → 143. Tidak ada lompatan posisi properti pada sampel yang diulang. Validasi hanya menggunakan Studio dan still, tanpa MP4 atau perubahan V2.1C.
- `npm run lint`, `node_modules/.bin/tsc --noEmit` dan `git diff --check` lulus.

## V2.1C — Mobility & Street Life · 31 Desember 2026

**Menunggu review Eric.** Baseline V2.1B setelah revisi uang `4389d79`, head implementasi `74a14c3` di `feat/ijal-neighborhood-life-v21`. Tidak ada perubahan audio, episode lama, posisi landmark atau pekerjaan V2.2. Hanya Studio dan sampel PNG, tanpa render MP4.

Buka [Shared / Universe-Neighborhood-Life-C](http://localhost:3000/Universe-Neighborhood-Life-C) di Studio (`npm run dev`). Preview 1080×1920, 30 fps, 320 frame (10,67 detik). Di panel Props, ubah `density` pada f173. [Perbandingan sepi, normal, ramai dari kiri ke kanan](../../../out/v21c/density.jpg) memakai waktu, set dan lensa identik. Dropdown memakai Zod 4.6.7 yang sudah terpasang melalui Remotion dan kini dideklarasikan langsung.

| Mode | Aktor yang aktif |
| --- | --- |
| sepi | Ijal dan pesepeda |
| normal | Ditambah pembawa belanjaan dan ibu menyiram di teras |
| ramai (default) | Ditambah penyapu di seberang serta pemilik warung menata minuman. Pemilik terlihat dari arah warung, di luar bingkai f173. |

### Peta, aktivitas dan kamera

- Ijal keluar dari `marks.start`, melewati bukaan pagar dan pelat X sekitar 0. Ia berhenti di Z=2,89 pada f059, menoleh, mengangkat tangan lalu lanjut f080 menuju halaman rumah balkon X=−0,40, Z=7,63 pada f198. Tidak ada perpindahan lokasi rumah atau penetapan relasi canon.
- Pesepeda berhelm hijau toska membawa bungkusan di keranjang depan menuju simpang, dari X=−7,80 ke 10,30 pada Z=4,70. Ia memperlambat laju dari 0,074 ke 0,016 unit/frame selama f040–100 dan mengangguk kepada Ijal. Ia menambah kecepatan lagi pada f140–190 setelah jalur di depannya bebas. Motor biru tetap satu di teras lama.
- Pembawa belanjaan mengambil jalur dari sisi konter X=10,15 lewat pelat di depan Warung Pagi, berbelok ke barat mengikuti busur radius 1,04 dan berjalan di Z=3,36. Ia melambaikan tangan saat berpapasan dengan pesepeda. Rute berlanjut di luar shot menuju akses barat X=−7,20 pada f426.
- [MobilityPreview](../../../src/shared/three/universe/MobilityPreview.tsx) memakai ShotCamera V2. Wide dari barat f000, Ijal di gerbang f045, reaksi pesepeda f085, penyeberangan f106, reverse dari simpang f157, papasan f195, kamera samping f244 dan arah warung f280. Kamera samping digeser untuk menjauhi ibu serta skuter. [Awal, kedua sisi cut dan akhir](../../../out/v21c/cuts.jpg) dan [Studio](../../../out/v21c/studio.png) disimpan lokal di `out/v21c`, diabaikan Git.

### Pemakaian per adegan

Gunakan [StreetLife](../../../src/shared/three/sets/lane/StreetLife.tsx) di dalam Neighborhood dengan ClayLibrary yang sudah tersedia. Atur `overrides` per shot, atau pasang [ResidentActivity](../../../src/shared/three/sets/lane/Residents.tsx) dengan `activity: "errand"` secara terpisah. Hindari memasang aktor yang sama dua kali. Aktifkan `openShop` untuk pemilik warung dan `frontage` untuk sisi seberang.

```tsx
<Neighborhood openShop areas={["home", "terrace", "corner", "frontage"]}>
  <StreetLife
    density="normal"
    overrides={{ owner: true, gardener: false }}
    walk={crossing}
    ride={schoolRun}
    errand={{
      ...marketWalk,
      visible: [0, 320],
      wave: 165,
      look: { yaw: 0.69, frames: [163, 211] },
    }}
  />
</Neighborhood>
```

[Modul mobility](../../../src/shared/three/sets/lane/mobility.ts) mengekspor preset dan tipe. Koordinat rute adalah [X, Z] dunia. Tiap elemen `legs` berisi `to`, `depart`, `arrive` dan opsional `stride` serta `exitRadius`. Urutkan segmen berdasarkan frame. Jeda antarsegmen menjadi waktu berhenti dan berputar menuju segmen berikutnya. Dengan radius positif, pejalan bergerak sepanjang Z dahulu lalu berbelok seperempat lingkaran ke X. Tanpa radius, jalur lurus. Arah badan mengikuti lintasan, yaw pandangan relatif dalam radian. `visible` mencakup frame awal dan mengecualikan batas akhir. `wave` menandai awal sapaan.

[Bicycle](../../../src/shared/three/sets/lane/Bicycle.tsx) dapat dipakai sendiri dengan `cue` bertipe `Ride`, `look` dalam radian dan `nod` antara 0–1. `brake` dan `resume` relatif ke `start`. Jarak dari integral kecepatan menentukan putaran roda dan pedal. Lutut diselesaikan dari pinggul dan pergelangan kaki, sepatu mengikuti pedal dan kedua tangan mengikuti setang. Kecepatan dan respons diatur per adegan. Jika memindahkan rute atau waktu temu, sesuaikan cue reaksi dan kamera serta periksa ulang ruang bebas.

### QA dan biaya render

- `npm run lint`, `tsc --noEmit` dan `git diff --check` lulus. [Scrub Studio](../../../out/v21c/scrub.jpg) f096 → 133 → 205 → 133 → 096 menghasilkan nol piksel berbeda pada area preview 279×498 untuk kedua pasangan. PNG f091 dan f133 yang diambil ulang setelah f319 identik byte demi byte.

- Uji numerik 320 frame pada mode ramai. Jarak horizontal minimum pusat sepeda dengan Ijal 1,458 unit pada f133 dan dengan pembawa belanjaan 1,340 pada f203. Jarak kamera minimum ke sumbu tegak aktor setinggi 1,95 unit sekitar 0,649. Jarak ke sumbu ibu menyiram 0,813 setelah koreksi lintasan. Semua pusat pejalan yang melintasi Z=2,076–2,40 berada di pelat yang sah.
- Penguncian sepatu memakai titik tengah langkah dan offset pinggul dari rig sculpted. Perubahan posisi pusat sol yang sama pada dua frame berturut-turut saat menapak di bawah 10⁻¹² unit dalam model kinematika. Radius roda 0,321. Jarak antarsampel sama dengan perubahan sudut roda dikali radius dalam toleransi 10⁻¹⁰. Kedua ruas kaki pesepeda tetap 0,365 unit. Pemeriksaan numerik ini memakai titik acuan rig, dilengkapi still terpilih. Tidak ada simulasi benturan tiap segitiga mesh atau verifikasi visual seluruh frame pada ukuran penuh.
- `remotion compositions --is-production=false` menghasilkan 180 → 181 entri. Seluruh baris metadata lama dan urutan relatifnya cocok. PNG skala 0,4 identik byte demi byte dengan baseline pada Life A f091/366, Life B f143/256, S4 Ep05 f030 dan Connected Neighborhood f199.

Benchmark Remotion `renderFrames` berurutan pada satu bundle dan browser, swangle, concurrency 1, f168–173 inklusif, PNG skala 0,4 (432×768). Semua 18 PNG terbaca. Kamera reverse, set, pencahayaan dan gerak dua aktor utama sama.

| Mode | Total enam frame | Rata-rata f169–173 |
| --- | ---: | ---: |
| sepi | 6,381 dtk | 0,688 dtk/frame |
| normal | 6,529 dtk | 0,759 dtk/frame |
| ramai | 6,528 dtk | 0,752 dtk/frame |

Waktu total mencakup inisialisasi halaman, tanpa bundling atau encode. Satu putaran pendek dengan urutan tetap, cache dan beban mesin dapat memengaruhi selisihnya. Sebagian warga berada di luar bidang kamera. Selisih 1 ms antara normal dan ramai terlalu kecil untuk menyimpulkan perbedaan kinerja. Angka ini tidak mewakili seluruh shot atau biaya 1080p.

## V2.2 — Visual Polish & Art Direction

V2.1C disetujui Eric pada baseline `32b9dbd`. Head implementasi V2.2 `d309dba`, branch `feat/ijal-neighborhood-life-v21`. **Menunggu review Eric** di [Studio / Shared / Universe-Visual-Polish-V22](http://localhost:3000/Universe-Visual-Polish-V22). Tidak ada perubahan VO, MP4, merge ke main atau pekerjaan V2.3.

### Cara membandingkan

Preview vertikal 1080×1920, 30 fps, 720 frame. Tiap pasangan mengulang 36 frame dengan waktu lokal, gerak kamera, aktor, pose, properti dan area yang sama. `view="banding"` memainkan V2.1C lalu V2.2. Pilih `V2.1C` atau `V2.2` di Props untuk menahan satu versi pada kedua putaran. `labels=false` menyembunyikan keterangan. `light="otomatis"` mengikuti shot, dengan override pagi, siang atau sore untuk V2.2. V2.1C hanya memiliki cahaya pagi. Tiga pasangan terakhir mengulang gerakan yang sama dari arah simpang untuk membandingkan suasana.

| Adegan | Frame acuan V2.1C | Frame acuan V2.2 |
| --- | ---: | ---: |
| Gang dari barat | 16 | 52 |
| Rumah Ijal | 88 | 124 |
| Ijal menyapa | 160 | 196 |
| Warung Pagi | 232 | 268 |
| Penjual menerima pesanan | 304 | 340 |
| Pembayaran | 376 | 412 |
| Serah terima teh | 448 | 484 |
| Gang dari timur | 520 | 556 pagi, 628 siang, 700 sore |

### Pemakaian di adegan lain

```tsx
<StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.08}>
  <ShotCamera shots={shots} duration={durationInFrames} />
  <MiniatureLens focus={2.1} />
  <Neighborhood quality="pagi" openShop areas={["corner"]}>
    <WarungActivity scene={morningSale} />
  </Neighborhood>
</StudioCanvas3D>
```

- [Neighborhood](../../../src/shared/three/sets/lane/Neighborhood.tsx) tanpa `quality` mempertahankan set lama. [Daylight](../../../src/shared/three/sets/lane/Daylight.tsx) mengatur sudut matahari, hemisfer, pantulan, langit, kabut, lampu konter dan shadow map 2048². Area tunggal `corner` memusatkan bayangan pada konter. Pagi menyinari gang dari barat peta, siang lebih tegak dan netral, sore dari arah simpang dengan bayangan panjang. Arah artistik ini memakai sumbu lokal set.
- [Surfaces](../../../src/shared/three/sets/lane/Surfaces.tsx) memakai satu tekstur relief periodik 256² dan material per warna pada pustaka set statis terpisah. Skala objek menentukan koordinat tekstur. Palet kayu dan terakota memilih pola urat atau sambungan genteng. Warna baru memakai permukaan matte berpori secara default. Paving, pasir, tepian bata dan daun kering tergambar pada satu bidang Y=0 dengan tekstur berulang 1024². Posisi drainase, pelat dan rute sama. Daun di tajuk memakai satu instanced mesh per pohon.
- [Warung](../../../src/shared/three/sets/lane/Frontages.tsx) mendapat lis, penyangga kanopi, papan matahari terbit dan lampu gantung. Konter berurat kayu, peti buah berdaun dan [label minuman melingkar](../../../src/shared/three/sets/lane/Packaging.tsx) mengikuti properti lama sampai ke tangan Ijal. Tidak ada perubahan rig, anchor transaksi maupun wajah.
- [MiniatureLens](../../../src/shared/three/universe/MiniatureLens.tsx) opsional, satu per canvas. `focus` adalah jarak sepanjang arah kamera dalam unit dunia. Pass ini membaca kedalaman frame yang sedang dirender untuk oklusi lokal, pengaburan latar dan vignette ringan sebelum ACES. Tidak menyimpan histori antarframe. Gunakan fokus sekitar 1 untuk insert, 2 untuk potret dan 15–16 untuk wide seperti [contoh shot](../../../src/shared/three/universe/VisualPolish.tsx). Lepas lensa untuk menghemat target HDR multisample dan pass layar penuh. Oklusi layar hanya memperhitungkan permukaan yang terlihat dan blur latar ini merupakan pendekatan optik.

### QA dan biaya render

- Lulus `npm run lint`, `tsc --noEmit`, `git diff --check`. Registry `remotion compositions --is-production=false` 181 → 182. Seluruh metadata dan urutan relatif komposisi lama identik. Empat PNG skala 0,4 identik byte demi byte dengan baseline pada Life A f091, Life B f143, Life C ramai f173 dan S4 Ep05 Tutup Buku f030.
- Review menemukan bayangan gang berubah setelah kamera konter mempersempit volume bayangan. Directional light kini dibuat ulang saat jangkauan berganti agar Three memperbarui proyeksi. [Uji ulang di Studio](../../../out/v22/scrub.jpg) f052 → 484 → 052 → 484 menghasilkan 0 piksel berbeda untuk masing-masing pasangan pada area preview 279×498. Lensa memakai kedalaman frame saat ini. Pemeriksaan visual berbasis sampel, tidak mencakup setiap frame atau semua GPU.
- Penyesuaian setelah review still mencakup pengurangan blur wide, menghindari kabel di atas genteng, menjaga kepala Ijal di dalam bingkai saat melambaikan tangan, dan merapikan batas cetak pada botol. [Studio](../../../out/v22/studio.png), [gang dan warung](../../../out/v22/set.jpg), [rumah, Ijal dan transaksi](../../../out/v22/detail.jpg), [variasi waktu](../../../out/v22/waktu.jpg) tersimpan di `out/v22` lokal yang diabaikan Git.

Sampel Remotion `renderFrames` PNG, Chrome swangle, concurrency 1, skala 0,4 (432×768), cahaya pagi, label dimatikan. Shot gang f013–018 dan warung f264–269 menggunakan override `view` pada frame yang sama. Satu bundle dan browser, berurutan gang lama → baru lalu warung baru → lama. Total termasuk inisialisasi halaman, tanpa bundling dan encode. Kolom terakhir mengukur rata-rata lima frame setelah frame pertama.

| Shot | Versi | Total enam frame | Detik/frame setelah awal |
| --- | --- | ---: | ---: |
| Gang | V2.1C | 6,911 dtk | 0,789 |
| Gang | V2.2 | 13,115 dtk | 1,498 |
| Warung | V2.1C | 5,893 dtk | 0,663 |
| Warung | V2.2 | 12,492 dtk | 1,441 |

Total naik sekitar 90% pada gang dan 112% pada warung. Preset menambah kompilasi shader, sampling relief, resolusi bayangan dan satu pass kedalaman HDR. Satu putaran pendek ini tidak mengisolasi biaya tiap komponen. Cache dan beban mesin bisa memengaruhi hasil. Jangan mengekstrapolasi ke resolusi penuh, GPU lain atau keseluruhan episode.

Opsi `lens=false` di Props mempertahankan material dan lampu, melewati oklusi, blur dan vignette. Pada percobaan terpisah di gang, enam frame selesai dalam 13,400 detik dengan rata-rata 1,418 detik/frame setelah frame awal. Sampel warung tanpa lensa berbarengan dengan uji Studio sehingga tidak dipakai sebagai perbandingan. Belum ada bukti bahwa mematikan lensa saja memangkas waktu total secara konsisten.

## V2.2 — Revisi cahaya dan profil produksi

Visual Polish disetujui pada `39b4518`. Revisi `9318435` di `feat/ijal-neighborhood-life-v21` menunggu review Eric. [Buka Universe-Visual-Polish-V22](http://localhost:3000/Universe-Visual-Polish-V22). Durasi, cue, kamera, blocking, transaksi, model, audio dan komposisi terdahulu dipertahankan.

### Review visual

- [Perbandingan cahaya](../../../out/v22-profiles/lighting.jpg) memakai cinematic sebelum dan sesudah, dari kiri ke kanan pada setiap pasangan. Baris atas menampilkan pagi f052 dan siang f628, baris bawah sore f700 dan konter f412. Posisi, lensa, kepadatan dan waktu lokal setiap pasangan sama. Pada pagi dan siang garis atap, pagar dan pohon jauh kini terbaca melalui kabut. Di sore hari bayangan panjang tetap hangat dengan tekstur paving yang lebih jelas.
- [Daylight](../../../src/shared/three/sets/lane/Daylight.tsx) memulai kabut lebih jauh dan mengganti warna putih kekuningan dengan pasir hangat (pagi, rentang 14–56) atau biru langit (siang, 15–58). Pada sore hari, hemisfer langit lebih terang dan intensitas matahari turun sedikit untuk mengimbangi fill. Arah matahari, lampu warung dan exposure ACES 1,08 tetap. Pada PNG 432×768, rata-rata nilai abu-abu pada paving teduh f700 di area (170,625)–(260,752) naik dari 84,6 menjadi 106,4 dari 255. Close-up pembayaran pagi f412 cinematic identik piksel demi piksel dengan V2.2 sebelumnya.
- Di Props pilih `view="profil"` untuk membandingkan [production dan cinematic](../../../out/v22-profiles/profiles.jpg) secara berurutan, masing-masing 36 frame. Pasangan acuan f016/052 untuk gang dan f376/412 untuk pembayaran. Mode ini memilih profil otomatis. Untuk mengunci satu profil pilih `view="V2.2"` lalu `profile`. Mode default `banding` tetap membandingkan V2.1C dengan V2.2. `light`, `lens` dan `labels` tetap tersedia.

### Integrasi

Gunakan satu nilai [QualityProfile](../../../src/shared/three/sets/lane/quality.ts) per shot di dalam StudioCanvas3D dengan cinematicToneMapping. Contoh di bawah memakai area terbatas untuk insert transaksi.

```tsx
const profile: QualityProfile = "production";
return (
  <>
    <ShotCamera shots={shots} duration={durationInFrames} />
    <MiniatureLens profile={profile} focus={1.05} />
    <Neighborhood profile={profile} quality="pagi" openShop areas={["corner"]}>
      <WarungActivity scene={morningSale} />
    </Neighborhood>
  </>
);
```

| Parameter | production | cinematic (default V2.2) |
| --- | ---: | ---: |
| Shadow map gang | 1536² | 2048² |
| Shadow map konter saja (`areas={["corner"]}`) | 1024² | 2048² |
| Pasangan sampel oklusi / sampel blur | 7 / 12 | 10 / 16 |
| Target HDR pada drawing buffer 1080×1920 | 900×1600 | 1080×1920 |

Tanpa `quality`, Neighborhood tetap memakai set legacy. Profil berlaku saat V2.2 aktif. [MiniatureLens](../../../src/shared/three/universe/MiniatureLens.tsx) mempertahankan MSAA 4× dan melakukan komposit pada resolusi keluaran. `lens=false` di preview melewati seluruh lensa termasuk skala HDR. Kedua profil memakai tekstur dan geometri bersama dalam pustaka set yang sama, tajuk instanced dan area set yang sama per shot. Area tunggal konter sudah membatasi jumlah bangunan. Cakupan bayangan tetap ±4,6 di konter dan ±16 di gang agar tidak memotong bayangan dari luar bingkai. Pergantian ukuran peta atau cakupan membuat ulang sumber bayangan. Pola sampel tetap tanpa jitter atau histori frame.

### QA dan benchmark

- `npm run lint`, `tsc --noEmit` dan `git diff --check` lulus. `remotion compositions --is-production=false` mempertahankan 182 baris metadata beserta urutannya. PNG 432×768 Life A f091, B f143, C ramai f173 dan S4 Ep05 f030 identik byte demi byte dengan acuan lama.
- Saat memeriksa still 1080×1920, sampel kedalaman pecahan setelah pembesaran menyebabkan garis berulang di paving dan tajuk pohon. Pasangan sampel oklusi production kini memakai offset bulat pada tekstur kedalaman. [Potongan resolusi penuh](../../../out/v22-profiles/crops.png) memperlihatkan production di kiri dan cinematic di kanan. Di production, tepi daun, bayangan dan tulisan halus uang sedikit lebih lunak. Nominal, jari dan serat konter tetap terbaca. Gunakan production untuk aktivitas umum dan cinematic untuk insert atau shot dengan tulisan kecil.
- Metode ukur memakai Remotion renderFrames, Chrome swangle, concurrency 1, PNG skala 0,4 (432×768), `view="V2.2"`, pagi, lensa aktif dan label mati. Empat frame berurutan per sampel, gang f051–054 dan pembayaran f411–414. Langkah pertama pada baseline 39b4518 menghasilkan 10,917 dtk dan 9,334 dtk termasuk startup. Eksperimen awal mengganti ukuran shadow map dan sampel lensa saja. Dibandingkan cinematic dalam dua pengulangan, rata-rata setelah frame awal turun sekitar 6% di gang dan 5% di konter. Karena selisihnya kecil, production juga mengurangi dimensi target HDR menjadi 5/6 pada kedua sumbu.
- Uji akhir menggunakan satu bundle dan browser, tanpa render lain secara bersamaan. Urutan pertama gang production → cinematic lalu konter cinematic → production. Urutan kedua dibalik. Total memasukkan startup halaman, tanpa bundling dan encoding. Kolom terakhir mengambil enam selang waktu setelah frame awal dari dua putaran. Waktu pendek ini sensitif terhadap startup, cache dan beban mesin, sehingga tidak mewakili biaya render episode atau GPU lain.

| Shot | Profil | Total 1 (dtk) | Total 2 (dtk) | Rata-rata setelah awal (dtk/frame) |
| --- | --- | ---: | ---: | ---: |
| Gang | production | 9,380 | 8,518 | 1,249 |
| Gang | cinematic | 10,243 | 10,076 | 1,526 |
| Pembayaran | production | 7,651 | 7,553 | 1,106 |
| Pembayaran | cinematic | 9,853 | 9,564 | 1,512 |

Pada sampel akhir, rata-rata waktu setelah frame awal turun 18% di gang dan 27% di konter. Dengan startup dihitung, penurunan waktu total empat frame masing-masing 12% dan 22%. Semua 16 pasangan PNG dari pengulangan identik byte demi byte. Pada frame berurutan yang diperiksa, bayangan kontak tetap mengikuti aktor dan tangan tanpa kedipan yang terlihat. Validasi ini terbatas pada sampel.

[Scrub Studio](../../../out/v22-profiles/scrub.jpg) mode banding f052 → 412 → 052 → 412 menghasilkan nol piksel berbeda untuk kedua pasangan pada area preview 279×498. Uji render dua frame berurutan pada batas mode profil f395 → 396 menampilkan pengulangan transaksi dari awal sesuai timeline. [Tampilan Studio](../../../out/v22-profiles/studio.png) dan gambar QA berada di `out/v22-profiles` lokal yang diabaikan Git. Tidak ada render MP4, merge ke main atau pekerjaan V2.3.

## V2.3 — Playbook produksi

**Checkpoint untuk review Eric** · `feat/ijal-neighborhood-life-v21` · baseline dan kode rehearsal `5edec73`. [Playbook](PRODUCTION_PLAYBOOK.md) serta [template brief dan checkpoint](PRODUCTION_BRIEF.md) terhubung dari indeks dan roadmap. Cakupan perubahan hanya dokumentasi. Seluruh kebutuhan latihan tersedia pada preview lama. Tidak ada komposisi, helper, episode publik, TTS atau MP4 baru. PRD, naskah, audio, S4 dan P1 tetap utuh.

### Audit singkat

- [Kursi Ketiga](../Mulai%20dari%20Nol/prd_mulai_dari_nol_p1_kursi_ketiga.md) dipakai sebagai acuan kontinuitas. `Neighborhood patio` menggeser pot, sementara meja bulat dan tiga kursi dibuat oleh `Patio` lokal di kavling rumah Ijal. Animasi kopi terikat frame P1. Pertahankan letak dan akses saat menulis blocking baru. `lots.terrace` adalah rumah tetangga.
- Pemeriksaan baca-saja P1 menunjukkan 10 scene termasuk tiga scene hening, 2.202 frame pada 30 fps (73,4 detik). ID Ijal, Raka dan Lole pada script cocok dengan `kar-voices.json`. Standar 90–120 detik berlaku untuk cerita baru. [Jabatan Apa?](../Mulai%20dari%20Nol/prd_mulai_dari_nol_p2_jabatan_apa.md) masih kandidat 82 detik. Bila dipilih, tinjau taruhan dan pilihan Raka sebelum VO, tanpa menambah filler atau menganggap ia sudah diterima.
- FFprobe mengonfirmasi pembulatan durasi ke atas pada 30 fps cocok dengan `voDurationFrames` untuk tujuh MP3 P1 dan enam MP3 pilot Paket. Caption berada dalam durasi klip, speaker turn dalam durasi scene, panjang envelope per speaker cocok dengan frame scene. FFmpeg dapat mendekode 8 berkas audio lokal P1 dan 10 pilot termasuk foley. Ini menguji berkas serta metadata, belum mengesahkan kualitas bunyi atau memastikan model suara dari rekaman.

### Rehearsal dan bukti

Pertanyaan penyutradaraan latihan ini ialah apakah penonton bisa mengikuti siapa yang memegang uang dan teh ketika perhatian berpindah dari wajah ke tangan. Gunakan [Studio V2.2](http://localhost:3000/Universe-Visual-Polish-V22) dengan `view=profil`, `light=pagi` atau otomatis pada shot berikut, label dan lensa aktif. [Empat still terpilih](../../../out/v23/warung.jpg) memakai dua profil pada satu transaksi yang sama. Timeline perbandingan mengulang setiap shot. Gunakan frame acuan berikut untuk menelusuri aksi secara kronologis.

| Frame Studio | Frame morningSale | Keputusan yang diperiksa |
| ---: | ---: | --- |
| 232 | 16 | Production wide menunjukkan arah masuk Ijal, papan, konter dan penjual. |
| 304 | 71 | Production OTS memperlihatkan respons penjual di balik bahu Ijal. |
| 420 | 144 | Cinematic memperlihatkan uang Rp5.000 di antara dua tangan. |
| 492 | 259 | Cinematic memperlihatkan kedua tangan, tatapan ke botol dan label teh. |

- [Life B](http://localhost:3000/Universe-Neighborhood-Life-B) menyediakan aksi kontinu 360 frame. [Sampel perpindahan](../../../out/v23/contact.jpg) di f139/146/152 dan f254/261/267 memperlihatkan kedua grip di sekitar saat berpindah. [Baki dan respons](../../../out/v23/continuity.jpg) di f194/314 menutup pengecekan posisi uang dan arah perhatian Ijal. Kontak siku, jari dan kaki dinilai secara visual pada sampel. Pada reverse f314 tangan di belakang botol kurang terlihat, sehingga insert sebelumnya penting.
- Dua preview tersebut senyap. Dua gambar terakhir pada lembar yang sama berasal dari [pilot internal](http://localhost:3000/Paket-Salah-Alamat). Klip `drop` mulai f438, f465 memakai indeks lokal 27 dengan envelope Ijal 0,19. Caption “Pak, ini paket warung.” terbaca, tetapi kotaknya menyentuh jambul. Pada f956 respons Bapak terbaca di bawah. Jaga jarak dari siluet saat menempatkan subtitle episode baru.
- PNG f420 dan f304 identik byte demi byte setelah kembali dari f492. [Scrub Studio](../../../out/v23/scrub.jpg) mode banding f420 → 492 → 420 menghasilkan nol piksel berbeda di area preview 279×498. Bukti visual lokal di `out/v23` diabaikan Git. Frame dan mode di atas dapat dipakai kembali di checkout lain.

### Gate dan batas verifikasi

`npm run lint`, `tsc --noEmit` dan pemeriksaan TypeScript atas contoh TSX playbook lulus. Registry `remotion compositions --is-production=false` mempertahankan urutan dan metadata 182 komposisi. Enam still swangle PNG skala 0,4 (432×768) cocok byte demi byte dengan acuan lokal V2.2 pada Life A f091, B f143, C ramai f173, S4 Ep05 f030 dan V2.2 f052 production serta f412 cinematic (view V2.2, pagi, lensa aktif, label mati).

Bukti terbatas pada frame terpilih dan simulasi ukuran kecil di desktop. Tidak ada pemeriksaan seluruh animasi, uji speaker HP fisik, penilaian dengar mix, atau review kreatif lintas model. Untuk produksi pertama, pilih satu PRD bersama Eric, isi brief, lalu periksa konflik, durasi, status VO dan kontinuitas sebelum memulai tahap yang disetujui.

## 31 Desember 2026 — Kursi Ketiga, checkpoint preview P1

[PRD](../Mulai%20dari%20Nol/prd_mulai_dari_nol_p1_kursi_ketiga.md) · [Playbook](PRODUCTION_PLAYBOOK.md) · [Studio lokal](http://localhost:3017/DuniaIjal-MulaiDariNol-P1)

Baseline `ed2a2e2` dengan `script.json`, `timing.json` dan audio Gemini lokal. Komposisi existing 1080×1920, 30 fps, **3.325 frame (110,83 detik)**. Ada 12 adegan, 38 shot, 24 giliran bicara dan 207 token subtitle setelah koreksi tampilan. Durasi mengikuti rekaman. Tunggu review Eric sebelum render atau publikasi.

- [Video](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Video.tsx) memakai pagi, profil production untuk ruang dan cinematic untuk detail wajah di teras serta layar HP. Kamera dan dialog memakai frame komposisi. Audio dan FloatingCaptions memakai satu Sequence dengan delay VO sekali. Gang dua sisi, pesepeda, warga menyapu dan menyiram aktif sesuai area kamera.
- Modul lokal `src/episodes/dunia-ijal-mulai-dari-nol-p1/performance.ts` memisahkan jam gerak kopi dan duduk dari VO. Pertahankan `seats` dan default `Patio` karena dipakai S4 EP5. Cek kursi kosong f364, tuang f429, sambutan f820, lalu tiga kursi terisi di f3324. Lokasi tetap di kavling Ijal.
- f1292–1882 memuat pesan keluarga. Cek HP f1340–1436, reaksi Lole, lalu putaran pergelangan dan HP telungkup f1810. Ijal mendorong mug setelah itu. f2339–2870 memuat keputusan Raka. Perhatikan bahu dan tatapan, respons Lole f2682, anggukan dan pegangan mug f2841. Permintaan review CV mulai di adegan f2871.
- Jalankan `python3 scripts/kursi_foley.py` untuk membuat ulang `sfx/foley-revisi.wav` lokal setelah timing tersedia. Simpan MP3 lokal termasuk dua dialog baru dan tiga `sfx_laugh_<tokoh>.mp3`. Envelope `laugh.json` berasal dari RMS klip masing-masing. Tawa masuk bergiliran f3246, 3262 dan 3272. Klip trio tidak ditumpuk. Checksum 13 MP3, WAV lama dan kedua JSON masukan tetap. Simulasi penjumlahan PCM mono 24 kHz dengan gain adegan menghasilkan puncak sampel −4,32 dBFS. Uji ini tidak menilai timbre, true peak atau speaker.

**QA preview.** Lint, TypeScript dan registry lulus. Dari 182 entri hanya durasi P1 yang berubah. Still swangle skala 0,4 untuk A f91, B f143, C ramai f173 dan S4 EP5 f30 identik byte dengan acuan V2.3. Perbandingan visual S4 EP5 f3030 dengan P1 f364 memperlihatkan tata letak teras yang sama. Sampling dua arah seluruh 3.325 frame memberi hasil sama untuk blocking, shot, HP, clock aksi, dialog dan tawa. Still P1 f1340 identik ketika diuji lagi setelah f1436 dan f1810. Ketinggian sudut bawah HP saat diletakkan sama dengan permukaan meja (Y 0,71).

Playback Studio headless dari awal mencapai tawa f3301, lalu f3324 diperiksa langsung. Browser software melewatkan banyak frame. Setelah playback, framing, grip HP, tatapan dan level ambience disempurnakan dengan pemeriksaan terpilih. Semua MP3 dan WAV revisi yang disajikan Studio cocok dengan file lokal. Review berikutnya perlu menilai kelancaran gerak, sinkronisasi perseptual, VO baru terhadap Take B, tawa dan mix di headphone serta HP fisik. Belum ada render MP4.

## V2.4A — Baseline playback dan ekspor GPU

[Audit, benchmark dan checkpoint P1 3.325 frame](V2_4A_PERFORMANCE_BASELINE.md). Vulkan opt-in masih kehilangan subtitle pada sebagian frame. Swangle tetap default untuk master.

## V2.4A.1 — Keandalan overlay Vulkan

[Diagnosis, benchmark dan uji regresi](V2_4A_1_OVERLAY_RELIABILITY.md). Jalur opt-in pindah ke Chrome Headless Shell dengan Vulkan. Empat putaran pada lima rentang lulus tanpa kehilangan overlay yang teramati. GPU tetap eksperimental dan Swangle tetap default.

## V2.4B — Fast Preview di Studio

Tekan **Alt+P** pada P1, Life C atau Visual Polish V2.2 untuk beralih antara Fast Preview dan Full Quality. [Panduan dan hasil uji](V2_4B_FAST_PREVIEW.md). Median playback teras berubah dari 12,55 ke 24,44 FPS. Empat PNG dan empat MP4 hasil ekspor sampel tetap identik dengan baseline masing-masing.

## V2.4C — Efisiensi scene Three.js

[Profil dan verifikasi Full Quality](V2_4C_SCENE_EFFICIENCY.md). Median timeline teras 19,92 → 22,54 FPS pada pengukuran ulang. Alokasi buffer dan redraw saat pause turun. Empat rentang MP4 Vulkan identik dengan baseline, tanpa percepatan ekspor yang meyakinkan.

## V2.4D — Turbo Render

[Hasil benchmark dan QA](V2_4D_TURBO_RENDER.md). `npm run render:turbo` memakai Vulkan Headless Shell concurrency 4 secara opt-in. Median dialog 300 frame 20,50 detik, hemat 11,5% dari Vulkan 2. Seluruh 2940 frame pembanding lulus terhadap Swangle. Hasil terbatas pada RADV Rembrandt mesin uji. Swangle tetap default dan ekspor episode penuh menunggu review Eric.

## V2.4E — Validasi produksi P1 penuh

[PASS teknis dan master QA](V2_4E_PRODUCTION_VALIDATION.md). Turbo merender 3325 frame dalam 193,79 detik, ditambah bundling 2,89 detik. Seluruh frame didekode dan 398 pasangan dibandingkan dengan sampel Swangle. Turbo direkomendasikan sebagai jalur pertama pada mesin uji, dengan fallback Swangle. Menunggu review Eric. Belum dipublikasikan.

## V2.5A — Prototipe tubuh Ijal

[Review A/B, sumber Blender dan benchmark](V2_5A_CHARACTER_REFINEMENT.md). Varian organik S3 tersedia secara opt-in di Shared-Ijal-Organic-V25A. Legacy tetap default. Menunggu review Eric sebelum migrasi.

## V2.5B — Ijal Premium dan acting

[Review visual, kontak kaki dan mug, benchmark](V2_5B_CHARACTER_POLISH.md). Shared-Ijal-Polish-V25B membandingkan V2.5A dengan Premium untuk lima emosi dan adegan kontinu 12 detik. Varian baru tetap opt-in sambil menunggu persetujuan Eric.

## V2.5B.1 — Mata dan rambut Ijal

[Perbandingan A/B/C/D dan QA](V2_5B_1_FACE_HAIR.md) di Shared-Ijal-Face-V25B1. C Klasik direkomendasikan untuk review Eric dan Queenly. Kedua pilihan baru tetap opt-in pada tubuh Premium.

## V2.5B.2 — Ijal Klasik two-block

[Review C asli dan two-block](V2_5B_2_CLASSIC_TWO_BLOCK.md) tersedia di Shared-Ijal-TwoBlock-V25B2. Eric memilih wajah C. Rambut dan kelopak baru dapat dipilih lewat headStudy pada tubuh Premium. Episode lama tetap memakai konfigurasi sebelumnya.

## V2.5C.1 — Lole Premium

Eric menyetujui C Two-block sebagai standar Ijal V2.5 untuk produksi baru. Konfigurasi ada di [Production Playbook](PRODUCTION_PLAYBOOK.md). [Lole Premium](V2_5C_1_LOLE.md) tersedia secara opt-in di `Shared-Lole-Premium-V25C1` dan menunggu review Eric. Cast episode lama tetap.

## V2.5C.2 — Poni dan tatapan Lole

[Perbandingan B dan B+](V2_5C_2_LOLE_FRINGE.md) di `Shared-Lole-Fringe-V25C2` menampilkan pilihan rambut bertekstur dan kelopak netral yang lebih terbuka. B+ masih opt-in dan menunggu review Eric. Desain Ijal dan cast episode tetap.

## V2.5D — Lole final dan Raka Premium

Pilihan Eric untuk Lole memakai rambut B dan mata B+. [Production Playbook](PRODUCTION_PLAYBOOK.md) memuat konfigurasi opt-in. [Raka Premium dan hasil QA](V2_5D_RAKA_PREMIUM.md) di `Shared-Raka-Premium-V25D` menunggu review. Episode lama dan master P1 tetap memakai rig yang sudah disetujui.

## V2.5E — Mas Dimas Premium

Eric menyetujui Raka Premium V2.5D untuk produksi baru. [Playbook](PRODUCTION_PLAYBOOK.md) mencatat pilihan opt-in untuk Ijal, Lole dan Raka. [Studi Mas Dimas](V2_5E_DIMAS_PREMIUM.md) di `Shared-Dimas-Premium-V25E` menunggu review Eric sebelum integrasi cast.

## V2.5F — Integrasi cast produksi

Eric menyetujui Mas Dimas Premium. Keempat desain canon tersedia untuk produksi baru melalui `productionCast("premium")`. [Adegan dan QA](V2_5F_PRODUCTION_CAST.md) di `Shared-Cast-V25F` menunggu review sebelum Kursi Ketiga. P1 dan episode lama tetap memakai konfigurasi sebelumnya.

## 1 Januari 2027 · V2.5G · Kursi Ketiga Premium QA

[Komposisi Studio](http://localhost:3000/DuniaIjal-MulaiDariNol-P1-Premium-QA) terpisah dari P1 legacy, 3.325 frame / 110,83 detik. Raka berangkat dari mulut gang, berhenti sebelum pagar lalu masuk sesudah membalas Ijal. Jalur langkah dan foley berbagi data kontak. Tiga tokoh memakai cast Premium V2.5F dan penyesuaian untuk kursi teras S4. Take B, dialog tambahan, tawa dan subtitle dipertahankan.

[Catatan QA dan lokasi klip](V2_5G_P1_PREMIUM.md) mencakup 1.474 frame Premium yang didekode, lag audio nol sampel dan 19 still regresi yang identik dengan V2.5F. Untuk 824 frame berpasangan, Turbo memerlukan 66,85 detik pada Premium dan 59,12 detik pada legacy. Lint, TypeScript dan tiga uji blocking lulus.

Menunggu Eric menilai tempo kedatangan, sapaan di pagar, kontak tangan dengan HP dan mug, serta gerak merapat ke meja. Klip terpisah belum menguji ketahanan satu render panjang. Pertahankan komposisi lama dan fallback Swangle. Setelah persetujuan, lakukan ekspor QA Premium ke direktori unik lalu periksa seluruh frame dan mix sebelum mempertimbangkan penggantian master. Belum ada ekspor penuh atau publikasi V2.5G.
