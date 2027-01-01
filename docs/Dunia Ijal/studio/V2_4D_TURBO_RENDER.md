# V2.4D — Kecepatan dan stabilitas ekspor P1

**Rekomendasi untuk mesin uji adalah Vulkan + Chrome Headless Shell, concurrency 4.** Median ekspor dialog 20,50 detik, hemat 11,5% dari Vulkan 2. Swangle butuh 26,2 kali waktu tersebut pada rentang yang sama. Hasil ini berlaku untuk sampel dan perangkat di bawah.

Gunakan `npm run render:turbo` secara opt-in. Uji langsung lewat npm selama 21,80 detik menghasilkan MP4 identik dengan ketiga putaran CLI concurrency 4. [Inspeksi subtitle Turbo](../../../out/v24d-rXro5s/turbo.jpg). Jalur ini tetap eksperimental. `npm run render:gpu` tetap concurrency 2. Gunakan Swangle default bila muncul perbedaan overlay, masalah driver atau tekanan memori.

```bash
qa=$(mktemp -d)
npm run render:turbo -- DuniaIjal-MulaiDariNol-P1 "$qa/turbo.mp4" --frames=2400-2699 --is-production=false
node_modules/.bin/remotion render DuniaIjal-MulaiDariNol-P1 "$qa/sw.mp4" --frames=2400-2699 --concurrency=2 --is-production=false
node scripts/check-overlay.mjs 2400 "$qa/sw.mp4" "$qa/turbo.mp4" 300
```

## Cakupan

Baseline Git `00a3094` pada main. [A](V2_4A_PERFORMANCE_BASELINE.md), [A.1](V2_4A_1_OVERLAY_RELIABILITY.md), [B](V2_4B_FAST_PREVIEW.md) dan [C](V2_4C_SCENE_EFFICIENCY.md) menjadi acuan. Registry dan hash timing sesuai revisi 3325 frame, 110,83 detik, termasuk s3c dan s4b. [Log lokal, MP4 dan pengukuran](../../../out/v24d-rXro5s/) berada di luar Git.

**Batas perangkat.** Host Linux melaporkan Ryzen 5 7535U, RAM 19,3 GiB, amdgpu 4096 MiB, Mesa 25.2.8, tersambung AC. WebGL2 di Chrome Headless Shell 158.0.8127.2 mengembalikan AMD Radeon Graphics RADV REMBRANDT 0x1681 Vulkan 1.4.318 pada Vulkan dan SwiftShader Subzero pada Swangle. Nama 680M tidak muncul. Linux KFD melaporkan 12 SIMD dan 2 SIMD per CU. Angka di bawah berlaku pada host tersebut. Ulangi di perangkat target sebelum menyebutnya hasil 680M.

- Remotion 4.0.548, satu bundle Rspack (1,818 detik, di luar tabel), Full Quality, capture bawaan, 1080×1920 30 FPS, H.264 yuv420p, AAC 48 kHz, audio aktual. Tidak ada perubahan pada source video, Studio, Fast Preview, VO, CRF, encoder, shadow atau konfigurasi global.
- Dialog f2400–2699 inklusif (10 detik) mencakup cut f2401, 2464, 2543 dan 2665. Sampel gang f216–275 (2 detik) memeriksa cut ke wide f231. Sampel kedua lebih sensitif terhadap startup.
- Semua proses ekspor berjalan bergiliran. Dialog memakai Vulkan 2, 3, 4, Swangle 2, lalu Vulkan 4, 3, 2, 4. Gang memakai Vulkan 2, 3, 4 dan Swangle 2. Pada putaran awal concurrency 4, 26 dari 33 sampel GPU antara detik 3 dan 19 mencapai 100%, puncak VRAM 2625 MiB. Sisa memori dan kenaikan kecepatan dari 3 ke 4 memberi alasan untuk menguji 5 juga.
- Waktu dinding dihitung dari peluncuran CLI sampai selesai. Startup berakhir saat log pertama `Rendered 0`. Fase render sampai log pertama `Encoded` mencakup mount, capture dan encoding paralel. Sisanya mencakup akhir encoding, mux dan penutupan. CLI tidak mengisolasi biaya total encoder karena pekerjaan bertumpang tindih.
- Sampel sekitar 0,4–0,5 detik. CPU rata-rata seluruh host dari perubahan tick /proc/stat. RAM berupa jumlah PSS pohon proses. VRAM seluruh sistem termasuk desktop. Sensor k10temp Tctl dan amdgpu edge. Puncak sesaat bisa terlewat. RAM dan VRAM pada iGPU tidak boleh dijumlahkan sebagai konsumsi fisik terpisah.

## Hasil dialog

| Jalur | Wall tiap putaran (d) | Median d/frame | Startup / render / sisa (d) | CPU host | PSS / VRAM MiB | CPU / GPU °C |
|---|---|---:|---|---:|---:|---:|
| Swangle 2 | 536,91 | 1,7897 | 1,50 / 534,64 / 0,77 | 84% | 2120 / 1284 | 81 / 63 |
| Vulkan 2 | 22,98 · 23,34 | 0,0772 | 1,87 / 20,50 / 0,79 | 28% | 1682 / 2017 | 77 / 68 |
| Vulkan 3 | 21,76 · 22,63 | 0,0740 | 1,87 / 19,53 / 0,79 | 33% | 1907 / 2298 | 75 / 67 |
| **Vulkan 4** | **19,97 · 20,50 · 22,19** | **0,0683** | **2,33 / 17,67 / 0,82** | **38%** | **2065 / 2627** | **77 / 69** |
| Vulkan 5 | 21,92 · 21,77 | 0,0728 | 2,42 / 18,58 / 0,84 | 40% | 2264 / 2930 | 72 / 66 |

Masing-masing fase dan CPU memakai median independen, sehingga penjumlahan fase dapat berbeda dari median wall. Memori dan suhu memakai maksimum lintas putaran. Durasi render untuk Vulkan 4 berada di 17,36–18,79 detik. Selisih startup ikut memperlebar variasi wall.

## Hasil gang

| Jalur | Wall (d) | d/frame | Startup / render / sisa (d) | CPU host | PSS / VRAM MiB | CPU / GPU °C |
|---|---:|---:|---|---:|---:|---:|
| Swangle 2 | 82,04 | 1,3674 | 2,43 / 78,88 / 0,74 | 77% | 1813 / 1252 | 81 / 64 |
| Vulkan 2 | 8,57 | 0,1428 | 3,13 / 4,94 / 0,50 | 29% | 1324 / 1954 | 75 / 67 |
| Vulkan 3 | 8,25 | 0,1375 | 3,07 / 4,37 / 0,81 | 34% | 1444 / 2226 | 74 / 65 |
| Vulkan 4 | 7,66 | 0,1276 | 2,54 / 4,55 / 0,56 | 38% | 1519 / 2470 | 73 / 66 |
| Vulkan 5 | 6,80 | 0,1134 | 1,37 / 4,84 / 0,60 | 46% | 1758 / 2739 | 80 / 65 |

Hanya satu pengukuran per jalur di gang. Vulkan 5 menang pada wall terutama karena startup lebih singkat. Fase render gang terendah ada pada 3. Pada dialog yang lebih panjang, 5 memerlukan tambahan 303 MiB VRAM dibanding 4 dan median render lebih lambat. Tidak ada alasan kuat menaikkan concurrency lagi atau mengganti encoder untuk mengurangi sisa proses di bawah satu detik.

## Kualitas dan stabilitas

- Dalam matriks benchmark, 13 ekspor Vulkan menghasilkan 2940 frame pembanding (9 × 300 dan 4 × 60) terhadap dua referensi Swangle. Tidak ada crash, timeout atau REVIEW. Minimum PSNR Y 44,99 dB di dialog dan 42,68 dB di gang. Maksimum selisih besar area overlay 32 Y dan 1 U/V di dialog, 60 Y dan 0 U/V di gang. [Status tiap klip](../../../out/v24d-rXro5s/checkstatus) memuat nama, exit code, jumlah frame dan jumlah REVIEW.
- [Lembar inspeksi Swangle](../../../out/v24d-rXro5s/s2a.jpg) dicocokkan dengan cue, pengelompokan per pembicara dan aturan opacity FloatingCaptions. Sembilan halaman, 242 frame berteks termasuk 16 frame fade, 58 frame jeda. Tidak ditemukan teks hilang, tertinggal atau highlight bergeser terhadap Swangle, termasuk f2498–2500. [Detail angka Vulkan 4](../../../out/v24d-rXro5s/v4a.metrics). Di gang, overlay sudah berakhir.
- Video masing-masing tepat 300 atau 60 frame. Seluruh paket AAC cocok termasuk timing dan priming. Dialog 471 paket dengan durasi stream 10,005 dtk, gang 96 paket dengan 2,005 dtk. Selisih metadata audio 5 ms terhadap video juga ada di Swangle. Tidak ada pergeseran relatif terukur.
- [Hash MP4](../../../out/v24d-rXro5s/mp4.sha256) konsisten antarpengulangan pada concurrency sama. Hash antar-concurrency berbeda pada dialog, sehingga pengujian lintas konfigurasi memakai gambar hasil decode dan paket audio. Tidak ada klaim identik piksel dengan Swangle.
- Uji pembanding lama A.1 lulus pada dua sampel dialog dan S4 Ep05 f28–33. Kontrol negatif Chrome for Testing memicu lonjakan pada f1372, 1375, 1381 dan 2494. Pasangan dengan audio berbeda dan jumlah frame salah juga ditolak. GNU time mencatat maksimum RSS sekitar 256 MiB untuk uji 300 frame, dibandingkan kebutuhan 1,74 GiB hanya untuk menampung kedua video YUV mentah sekaligus. RSS ini bukan jumlah seluruh pohon proses.

## Estimasi P1

Pada concurrency 4, selang dari frame pertama ke akhir capture dibagi 299 sekitar 0,053–0,058 detik per frame dialog. Di gang sekitar 0,050 untuk 59 selang. Dengan 662 frame area jalan dan 2663 sisanya memakai laju dialog, model sederhana menghasilkan sekitar 175–188 detik sebelum biaya satu kali. Untuk perencanaan sediakan **3,5–5 menit** termasuk bundle, startup dan cadangan untuk cut, perubahan beban, suhu serta bagian episode yang tidak diuji. Ini proyeksi lokal, belum membuktikan stabilitas 3325 frame berturut-turut. Belum ada render penuh, perubahan master, regenerasi VO atau publikasi.

## Mengulang pengujian

Jalankan dari root di Linux. [Pengukur P1](../../../scripts/benchmark_p1.py) memeriksa registry, membuat direktori unik per ekspor di `out/` dan mencetak lokasinya. Ganti urutan atau ulang angka untuk pengukuran tambahan. Mode swangle memakai concurrency 2. Hanya dua rentang sampel yang didukung.

```bash
qa=$(mktemp -d)
npm run build -- --out-dir="$qa/bundle"
python3 scripts/benchmark_p1.py "$qa/bundle" dialog 2 3 4 swangle 4 3 2 4 5 5
python3 scripts/benchmark_p1.py "$qa/bundle" gang 2 3 4 swangle 5
```

Gunakan file `sample.mp4` dari direktori yang dicetak. Bandingkan tiap kandidat dengan Swangle dari rentang sama.

```bash
node scripts/check-overlay.mjs 2400 "$SW_DIALOG" "$GPU_DIALOG" 300
node scripts/check-overlay.mjs 216 "$SW_GANG" "$GPU_GANG" 60
```

[Pemeriksa](../../../scripts/check-overlay.mjs) membaca dua aliran YUV dengan satu buffer frame per decoder, memvalidasi panjang decode dan satu PTS video per slot 1/30 detik, lalu membandingkan metadata serta digest berurutan atas hash SHA-256 paket AAC, PTS, DTS, durasi dan skip samples. Argumen terakhir opsional untuk kompatibilitas dengan uji lama. Setiap baris mencantumkan frame absolut, PSNR Y seluruh gambar, jumlah piksel Y dengan selisih >55 dan sampel U/V dengan selisih >30 di area overlay atas dan bawah. PSNR <40 dB, Y >1000 atau U/V >500 memicu REVIEW dan exit nonzero. Ambang lama dipertahankan. Periksa setiap peringatan secara visual karena perubahan latar juga dapat memicu ambang.
