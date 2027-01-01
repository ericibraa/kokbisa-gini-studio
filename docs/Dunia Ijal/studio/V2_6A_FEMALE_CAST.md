# V2.6A · Sari

2 Januari 2027 · Basis main `624a58b` · Prototipe untuk review Eric

[Buka Shared-Sari-V26A di Studio](http://localhost:3000/Shared-Sari-V26A) dengan `npm run dev`. [MP4 lokal](../../../out/sari-VsnJrc/Sari.mp4) dan [lembar pembanding](../../../out/sari-VsnJrc/Sari-review.jpg) hanya ada di mesin QA. Studi horizontal 1920×1080 memberi kelima tokoh satu lantai, kamera dan pencahayaan pagi yang sama.

## Arah karakter

Sari terbiasa memperhatikan hal kecil dan berani meminta penjelasan. Saat sesuatu terasa janggal, matanya bergerak dulu. Ia memiringkan kepala, membuka telapak seakan memberi ruang untuk jawaban, lalu mengangkat satu alis jika penjelasannya kurang meyakinkan. Saat kecewa, tatapannya turun dan ia memberi jeda sebelum bergerak lagi. Ini usulan bahasa tubuh. Pekerjaan, relasi dan suara Sari masih terbuka.

| Opsi | Siluet dan bahan | Kesan |
|---|---|---|
| A · Simpul, kiri | Cepol tinggi miring dengan ikat kunyit, anak rambut di pelipis, titik kecil di pipi, kardigan hijau laut dengan bros bunga dan sepatu bata | Tatapan dan perubahan alis terbaca jelas. Ikat dan bros memberi dua titik warna yang bisa dikenali dari jauh. |
| B · Bob, kanan | Bentuk wajah lebih lebar, bob pendek mengembang, jepit mint, kacamata oval merah anggur, blus koral berkerah bulat dengan saku | Garis horizontal dan kerah memberi kesan rapi. Bingkai menambah detail di sekitar mata ketika dilihat dalam lineup kecil. |

Saya merekomendasikan **Simpul** untuk pengujian lanjutan. Pada f71, cepol memberi kontur berbeda dari empat tokoh lain dan warna hijau laut terbaca di antara biru muda dan flanel merah. Pada f145, rasa kesal bisa dibaca lewat kelopak dan beda tinggi alis. B tetap tersedia sebagai alternatif. Belum ada desain yang dikunci.

## Titik review

| Frame | Pemeriksaan |
|---|---|
| 0–49 | A/B frontal lalu menoleh. Bandingkan garis rambut, ukuran mata dan detail leher. |
| 50–89 | Ijal, Raka, Sari, Lole, Mas Dimas. Empat tokoh canon memakai `productionCast("premium")`. |
| 90–203 | Netral f95, senyum f115, gerak mulut tanpa suara f119–129, tiga perempat dan kesal f145, blink f149–155, sedih f181. |
| 204–369 | Satu shot kontinu. Duduk f216–244, respons tangan f241–266, bangkit f264–292, empat langkah f300–352 lalu berhenti. |

## API prototipe

[SariCharacter3D](../../../src/shared/three/SariCharacter3D.tsx) menerima `study="simpul"` atau `study="bob"`. Keduanya memakai satu rig. `smile`, `annoyed`, `sad`, `gesture`, `mouthOpen` dan `sitProgress` memakai rentang 0–1. `headYaw` dan `gaze={[horizontal, vertical]}` memakai radian. `leftArmOverride` dan `rightArmOverride` menerima `ArmJointConfig`. Sari belum masuk ke `productionCast`.

- SkinnedClayBody memakai mesh dasar shirt-v1 yang sudah tersedia, dengan trim lokal pada torso. ClayArm3D memasang manset dan tangan pada sudut sendi yang sama dengan sleeve. Warna pipi dibaurkan ke vertex wajah. Rambut procedural, iris dan eyelids mengikuti kepala. ClayMouth3D menangani bukaan untuk uji artikulasi. Tidak ada model, tekstur eksternal atau VO baru.
- Untuk pose statis cukup atur `sitProgress`. Untuk perjalanan gunakan [sariMotion](../../../src/shared/three/sariBlocking.ts) seperti di [SariReview](../../../src/shared/three/SariReview.tsx). Teruskan `feet`, `sitProgress={sit}`, `lean`, `stride` dan transform grup dari sampel yang sama. Ikuti pola SW03 `28f6563` dengan skala 1, tanpa interpolasi tambahan setelah footLock. Bangku rendah memakai stance dengan permukaan Y 0,17. Posisi kursi makan memerlukan kalibrasi berbeda.

## QA dan batasan

- Lint, TypeScript dan uji blocking Sari, SW03, Ijal, cast serta P1 lulus. Jalankan `node scripts/check_sari_blocking.mjs` pada Node 24. Di 166 frame gerak terdapat empat ayunan kanan/kiri bergantian, 21 frame duduk penuh, drift maksimum kaki tumpu 5,56 × 10⁻¹⁷ dan perpindahan maksimum panggul 0,02154 satuan/frame. Pengujian menghitung target rig dan titik duduk nominal.
- Render `npm run render:turbo` pada bundle siap pakai, Vulkan Headless Shell c4, 370 frame H.264 pada 30 fps, durasi 12,33 detik tanpa audio. Waktu proses 18,82 detik atau sekitar 50,9 ms/frame termasuk startup dan encode. Puncak VRAM perangkat 1.456 MiB, polling 200 ms. Satu kali pengukuran dengan pengecekan tipe sempat berjalan bersamaan. Seluruh 370 frame berhasil didekode.
- Registri bertambah satu komposisi. PNG Vulkan identik per byte terhadap basis pada Shared-Cast-V25F f315, SW03 f34, P1 Premium QA f826, P1 legacy f1375 dan S4 EP1 f1160.
- Inspeksi still dan sampel MP4 mencakup kedip, rotasi, manset, kerah, duduk, bangkit serta setiap enam frame gerak seluruh tubuh. Setelah penyesuaian garis rambut, inset kerah dan jalur tangan, tidak tampak penetrasi mencolok pada sampel Simpul. Pemeriksaan ini belum mencakup tabrakan setiap vertex, gerak ekstrem, properti atau sinkronisasi dengan rekaman suara. Bob baru diuji pada shot perbandingan.
- Direct seek Studio Chrome pada f326 → 15 → 71 → 145 → 252 → 326 lulus dalam Full Quality dan Fast Preview. Selisih tangkapan Studio saat kembali ke f326 adalah 2 piksel Full dan 0 Fast. Full memakai canvas 1920×1080 dengan shadow, Fast 960×540 tanpa shadow. Full dipulihkan. Statistik Three.js per viewport mencatat 63 draw call / 77.364 segitiga pada close-up, 103 / 93.356 pada gerak dengan bangku dan 553 / 482.924 pada lineup. Lineup menjadi shot terberat. Angka ini tidak mengukur FPS playback.
