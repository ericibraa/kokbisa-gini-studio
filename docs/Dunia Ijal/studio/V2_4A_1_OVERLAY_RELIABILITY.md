# Studio V2.4A.1 — Keandalan subtitle dan overlay Vulkan

1 Januari 2027 · main `dc445ed` · [Baseline V2.4A](V2_4A_PERFORMANCE_BASELINE.md)

**Lulus pada sampel lokal, tetap eksperimental untuk produksi.** `npm run render:gpu` kini memakai Vulkan di Chrome Headless Shell bawaan Remotion dengan concurrency 2. Swangle tetap default dan jalur cadangan. Empat putaran pada lima rentang menghasilkan 176 frame yang cocok dengan referensi dalam batas uji. Tidak ditemukan subtitle hilang, teks tertinggal, highlight bergeser atau pergeseran audio. Uji ini belum mencakup satu episode penuh maupun driver lain.

[Bukti f1381 dan f2493](../../../out/v24a1-zHzWx9/review.jpg) menampilkan Swangle, Vulkan lama dan Vulkan baru dari kiri ke kanan. [Uji dua lapisan](../../../out/v24a1-zHzWx9/dual-2490.jpg) memperlihatkan kegagalan yang berbeda dalam satu frame. Semua tautan bukti mengarah ke hasil lokal di `out/v24a1-zHzWx9/` yang diabaikan Git.

## Isolasi penyebab

Pada P1 `KursiKetiga`, ThreeCanvas menggambar set dan aktor. Judul pembuka dan FloatingCaptions adalah DOM di atas canvas. Sequence menempatkan VO dan caption pada frame lokal yang sama. FloatingCaptions menentukan halaman, speaker, skala, opacity dan warna kata dari nomor frame. Filter drop-shadow berada di pembungkus caption. Pada f87 judul berakhir, kamera beralih ke OTS dan caption pindah dari bawah ke atas. P1 aktif tetap 3.325 frame, 30 fps, 110,83 detik. Hash timing dan dua MP4 referensi Swangle di rentang bermasalah sama dengan V2.4A.

| Kontrol pada concurrency 2 | Hasil |
| --- | --- |
| Chrome for Testing + Vulkan, bundle asli, dua kali per rentang | Subtitle hilang 6 dari 48 frame. Putaran pertama f1372, 1375, 1381 dan 2494. Putaran kedua f2493 dan 2494. |
| Chrome for Testing + Vulkan, dua caption bersamaan | Salinan atas tanpa filter, bawah dengan filter asli. Pada f2492 hanya atas hilang. Pada f2493–2494 hanya bawah hilang. Keduanya memakai cue, frame dan opacity yang sama. |
| Kontrol dua caption, canvas 3D dilepas | Kedua salinan tampil pada 36 frame uji, termasuk fade halaman baru f2498–2500. [Ponsel](../../../out/v24a1-zHzWx9/flat-1370.jpg) dan [teras](../../../out/v24a1-zHzWx9/flat-2490.jpg). |
| Headless Shell + Vulkan, shared memory dimatikan untuk diagnosis | Pada 24 frame, tidak terlihat lonjakan kehilangan teks seperti di Chrome for Testing. Format menjadi yuvj420p dan PSNR Y sekitar 27–30 dB. Kontrol ini gagal standar kesetaraan visual. |
| Headless Shell + Vulkan, capture bawaan | Jalur terpilih. Format yuv420p sama dengan Swangle. Empat MP4 GPU dari rentang yang sama memiliki SHA-256 identik untuk kelima rentang. |

Probe WebGL2 pada Shell 158.0.8127.2 menunjukkan AMD Radeon Graphics RADV REMBRANDT Vulkan 1.4.318. Swangle memakai SwiftShader Subzero. Log verbose Remotion 4.0.548 menunjukkan Chrome for Testing tidak mengenali `Page.remotionCreateFramePool` dan beralih ke screenshot JPEG. Shell memakai POSIX shared memory dan input FFmpeg `remotionshm`. [Log capture](../../../out/v24a1-zHzWx9/metrics/capture.txt) dan [probe GPU](../../../out/v24a1-zHzWx9/metrics/renderer.txt).

Bukti paling kuat mengarah ke interaksi canvas WebGL dan lapisan DOM saat compositing atau capture di Chrome for Testing. Kegagalan salah satu salinan pada frame yang sama melemahkan dugaan kesalahan waktu cue. Versi tanpa filter juga hilang. Posisi salinan berbeda, sehingga efek posisi belum terisolasi. Kontrol Shell dengan JPEG menunjukkan perbedaan warna terkait jalur capture, tetapi belum membuktikan JPEG sebagai penyebab hilangnya teks. Tidak ada bukti yang cukup untuk menunjuk race tertentu di Chromium. Salinan diagnosis hanya dibuat di bundle sementara. Tidak ada perubahan CSS, sequence, audio, kamera, kualitas atau penundaan buatan.

## Benchmark dan verifikasi

Linux, Ryzen 5 7535U, Remotion 4.0.548, satu bundle aktif. MP4 H.264 1080×1920, 30 fps, AAC 48 kHz. Rentang inklusif. Waktu mencakup startup CLI, render, encode dan mux tanpa bundling. Swangle satu kali per rentang melalui CLI, GPU median empat kali melalui npm. Putaran GPU ketiga berbagi CPU dengan pemeriksaan kode. Angka ini sensitif terhadap startup dan tidak memprediksi durasi ekspor penuh.

| Sampel | Swangle detik | Vulkan detik A / B / C / D | Dtk/frame Swangle → Vulkan | Rasio |
| --- | ---: | --- | --- | ---: |
| P1 f1370–1381, OTS s3c | 30,770 | 3,520 / 3,656 / 4,493 / 3,597 | 2,564 → 0,302 | 8,48× |
| P1 f2490–2501, dialog s4b | 29,369 | 3,656 / 3,573 / 4,479 / 3,647 | 2,447 → 0,304 | 8,04× |
| P1 f83–90, cut dan perpindahan caption | 17,512 | 3,381 / 3,258 / 4,204 / 3,291 | 2,189 → 0,417 | 5,25× |
| P1 f27–32, hook dan caption | 12,327 | 3,179 / 2,995 / 3,648 / 2,973 | 2,054 → 0,514 | 3,99× |
| S4-Ep05-TutupBuku f28–33, judul dan Bu Sinta | 7,642 | 2,856 / 2,756 / 3,166 / 2,759 | 1,274 → 0,468 | 2,72× |

- [Perubahan highlight f1370–1381](../../../out/v24a1-zHzWx9/compare1370.jpg) dan [pergantian halaman f2490–2501](../../../out/v24a1-zHzWx9/compare2490.jpg) menempatkan referensi di kiri tiap pasangan. Opacity rendah pada f2498 sesuai referensi. [Cut f86→87, hook dan legacy](../../../out/v24a1-zHzWx9/hook.jpg) menunjukkan judul dan posisi subtitle.
- [Pemeriksa regresi](../../../scripts/check-overlay.mjs) membandingkan metadata stream, jumlah frame decode, SHA-256 setiap paket AAC, PTS, DTS dan durasi paket dengan Swangle. Seluruh 20 pasangan cocok. Ini menguji sinkronisasi relatif pada sampel.
- Per frame, PSNR luma seluruh gambar 43,03–47,27 dB. Di pita y=0–649 dan 1250–1619, maksimum 571 piksel Y dengan selisih >55 dan 126 sampel U/V dengan selisih >30. Enam kehilangan teks pada jalur lama menghasilkan 19.650–22.173 piksel Y berbeda. Pemeriksa menandai PSNR <40 dB, >1.000 piksel Y atau >500 sampel U/V untuk review. Ambang ini khusus sampel, bukan deteksi semantik. Perubahan format atau warna juga bisa memicu kegagalan. Tinjau crop untuk membedakan penyebabnya.
- `npm run lint`, `tsc --noEmit`, ESLint dan Prettier untuk skrip QA lulus. Tidak ada render penuh, perubahan master atau publikasi.

## Mengulang uji

Jalankan dari root repo. Skrip QA menerima klip 1–24 frame. Default biner FFmpeg mengikuti paket Remotion Linux x64 GNU lokal. Untuk platform lain set `FFMPEG_DIR` ke direktori berisi ffmpeg dan ffprobe. Gunakan tujuan baru karena konfigurasi CLI mengizinkan overwrite.

```bash
set -e
qa=$(mktemp -d)
npm run build -- --out-dir="$qa/bundle"
for range in 1370-1381 2490-2501 83-90 27-32 28-33; do
  id=DuniaIjal-MulaiDariNol-P1
  if [ "$range" = 28-33 ]; then id=S4-Ep05-TutupBuku; fi
  ref="$qa/sw-$range.mp4"
  node_modules/.bin/remotion render "$qa/bundle" "$id" "$ref" --frames="$range" --concurrency=2 --is-production=false
  for run in a b c d; do
    trial="$qa/$run-$range.mp4"
    npm run render:gpu -- "$qa/bundle" "$id" "$trial" --frames="$range" --is-production=false
    node scripts/check-overlay.mjs "${range%-*}" "$ref" "$trial"
  done
done
```

Jika hasil berbeda, periksa frame yang ditandai dan gunakan referensi Swangle. Untuk reproduksi historis gunakan CLI langsung dengan `--gl=vulkan --chrome-mode=chrome-for-testing --concurrency=2` pada tujuan uji baru. Jangan gunakan hasil kontrol historis untuk master.
