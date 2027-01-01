# V2.5B.2 — Ijal Klasik dengan rambut two-block

Eric memilih wajah C Klasik. Komposisi [Shared-Ijal-TwoBlock-V25B2](http://localhost:3000/Shared-Ijal-TwoBlock-V25B2) menampilkan C asli di kiri dan C two-block di kanan. [MP4 lokal 14 detik](../../../out/v252-2hjlbD/Ijal-TwoBlock-AB.mp4) memakai 1600 × 900, 30 fps, tanpa suara. Video dan gambar QA tidak masuk Git.

## Review

Kedua panel memakai set gang Dunia Ijal dari Neighborhood, area home dan terrace, kamera 32°, exposure 1,08 dan MiniatureLens cinematic dengan smoothAO. Preset pagi dan sore memakai sumber Sunlight yang sama dengan set gang. Ini komposisi review tersendiri. Tidak ada perubahan shot P1.

| Cahaya | Frame dan gambar lokal | Fokus |
|---|---|---|
| Pagi | [Depan 15](../../../out/v252-2hjlbD/final-15.png), [senyum 45](../../../out/v252-2hjlbD/frame-45.png), [kaget 75](../../../out/v252-2hjlbD/frame-75.png) | Arah poni, ruang alis, siluet jambul |
| Pagi | [Lirik 105](../../../out/v252-2hjlbD/frame-105.png), [kedip 135](../../../out/v252-2hjlbD/final-135.png), [sedih 165](../../../out/v252-2hjlbD/frame-165.png), [tawa 195](../../../out/v252-2hjlbD/final-195.png) | Kedalaman kelopak saat kepala menghadap tiga perempat |
| Sore | [Tiga perempat 245](../../../out/v252-2hjlbD/frame-245.png), [profil 275](../../../out/v252-2hjlbD/final-275.png), [belakang 310](../../../out/v252-2hjlbD/final-310.png) | Peralihan di atas telinga, arah alur dan tengkuk |
| Sore | [Profil balik 345](../../../out/v252-2hjlbD/frame-345.png), [tiga perempat 375](../../../out/v252-2hjlbD/final-375.png), [kedip depan 405](../../../out/v252-2hjlbD/final-405.png) | Asimetri belahan, tangkai kacamata dan bayangan kelopak |

[Urutan kedip](../../../out/v252-2hjlbD/blink.jpg) membandingkan C asli di atas dengan two-block di bawah pada frame 400, 401, 402, 403, 405, 408, 410 dan 412.

## Bentuk dan integrasi

- Aktifkan pada Ijal S3 dengan `bodyVariant="premium" headStudy="twoBlock"`. Pilih `headStudy="classic"` untuk C asli. Varian lama, episode, master dan pilihan default tetap seperti pada `b6a053e`.
- IjalTwoBlock membentuk dua permukaan Three.js dari cincin vertex. Lapisan pendek mengikuti pelipis dan tengkuk. Bagian atas mengembang dari ubun-ubun menuju poni menyamping, lalu tepinya melengkung masuk ke lapisan pendek. Alur lebar dan lekukan kecil mengikuti arah pertumbuhan lewat perubahan posisi vertex, warna dan kekasaran material. Sapuan depan menghaluskan belahan dan menghindari perpotongan pola. Tidak ada aset eksternal tambahan.
- Versi pertama terlalu melebar di atas telinga. Volume tepi dikurangi dan garis tengkuk dinaikkan. Siluet kini lebih rapi dari samping. Pada profil 90° jambul tampak tipis karena lengkung aslinya terlihat dari tepi, sama seperti C.
- Bentuk mata, iris, gaze, alis, hidung, pipi dan mulut berasal dari C. Saat menutup, rakitan mata mundur hingga 0,011 unit dan normal kelopak berangsur mengikuti pipi. Ukuran bola mata dan iris tetap. Kelopak masih menutupi bola mata secara geometris. Pada cahaya sore kontur tipis kulit tetap terlihat ketika mata tertutup.
- Kamera dan pose identik per panel. Gestur memakai fungsi pose V2.5B.1. Rig tubuh, hoodie, tangan, titik attachment dan gerak jambul tetap sama.

## Reproduksi

Jalankan `npm run dev` untuk Studio. Untuk membuat ulang video dan gambar gunakan folder QA baru.

```sh
mkdir -p out
qa=$(mktemp -d out/ijal-two-block-XXXXXX)
npm run render:turbo -- src/index.ts Shared-Ijal-TwoBlock-V25B2 "$qa/compare.mp4"
npx remotion still src/index.ts Shared-Ijal-TwoBlock-V25B2 "$qa/back.png" --frame=310 --gl=vulkan --chrome-mode=headless-shell
```

## Hasil QA

- Turbo Vulkan Headless Shell concurrency 4 menghasilkan H.264 sepanjang 14 detik. Seluruh 420 frame didekode tanpa error. Variasi kanal hijau area tengah tiap panel terdeteksi sepanjang video. Rerata selisih absolut RGB tujuh frame MP4 terhadap PNG direct seek berkisar 1,57–1,80 pada skala 8 bit.
- Studio diuji pada 13 kunjungan. Screenshot frame 15 setelah kembali dari frame 405 identik. Di frame 15, panel C mencatat 272 draw calls dan 137.079 segitiga. Two-block mencatat 270 dan 158.343. Tambahan 21.264 segitiga perlu diperhitungkan jika banyak karakter tampil bersama. Pengukuran ini belum menunjukkan dampak waktu ekspor episode.
- Lint, TypeScript dan `node scripts/check_ijal_blocking.mjs` lulus. Registry hanya bertambah satu komposisi.
- Delapan PNG regresi identik byte demi byte dengan referensi. V2.5B.1 pada 15, 135 dan 405, V2.5B pada 30, 360 dan 530, P1 pada 2490 serta V2.5A pada 495. Tidak ada render episode penuh.
