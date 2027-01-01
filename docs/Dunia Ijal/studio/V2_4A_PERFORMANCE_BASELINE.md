# Studio V2.4A — Baseline playback dan ekspor GPU

1 Januari 2027 · Checkout lokal main di `57677be` dengan revisi P1 yang belum di-commit. Hasil hanya berlaku untuk mesin dan sampel ini.

## Identitas dan batas uji

`Root.tsx` mendaftarkan `DuniaIjal-MulaiDariNol-P1` 1080×1920, 30 fps. `Video.tsx` membaca durasi dari `timing.json` (SHA-256 `0c3e0bfc01c7816f894bd18cdd100d2b2a6d5d2b47f5b0f80bcb96e1e461fa0f`). Jumlah 12 scene 3.325 frame, 110,83 detik. HEAD saja menghasilkan 2.202 frame. Dua tambahan mengisi tepat selisih 1.123 frame.

| Scene tambahan | Frame inklusif | Awal VO dan sequence subtitle |
| --- | --- | --- |
| s3c_pertanyaan_keluarga | 1292–1882 | 1322 |
| s4b_pilih_jalan_sendiri | 2339–2870 | 2357 |

`direction.ts` menjumlahkan durasi untuk menentukan awal scene. VO dan FloatingCaptions berada pada sequence yang sama dengan offset `voDelayFrames`. Tawa memiliki sequence tersendiri dan `foley-revisi.wav` mulai dari nol. Audio, kamera, animasi, subtitle, set dan port Studio tetap. Render penuh, regenerasi VO, master dan publikasi di luar checkpoint.

Mesin Linux, Ryzen 5 7535U (12 thread), RAM 19 GiB, Radeon terintegrasi Rembrandt (amdgpu, VRAM dilaporkan 4 GiB), Node 24.21.0, Remotion 4.0.548. Konfigurasi tetap Rspack, JPEG, premount 2 detik, swangle dan overwrite aktif. Selalu buat direktori keluaran baru.

## Mengulang ekspor

```bash
qa=$(mktemp -d)
npm run build -- --out-dir="$qa/bundle"
id=DuniaIjal-MulaiDariNol-P1
for range in 252-263 1370-1381 2490-2501; do
  time node_modules/.bin/remotion render "$qa/bundle" "$id" "$qa/sw-$range.mp4" --concurrency=2 --frames="$range" --is-production=false
  time npm run render:gpu -- "$qa/bundle" "$id" "$qa/vk-$range.mp4" --frames="$range" --is-production=false
done
```

Ulangi dengan urutan dibalik dan direktori baru. Untuk memeriksa driver jalankan `npx --no-install remotion gpu --gl=vulkan --chrome-mode=chrome-for-testing`. Vulkan mempercepat rendering WebGL. Script tidak mengganti encoder H.264 atau parameter kualitas. Tanpa dukungan GPU yang sesuai, gunakan perintah swangle. Konfigurasi CLI ini terpisah dari browser yang membuka Studio.

## Hasil ekspor P1

**Status GPU eksperimental. Subtitle hilang pada sebagian frame. Gunakan swangle untuk master.** Script `render:gpu` menampilkan peringatan sebelum memanggil Remotion dengan `--gl=vulkan --chrome-mode=chrome-for-testing --concurrency=2`. Ini tidak mencegah overwrite jika nama tujuan sudah ada.

Probe WebGL2 langsung melalui renderer Remotion memastikan headless shell 158 swangle memakai SwiftShader Device (Subzero) di CPU, sedangkan Chrome for Testing 158 Vulkan memakai AMD RADV REMBRANDT 1.4.318. Halaman chrome://gpu tidak dapat dibuka di headless shell sehingga identifikasi memakai UNMASKED_RENDERER_WEBGL pada kedua jalur.

Satu bundle aktif, H.264 1080×1920, 30 fps, concurrency 2, audio aktif. Dua pengukuran setiap jalur per rentang, tanpa ekspor bersamaan. Kolom berpasangan selalu swangle / Vulkan. Waktu wall mencakup peluncuran CLI, browser, mount, capture, encode dan mux, tanpa bundling. Dtk/frame adalah rerata dua total dibagi 12. Biaya startup ikut terbagi ke hanya 12 frame. Kecepatan membandingkan dua paket konfigurasi karena browser juga berbeda.

| Rentang | Total 1 (dtk) | Total 2 (dtk) | Dtk/frame | Rasio | RAM PSS MiB | VRAM MiB |
| --- | --- | --- | --- | ---: | --- | --- |
| 252–263 gang production | 23,959 / 6,606 | 23,900 / 6,398 | 1,994 / 0,542 | 3,68× | 1460 / 1334 | 1303 / 1812 |
| 1370–1381 OTS ponsel s3c | 30,675 / 5,864 | 31,092 / 5,677 | 2,574 / 0,481 | 5,35× | 1500 / 1271 | 1216 / 1869 |
| 2490–2501 teras s4b | 29,825 / 5,628 | 30,616 / 5,871 | 2,518 / 0,479 | 5,26× | 1506 / 1308 | 1210 / 1880 |

RAM adalah puncak sampel jumlah PSS proses CLI dan keturunannya dari /proc/*/smaps_rollup. VRAM adalah puncak global amdgpu mem_info_vram_used, termasuk desktop, bukan alokasi khusus proses. Sampling sekitar 0,2–0,3 detik, putaran kedua kecuali VRAM swangle gang dari putaran pertama karena browser Studio masih memegang memori saat putaran kedua dimulai. Sebelum Vulkan putaran kedua VRAM 1201–1213 MiB. RAM dan VRAM iGPU tidak boleh dijumlahkan. Sampel terpisah dari percobaan flag browser di bawah.

### QA audiovisual

- Seluruh pasangan utama memiliki 12 frame video 0,400 detik dan 21 paket AAC 48 kHz 0,405 detik, kedua stream mulai 0. SHA-256 payload per paket bersama PTS, DTS dan durasi cocok antarjalur setelah posisi byte kontainer diabaikan. Selisih durasi audio 5 ms sama pada kedua jalur. Ini memverifikasi timing relatif untuk potongan tersebut saja.
- Ketiga MP4 swangle identik byte demi byte saat diulang. Framing, posisi karakter dan properti utama tampak konsisten pada sampel, dengan perbedaan warna dan shading. PSNR Y / SSIM Y putaran kedua terhadap swangle berturut-turut 30,88 dB / 0,9802, 26,38 / 0,9872 dan 29,61 / 0,9621. Dihitung dari 12 frame decode YUV420p, rentang 255, SSIM blok 8×8 tanpa overlap. Skor global tinggi tetap dapat menyembunyikan teks hilang.
- Pada putaran pertama subtitle hilang setidaknya pada f2493, 2496, 2499, 2500. Pada pengulangan terlihat di f1381 dan f2498–2499. Flag tambahan disable-gpu-rasterization dan run-all-compositor-stages-before-draw masih gagal pada f2494. disable-gpu-compositing juga gagal pada beberapa percobaan. DISABLE_FROM_SURFACE=1 menghasilkan 780×760 dan hanya 6 frame video. Semua eksperimen itu ditolak. Penyebab internal hilangnya overlay belum terisolasi.
- [Bukti lokal f1381](../../../out/v24a-KwHOj4/last.jpg), [subtitle OTS](../../../out/v24a-KwHOj4/c1370.jpg), [subtitle teras](../../../out/v24a-KwHOj4/c2490.jpg). Tiap pasangan menampilkan swangle di kiri dan Vulkan di kanan. MP4, data mentah, probe dan pembanding legacy ada di `out/v24a-KwHOj4/` yang diabaikan Git.

## Regresi dan checkpoint

`npm run lint` (ESLint dan tsc) serta `tsc --noEmit` lulus. Registry bundle aktif 184 entri dibandingkan 182 di arsip HEAD menggunakan public yang sama. Selisih hanya durasi P1 dan dua still S4 Ep04/Ep05 yang sudah ada di working tree. Swangle PNG skala 0,4 dengan props default pada Universe-Neighborhood-Life-C f173, S4-Ep05-TutupBuku f030 dan Universe-Visual-Polish-V22 f412 identik byte demi byte dengan HEAD. Revisi 2.202 frame hanya dipakai sebagai acuan metadata lama.

## Playback Studio

Chrome desktop 159, profil sementara, tab terlihat, Fit, kecepatan 1×, props default, tanpa ekspor bersamaan. WebGL2 UNMASKED_RENDERER_WEBGL menunjukkan ANGLE AMD Radeon Graphics radeonsi Rembrandt LLVM 20.1.2, OpenGL ES 3.2. Ini GPU fisik. Port 3000 sedang dipakai saat server pengujian mulai, sehingga Studio memilih 3001 secara otomatis. Tidak ada perubahan konfigurasi port.

Setel frame awal, tunggu preview siap, tekan spasi, lalu hentikan sebelum cut. MutationObserver pada tombol timeline “Show timeline ticks as frames” merekam performance.now dan nomor frame setiap perubahan. FPS efektif = (jumlah update − 1) / selang update pertama sampai terakhir. Ini proksi frame timeline yang diperbarui, bukan pengukuran presentasi piksel monitor. Kolom laju menghitung selisih nomor frame per detik, termasuk lompatan. Probe WebGL dan React dilepas untuk pengukuran ini.

| Komposisi dan jendela | FPS efektif tiap putaran | Median | Laju timeline |
| --- | --- | ---: | ---: |
| Universe-Neighborhood-Life-C, ramai, wide mulai f157, sekitar 1 dtk | 19,60 / 23,20 / 21,39 | 21,39 | 27,85–30,27 |
| Universe-Visual-Polish-V22, Uang pas mulai f396, sekitar 1 dtk | 25,62 / 28,30 / 27,94 | 27,94 | 29,72–30,47 |
| P1, close-up teras mulai f2465, sekitar 1,7 dtk | 12,15 / 12,95 | 12,55 | 25,52–27,13 |

Satu percobaan P1 tidak menghasilkan update dan dikeluarkan. Tiga putaran diagnosis dengan probe menghasilkan 11,71–12,57 FPS di teras. Sampel pendek tidak mengukur kelancaran seluruh episode.

## Biaya per pass di Studio

Sesi diagnosis terpisah, tiga kali reload per shot. Probe CDP sementara menghitung draw WebGL2 biasa dan instanced dari clear sampai pergantian framebuffer atau akhir callback RAF. Median GPU dari EXT_disjoint_timer_query_webgl2 pada frame awal yang ditahan sesudah pemanasan (89, 46, 48 redraw). Waktu JS adalah durasi pengiriman per pass, termasuk overhead probe. Angka ini tidak mencakup seluruh traversal, resolve MSAA, compositing browser atau biaya React. CPU dan GPU dapat berjalan bersamaan.

| Shot | Shadow, draw / ms GPU | Warna, draw / ms GPU | AO + komposit, ms GPU | JS shadow / warna, ms |
| --- | ---: | ---: | ---: | ---: |
| Life C f157 | 2198 / 1,04 | 1863 / 12,86 | tanpa lensa | 4,90 / 6,90 |
| V2.2 f396 | 593 / 0,61 | 322 / 26,41 | 6,03 komposit termasuk AO | 2,45 / 2,70 |
| P1 f2465 | 1339 / 0,57 | 349 / 24,28 | 2,82 + 4,80 | 4,70 / 2,90 |

- Canvas aktual 1080×1920 pada DPR 1, antialias dan shadow soft. Life C ramai memakai jalur legacy dengan shadow 1536. V2.2 Uang pas dan P1 close-up memakai cinematic, shadow 2048 dan target HDR half-float + depth 1080×1920 MSAA 4×. MiniatureLens melakukan satu draw per pass layar penuh. P1 smoothAO memakai target RG half-float 360×640 dan menggandakan tap AO. Waktu komposit saja belum mencakup biaya HDR.
- Profil V2.2 di `sets/lane/quality.ts` menetapkan cinematic 10 tap AO dan 16 blur, production 7 dan 12. Production memakai shadow jalan/konter 1536/1024 dan target 900×1600 pada ukuran ini, 30,6% lebih sedikit piksel sebelum komposit. P1 memilih cinematic pada OTS atau close-up sejak f949, production pada shot lain. Angka piksel ini tidak mengukur percepatan. DPR lebih tinggi belum diuji.
- ThreeCanvas Studio memakai frameloop always. Saat pause pun pass tetap berulang. Ekspor memakai advance manual. P1 mempertahankan satu canvas, mengganti area lingkungan pada f336, 593, 919 serta membuat ulang pass lensa saat profil berubah. Rentang ekspor berada di dalam shot, sehingga tidak mengukur lonjakan tepat di cut.
- Link program saat pemuatan berjumlah 11/14/16 (Life C/V2.2/P1), tanpa link baru saat playback sampel. Median navigasi sampai clear shadow pertama 1,30/0,85/0,93 detik, mencakup bundle dan inisialisasi. Satu reload Life C mencapai 28,85 detik. Waktu ini tidak mengisolasi kompilasi shader. Biaya eksekusi shader tetap masuk ke timer GPU.
- Pada playback berprobe, median jumlah React DOM root actualDuration per jendela sekitar 338/347/721 ms untuk sekitar 1/1/1,55 detik. Ini mencakup UI Studio, tanpa atribusi terpisah ke reconciler R3F. P1 menjalankan ulang KursiKetiga, pembuatan daftar shot, cue dan props inline per frame. Angka root belum membuktikan komponen mana yang paling mahal.

## Urutan eksperimen sesudah checkpoint

1. Verifikasi overlay dan warna GPU lebih dulu. Bandingkan tiap frame pergantian kata, tawa, cut dan teks pembuka dengan swangle. Tahan penggunaan untuk master selama masih ada subtitle hilang atau perbedaan visual yang belum disetujui.
2. Profil CPU React per komponen di teras. Dari tiga sampel, P1 punya update paling sedikit dan waktu root tertinggi meski timer GPU mendekati transaksi. Uji stabilisasi props dan pemisahan subtree statis dari Cast. Periksa kembali pose, bibir, caption dan peralihan shot.
3. Telusuri pass warna HDR dan resolve secara terpisah di transaksi dan P1. Sekitar 24–26 ms GPU sebelum AO/komposit sudah menghabiskan sebagian besar anggaran 33,33 ms. Ukur overdraw, material dan geometri terlihat terlebih dahulu. Jangan menurunkan DPR, skala final, MSAA atau profil.
4. Uji batching geometri dan caster statis pada gang, lalu teras. Shadow murah di timer GPU namun mahal untuk pengiriman JS. Validasi bayangan dinamis dan objek di luar bingkai sebelum mempertimbangkan cache. Jangan membekukan bayangan aktor.
5. Ukur lensa dan mount di batas shot secara terpisah. Gunakan toggle lensa V2.2 hanya untuk diagnosis karena sekaligus melewati target HDR. Ukur f335→336, f918→919 dan f2463→2464 untuk memisahkan alokasi, kompilasi dan pergantian area dari biaya stabil. Tidak ada dasar untuk mengubah premount global.

Laporan 50 menit versus lebih dari 2 jam belum terkontrol. Durasi sendiri naik 51%. Perbandingan tepat 50 dan 120 menit pada 2.202 dan 3.325 frame setara 1,36 dan 2,17 detik/frame. Itu ilustrasi berdasarkan laporan, bukan pengukuran versi lama. Sampel pendek di sini tidak mengisolasi kontribusi polish dan tidak memprediksi waktu satu episode.
