# SW03 Admin Gudang — langkah dan kontak

Baseline `45677e9`. Komposisi `SW03-AdminGudang` memakai 3.413 frame pada 30 fps (113,77 detik). Kamera, set, desain cast Premium, naskah, VO, subtitle dan batas shot tetap.

## Penyebab dan pola perbaikan

Di `CastSamaran.tsx`, posisi grup berubah lewat interpolasi sementara `stance(sitAmt, 0)` mengunci dua kaki relatif terhadap grup. Di `IjalOrganicBody.leg`, cabang `planted` mendahului ayunan berbasis fase. Akibatnya kedua sepatu ikut bergeser bersama pinggul walaupun fase dan kecepatan berubah.

- Solver kontak P1 Premium V2.5G dari `journey.ts` kini ada di `src/shared/three/universe/blocking.ts`. P1 tetap mengatur kursi dan langkah duduknya sendiri. `walkToStop` tetap tersedia untuk rig berbasis fase.
- Untuk rig dengan `planted.step`, pakai `footLock` dengan minimal dua mark berurutan. Setiap mark berisi frame, x, z, yaw. P1 memakai `planSteps` untuk memecah rutenya. SW03 membuat mark pertama dan terakhir lebih pendek untuk mulai dan berhenti.
- Ambil posisi grup, yaw dan dua target kaki dari sampel yang sama. Kaki tumpu mempertahankan posisi dan orientasi dunia. Kaki ayun mengikuti kurva P1 dengan lift maksimum 0,052. Jangan menambahkan interpolasi posisi atau yaw sesudah solver. Di SW03 skala pekerja berjalan selalu 1.
- `src/episodes/sw03-admin-gudang/blocking.ts` mengatur lintasan dan offset kursi. `workerStance` menyesuaikan `diningStance` dengan tinggi bantalan dan panjang tulang kering. Sepatu mengikuti pergelangan yang sudah rata. `levelStride` akan memutarnya lagi saat paha horizontal.
- Tangan dan kardus mengikuti torso yang sama. Gagang tas mengikuti telapak dan ayunan tangan bebas mengikuti selisih langkah. `wristReach` mengarahkan tangan ke meja. Posisi duduk dihitung dalam sumbu meja dan dikoreksi untuk offset pinggul −0,25.

## Titik review Studio

Rentang inklusif, dihitung dari frame nol. Pergantian tempat kerja dan pekerja tetap memakai cut yang sudah ada. Pintu terbuka di latar saat pekerja melewati lorong depan.

| Scene | Frame global | Fokus |
| --- | --- | --- |
| 01 | 0–65 | Ardi membawa kardus, berhenti sebelum cut ke clipboard |
| 02 | 164–560 | Host, clipboard dan pena saat survei |
| 03 | 561–748, 749–914 | Scanner di rak, lalu sembilan langkah dengan kardus |
| 04 | 1107–1282, 1283–1351, 1352–1561 | Meja dan kursi kosong, lima langkah cepat, kembali ke meja pembelian |
| 05 | 1562–2017 | Tangan di keyboard, tumpukan map kanan, pose lelah |
| 06 | 2018–2166, 2167–2450 | Tas di belakang palet, khususnya 2100–2160 (70–72 dtk), lalu duduk di kantor baru |
| 07 | 2609–2698, 2699–2758 | Pengganti pertama dan kedua melintas berlawanan arah, lalu dua meja |
| 08 | 3038–3412 | Dua pekerja, host dan pose akhir Ardi |

## Verifikasi

Dengan Node 24 jalankan `npm run lint`, `node scripts/check_sw03_blocking.mjs`, `node scripts/check_p1_premium.mjs`, `node scripts/check_cast_blocking.mjs` dan `node scripts/check_ijal_blocking.mjs`. Perbarui rentang fixture bila timing episode berubah.

Tes SW03 memeriksa 600 frame jalan, 35 langkah, pergantian tumpuan, tinggi sol, drift, kecepatan root, posisi berhenti dan jangkar duduk. Drift maksimum 1,15 × 10⁻¹⁶ unit atau kurang. Jarak sampel sol dan tas ke footprint palet masing-masing minimal 0,062 dan 0,066 unit. Ini pengukuran geometri pendekatan. Periksa juga mesh, jari dan aksesori secara visual.

QA visual memakai preview senyap 270 × 480 pada 30 fps untuk enam lintasan, sampel seluruh scene serta klip terpisah dengan efek kamera aktif pada frame 2100–2160. Untuk mengulang klip tersebut gunakan `npx remotion render SW03-AdminGudang out/sw03-qa/review70.mp4 --frames=2100-2160 --scale=0.25 --muted --gl=swangle`. Master menunggu review Studio.
