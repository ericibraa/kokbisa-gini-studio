# Implementation Phases — Fondasi Dunia Ijal

**Owner:** Eric | **Status:** Rencana implementasi (27 Desember 2026), belum ada perubahan source code.  
**Tujuan:** Fondasi reusable Three.js/Remotion untuk mini-film episodik, konsisten dengan [Dunia Ijal & Roadmap Aset](./WORLD_AND_ASSET_ROADMAP.md). Jalankan **satu phase per sesi Codex IDE**, bukan prompt besar membangun semua aset. S4 tetap prioritas; eksperimen fondasi di branch terpisah setelah working tree aman. Jangan membuat episode produksi sebelum fondasi yang dibutuhkan lolos gate.

## Prinsip teknis dan menghemat kuota

- Mulai GPT-6.3 Astra Medium/High untuk keputusan arsitektur dan diagnosis sulit (6.2 Astra jika yang baru belum tersedia); setelah kontrak stabil, GPT-6.2 Sol Medium untuk aset turunan, preset, docs dan variasi. High hanya saat ketidakpastian tinggi; tidak harus XHigh.
- Per phase buka sesi baru apabila konteks membesar. Sertakan hanya dokumen ini, roadmap, ringkasan handoff terakhir, dan source terkait phase. Tidak mengirim ulang seluruh repo, seluruh PRD season, render video, log mentah, package lock besar atau semua file media. Boleh cari referensi spesifik dalam repo. Batas fase satu deliverable; jika melebihi lingkup, minta rencana subphase, bukan terus menulis.
- **Satu komit kecil per phase setelah Eric melihat preview dan diff.** Gunakan branch usulan `feat/ijal-universe-foundation` atau worktree terpisah, mulai dari latest main yang aman setelah S4. Cek `git status` dan branch dulu; jangan stash/reset/checkout file Eric tanpa persetujuan. Jangan merge ke main sebelum review, tidak force push.
- Tidak upgrade dependency massal, ganti render backend, generate TTS, refresh seluruh cache, atau render full episode sebagai default. Jangan commit .env, token, hasil render/audio atau file besar. Lebih sedikit prompt dan iterasi terarah biasanya hemat, tetapi penggunaan token/credits tidak bisa dijamin.
- Diagnosa dulu, jangan menuduh Three.js rusak atau refactor demi refactor. Uji yang dapat diulang. Perbaiki bottleneck yang terukur, satu perubahan pada satu waktu; preserve API aset season sebelumnya. Aset baru tidak boleh mengubah komposisi lama tanpa keputusan khusus.
- Ringkasan akhir ≤1 halaman: tujuan, file diubah, kontrak/props baru, screenshot/frame/time benchmark, hasil lint, risiko, checklist, phase selanjutnya, perubahan yang tidak dibuat. Simpan di branch kerja sebagai `docs/standalone/IMPLEMENTATION_STATUS.md` (buat saat eksekusi, bukan sekarang). Sesi baru cukup baca status ini dan phase yang relevan.

### Repo baseline yang sudah dicek saat menyusun dokumen

- `package.json`: Remotion 4.0.548, React 19.3.1, Three 0.178.0, @react-three/fiber 9.2.0; `npm run lint` = ESLint + TypeScript. Versi harus dicek ulang di checkout aktual.
- `remotion.config.ts`: Rspack, JPEG frames, premount 2s, Chromium `swangle`. Jangan mengubah renderer global sebagai cara pertama mengoptimasi.
- `src/shared/three/StudioBase3D.tsx`: `StudioCanvas3D`, `CameraRig`, `CinematicCameraRig` sudah ada, juga lighting moods. CameraRig sudah mengatur position, target, fov, roll; CinematicCameraRig sudah interpolasi frame, easing, drift/shake. **Reuse**, jangan menulis kamera universal dari nol.
- `src/episodes/reels-ijal-qna/Video.tsx`: bagian blocking bench (sekitar L446–490) dan rig calls (L655–705) menunjukkan position/velocity frame-driven, `walkPhaseOverride`, `walkVelocityOverride` dan `sitProgress`. Gunakan sebagai referensi motion (bukan styling Season 2 atau koordinat lama).
- `OfficeExteriorStreetSet3D.tsx`: export scooter `ClayMotorScooter3D` yang dipakai parkiran; bench inline, bukan export reusable. Boleh reuse scooter, buat bench baru dari primitives tanpa mengotak-atik set S4.
- `src/Root.tsx`: baseline exterior contoh `S3Ep05-Scene03-SoreBersamaLole`; pastikan ID serta frame range aktual lewat `npx remotion compositions`. Tidak perlu membuka seluruh video panjang.

## Ringkasan phase

| Phase | Fokus | Model saran | Deliverable / batas |
|---|---|---|---|
| 0 | Audit & baseline | Astra Medium/High | Findings dan baseline render saja, tanpa refactor |
| 0.5 | Technical cleanup | Sol Medium / Astra Medium | Studio lint/typecheck, publisher boundary, satu mouthPreset lokal; tanpa visual refactor |
| 1 | Kamera + blocking frame-driven | Astra High | Toolkit opt-in, test composition silent |
| 2 | Modular 3D set foundation | Astra High | Kontrak dan satu street corner, bukan kota penuh |
| 3 | Walkable street pilot (P0-A) | Astra High / Sol Medium | Dua preset, 6–8 detik, gerak & kamera terverifikasi |
| 4 | Warung/ruko/halte variants (P0-B) | Sol Medium | Aset kecil reusable, satu perubahan per varian |
| 5 | Rumah/kos + interior sosial (P1) | Sol Medium | Satu interior modular, reuse props |
| 6 | Transit & cast expansion (P2) | Astra/Sol sesuai kompleksitas | Satu lokasi atau satu tokoh per subphase |
| 7 | Production template & first standalone | Sol Medium + Astra review | Satu episode pilot dari bank PRD; release tetap persetujuan Eric |

Phase 0–3 (termasuk cleanup 0.5) adalah fondasi inti. **Jangan mulai 4 sebelum hasil gerak/kamera/material/renderer di 3 disetujui.** Tidak perlu menunggu phase 5–6 untuk membuat episode yang hanya membutuhkan lokasi existing/P0.

## Phase 0 — Audit & baseline repo (read-only source)

**Tujuan:** mengetahui kondisi nyata Three.js, komponen reusable, biaya render, dan risiko perubahan terhadap S4, bukan mencari masalah imajiner.

- Cek `git status`, versi Node dan pnpm/npm lock yang dipakai checkout, komposisi aktual, `npm run lint`. Catat error existing, jangan sekaligus memperbaiki semuanya. Cek apakah S4 masih uncommitted sebelum membuat branch.
- Pilih sampel 6–8 detik outdoor dengan dua cast (mis. S3 Ep5 scene sore yang ID-nya sudah diverifikasi). Render sample dengan format 1080×1920, 30 fps, backend swangle, concurrency tetap yang cocok laptop. Gunakan bantuan lokal `npx remotion render --help` untuk opsi frame; contoh setelah ID terverifikasi: `npx remotion render <ID> out/foundation-baseline.mp4 --frames=0-179 --concurrency=<N>`. Jalankan hanya pada frame valid, bukan entire episode. Jika scene pendek, catat frame range yang bisa dilakukan. Jangan render TTS atau scene baru.
- Catat device/profile, frame count, resolution, concurrency, render seconds per frame (total/frames termasuk overhead dicatat), RAM bila tersedia, screenshot 3–4 frame representative. Bandingkan nanti dengan pengujian identik. Audit mesh/material geometries, texture creation per render, shadow caster/light count, motion dan framing; catat temuan dengan path/line. Jangan merekayasa hasil benchmark. Bila tidak bisa merender, tandai baseline belum valid.
- **Gate:** lint status, baseline tercatat, prioritas masalah dan scope perbaikan. Belum ada perbaikan code; pembaruan status dokumentasi boleh.

**Prompt Codex IDE (copy):**
> Baca docs/standalone/IMPLEMENTATION_PHASES.md hanya Phase 0 dan WORLD_AND_ASSET_ROADMAP.md. Audit repo aktual, git status, source Three.js/camera dan komposisi exterior yang sudah ada. Jalankan lint dan baseline render 180–240 frame atau rentang valid terpendek pada setting tetap. Catat fakta dan sumber file/line, hasil terukur, risiko untuk S4, 3 perbaikan prioritas. Jangan refactor kode, ubah dependency/renderer, generate TTS, atau render full episode. Tulis IMPLEMENTATION_STATUS.md singkat dan berhenti. Kalau working tree/renderer menghalangi, laporkan, jangan reset.

## Phase 0.5 — Technical cleanup (baseline hygiene)

**Status:** disetujui Eric 27 Des 2026 setelah audit Phase 0 di [IMPLEMENTATION_STATUS.md](./IMPLEMENTATION_STATUS.md). Rencana saja; jalankan di IDE. Gunakan **GPT-6.2 Sol Medium** untuk cleanup terarah, atau Astra Medium jika memerlukan tafsir konfigurasi/diagnostik yang lebih sulit. Jangan gunakan High hanya untuk menghapus import.

**Baseline aktual dari audit Eric** (bukan hasil lint yang dijalankan ulang oleh Queenly): 12 ESLint unused imports di Root, 24 diagnostik TSC terpisah (11 unused, 12 TS5097 publisher, 1 TS2322 WeekendHighlightBanner). Render lama berhasil 180 frame dalam 126,73 detik termasuk bundle/start/encode. S4 belum terdaftar ketika audit. Commit 2987d50 mencakup status dan SW02 yang telah ada di working tree sebelumnya; jangan undo atau anggap sebagai perubahan foundation. Verifikasi ulang working tree, HEAD dan diagnostik aktual sebelum menyentuh file. Kerjakan di branch kecil, misalnya `fix/studio-baseline-phase-0-5`, dengan local changes Eric dijaga.

### Lingkup yang boleh diubah setelah audit ulang

1. **Unused imports** di `src/Root.tsx` (audit aktual, jangan bergantung nomor baris lama): hapus hanya import yang benar-benar tidak digunakan. Jangan menghapus komposisi, data, efek samping, episode registration atau file episode. Bandingkan daftar/ID komposisi sebelum dan sesudah (`npx --no-install remotion compositions`).
2. **Studio dan Publisher typecheck boundary:** root `tsconfig.json` saat audit hanya mengecualikan `remotion.config.ts`, sehingga TSC studio mengambil file publisher yang memiliki konfigurasi sendiri. `publisher/tsconfig.json` sudah mempunyai `allowImportingTsExtensions: true` dan `include: ["src"]`; `publisher/package.json` mempunyai `typecheck` yang memeriksa client dan server. Persempit scope root untuk studio (mis. tambahkan `publisher` ke `exclude` sambil mempertahankan pengecualian lama, atau `include` studio yang terverifikasi). Uji `tsc --listFilesOnly` atau ekuivalen sebelum/sesudah, pastikan seluruh source studio tetap diperiksa. Jalankan `npm --prefix publisher run typecheck` secara terpisah jika dependensinya tersedia; jika belum, catat blocker. **Jangan menyembunyikan error publisher** dengan exclude tanpa typecheck mandiri, jangan ubah runtime publisher, endpoint, auth, atau mengaktifkan opsi TypeScript global untuk menutupi masalah.
3. **MouthPreset invalid:** `src/shared/three/WeekendHighlightBanner.tsx` memakai `mouthPreset="smirk"` sedangkan `MouthPreset` di ClayCharacterPrimitives hanya neutral/smile/open_talk/shock_o. Telusuri runtime fallback saat ini; smirk yang tidak terdaftar mengikuti neutral branch saat mulut tertutup dan open branch ketika mouthOpen melewati threshold, maka evaluasi `neutral` sebagai kandidat pengganti lokal yang mempertahankan perilaku lama. Jangan menambah preset global atau pakai `as any` / ts-ignore. Ambil still sebelum/sesudah dari komposisi aktual (saat audit ID `Brand-Weekend-Highlight-Banner`) untuk memastikan wajah tidak berubah. Jika hasil terlihat berbeda, berhenti dan jelaskan pilihannya.
4. **Jangan sentuh temuan kreatif S3:** cut empat frame sebelum giliran Ijal (frame 146) memang dirancang begitu, label mengikuti dialog; ini tidak otomatis bug. Crop telinga frame 145 berguna sebagai checklist margin Phase 1, bukan alasan mengubah episode lama. Tidak ada perubahan camera rig, render config, dependency, geometri, shader, PRD S4, audio, SW02, atau asset lama lain pada Phase 0.5.

### Gate / testing

- Rekam lint dan TSC **terpisah** sebelum/sesudah. Contoh `npx --no-install eslint src` dan `node_modules/.bin/tsc --noEmit --pretty false`, lalu `npm run lint`. Catat diagnostic file + code + pesan, bukan hanya jumlah atau line number (import berubah menggeser baris). Target nol error studio setelah cleanup; publisher punya hasil terpisah. Jika ada blocker yang butuh perubahan besar, laporkan dan berhenti, jangan longgar aturan atau menyamarkan error.
- Verifikasi `npx --no-install remotion compositions` tidak menghilangkan registrasi yang ada; S4 bila sudah didaftarkan tidak boleh berubah. Render still/banner terbatas sebelum/sesudah untuk kasus mouthPreset, periksa sampel scene lama bila relevan. Jangan merender episode penuh, TTS, upgrade, atau benchmark panjang hanya untuk perubahan import/config.
- Baseline 180 frame lama (`S3Ep05-Scene03-SoreBersamaLole`, frame 0–179, 1080×1920 30fps concurrency=2 swangle) adalah regression control dengan setting sama jika ada kebutuhan re-render; bukan pembanding langsung dengan preview jalan yang kompleksitasnya berbeda. Preview Phase 1 memiliki baseline sendiri.
- Target satu commit kecil setelah review: hanya import unused, boundary typecheck, satu mouthPreset lokal, update status. Jika publisher typecheck gagal, laporkan output terpilih dan ruang lingkup, jangan perbaiki publisher sekaligus.
- Tambahkan section Phase 0.5 ke `IMPLEMENTATION_STATUS.md` tanpa menimpa catatan Phase 0: HEAD, perubahan, diagnostik baseline dibanding akhir, bukti check/still, status siap lanjut Phase 1 atau blocker. Bila tidak bisa bersih tanpa mengubah perilaku lama, minta keputusan Eric; Phase 1 dapat memakai **zero new normalized diagnostics** dengan residual dicatat, bukan menganggap seluruh project hijau.

**Prompt Codex IDE (copy):**
> Baca docs/standalone/IMPLEMENTATION_PHASES.md hanya Phase 0.5, lalu IMPLEMENTATION_STATUS.md sebagai baseline. Jalankan cleanup teknis terkecil sebelum V2: pastikan git status/branch aman dan catat lint serta tsc terpisah sebelum perubahan, hapus hanya import Root yang terbukti unused, pisahkan scope TypeScript studio dan publisher (publisher tetap diperiksa dengan typecheck miliknya), dan perbaiki satu mouthPreset invalid di WeekendHighlightBanner secara lokal dengan mempertahankan perilaku fallback existing. Jangan gunakan any, ts-ignore, mematikan strict/lint rule, mengubah dependency, global rig/camera, renderer atau source episode S4/SW02. Jangan reset/stash perubahan user. Bandingkan diagnostics, jalankan npm run lint dan publisher typecheck terpisah, bandingkan daftar compositions, render still banner sebelum/sesudah jika tersedia. Target studio nol error; bila blocker butuh refactor besar, berhenti dan lapor, jangan menyembunyikan error. Catat Phase 0.5 di IMPLEMENTATION_STATUS.md, tunjukkan diff dan hasil. Jangan lanjut Phase 1, jangan generate TTS atau render episode penuh, jangan publish. Satu commit kecil untuk review owner.

## Phase 1 — Kamera & motion foundation

**Scope:** shot grammar, blocking reusable; gunakan set lama sebagai test bed. Sebelum coding baca temuan Phase 0 dan hasil cleanup 0.5. Ambil baseline lint/TSC baru yang hijau; jika masih ada blocker lama yang disepakati Eric, wajib zero new normalized diagnostics (file/code/message), tidak menyamarkan error. Pilih satu masalah (jika ada) yang terbukti dan perbaiki secara opt-in. Jangan modernisasi semua adegan.

- Definisikan kontrak shot data (nama usulan): target aktor/benda atau koordinat, from/to, range frame lokal, fov, easing, optional drift, cut; safe default yang kompatibel dengan `CameraRig` / `CinematicCameraRig`. Uji input degenerat: frame sebelum/sesudah cut, target kosong, FOV valid. Perubahan kamera tidak boleh menyembunyikan aksi utama.
- Shot grammar: establishing wide portrait → medium/two-shot → OTS → CU reaksi/insert; tracking saat aktor bergerak, jangan setiap 2 detik zoom acak. Visual continuity: screen direction, prop continuity, eye-line dan aturan posisi kamera. Gunakan local frame dan pure deterministic interpolation. Jangan mengikat motion ke wall-clock atau randomness yang tidak di-seed.
- Reuse pose/velocity existing Ijal dan Lole dari Q&A referensi; target 6–8 detik silent: Ijal mendekat, Lole menyapa, mereka berhenti/balik/atau duduk. Jangan memperbaiki semua rig lawas; add helper opt-in hanya bila reuse membantu.
- Tempatkan komponen baru di namespace folder foundation yang konsisten dengan struktur repo (usulan `src/shared/three/universe/`), register test composition terisolasi di Root; tidak mengganti registrasi S4.
- **Gate:** lint/TypeScript, komposisi terdaftar, preview awal-tengah-akhir, kaki kontak tanah dan tidak sliding berlebihan, scale crop & safe-zone, eye-line, tidak ada clipping. Frame test render headless, baseline preview gerak tersendiri, tidak ada perubahan file episode lama. Untuk klaim regresi performa, gunakan scene lama dengan frame range dan setting identik; jangan membandingkan walking preview langsung dengan seated baseline.

**Prompt:**
> Baca Phase 1 dan IMPLEMENTATION_STATUS.md termasuk hasil Phase 0.5. Pastikan diagnostics studio bersih atau nol temuan baru terhadap baseline yang disepakati. Implementasi satu toolkit shot/blocking opt-in dengan reuse CameraRig/CinematicCameraRig, dan satu komposisi silent 6–8 detik di set existing berdasarkan data frame. Gunakan 4 jenis shot yang koheren, walk/stop/sit bila prop mendukung. Jaga API dan default render old episode. Lint, render range pendek, inspeksi frame/clip, catat metrics dan status. Jangan pindah ke Phase 2 atau membangun lokasi baru.

## Phase 2 — Modular environment foundation (satu corner)

**Scope:** desain kontrak aset, bukan membangun lingkungan kota lengkap. Pakai primitive/matte clay yang tersedia.

- Definisikan layout/preset typed yang menyusun modul ground/curb, facade block, bench, jalan/sidewalk, lampu, planter, signage generik dan stationary scooter (export existing); transform dan anchor shot/actor konsisten, seed deterministic. Warna/palette, material, density dan lighting terpisah dari layout; gunakan ukuran/skala relatif terhadap tinggi karakter canon.
- Setiap komponen props geometry/material reusable bila relevan. Hindari membuat geometry/texture baru per frame jika bisa dimemoisasi dengan lifecycle/dispose yang sesuai. Pertimbangkan instancing untuk benda berulang hanya jika hasil baseline menunjukkan bottleneck. Jangan mengubah shared asset lama tanpa regression. Tidak menambah library baru tanpa alasan.
- Satu set `NeighborhoodStreetSet3D` (nama usulan) berdiri sendiri yang bisa dibuat sebagai jalan/gang dan sudut ruko; scene preview portrait untuk 3 sudut kamera, belum full animation/crowd/traffic/hujan.
- **Gate:** ukuran actor/bench/door wajar, reusable modules, config preset terdokumentasi, lint, preview 3 shot headless, performa dibanding baseline dengan setting sama. Jika lebih berat, identifikasi sumber overhead dan optimasi secara lokal.

**Prompt:**
> Baca Phase 2 dan handoff Phase 1. Bangun satu modul street corner baru dengan kontrak typed, facade, jalan dan trotoar, bench/halte sederhana, lampu dan prop stationary. Reuse scooter/primitive yang ada, beri anchor blocking dan camera. Gunakan clay matte existing; jangan menyentuh S4, tidak buat kota, transit, warung interior, tokoh baru, atau dependency baru. Lint, render sample frame dari 3 shot, benchmark, update handoff. Berhenti di gate.

## Phase 3 — Walkable street pilot (P0-A)

- Satu komposisi silent 6–8 detik dengan gerak Ijal bertemu Lole. Jalankan dua preset dari **footprint yang sama**: halte daylight dan depan ruko sunset. Shot: establishing masuk frame → tracking/medium → 2-shot → CU. Target bukan copy adegan Q&A tetapi motion baru yang terasa hidup.
- Verifikasi objek tidak menembus badan, kaki/sandal tidak melayang, prop tidak menghalangi shot, shadow konsisten, wajah terlihat di portrait, frame 0 bisa terbaca tanpa audio. Gunakan set camera phase 1; uji frame 0, tiap cut, akhir.
- Benchmark dua versi dan baseline 0 dengan durasi/frame count/resolusi/concurrency/backend sama. Jelaskan overhead; tidak ada KPI angka performa yang dikarang. Jika lambat material/lighting, profil satu bottleneck dan lakukan iterasi kecil, jangan refactor besar.
- **Gate:** Eric melihat kedua preview 6–8 detik dan menyetujui rupa + gerak; lint lulus; tidak ada diff pada S4/season lama. Baru lanjut perluasan aset.

**Prompt:**
> Eksekusi Phase 3 saja. Bikin dua preview silent 180–240 frame di NeighborhoodStreetSet dari Phase 2 dengan aktor Ijal/Lole, kamera dan walk helper Phase 1. Variasi tempat dibaca sebagai halte siang vs ruko sore tanpa dua model seluruh dunia. Uji crop, contact, occlusion, lompatan shot, deterministic frame, waktu render dibanding baseline. Perbaiki hanya blocker lokal; simpan hasil clip out/ (jangan commit) dan handoff. Stop setelah review.

## Phase 4 — Warung, ruko, halte (P0-B)

- Satu subphase per asset family. Mulai warung depan dengan fasad/kanopi, meja, dua kursi, gelas dan menu generik; interior sederhana hanya saat shot butuh. Setelah lulus, varian minimarket/papan antre dan halte, bukan tiga set beda total.
- Gunakan anchor posisi meja/bench; action shot ngobrol atau bayar sederhana, aman. Dekor memiliki fungsi cerita, jangan mengisi ruang dengan mesh tanpa tujuan. Uji varian material, waktu, kamera.
- **Gate:** satu kit dipakai dua lokasi, preview 2–3 shot/lint, budget render tercatat. Setiap varian terpisah commit.
**Prompt:** 
> Phase 4 subphase warung saja. Pakai kit P0-A, buat satu area nongkrong dengan facades/props modular. Preview Ijal dan Lole duduk/berinteraksi di 3 shot, cek pose tangan dan collision, lint serta benchmark. Jangan bikin semua ruko/minimarket sekaligus; lapor status & pilihan subphase berikutnya.

## Phase 5 — Rumah/kos + interior sosial (P1)

- Satu ruang tengah/corner meja makan modular, pintu/jendela/sofa/meja, pakai ulang bentuk/material valid dari BedroomSet3D. Dapur sebagai modul kemudian. Preset rumah/kos berbeda melalui layout dan pencahayaan, tidak asal mengganti warna.
- **Gate:** blocking masuk rumah, duduk, ngobrol, render 3 shot; tidak ada identitas keluarga/rumah canon permanen sebelum cerita dipilih. Preview dan lint.
**Prompt:**
> Phase 5 saja. Buat satu kit ruang tengah/kos modular yang berbeda dari kantor. Reuse material/props aman, test pintu, duduk, meja, posisi camera portrait. Jangan menambah semua ruang/dapur/karakter. Lint, sample render, handoff.

## Phase 6 — Transit & cast expansion (P2, opsional berdasarkan PRD)

- Pilih **satu**: kit transit (interior kendaraan generik atau peron) atau satu karakter recurring. Transit: jendela parallax frame-driven, kursi/pegangan, tanpa simulasi lalu lintas; new cast: silhouette berbeda dari existing, wajah, pakaian, suara kandidat dengan izin, expressions/walk/sit, test sheet portrait. No voice clone tanpa izin.
- **Gate:** cocok kebutuhan cerita terpilih, memanfaatkan fondasi, QA gerak + pose + kamera + benchmark. Tidak ada kebutuhan membuat semua set/karakter sekarang.
**Prompt:**
> Phase 6, hanya subphase [pilih transit / satu karakter]. Rujuk PRD yang dipilih dan handoff. Spesifikasikan satu asset, reuse modul/rig primitives, uji di 3 shot. Jangan overhaul aktor canon atau membangun semua lokasi. Lint dan catat gate.

## Phase 7 — Pilot episode & production workflow

- Pilih satu dari bank PRD (mis. Lole komuter, atau Ijal/Dimas reimburse). Handoff set/kamera/gerak sudah stabil. Buat komposisi scene dan data-driven shot list, generate audio hanya untuk episode itu bila Eric setuju. Gunakan workflow existing; pertahankan TTS voice/style per baris, subtitle dan frame safe-zone. Jangan generate seluruh bank.
- QA hook frame 0–89, VO, visual, emosi, transisi, posisi karakter/props, audio, thumbnail, metadata; iterasi animatic pendek sebelum full render. Lint dan render preview tepat composition ID, cek status. Full render setelah preview disetujui. Publikasi tidak otomatis.
- **Gate:** satu episode selesai, dokumentasi reusable aktual dan performa baseline/hasil; keputusan produksi berikutnya berdasarkan hasil, bukan janji viral.
**Prompt:**
> Phase 7. Baca satu PRD terpilih + handoff dan reuse kontrak foundation. Implementasi satu pilot, jangan episode lain. Preview potongan hook/scene sebelum full render; uji lint, motion, subtitle dan audio dengan workflow repo. Jangan upload/publish. Laporkan diff, bukti QA dan pekerjaan tersisa.

## Handoff template (untuk diisi per phase, tidak perlu copy konteks panjang)

```md
Phase:
Branch/commit:
Status: planned | in progress | verified | blocked
Goal / done:
Files touched:
New exported APIs and contracts:
Known limitations:
Lint / compile:
Preview (composition ID, frame interval, output location):
Benchmark (device, backend, res, fps, concurrency, frames, elapsed):
Regression check:
Owner sign-off:
Next phase (one task):
```

**Peraturan stop:** jangan berpindah phase untuk “sekalian” perbaikan. Bila selesai, berhenti, tunjukkan preview/diff; bila blocker dari phase sebelumnya muncul, perbaiki dalam satu subphase eksplisit. Build yang baik bukan jumlah file atau banyak token, melainkan fondasi yang memudahkan cerita berikutnya.
