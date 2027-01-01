# V2.4E — Validasi produksi Turbo untuk satu episode penuh

**PASS teknis · P1 Kursi Ketiga · 1 Januari 2027 · Menunggu review Eric**

Turbo layak menjadi jalur pertama untuk ekspor Dunia Ijal di mesin uji ini, dengan QA per episode. Render penuh pertama selesai dalam **3 menit 13,79 detik**. Pertahankan Swangle sebagai fallback bila hasil visual atau timing menyimpang, atau saat mesin dan driver berubah. Satu episode belum mengukur tingkat kegagalan lintas proyek. Default global tetap Swangle.

[Master QA lokal](../../../out/v24e-OCO3WW/P1-Turbo-QA.mp4) · [Ringkasan shot](../../../out/v24e-OCO3WW/shots.jpg) · [Overlay dan shadow](../../../out/v24e-OCO3WW/review.jpg) · [Lip-sync](../../../out/v24e-OCO3WW/lips.jpg) · [Ending](../../../out/v24e-OCO3WW/ending.jpg)

- File `out/v24e-OCO3WW/P1-Turbo-QA.mp4` berukuran 46.367.493 byte. SHA-256 `687df38b0a87210a8d2d3fabadb7be18d21b0a27ca5a5988e941c4abcff41111`.
- Folder QA unik berada di luar Git. Tautan bukti lokal memerlukan checkout yang menyimpan folder itu. [Publisher](../../../publisher/server/index.ts#L98) hanya mencari MP4 dan MOV langsung di tingkat teratas `out/`. Master lama tidak ditimpa dan video belum dipublikasikan.

## Preflight — PASS

Checkout awal bersih pada `main`, SHA `d7ef9706c23a51af3cc77cbc121487bb8b1204fe`, sama dengan origin/main sesudah fetch. Acuan [Playbook](PRODUCTION_PLAYBOOK.md), [A](V2_4A_PERFORMANCE_BASELINE.md), [A.1](V2_4A_1_OVERLAY_RELIABILITY.md), [B](V2_4B_FAST_PREVIEW.md), [C](V2_4C_SCENE_EFFICIENCY.md) dan [D](V2_4D_TURBO_RENDER.md).

- Registry 184 entri identik dengan D. `DuniaIjal-MulaiDariNol-P1` memiliki 12 scene, termasuk s3c dan s4b, dengan total 3325 frame pada 30 fps, 1080×1920. Hash timing cocok dengan A.
- [Manifest dan hash](../../../out/v24e-OCO3WW/preflight) mencatat semua sembilan VO, tiga tawa terpisah dan `foley-revisi.wav`. Seluruhnya dapat didekode dan sama byte demi byte dengan salinan di bundle. Tawa mengikuti panjang sequence dan fade di Video.tsx. Berkas trio gabungan tidak dipakai. Tidak ada regenerasi audio.
- Full Quality melalui CLI dengan Vulkan, Chrome Headless Shell dan concurrency 4. Fast Preview hanya aktif di Studio interaktif. Tidak ada perubahan kode, parameter kualitas, karakter, kamera, subtitle, SFX atau konfigurasi. ESLint, tsc dan `tsc --noEmit` lulus.

## Durasi aktual dan stabilitas — PASS

Bundling Rspack dilakukan sekali, lalu `npm run render:turbo -- "$qa/bundle" DuniaIjal-MulaiDariNol-P1 "$qa/P1-Turbo-QA.mp4" --is-production=false` tanpa batas frame. Pengukuran memakai jam monoton dan batas fase yang sama dengan D. [Log CLI](../../../out/v24e-OCO3WW/progress.log) · [Ringkasan](../../../out/v24e-OCO3WW/report.json) · [383 sampel](../../../out/v24e-OCO3WW/samples.json).

| Tahap | Detik |
|---|---:|
| Bundle terpisah | 2,89 |
| npm, CLI, browser dan pemilihan komposisi sampai Rendered 0 | 2,25 |
| Mount dan capture hingga log Encoded pertama, termasuk encode paralel | 189,33 |
| Sisa encode, mux dan penutupan | 2,21 |
| **Wall perintah Turbo** | **193,79** |
| **Bundle + Turbo** | **196,68** |

Throughput wall **17,16 fps** atau **0,05828 detik/frame**. Fase render mencapai 17,56 fps. Video tetap 30 fps. Saat log Encoded pertama muncul, 2606 frame sudah dienkode. Waktu eksklusif encoder tidak dapat dipisahkan dari log ini. Tidak ada crash, timeout, restart atau peringatan yang teramati.

| Metrik Linux | Rerata | Puncak |
|---|---:|---:|
| PSS pohon proses | 2372 MiB | 2618 MiB |
| VRAM seluruh sistem | 2479 MiB | 2738 MiB |
| GPU busy | 84,7% | 100% |
| CPU Tctl | 72,95 °C | 82 °C |
| GPU edge | 64,19 °C | 72 °C |

CPU seluruh host rata-rata 37,37%. Sampling sekitar 0,5 detik. VRAM termasuk desktop dan turun kembali ke 1239 MiB saat selesai. RAM dan VRAM iGPU tidak dijumlahkan. Host Linux Ryzen 5 7535U, AMD Rembrandt 0x1681, VRAM 4096 MiB. Nama 680M belum terkonfirmasi.

Hasil aktual termasuk bundle sekitar 13 detik di bawah batas bawah estimasi perencanaan D (3,5–5 menit). Klip dialog D memerlukan 0,0683 detik/frame termasuk startup sekali per 300 frame. Ekspor ini membagi startup ke 3325 frame dengan komposisi shot berbeda. Rasio kecepatan satu episode terhadap Swangle belum diukur.

## Gambar, overlay dan kontinuitas — PASS

- Dekode streaming seluruh 3325 frame H.264 yuv420p. [Metadata](../../../out/v24e-OCO3WW/media.json) menunjukkan video 110,833333 detik. PTS dimulai dari nol dan berjarak tepat 3000 tick pada time base 1/90000. Hash gambar hasil decode seluruhnya unik. Tidak ditemukan frame hitam, hilang atau duplikat identik.
- Perubahan luminans antargambar pada grid setiap enam piksel memisahkan 37 cut terjadwal dari gerakan biasa. Selisih absolut rata-rata minimum saat cut 41,75 dan maksimum di luar cut 13,52. Inspeksi mencakup semua 38 shot, pembuka, perpindahan teks f86–87, gerak sepeda dan bayangan paving f252–254, tuang kopi, OTS ponsel, reaksi keluarga, meja teras dan akhir f3324. Tidak terlihat pola garis bayangan lama, kedipan cahaya atau perubahan framing yang tidak direncanakan.
- [Uji terhadap Swangle](../../../out/v24e-OCO3WW/compare.txt) memakai nomor frame absolut yang sama pada 398 pasangan, 386 frame unik. Referensi A.1 meliputi f27–32, 83–90, 1370–1381 dan 2490–2501. Referensi D meliputi f216–275 dan 2400–2699. Nol peringatan dengan ambang D. PSNR Y terendah 42,67 dB, maksimum 572 piksel Y dan 126 sampel U/V dengan selisih besar di area overlay. Encoding dan konteks klip berbeda sehingga tidak dituntut identik byte.
- [Pemeriksaan per frame](../../../out/v24e-OCO3WW/overlay.tsv) memakai markup komponen FloatingCaptions, timing, font dan posisi asli sebagai acuan independen dari capture WebGL. Dari 2219 frame bertulisan, 2079 beropasitas penuh dan 140 dalam fade. Pada opasitas penuh, kontras rata-rata minimum huruf putih terhadap outline 192,79 tingkat Y. Untuk 1834 frame dengan highlight penuh, minimum kontras emas 143,03. Pada 1106 frame kosong, bentuk teks terdekat diperiksa untuk mendeteksi sisa subtitle. Hook juga diperiksa pada f0–86. Tidak teramati subtitle hilang atau ghosting.
- Pemeriksa awal menandai f2595–2628 karena teks panjang terbungkus berbeda di halaman pembanding. Setelah memakai CSS bawaan Remotion `box-sizing: border-box`, acuan dan gambar cocok. Verifikasi ulang seluruh frame dan inspeksi f2595 serta f2604 lulus tanpa mengubah master. [Hasil pemeriksa akhir](../../../out/v24e-OCO3WW/verify.log).

## Audio, akting dan akhir — PASS

- AAC stereo 48 kHz, 5198 paket dengan langkah 1024 sampel. Stream mulai 0 setelah priming. Durasi kontainer 110,848 detik. Selisih 704 sampel atau 14,67 ms di ujung audio berupa nol setelah decode mono. Tidak ada pergeseran progresif. Puncak sampel downmix −4,35 dBFS tanpa clipping terukur.
- [Uji sinkronisasi](../../../out/v24e-OCO3WW/mix.log) membandingkan PCM mono hasil decode dengan susunan audio sumber sesuai offset, volume dan fade. Korelasi keseluruhan 0,99988. Korelasi silang pada awal dan akhir sembilan VO dan tiga tawa menunjukkan lag nol sampel. Untuk foley, korelasi langsung di akhir didominasi tawa. [Sesudah mengurangi kontribusi VO dan tawa](../../../out/v24e-OCO3WW/extra.log), sepuluh jendela termasuk ketukan ponsel, air, langkah, cangkir dan akhir menunjukkan lag 0–1 sampel.
- Di sembilan scene bersuara dengan 24 giliran bicara, korelasi RMS per frame dengan envelope mulut yang digerakkan oleh giliran speaker mencapai maksimum pada lag nol dalam pencarian ±5 frame (0,930–0,969). Pasangan mulut tertutup/terbuka diperiksa pada Raka f1659/1689, Ijal f2478/2530 dan Lole f3122/3144. Sampel audio diperiksa pada detik 44, 81,8 dan 106 hingga akhir. Tiga tawa masuk bergiliran dan mereda sebelum akhir. Pemeriksaan mendukung sinkronisasi energi suara dan mulut, belum menilai setiap fonem.
- Review manusia di layar ponsel, kenyamanan mix dan persetujuan editorial tetap menunggu Eric. Belum ada validasi perangkat lain atau uji berulang satu episode penuh.
