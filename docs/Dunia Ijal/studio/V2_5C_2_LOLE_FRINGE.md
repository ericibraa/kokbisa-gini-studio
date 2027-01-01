# Studio V2.5C.2 — Poni dan tatapan Lole

**Untuk review Eric.** [Remotion Studio](http://localhost:3000/Shared-Lole-Fringe-V25C2) · [MP4 lokal](../../../out/v25c2-1L7Gef/Lole-Fringe.mp4) · [Perbandingan ekspresi](../../../out/v25c2-1L7Gef/grid.jpg) · [Gerak dari HP ke Ijal](../../../out/v25c2-1L7Gef/turn.jpg). File QA berada di mesin render.

B di kiri memakai [Premium V2.5C.1](V2_5C_1_LOLE.md). B+ di kanan memakai tubuh, flanel, rig, kontrol wajah, kamera dan cahaya yang sama. Saya merekomendasikan B+ untuk tatapan netral yang lebih tanggap. Lihat gerak alis dan mulut pada frame 225 untuk menilai apakah sindirannya tetap terasa seperti Lole.

| Frame | Bagian yang dinilai |
| --- | --- |
| 0–89 | Frontal pagi, netral, senyum miring, kaget |
| 90–209 | Tiga perempat, lirik, kedip, sedih dan tawa |
| 210–269 | Cahaya sore, sindiran lalu profil. Tiga jambul paling mudah dihitung saat kepala berputar. |
| 270–526 | Lole B+ bersama Ijal C Two-block. Tatapan beralih pada 278–286. Kepala menyusul pada 282–307. Tangan kanan menurunkan HP dan tangan kiri membuka telapak saat Lole berbicara. |

## Cara memilih

```tsx
<LoleCharacter3D season3Quality outfit="casual" bodyVariant="premium" headStudy="fringe" />
```

Hilangkan `headStudy` untuk kembali ke B. Tanpa `bodyVariant`, perilaku lama tetap. Untuk sindiran, naikkan `feeling.deadpan` secara bertahap dari 0 ke 1. Pada nilai 1 kelopak memakai bukaan asli B. Tidak ada perubahan pada GLB, rig tangan, episode, aset suara atau master P1.

- [LolePremium](../../../src/shared/three/LolePremium.tsx) membentuk poni dalam satu permukaan clay. Enam ujung rambut memiliki lebar dan panjang berbeda. Alur dan warna mengikuti arah tumbuh dari puncak ke pelipis. Kurva tepi dibentuk terpisah agar tekstur halus tidak menghasilkan zig-zag. Tiga jambul B tetap dipakai.
- Kelopak atas netral naik maksimal 0,19 radian. Pengaruhnya memudar saat melirik, mengantuk, berkedip atau berekspresi. Iris, kelopak bawah, bentuk pipi, tawa dan senyum miring tetap mengikuti B.
- [LolePreview](../../../src/shared/three/LolePreview.tsx) memutar take P1 `s2a_kursi_kosong` mulai frame 282. Kurva mulut mengikuti giliran bicara canon. Ijal memakai `bodyVariant="premium" headStudy="twoBlock"`. Aksi HP adalah blocking khusus preview ini.

## QA dan batasan

- Studio Chrome, seek 15 → 105 → 255 → 270 → 290 → 309 → 445 → 15. Kedua tangkapan frame 15 identik. Pada empat sampel dialog, posisi lokal telapak, ibu jari dan empat ujung jari relatif terhadap HP identik sampai lima desimal. Pemeriksaan ini menilai kestabilan genggaman pada pose yang diuji.
- Pada frame 15 kedua panel mencatat 263 draw calls untuk pass scene. Jumlah segitiga naik dari 116.395 ke 126.571 per panel karena resolusi permukaan rambut. Pengamatan ini mencakup lingkungan. Belum ada benchmark waktu satu episode.
- **PASS Turbo.** Vulkan, Headless Shell, concurrency 4. H.264 1600×900 pada 30 fps, 527/527 frame terdekode, 17,57 detik. Rata-rata selisih absolut RGB terhadap still Vulkan pada 15, 105, 225, 255, 290 dan 445 berkisar 1,64–1,87 dari 255. PCM mono 48 kHz sepanjang 226 frame sejak VO masuk memiliki korelasi 0,99994 dengan MP3 sumber dan puncak pada offset nol sampel.
- Pelacakan pola pada bagian belakang HP sepanjang 257 frame dialog mencatat perpindahan maksimum sekitar 6,1 piksel per frame. Seleksi berdasarkan warna saja menghasilkan lompatan semu hingga 50 piksel. Pemeriksaan visual dan koordinat tangan di Studio mendukung hasil pelacakan pola.
- **PASS regresi.** Sembilan PNG identik byte dengan referensi V2.5C.1. Lole 15, 135, 336 dan 597, Ijal Two-block 15, Cast Polish dan S3 Lineup 0, P1 380 dan 2490. Selisih awal 272 piksel pada label frame 597 hilang setelah susunan teks footer dikembalikan. Registry hanya menambahkan komposisi baru. Lulus `npm run lint`, `tsc --noEmit` dan `node scripts/check_ijal_blocking.mjs`.

Untuk mengulang preview dari root proyek dengan take P1 tersedia secara lokal

```sh
npm run render:turbo -- src/index.ts Shared-Lole-Fringe-V25C2 "out/qa-lole-$(date +%s)/Lole-Fringe.mp4" --is-production=false
```
