# Studio V2.5E — Mas Dimas Premium

**Kandidat untuk review Eric.** [Buka Studio](http://localhost:3000/Shared-Dimas-Premium-V25E) · [MP4 lokal](../../../out/v25e-piuosB/Dimas-AB.mp4) · [Lembar pembanding](../../../out/v25e-piuosB/grid.jpg) · [Empat karakter](../../../out/v25e-piuosB/final-441.png). Output QA berada di mesin render.

Raka Premium V2.5D telah disetujui Eric untuk produksi baru. [Playbook](PRODUCTION_PLAYBOOK.md) mencatat konfigurasi opt-in Raka, Ijal Two-block dan Lole rambut B dengan mata alert. Belum ada integrasi cast ke episode lama.

## Titik review

| Frame | Cahaya | Aksi |
| --- | --- | --- |
| 0–179 | Pagi | Dari sikap netral ke mendengarkan, menimbang, lalu bangga. Perhatikan tatapan, anggukan dan arah alis pada 53, 88 dan 138. |
| 180–269 | Sore | Kedua profil dan frontal saat memberi arahan dengan tangan kanan. Periksa posisi kerah, lanyard, bahu dan siku pada 222. |
| 270–359 | Sore | Duduk dengan kaki menapak, melirik tumbler, mengangkat dan menurunkannya. Periksa manset, genggaman dan lutut pada 277, 310 dan 345. |
| 360–742 | Pagi | Raka, Mas Dimas, Ijal dan Lole dari kiri ke kanan. Dimas memuji Ijal, mendengarkan jawaban, lalu mengingatkannya pulang jam lima. |

A di kiri memakai rig S3. B di kanan memakai Premium. Kedua panel menerima kamera, pencahayaan, pose lengan dan timing yang sama. Untuk perbandingan prop, kedua rig memakai penahan kaki dan genggaman tumbler baru. [Shot bersama](../../../src/shared/three/DimasPreview.tsx) memindahkan percakapan S3 Ep. 5 ke gang untuk studi skala dan respons. Kehadiran Lole dan Raka di situ hanya untuk review. Keduanya tidak diberi dialog baru.

## Identitas dan integrasi

Referensi S1 berupa penyebutan pengunduran diri dan [chat offering letter](../../../src/episodes/kar05-ijal-bersuara/scenes/Scene05MelangkahKeluar.tsx). S2 Ep. 5 memperlihatkan Dimas mempercayakan presentasi kepada Ijal. [Kartu S3](../../../branding/cast-s3/05-mas-dimas-s3.png), keputusan tender S3 Ep. 5 dan [percakapan audit S4](../../../src/episodes/s4-ep01-delapan-pagi/scenes/Nusantara.tsx) memberi acuan pakaian, sikap profesional dan kedekatan dengan tim.

[DimasPremium](../../../src/shared/three/DimasPremium.tsx) menjaga proporsi kepala, hidung, palet kulit, rambut gelap dan siluet kemeja teal. Gelombang rambut rendah dengan belahan samping dan sedikit warna lebih terang di pelipis membedakannya dari jambul Raka. Kaus putih tampak di bukaan kerah. Bahu dan dada lebih penuh, ujung kemeja lurus, manset terang, lanyard navy dan sepatu gelap. Tatapan mendahului gerak kepala. Saat mendengarkan, ia menahan tangan, sedikit mencondongkan badan dan mengangguk sekali. Senyum lebar disimpan untuk bagian akhir dialog.

```tsx
<MasDimasCharacter3D season3Quality bodyVariant="premium" pose="idle"
  expression="warm" feeling={{ smile: 0.55, pride: 0.2 }} />
```

Tanpa pilihan Premium, rig lama tetap aktif. `feeling` menerima `smile`, `pride` dan `concern` dari 0 hingga 1. `gaze` mengatur tatapan horizontal dan vertikal dari −1 hingga 1. Gunakan `pose="sitting_idle" plantFeet holdingTumbler` untuk bangku rendah. Override lengan kiri tetap diprioritaskan. Rotasi balik pada pergelangan menjaga tumbler tegak saat bahu, siku dan badan bergerak.

## Reproduksi

Blender 5.3.1 mengekspor [overshirt-v1.glb](../../../public/shared/dimas/overshirt-v1.glb) dengan 16 tulang dan pivot bahu ±0,218. Kemeja memiliki 9.280 segitiga dan celana 5.760. Ukuran 435.056 byte, SHA-256 `43c9682e9c4b3bc689575bcf98a694d49993350dba793c2851ba3547f89f57ba`. Ekspor ulang Dimas, Lole dan Raka di folder sementara identik byte dengan GLB masing-masing.

```sh
blender -b -t 2 --factory-startup --python-exit-code 1 -P scripts/author_ijal_organic.py -- --dimas
qa=$(mktemp -d "$PWD/out/v25e-XXXXXX")
npx remotion bundle src/index.ts --out-dir="$qa/bundle"
npm run render:turbo -- "$qa/bundle" Shared-Dimas-Premium-V25E "$qa/Dimas-AB.mp4" --is-production=false
```

## Hasil QA

- **Preview lulus.** Turbo Vulkan dengan Chrome Headless Shell, concurrency 4. MP4 H.264 1600×900, 30 fps, 24,767 detik, AAC 24,768 detik. Seluruh 743 frame berhasil didekode. Selisih absolut rata-rata RGB terhadap still Vulkan di frame 15, 138, 310, 441, 562 dan 670 sebesar 1,66–1,91 per kanal pada skala 255.
- **VO dan respons.** Bagian A/B senyap. Shot bersama mulai frame 360, VO masuk pada 396 mengikuti jeda asli. Perbandingan 322 frame audio mono 48 kHz dengan `s3-ep05-posisi-berbalik/audio/s2_nusantara_pagi.mp3` menghasilkan korelasi 0,99985 dan lag terbaik 0 sampel. Korelasi area gelap mulut dengan intensitas suara per giliran Dimas, Ijal dan Dimas mencapai 0,776, 0,966 dan 0,731 pada lag 0 frame dalam rentang ±5 frame. Ini memeriksa giliran dan ritme bicara secara kasar. Kesesuaian setiap fonem belum diuji.
- **Blocking dan tangan.** Inspeksi frame menunjukkan Dimas dan Ijal saling memandang, tangan yang memberi arahan tetap terbaca di antara keduanya dan keempat siluet terpisah. Pada 277, 310 dan 345 di kedua rig, sumbu atas tumbler tetap vertikal. Transformasi jari relatif ke tumbler identik hingga enam desimal. Tidak tampak genggaman lepas atau kaki melayang pada sampel. Uji bersama `node scripts/check_ijal_blocking.mjs` lulus.
- **Direct seek Studio.** Urutan 15 → 88 → 222 → 277 → 310 → 345 → 441 → 562 → 670 → 15 menghasilkan nol piksel berbeda pada dua tangkapan frame 15.
- **Regresi lulus.** Dua belas still identik terhadap bundle sebelum V2.5E. Raka V2.5D (15, 590), Lole canon (0), Lole fringe (15), Ijal Two-block (15), lineup S3 (0), S2 Ep. 5 (2110), S3 Ep. 5 (68, 1068), S4 Ep. 1 (1160), P1 (1561, 2490). Registry hanya menambah komposisi review. P1 tetap 3.325 frame. `npm run lint` dan `node_modules/.bin/tsc --noEmit` lulus.

## Biaya render

Pengukuran Studio per viewport pada pass scene mencakup latar dan karakter. Pada frame 15, A memakai 259 draw calls dan 76.261 segitiga, B memakai 258 dan 115.313. Pada frame 222 hasilnya 327 dan 104.903 untuk A, 325 dan 141.691 untuk B. Saat duduk di frame 310, A memakai 330 dan 105.447, B memakai 328 dan 140.819. Shot empat karakter di 441, 562 dan 670 memakai 1.004 draw calls dan 539.977 segitiga. Geometri bertambah terutama untuk membentuk siluet dan permukaan, sementara jumlah panggilan gambar A/B hampir tetap.

Benchmark Radeon 680M Linux memakai satu viewport 800×900 di tengah output 1600×900 Full Quality. Gunakan perintah render di atas dengan nama keluaran unik, `--frames=30-119 --props='{"view":"premium"}'` atau `--props='{"view":"legacy"}'`. Setiap sampel 90 frame dirender berurutan B/A lalu A/B dari bundle yang sama. Waktu total mencakup startup dan penyelesaian encoding, tanpa pembuatan bundle. PSS mengukur proses render dan VRAM mencakup pemakaian sistem.

| Sampel | Rig | Total 1 / 2 (s) | Startup rata-rata (s) | Render rata-rata (s) | Total ms/frame | PSS / VRAM puncak (MiB) |
| --- | --- | --- | --- | --- | --- | --- |
| Wajah 30–119 | A | 5,99 / 6,12 | 2,24 | 3,52 | 67,2 | 1463 / 1734 |
| | B | 7,00 / 6,52 | 2,27 | 4,14 | 75,1 | 1572 / 1742 |
| Berdiri 180–269 | A | 5,99 / 6,00 | 2,23 | 3,48 | 66,6 | 1476 / 1737 |
| | B | 6,51 / 6,34 | 2,14 | 3,98 | 71,4 | 1577 / 1734 |
| Duduk 270–359 | A | 6,06 / 5,84 | 2,18 | 3,50 | 66,1 | 1484 / 1737 |
| | B | 6,47 / 6,16 | 2,11 | 3,93 | 70,2 | 1569 / 1731 |

Semua 12 MP4 berisi 90 frame H.264 pada 30 fps. Rata-rata waktu total B bertambah 11,7% untuk wajah, 7,2% saat berdiri dan 6,2% saat duduk. Jika hanya menghitung fase render, kenaikannya 12–18%. Dua pengulangan per kondisi dan startup sekitar dua detik membatasi presisi. Jangan mengekstrapolasi hasil ini ke episode penuh atau adegan empat karakter.

## Batas review

Pose berdiri dan duduk dipisah cut. Tumbler sudah berada di tangan saat awal shot, lalu diangkat dan diturunkan. Gerak bangkit, minum, mengambil atau menyerahkan benda, mengetik, menggaruk kepala, override ekstrem dan properti lain dari S2–S4 belum divalidasi untuk Premium. Pertahankan pilihan opt-in dan tunggu persetujuan Eric sebelum integrasi cast.
