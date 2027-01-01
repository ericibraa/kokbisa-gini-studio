# Studio V2.5C.1 — Lole Premium

**Kandidat untuk review Eric.** [Buka Studio](http://localhost:3000/Shared-Lole-Premium-V25C1) atau putar [MP4 lokal](../../../out/v25c1-bRJ54q/Lole-AB.mp4). Ada juga [lembar pembanding](../../../out/v25c1-bRJ54q/grid.jpg) dan [urutan kedip](../../../out/v25c1-bRJ54q/blink.jpg). Output QA hanya ada di mesin render. Ijal C Two-block telah disetujui untuk produksi baru sesuai [Playbook](PRODUCTION_PLAYBOOK.md).

## Cara menilai

Kiri memakai Lole S3 dan kanan memakai Premium. Keduanya menerima kamera, waktu, arah pandang, pencahayaan gang, gerak lengan serta kurva duduk yang sama. Panel memakai MiniatureLens sinematik dengan smooth AO. Tujuh ekspresi pertama masing-masing satu detik.

| Frame | Hal yang diperiksa |
| --- | --- |
| 0–209 | Pagi, datar, senyum, kaget, lirik, kedip, sedih, tawa. Lihat alis dan kelopak pada 130–142. |
| 210–299 | Sore, putaran penuh untuk menilai poni, tengkuk, bahu dan alur kotak flanel. |
| 300–419 | Duduk, condong, bangkit pada 320–367 dan angkat kopi. Kedua rig memakai penahan kaki untuk shot ini. |
| 420–479 | Cut ke ponsel di tangan kanan. Kopi dan ponsel diuji sebagai dua shot terpisah. |
| 480–736 | Pagi, percakapan Lole dan Ijal Two-block. Perhatikan perpindahan tatapan, respons kepala dan gestur telapak saat giliran bicara berubah. |

## Integrasi

```tsx
<LoleCharacter3D season3Quality outfit="casual" bodyVariant="premium"
  pose="holding_coffee" acting={{ gripCup: true }}
  feeling={{ smile: 0.32 }} />
```

Tanpa opt-in, Lole memakai rig semula. Gunakan `plantFeet` dengan `sitProgress` dari 1 ke 0 untuk bangkit di tempat. Pertahankan keduanya sampai cut. Pengaturan ini menggeser panggul mengikuti rotasi paha sehingga tinggi sol tetap. Override tangan masih mengikuti titik pergelangan standar. `feeling` menerima `smile`, `laugh`, `sad` dan `surprise` dari 0 sampai 1. `acting.eyeOpen` mengatur bukaan saat perlu mengarahkan kedip.

- [LolePremium](../../../src/shared/three/LolePremium.tsx) mempertahankan pipi lebar, alis tebal, poni gelap dan tiga jambul pendek dari [referensi S3](../../../branding/cast-s3/02-lole-s3.png). Kelopak bergerak di atas iris, tatapan datar dan sudut mulut miring mendukung humor kering Lole. Saat tawa, garis kelopak melengkung dan pipi mendapat warna hangat.
- Flanel terbuka mengikuti lebar bahu Lole. Lipatan kerah, ujung lengan tergulung dan lengan bawah memakai batas bahan yang jelas. Kotak merah-hitam mengikuti UV. Tulang antara pada siku dan lutut mengambil separuh rotasi tekuk agar volume lipatan tetap terbaca. Skema tulang dipakai bersama Ijal, dengan pose dan material terpisah.
- [Sumber Blender](../../../scripts/author_ijal_organic.py) menghasilkan `public/shared/lole/flannel-v1.glb`. Ekspor ulang Blender 5.3.1 di folder terpisah menghasilkan SHA-256 identik `f283360d5318815f774fe816c96cb305efa1107a44c8dac3a59b13638713336f`. Ukuran 481.792 byte, 16 tulang, 14.816 segitiga terdiri dari 7.136 flanel, 1.920 lengan bawah, 5.760 jeans.

```sh
blender -b -t 2 --factory-startup --python-exit-code 1 -P scripts/author_ijal_organic.py -- --lole
npm run render:turbo -- src/index.ts Shared-Lole-Premium-V25C1 "out/qa-lole-$(date +%s)/Lole-AB.mp4" --is-production=false
```

## QA

- **PASS video.** Decode streaming H.264 1600×900, 30 fps, 737/737 frame, 24,5667 detik. Kedua area gambar memiliki variasi kanal hijau sepanjang klip. Selisih absolut rata-rata RGB MP4 terhadap still Vulkan pada 135, 336, 401 dan 597 sebesar 1,75–1,86 dari 255. Inspeksi sampel memperlihatkan kelopak menutup, kopi tegak saat bangkit dan ponsel di telapak. Rotasi menunjukkan pola flanel meregang sedikit di pangkal lengan.
- **PASS audio.** Shot terakhir memakai take P1 `s2a_kursi_kosong` dan amplitudo mulut per pembicara melalui `dialogue`. VO masuk di frame 492. Perbandingan PCM mono 48 kHz sepanjang 226 frame dengan sumber MP3 menghasilkan korelasi 0,99993 dan puncak pada offset 0 sampel. AAC 24,576 detik, selisih akhir 9,3 ms. Bagian A/B sebelum percakapan sengaja hening.
- **PASS Studio setelah gambar stabil.** Seek langsung ke 10 posisi dan uji playback di Chrome lokal. Tangkapan pertama dengan jeda 1,15 detik saat mesin sibuk berbeda pada pose idle. Uji ulang dengan jeda 3,4 detik pada 15 → 445 → 15 → 135 → 15 menghasilkan tiga tangkapan frame 15 identik piksel demi piksel.
- **PASS regresi.** Registry hanya menambah komposisi Lole. Sembilan PNG identik byte dengan referensi V2.5B.2 pada Vulkan Headless Shell. Sampel mencakup P1 380 dan 2490, Cast Polish dan S3 Lineup 0, Ijal Organic 495, Polish 530, Face 135, Two-block 15 dan 405. P1 tetap 3.325 frame pada 30 fps, 1080×1920. Lulus `npm run lint`, `tsc --noEmit` dan `node scripts/check_ijal_blocking.mjs`. Pemeriksa terakhir menguji matematika blocking Ijal yang dipakai bersama. Kontak jari Lole diperiksa visual.
- **Batas review.** Rambut kembali ke bentuk ringkas lama saat helm dipasang. Helm, skuter, kostum kantor dan seluruh kombinasi pose episode belum diuji pada Premium. Belum ada migrasi. Master P1 dan audio canon tetap utuh.

## Biaya gambar

Pengamatan `renderer.info.render` dari Chrome Studio pada pass scene per panel 800×900, termasuk lingkungan. Angka ini tidak menjumlah semua pass bayangan dan pascaproses.

| Frame | Draw calls A → B | Segitiga A → B |
| --- | ---: | ---: |
| 15, datar | 277 → 263 | 86.723 → 116.395 |
| 135, kedip | 277 → 262 | 87.659 → 116.255 |
| 341, bangkit | 355 → 336 | 118.451 → 142.955 |
| 385, kopi | 355 → 336 | 118.451 → 142.955 |

Turbo di Radeon 680M Linux, Vulkan + Chrome Headless Shell, concurrency 4. Bundle disiapkan sekali. Setiap varian dirender sendiri dengan `--props='{"view":"legacy"}'` atau `--props='{"view":"premium"}'`, satu panel terpusat dalam video 1600×900. Dua putaran per rentang 90 frame, urutan A/B dibalik. Pasangan yang bertepatan dengan playback Studio diulang saat idle. Waktu total termasuk startup dan encode. PSS mengukur proses dan turunannya, VRAM mencakup seluruh GPU. Pengukuran memakai fungsi `measure` dari `scripts/benchmark_p1.py` dengan ID, props dan rentang pada tabel diganti untuk Lole.

| Rentang dan versi | Dua total (s) | Rata-rata (s) | Startup (s) | Render (s) | Total ms/frame | Puncak PSS / VRAM (MiB) |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 120–209 A | 5,58 / 5,55 | 5,56 | 1,45 | 3,77 | 61,8 | 1493 / 2010 |
| 120–209 B | 6,08 / 6,18 | 6,13 | 1,50 | 4,28 | 68,1 | 1563 / 2007 |
| 300–389 A | 5,47 / 5,46 | 5,46 | 1,45 | 3,71 | 60,7 | 1497 / 2013 |
| 300–389 B | 5,91 / 5,89 | 5,90 | 1,47 | 4,12 | 65,6 | 1569 / 2024 |

Premium menambah 10,2% waktu total pada close-up dan 8,0% saat bangkit. Draw calls turun sekitar 5%, sementara jumlah segitiga naik 34% pada frame 15 dan 21% pada 341. Dua sampel pendek ini belum memisahkan biaya skinning, shading dan geometri wajah. Pertahankan kualitas untuk review. Bila dibutuhkan, ukur ulang dengan buffer bibir dan kelopak yang diperbarui di tempat sebelum mempertimbangkan perubahan detail siluet.
