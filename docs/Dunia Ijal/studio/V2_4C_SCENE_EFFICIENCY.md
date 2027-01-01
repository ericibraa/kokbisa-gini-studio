# V2.4C — Biaya scene Three.js pada Full Quality

Checkout awal `edc8b93`, 1 Januari 2027. Acuan [V2.4A](V2_4A_PERFORMANCE_BASELINE.md), [A.1](V2_4A_1_OVERLAY_RELIABILITY.md) dan [B](V2_4B_FAST_PREVIEW.md). P1 revisi 3325 frame pada 30 FPS (110,83 detik). [Data lokal dan skrip pengukuran](../../../out/v24c-mhkVWP/) di luar Git.

## Perubahan dan bukti

| Shot awal | Mesh / material | Geometri unik awal → akhir | Caster | Draw shadow + warna | Buffer baru saat mount | Buffer baru saat playback |
|---|---:|---:|---:|---:|---:|---:|
| Life C ramai f157 | 2707 / 628 | 423 → 352 | 2354 | 2198 + 1863 | 1561 → 1277 | 368 → 0 |
| Warung V2.2 f396 | 1077 / 341 | 267 → 196 | 857 | 593 + 322 | 943 → 659 | 420 → 4 |
| Teras P1 f2465 | 1612 / 647 | 533 → 462 | 1339 | 1339 + 349 | 1768 → 1484 | 576 → 48 |

Hitungan draw dari `renderBufferDirect` dalam render scene, di luar quad pascaproses. Mesh, material, caster dan draw per gambar tetap. Kolom terakhir menghitung panggilan WebGL `createBuffer` selama jendela playback sekitar 1,04 / 1,04 / 1,75 detik dengan profiler aktif. Jumlah frame yang diproses bisa berbeda.

- Dua tangkai kacamata dan dua alis Ijal membuat ulang geometri tabung. Sampel vertex tangkai identik, sedangkan alis berubah saat acting di teras. Titik tangkai sekarang konstan dan komponen alis memakai memo. R3F memiliki buffer tabung, mengganti geometri saat topologi berubah. Perubahan kurva memperbarui posisi dan normal serta membatalkan bounds lama pada commit. Pose tetap berasal dari frame aktif.
- Tiap pita rajut memakai satu geometri kapsul bersama. Subtree loop di-memo dan geometri dilepas saat diganti atau unmount. Instancing percobaan mengubah 1 piksel di f173, 10 di f412 dan 31 di f2490 pada PNG Vulkan. Versi itu dibatalkan untuk mempertahankan kesamaan piksel.
- Full Quality di tiga komposisi Studio yang mendukung Alt+P kini meminta draw saat frame atau scene berubah. Dalam jeda stabil satu detik, tidak ada tambahan clear WebGL di ketiganya. Pada probe terpisah 650 ms setelah load, jumlah render scene turun dari 41/20/20 ke 1/0/0. Kamera yang diatur secara imperatif tetap mendapat invalidasi setelah commit. Fast Preview tetap tersedia. Guard mengecualikan Player, render CLI dan client-side rendering. ThreeCanvas terpasang memakai frameloop never saat render.
- Median waktu CPU di dalam render scene dengan instrumentasi berubah dari 12,8 → 12,9 ms, 7,5 → 5,8 ms dan 7,0 → 6,8 ms. Ini tidak mengukur selesainya GPU. Profil CPU Chrome masih memperlihatkan pembuatan elemen React, propagasi context, diffProps R3F dan traversal Three. Sampel diffProps pada teras 27 → 18, ReactElement 44 → 76. Data singkat ini belum membuktikan penghematan React secara keseluruhan.
- Program shader saat startup 11/14/16. Tidak ada link atau framebuffer baru saat playback stabil. Seek P1 f2463 → f2464 → f2463 memicu 12 pembuatan dan 12 penghapusan framebuffer, 15 tekstur baru dan 7 link pada kedua versi. Buffer baru 271 → 221. Profil MiniatureLens berganti saat cut. Angka ini mencakup perubahan isi shot dan alokasi pass, sehingga tidak mengisolasi waktu mount React.

## Ekspor Vulkan

Bundle terpisah sebelum dan sesudah, Chrome Headless Shell, concurrency 2, 1080×1920 30 FPS. Urutan baseline → kandidat → kandidat terbalik → baseline terbalik. Dua pengukuran per versi. Rerata waktu dinding sejak menjalankan npm sampai proses berakhir dibagi jumlah frame, termasuk startup dan encoding. Puncak RAM dari penjumlahan PSS pohon proses. VRAM global AMD termasuk desktop, sekitar 950 MiB sebelum ekspor. Sampling sekitar 250 ms, maksimum dari dua putaran.

| Rentang inklusif | detik/frame awal → akhir | RAM MiB | VRAM MiB |
|---|---:|---:|---:|
| Gang 157–194 | 0,12925 → 0,12954 | 1016 → 1018 | 1310 → 1292 |
| Warung 396–431 | 0,14551 → 0,14582 | 998 → 992 | 1799 → 1782 |
| P1 2440–2511 | 0,10991 → 0,11105 | 1571 → 1517 | 1720 → 1907 |
| P1 1320–1389 | 0,11716 → 0,11676 | 1481 → 1472 | 1708 → 1696 |

Belum ada percepatan ekspor yang meyakinkan. VRAM teras sempat mencapai 1907 MiB lalu 1703 MiB pada pengulangan. Jangan mengasumsikan penghematan memori GPU atau mengekstrapolasi waktu episode penuh.

## Verifikasi

- SHA-256 MP4 sama pada keempat putaran untuk masing-masing rentang (216 frame unik). Pemeriksaan tambahan pada 142 frame P1 memakai salinan lokal `scripts/check-overlay.mjs` dengan batas 80 frame. Seluruh YUV sama, termasuk cut f1340 dan f2464, subtitle f1370–1381 dan f2490–2501. Paket AAC, PTS, DTS dan durasinya identik terhadap baseline. Ini menguji regresi, bukan validasi independen seluruh dialog.
- PNG Vulkan 1080×1920 f173, f412, f2490 dan S4-Ep05-TutupBuku f30 cocok byte demi byte dengan bundle awal. Empat PNG default Swangle cocok dengan referensi V2.4B masing-masing. Registry 184 entri sama. `npm run lint` (ESLint dan tsc) lulus.
- Direct seek Full Quality di Studio pada f2490 → 1381 → 2490 → 86 → 87 → 2490, f173 → 160 → 173 dan f412 → 52 → 412. Semua 12 screenshot area komposisi pada Fit sama dengan baseline.
- Alt+P → seek bolak-balik → Alt+P berhasil pada tiga komposisi. Fast 540×960 tanpa AA, kembali ke 1080×1920 dengan AA. Screenshot Fast pada frame tujuan yang diulang sama.

## Playback Full Quality

Ryzen 5 7535U, Radeon Rembrandt, Chrome desktop dengan profil terisolasi, jendela 1280×900, Fit 1×, tab terlihat, audio browser uji dibisukan. Median tiga playback dari frame awal per shot. MutationObserver menghitung pembaruan nomor frame Studio per detik antara perubahan pertama dan terakhir. Ini proksi kelancaran timeline. Tidak mengukur presentasi layar atau menjamin semua pose terlihat.

| Shot | Durasi uji per putaran | FPS awal → akhir | Perubahan |
|---|---:|---:|---:|
| Gang ramai | 1,02 dtk | 23,30 → 25,12 | +7,8% |
| Warung | 1,02 dtk | 28,12 → 29,04 | +3,3% |
| Teras | 1,73 dtk | 19,92 → 22,54 | +13,2% |

Baseline diukur ulang pada checkout B. Tiga percobaan teras sesudah perubahan tidak menghasilkan event timeline sehingga diulang setelah restart browser dan Studio dengan profil serta ukuran sama. Data mentah tersimpan di `before`, `after` dan `teras`. Variasi beban host dan sampel pendek membatasi kepastian angka. Saat profiler aktif, scene teras dirender 44 → 37 kali dalam jendela playback. Render berulang untuk frame sama ikut terhitung pada loop lama.

## Prioritas berikutnya

1. Uji batching objek statis per kelompok kecil dengan pemeriksaan piksel. Gang memiliki 1863 draw warna untuk 536 pasangan geometri/material. Teras memiliki 1339 draw shadow untuk 498 pasangan. Periksa urutan, transformasi dan culling sebelum menerima perubahan.
2. Pisahkan pengukuran waktu GPU pass shadow, AO dan blur dari submission CPU, lalu ukur jeda frame pertama setelah cut. Pertimbangkan reuse target hanya bila jeda terbukti signifikan karena menyimpan dua profil dapat menaikkan VRAM.
3. Ukur commit React per subtree sebelum menambah memo pada furnitur atau karakter. Pertahankan Fast untuk playback yang masih tersendat. Swangle tetap default, Vulkan Headless Shell eksperimental. Tidak ada render master, regenerasi VO atau publikasi.
