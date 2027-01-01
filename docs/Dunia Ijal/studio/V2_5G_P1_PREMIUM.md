# V2.5G · Kursi Ketiga dengan cast Premium

1 Januari 2027 · Basis main `80c9df9` · Menunggu review Eric

Buka [Premium QA](http://localhost:3000/DuniaIjal-MulaiDariNol-P1-Premium-QA) di Studio. Pembanding [P1 legacy](http://localhost:3000/DuniaIjal-MulaiDariNol-P1) tetap tersedia. Keduanya 3.325 frame, 110,83 detik, 1080×1920 pada 30 fps. Timeline yang sama mengendalikan sembilan dialog, tiga klip tawa, chat dan FloatingCaptions, termasuk kedua adegan tambahan.

## Cara meninjau

Gunakan aset audio lokal yang disetujui. Di checkout baru jalankan `python3 scripts/kursi_foley.py --premium` untuk membuat `sfx/foley-premium.wav` di folder publik episode. Opsi ini menjaga WAV lama tetap utuh. Jalankan `npm run dev`, lalu pilih komposisi Premium QA. Alt+P menukar Fast Preview dan Full Quality di Studio. Pakai Full Quality untuk menilai detail.

Klip berikut hanya ada di mesin QA dalam `out/v25g-9LFDra/`. Setiap subfolder berisi `sample.mp4`, log dan laporan pengukuran. [Lembar kontak](../../../out/v25g-9LFDra/grid.jpg) merangkum framing.

| Frame | Hal yang perlu dilihat |
|---|---|
| [0–335](../../../out/v25g-9LFDra/opening-premium/sample.mp4) | Raka sudah berjalan saat dialog masuk. Persimpangan terlihat di belakangnya pada f53. Di balik HP, pagar dan warga tetap bergerak. Reverse f231 memperlihatkan pesepeda dan rumah tujuan. Raka mundur sedikit lalu menunggu. |
| [390–490](../../../out/v25g-9LFDra/pour-premium/sample.mp4) dan [593–727](../../../out/v25g-9LFDra/message-premium/sample.mp4) | Tuangan kopi, pesan Ijal dan perubahan keputusan tanpa memperpanjang jeda. |
| [728–1039](../../../out/v25g-9LFDra/gate-premium/sample.mp4) | HP turun keluar framing. Dari jalan terlihat Ijal mendekat, lalu dari dalam pagar terlihat Raka masuk. Perhatikan arah tatapan dan laju balik Ijal mengitari kursi. |
| [1340–1436](../../../out/v25g-9LFDra/porch-premium/sample.mp4) dan [1754–1824](../../../out/v25g-9LFDra/place-premium/sample.mp4) | Chat keluarga, lengan Raka dan HP kembali ke meja. |
| [2000–2110](../../../out/v25g-9LFDra/push-premium/sample.mp4) dan [2464–2542](../../../out/v25g-9LFDra/answer-premium/sample.mp4) | Ijal menggeser mug lalu menanggapi Raka. |
| [2782–2922](../../../out/v25g-9LFDra/mug-premium/sample.mp4) dan [3234–3324](../../../out/v25g-9LFDra/ending-premium/sample.mp4) | Raka mengambil kopi, tawa dan komposisi akhir tiga kursi. |

## Keputusan produksi

- Hanya komposisi QA memakai `productionCast("premium")` untuk Raka, Ijal Two-block dan Lole classic/alert. Raka menjaga bahu sedikit membungkuk saat cemas, Lole meredam senyum ketika mendengar soal keluarga, Ijal condong sewaktu bangkit dan menyapa. Lampu pengisi hangat tanpa bayangan tambahan menjaga mata terbaca.
- `routes.json` menyimpan frame, X, Z, yaw dan jumlah langkah menuju setiap titik. Raka bergerak dari X 11,75 ke 1,97, kembali ke 2,23 dan melanjutkan perjalanan pada f795. Kedua aktor dan suara langkah memakai titik kontak yang sama. Foley sejak f1032 identik dengan PCM revisi lama.
- Teras S4 tetap di `lots.home`. Dudukan 0,469 memerlukan koreksi tinggi berbeda dari bangku V2.5F. Opsi `dining` mengatur panjang bagian bawah kaki, posisi panggul, ayunan dan rotasi sepatu dari kontak dunia. Dengan demikian saat `sitProgress=0` kaki Ijal tetap bisa melangkah dan berbelok. `plantFeet` dan `levelStride` sebelumnya tetap tersedia bagi komposisi lain.
- Kursi Ijal bergeser sebelum bangkit f763–789. Ia menyapa di pagar f829–871, duduk f907–935 dan merapat sampai f959. Raka duduk f974–1000, merapat sampai f1024. Lole mendapat offset sesuai orientasi kursi. Jam aksi lama tetap terpisah dari frame dialog setelah sisipan.

## Biaya Turbo

Radeon 680M Linux, Vulkan Chrome Headless Shell, concurrency 4, Full Quality dan audio aktif. Empat pasangan dirender bergiliran dengan urutan awal dibalik tiap pasangan. Satu bundle sudah siap sebelum pengukuran. Waktu total mencakup startup, render dan penyelesaian encode. Encode dapat tumpang tindih dengan render. Tiap kolom pasangan ditulis legacy / Premium.

| Frame | Total detik | Startup detik | Render detik | Total ms/frame | PSS puncak MiB | VRAM perangkat puncak MiB |
|---|---:|---:|---:|---:|---:|---:|
| 0–335 | 21,14 / 24,22 | 1,34 / 1,53 | 18,65 / 21,61 | 63 / 72 | 2195 / 2286 | 2461 / 2431 |
| 728–1039 | 20,83 / 22,92 | 1,36 / 1,35 | 18,77 / 20,80 | 67 / 73 | 2234 / 2394 | 2249 / 2356 |
| 1340–1436 | 9,15 / 10,27 | 1,37 / 1,31 | 7,05 / 8,20 | 94 / 106 | 1884 / 2100 | 2411 / 2392 |
| 2464–2542 | 8,00 / 9,44 | 1,40 / 1,35 | 5,89 / 7,06 | 101 / 119 | 1805 / 2068 | 2411 / 2507 |

Pada 824 frame per versi, total naik dari 59,12 ke 66,85 detik (+13,1%). Ini mencakup perubahan kamera dan staging. Satu pengukuran per rentang belum mengisolasi biaya rig atau memprediksi waktu ekspor penuh. Semua 14 proses Turbo selesai, termasuk enam sampel Premium tambahan.

## Pemeriksaan

- Sepuluh klip Premium lolos decode H.264/AAC. Jumlah, ukuran dan laju frame sesuai pada 1.474 frame. Tidak ada frame kosong. Masker teks dan highlight V2.4E lolos pada seluruh 766 frame dengan opacity penuh. Fade diperiksa terpisah pada dua rentang rawan.
- Korelasi silang mono 48 kHz terhadap campuran lokal memberi lag nol sampel di setiap klip, kemiripan 0,99808–0,99997. Selisih durasi ekor AAC hingga 18 ms. Mulut memakai cue dialog dan tawa yang sama. Pengamatan visual pada sampel tidak mengukur setiap fonem.
- `npm run lint`, `tsc --noEmit`, `node scripts/check_ijal_blocking.mjs`, `node scripts/check_cast_blocking.mjs` dan `node scripts/check_p1_premium.mjs` lulus. Uji P1 memakai Node 24 dan memeriksa f0–1039 pada Ijal dan Raka. Pergeseran maksimum target kaki bertumpu di bawah 8 × 10⁻¹² satuan, perpindahan akar maksimum 0,0778 per frame. Uji ini memeriksa target rig. Kontak kain, jari dan tepi properti tetap memerlukan inspeksi visual.
- Registri dibandingkan dengan bundle V2.5F. Satu-satunya entri tambahan adalah Premium QA. Seluruh 19 PNG Vulkan identik per byte, termasuk P1 lama f0, 427, 859, 1379, 1561 dan 2490, sampel S2–S4, lineup dan studi karakter V2.5. Bitstream AAC legacy dan Premium identik pada f1340–1436 dan f2464–2542.
- [Perbandingan visual](../../../out/v25g-9LFDra/comparison.jpg) memasangkan legacy di kiri dengan Premium di kanan pada f0, 250, 826, 990, 1376 dan 2490. Di f826 kamera di jalan memperlihatkan kedua tokoh di sisi pagar masing-masing. Di f990 tepi kursi dan lantai masuk frame saat Raka duduk. Di f1376 posisi layar grup dipertahankan agar teks mudah dibaca.
- Dua render ulang Premium per rentang memakai Turbo c4 dan Swangle Headless Shell c2. `node scripts/check-overlay.mjs` memberi OK pada 24/24 frame f1370–1381 dan f2490–2501. PSNR minimum masing-masing 43,14 dan 44,45 dB. Paket AAC dan waktunya identik per pasangan. Pada f1374–1380 teks putih memang tanpa highlight emas. Pada f2498–2499 subtitle baru muncul bertahap dengan opacity ⅓ lalu ⅔.
- Studio Chrome diuji pada 51 titik per mode, termasuk awal 12 scene, pergantian kamera, chat, fade dan ending. Full Quality memakai canvas 1080×1920 dengan shadow, Fast Preview 540×960 tanpa shadow. Playback opening dan direct seek berjalan di kedua mode. Tangkapan awal saat viewport Chrome belum stabil diulang setelah canvas siap. Kembali dari f3324 ke f1375 memberi selisih 0 piksel Full dan 3 piksel Fast pada tangkapan layar Studio. Framing dan subtitle sama. Full Quality dipulihkan. Pengujian dengan instrumentasi dan proses QA lain berjalan tidak digunakan sebagai benchmark FPS.

## Batas review

Prioritaskan laju langkah balik Ijal, momen HP turun di luar frame, posisi tangan ketika menuang dan mengangkat mug, serta keterbacaan teks di depan HP pada cut f1437. Gerak menyimpan HP tersirat melalui framing. Pose duduk menyesuaikan panjang betis untuk kursi tinggi. Belum ada simulasi tabrakan per jari atau validasi seluruh episode dalam satu render. Tunggu persetujuan Eric sebelum ekspor QA panjang. Simpan legacy dan fallback Swangle.
