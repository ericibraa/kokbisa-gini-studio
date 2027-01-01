# V2.5B.1 — Arah visual mata dan rambut Ijal

**Rekomendasi untuk review Eric dan Queenly adalah C, Klasik.** Di tampak depan, iris cokelat tua yang lebar dan alis membulat menjaga kehangatan A. Dari tiga perempat, belahan dan lapisan poni masih terbaca tanpa menutup jambul. Saat sedih, putih mata yang tersisa di bawah kelopak membuat arah pandang lebih jelas. D memberi alternatif yang lebih tegas. Belum ada pilihan baru yang dijadikan default.

## Cara membandingkan

Jalankan `npm run dev` lalu buka [Shared-Ijal-Face-V25B1](http://localhost:3000/Shared-Ijal-Face-V25B1). [MP4 QA lokal](../../../out/v251-VStEVu/Ijal-Face-ABCD.mp4) berdurasi 14 detik tanpa audio. Keempat panel memakai kamera 31°, posisi, pencahayaan dan kontrol pose yang sama. Baris atas adalah A Organik V2.5A dan B Premium V2.5B. Baris bawah memakai tubuh Premium dengan C Klasik di kiri dan D Gelombang di kanan.

| Ekspresi | Depan | Tiga perempat |
|---|---|---|
| Netral | [15](../../../out/v251-VStEVu/frame-15.png) | [225](../../../out/v251-VStEVu/frame-225.png) |
| Senyum | [45](../../../out/v251-VStEVu/frame-45.png) | [255](../../../out/v251-VStEVu/frame-255.png) |
| Kaget | [75](../../../out/v251-VStEVu/frame-75.png) | [285](../../../out/v251-VStEVu/frame-285.png) |
| Lirik | [105](../../../out/v251-VStEVu/frame-105.png) | [315](../../../out/v251-VStEVu/frame-315.png) |
| Kedip | [135](../../../out/v251-VStEVu/frame-135.png) | [345](../../../out/v251-VStEVu/frame-345.png) |
| Sedih | [165](../../../out/v251-VStEVu/frame-165.png) | [375](../../../out/v251-VStEVu/frame-375.png) |
| Tawa | [195](../../../out/v251-VStEVu/frame-195.png) | [405](../../../out/v251-VStEVu/frame-405.png) |

File media hanya tersedia lokal. Untuk membuat ulang di checkout lain gunakan direktori baru.

```sh
mkdir -p out
qa=$(mktemp -d out/ijal-face-XXXXXX)
npm run render:turbo -- src/index.ts Shared-Ijal-Face-V25B1 "$qa/ABCD.mp4"
```

## Pilihan bentuk

- **C Klasik** memakai mata lebih bulat, pupil dan iris pekat dengan transisi warna yang tipis, alis pendek dan lembut. Belahan di kanan gambar mengarahkan poni rendah ke kiri. Siluet ini paling dekat dengan Ijal lama. Dari sudut tertentu lipatan depan masih tampak cukup tegas.
- **D Gelombang** memakai bukaan mata lebih mendatar, bagian luar kelopak meruncing, iris kastanye dan alis bersudut. Belahan berlawanan dengan C, massa rambut terangkat lalu melengkung ke pelipis. Kesan lebih percaya diri, tetapi alis dan kelopak yang rendah bisa membuat ekspresi netral terasa serius.
- B memipihkan seluruh grup mata lalu menyembunyikannya pada ambang bukaan 0,1. C dan D memutar bola mata untuk gaze. Iris dan satu pantulan lembut diwarnai langsung pada vertex bola mata. Kelopak kulit bagian atas dan bawah bergerak sepanjang permukaannya. Garis pertemuan naik saat tertawa. Intensitas blush berkurang dan bingkai amber lebih satin.
- Permukaan rambut dibuat secara parametrik di Three.js dengan volume asimetris, lekukan belahan, tepi yang masuk ke kepala, serta satu bentuk poni utama. Jambul dan gerak sekundernya tetap memakai rig lama. Tidak ada GLB baru atau ketergantungan Blender tambahan.

## Integrasi dan QA

Pada Ijal S3 dengan `bodyVariant="premium"`, tambahkan `headStudy="classic"` atau `headStudy="wave"`. Menghilangkan prop mempertahankan B. Saat rambut tertutup helm, rig memakai kepala Premium semula. Jalur mulut, acting, hoodie, tubuh, kaki dan tangan tetap sama. Tidak ada episode atau karakter lain yang diubah.

- Turbo Vulkan Headless Shell concurrency 4 menghasilkan H.264 1600 × 1440 pada 30 fps. Seluruh 420 frame berhasil didekode. Variasi kanal hijau di area tengah setiap panel tetap terdeteksi. Pemeriksaan ini mendeteksi panel kosong, bukan semua jenis artefak.
- [Urutan kedip](../../../out/v251-VStEVu/blink.jpg) memperlihatkan frame 130, 131, 132, 133, 135, 138, 140 dan 142. C di atas dan D di bawah. Iris tertutup dan terbuka kembali tanpa dipipihkan. Dalam Studio pada frame 132, 134 dan 137 jumlah segitiga C tetap 79.560 dan D 79.480.
- Frame 15 di Studio mencatat 67 draw calls dan 59.408 segitiga untuk B, 49 dan 80.280 untuk C, 49 dan 80.200 untuk D. Geometri kelopak, mata dan rambut lebih padat. Belum ada pengukuran biaya dalam adegan ramai.
- Direct seek Studio pada 12 kunjungan termasuk kembali ke 15 menghasilkan screenshot ulang identik. Registry bertambah satu komposisi. PNG V2.5B 30, 360 dan 530, V2.5A 495 serta P1 2490 identik dengan referensi sebelum perubahan.
- `npm run lint` dan `tsc --noEmit` lulus. Basis kerja `9b61428`. Master P1 tetap utuh.
