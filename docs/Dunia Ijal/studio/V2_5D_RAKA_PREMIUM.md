# Studio V2.5D — Raka Premium dan Lole final

**Lole disetujui untuk produksi baru. Raka menunggu review Eric.**

- [Still Lole](../../../out/v25d-KpFPpP/Lole-Canon.png) dan [komposisi Studio](http://localhost:3000/Shared-Lole-Canon-V25D).
- [MP4 Raka](../../../out/v25d-KpFPpP/Raka-AB.mp4), [lembar pembanding](../../../out/v25d-KpFPpP/grid.jpg) dan [Studio](http://localhost:3000/Shared-Raka-Premium-V25D). File di `out/` hanya tersedia pada mesin QA.

## Pilihan karakter

[Playbook](PRODUCTION_PLAYBOOK.md) mencatat pilihan Eric. Lole memakai rambut B yang mempertahankan kesan tengil dan kelopak netral B+. Setiap pilihan dapat diatur mandiri. `headStudy="fringe"` tetap mendukung B+ lama. GLB, flanel, rig, kurva ekspresi dan VO Lole tidak berubah.

```tsx
<LoleCharacter3D season3Quality outfit="casual" bodyVariant="premium"
  hairStyle="classic" eyeStyle="alert" />

<RakaCharacter3D season3Quality casual bodyVariant="premium"
  expression="neutral" feeling={{ doubt: 0.5, smile: 0.12 }} />
```

Pada Raka, hilangkan `casual` untuk menampilkan tanda pengenal. Tanpa `bodyVariant="premium"` rig lama tetap digunakan. Empat kontrol `feeling` bernilai 0–1 melengkapi ekspresi lama. `doubt` mengangkat satu alis dan menahan sudut bibir. `sad` menaikkan bagian dalam alis. `smile` membentuk senyum kecil dan `relief` melunakkan kelopak. Arah tatapan mengikuti satuan posisi rig Raka. Kontrol tangan dan gerak kepala tetap diterima.

## Keputusan desain dan acting

Acuan dari sapaan KAR02, momen di meja S2, [kartu S3](../../../branding/cast-s3/04-raka-s3.png), ekspresi canggung S4 dan [Cast P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Cast.tsx) menjaga bentuk kepala, hidung, warna kulit, rambut rapi yang terangkat di depan, kemeja biru muda, chino dan sepatu terang. Di P1 Raka sudah mengajukan resign dan belum punya kepastian pekerjaan. Keraguan muncul sebelum ia meminta bantuan dan mereda saat teman-temannya menanggapi.

[RakaPremium](../../../src/shared/three/RakaPremium.tsx) membentuk jambul naik dari pelipis dengan alur melengkung dan sedikit asimetri. Kelopak mengikuti bola mata. Geometri dasar mata dibagi dengan Lole melalui [clayEyes](../../../src/shared/three/clayEyes.ts). Raka memiliki mata lebih tegak, bukaan, posisi, gerak alis dan mulut sendiri. Kerah, kancing dan jahitan saku mengikuti lengkung kemeja. Manset dan telapak memakai titik kontrol lengan lama.

| Frame | Fokus review |
| --- | --- |
| 0–179 | Pagi. Wajah netral tampak depan, tatapan menghindar, senyum canggung, sedih lalu lega. |
| 180–269 | Sore. Putar dari samping melewati frontal, angkat telapak, periksa bahu, siku, manset dan lanyard. |
| 270–359 | Duduk di bangku dan melihat HP lalu mengangkat kepala. Kedua panel memakai penahan kaki. A memegang HP lama dengan dua tangan. B memakai genggaman kanan agar tangan kiri bebas. |
| 360–753 | Raka meminta bantuan meninjau CV. Ijal Two-block merespons, Lole menyindir soal kopi, Raka menoleh dan membalas sambil membuka telapak. |

[Preview](../../../src/shared/three/RakaPreview.tsx) memakai kamera dan cahaya gang yang sama untuk kedua panel. Adegan terakhir memakai audio P1 `s5_mulai_satu_langkah` beserta `dialogue` per pembicara. Blocking bertiga khusus preview. Tidak ada migrasi episode atau perubahan master.

## Aset dan reproduksi

Blender 5.3.1 membuat [shirt-v1.glb](../../../public/shared/raka/shirt-v1.glb) berukuran 435.044 byte, 16 tulang, 9.280 segitiga kemeja dan 5.760 segitiga chino. Bahu berada pada ±0,220. Pangkal lengan menyatu dengan lubang lengan kemeja. Tulang perantara siku dan lutut membagi tekukan. Ekspor ulang di direktori terpisah menghasilkan SHA-256 identik `6497d21ecd3e5ad32e58f55c1e2b9cc10b8898527ec6a6cdecfb1ef17f5c95d7`.

```sh
blender -b -t 2 --factory-startup --python-exit-code 1 -P scripts/author_ijal_organic.py -- --raka
qa=$(mktemp -d "$PWD/out/v25d-XXXXXX")
npx remotion bundle src/index.ts --out-dir="$qa/bundle"
npx remotion still "$qa/bundle" Shared-Lole-Canon-V25D "$qa/Lole-Canon.png" --gl=vulkan --chrome-mode=headless-shell --is-production=false
npm run render:turbo -- "$qa/bundle" Shared-Raka-Premium-V25D "$qa/Raka-AB.mp4" --is-production=false
```

## QA

- **Video lulus.** H.264 1600×900, 30 fps, 25,133 detik. Decode streaming selesai untuk 754/754 frame. Selisih absolut rata-rata RGB MP4 terhadap still Vulkan frame 300, 345, 504 dan 680 sebesar 1,73–1,78 dari 255. Bagian perbandingan awal sengaja hening.
- **Dialog lulus pada sampel.** AAC 25,152 detik. PCM mono 48 kHz dari frame 372 sepanjang 351 frame dibandingkan dengan MP3 sumber. Korelasi 0,99988 pada offset nol sampel. Pemeriksaan visual mencakup Raka memandang Ijal, menghindari tatapan sebentar, mendengarkan lalu menoleh ke Lole. Pada empat giliran bicara, korelasi area piksel mulut gelap dengan amplitudo mulut masing-masing mencapai puncak pada offset nol frame dalam rentang ±5 frame. Nilainya 0,88 untuk Raka, 0,94 untuk Ijal, 0,54 untuk Lole dan 0,89 untuk Raka. Ukuran ini sensitif terhadap rotasi dan bayangan, terutama pada Lole. Ketepatan bentuk fonem tidak diukur.
- **Studio dan attachment lulus pada pose uji.** Seek langsung pada 15, 101, 222, 270, 300, 345, 438, 590, 680 lalu 15. Tangkapan frame 15 identik. Pemeriksaan awal menunjukkan manset menutupi telapak. Setelah titik genggam dipindah ke ujung pergelangan, posisi lokal telapak, ibu jari dan empat jari terhadap HP identik sampai lima desimal pada 270, 300 dan 345. Kaki menapak pada shot duduk. Label nama, kontak gelas Lole dan jarak tangan Raka ke gelas diperiksa visual.
- **Regresi lulus.** Dua komposisi baru ditambahkan. Dua belas PNG Vulkan identik byte dengan bundle V2.5C.2. Lole B 15, B+ 15 dan 445, Ijal Two-block 15, lineup S3 0, KAR02 Scene05 80, S2 Ep05 95, S3 Ep04 3130, S4 Ep05 550, thumbnail S4 Ep03 0, P1 1561 dan 2490. P1 tetap 3.325 frame. Lulus `npm run lint`, `tsc --noEmit` dan pemeriksa blocking Ijal.
- **Batasan.** Duduk dan berdiri adalah dua shot berbeda. Belum menguji transisi duduk ke berdiri, headset, semua kombinasi override lengan, atau migrasi blocking properti P1. Gerak menoleh pada shot bertiga dinilai dari pinggang ke atas. Periksa kembali kontak kaki jika framing diperluas.

## Benchmark Turbo

Radeon 680M Linux, Vulkan, Chrome Headless Shell, concurrency 4, Full Quality. Bundle sama untuk semua run. Satu viewport 800×900 terpusat di video 1600×900. Setiap klip berisi 90 frame dengan pose, lingkungan dan cahaya sama kecuali perbedaan genggaman HP pada shot duduk. Dua putaran berurutan B/A lalu A/B. Gunakan `--props='{"view":"legacy"}'` atau `--props='{"view":"premium"}'` dengan `--frames=30-119`, `--frames=180-269`, atau `--frames=270-359`. Pencatatan memakai fungsi `measure` di `scripts/benchmark_p1.py` dengan ID, rentang dan props disesuaikan. Waktu total mencakup startup serta encoding dan tidak mencakup bundling. PSS mencakup proses render dan turunannya. VRAM adalah total GPU.

| Sampel Studio | Draw calls A → B | Segitiga A → B |
| --- | ---: | ---: |
| Netral 15 | 259 → 255 | 76.269 → 113.129 |
| Berdiri 222 | 328 → 323 | 105.183 → 139.859 |
| Duduk 300 | 318 → 323 | 103.937 → 143.793 |

Angka Studio adalah satu pass scene termasuk lingkungan per panel, diambil dari `renderer.info.render`. Dalam shot bertiga pada 438, 590 dan 680, pass scene lebar mencatat 806 draw calls dan 419.637 segitiga.

| Rentang | Total 1 / 2 (s) | Rerata (s) | Startup (s) | Render (s) | Total ms/frame | Puncak PSS / VRAM (MiB) |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 30–119 A | 5,94 / 6,18 | 6,06 | 2,19 | 3,57 | 67,3 | 1474 / 2026 |
| 30–119 B | 6,70 / 6,42 | 6,56 | 2,22 | 4,03 | 72,9 | 1570 / 2046 |
| 180–269 A | 5,74 / 5,83 | 5,79 | 1,98 | 3,52 | 64,3 | 1491 / 2007 |
| 180–269 B | 6,17 / 6,07 | 6,12 | 2,00 | 3,82 | 68,0 | 1563 / 2022 |
| 270–359 A | 6,09 / 5,75 | 5,92 | 2,23 | 3,42 | 65,8 | 1498 / 1998 |
| 270–359 B | 6,24 / 6,54 | 6,39 | 2,14 | 3,96 | 71,0 | 1573 / 2027 |

Semua 12 klip valid, masing-masing 90 frame H.264, 1600×900, 30 fps. Rata-rata waktu total Premium naik 8,2% untuk wajah, 5,8% saat berdiri dan 7,9% saat duduk. Kenaikan waktu render tetap terlihat ketika startup dipisahkan. Pada shot duduk, biaya juga mencakup HP lebih detail dengan lampu layar dan jari yang menggenggam. Dua putaran per sampel cukup untuk review awal. Belum ada pengukuran ekspor satu episode atau isolasi biaya tiap material.
