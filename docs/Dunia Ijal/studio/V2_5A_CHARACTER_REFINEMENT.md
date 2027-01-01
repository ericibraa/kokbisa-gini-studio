# V2.5A — Ijal Organic Mesh Prototype

**Lulus uji teknis sampel. Persetujuan visual masih menunggu Eric.** Basis main `6d080f8`. Tidak ada perubahan pada episode, VO, master, karakter lain, konfigurasi Studio maupun jalur ekspor.

## Review

Buka [Remotion Studio](http://localhost:3000/Shared-Ijal-Organic-V25A) dengan Studio berjalan atau putar [MP4 A/B lokal](../../../out/v25a-TGHwKk/Ijal-AB.mp4). A di kiri memakai S3 legacy dan B di kanan memakai tubuh organik. Kedua panel memakai kamera 39°, pencahayaan, bayangan, waktu dan pose yang sama. Resolusi gabungan 1600 × 1080, 30 fps, 21 detik. PNG dan MP4 berada di folder QA lokal yang diabaikan Git. Untuk membuat ulang gambar, gunakan Remotion Still pada ID tersebut dengan nomor frame di tabel.

| Frame | PNG lokal | Hasil inspeksi |
|---|---|---|
| 0–89 | [Depan 45](../../../out/v25a-TGHwKk/b-45.png) | Bahu mengalir ke lengan, paha menyatu di panggul. Jambul dan sepatu masuk bingkai. |
| 90–179 | [Tiga perempat 135](../../../out/v25a-TGHwKk/b-135.png) | Volume dada tetap terbaca. Sambungan lengan atas lebih halus. |
| 180–269 | [Samping 225](../../../out/v25a-TGHwKk/b-225.png) | Tepi kaus membulat di bawah rajutan. Tangan tetap dekat pinggang. |
| 270–359 | [Bicara 315](../../../out/v25a-TGHwKk/b-315.png) | Siku membengkok tanpa bola sendi terpisah. Lipatan ketiak masih sempit. Periksa ketika telapak terbuka. |
| 360–449 | [Jalan 396](../../../out/v25a-TGHwKk/b-396.png) | Paha bergerak dari panggul, manset kaki mengikuti sepatu. |
| 450–539 | [Duduk 495](../../../out/v25a-TGHwKk/b-495.png) | Lutut membulat dan celana menutup tekukan. Sampel memakai sitProgress penuh. |
| 540–629 | [Mug 585](../../../out/v25a-TGHwKk/b-585.png) | Mug mengikuti pergelangan dengan kompensasi rotasi. Cek jarak jari ke gagang. |

Tidak terlihat celah besar pada tujuh sampel. Belum ada uji tumbukan menyeluruh pada gerakan ekstrem, seluruh transisi duduk atau prop episode. Prioritas review adalah lipatan dalam siku, ketiak dan kontak tangan. Bila muncul lipatan tajam pada pose lain, ukur pose pemicunya sebelum menambah corrective shape.

## Keputusan rig dan reproduksi

Audit IjalCharacter3D dan Cast P1 menunjukkan bahwa pose, acting dan override lengan sudah menentukan siku serta pergelangan. ClayCharacterPrimitives mengatur transformasi tangan, prop dan sepatu. CharacterDetails menyediakan detail rajutan. Sesuai Production Playbook, Blender hanya dipakai untuk authoring. Remotion menghitung pose tiap frame dan Three.js melakukan skinning. Turbo Vulkan dan fallback Swangle tetap tersedia.

Aktifkan dengan `<IjalCharacter3D season3Quality bodyVariant="organic" />`. Hilangkan bodyVariant atau pilih `legacy` untuk kembali. Pose ranjang, raisedKneeSide dan kualitas selain S3 otomatis memakai legacy. Preview membaca cuplikan dialog P1 s4b. Wajah, mata, kacamata, mulut, jambul, palet, bump rajut, handOpen, attachment tangan dan sepatu memakai kontrol atau komponen lama.

Jalankan dari root dalam proses Blender terpisah. Skrip mereset scene authoring dan menulis ulang GLB.

```sh
blender -b -t 2 --factory-startup --python-exit-code 1 -P scripts/author_ijal_organic.py
sha256sum public/shared/ijal/organic-v1.glb
```

Dua ekspor Blender 5.3.1 menghasilkan 482.276 byte dengan SHA-256 `a7c5045ec06171c11d56d6856b7adfb5ff3bb84350d069ac382a3b1ee8f307f6`. GLB memuat dua pakaian dan rig 16 tulang tanpa animasi atau tekstur terpanggang. Loop lengan disambung langsung ke bukaan bahu dan kedua paha disatukan di selangkangan. Subdivision satu tingkat. GLTFLoader membaca 4.938 vertex dan 9.280 segitiga sweater serta 2.959 vertex dan 5.760 segitiga celana. Maksimum tiga bobot per vertex, galat jumlah bobot di bawah 4 × 10⁻⁸.

IjalOrganicBody berbagi geometri lewat loader, mengkloning skeleton per instance, mengoreksi A-pose 0,60 radian dan memakai tulang setengah sudut pada siku serta lutut untuk menjaga volume. Jangkar pergelangan kaki menyesuaikan panjang celana saat duduk. Transformasi kaki perlu diuji ulang jika rumus ClayLegsAndShoes3D berubah.

## Benchmark lokal

Radeon 680M, Vulkan Headless Shell, concurrency 4, bundle sama sudah dibuat. Satu karakter per ekspor dengan props `{"view":"legacy"}` atau `{"view":"organic"}`, panel 800 × 1080 di tengah output yang sama. Dua putaran berurutan per rentang, A/B lalu B/A. Waktu total termasuk startup per perintah, kolom render hanya fase render. Memori berupa puncak PSS proses dan VRAM perangkat dalam MiB.

| Frame | Varian | Total per run (s) | Rerata total (ms/frame) | Render rerata (s) | PSS / VRAM |
|---|---|---|---:|---:|---:|
| 288–377 bicara → jalan | A | 5,198 / 4,881 | 56,0 | 3,053 | 1539 / 1753 |
| 288–377 | B | 5,185 / 5,173 | 57,5 | 3,265 | 1555 / 1775 |
| 468–557 duduk → mug | A | 4,846 / 4,635 | 52,7 | 2,889 | 1520 / 1750 |
| 468–557 | B | 5,046 / 5,041 | 56,0 | 3,207 | 1540 / 1758 |

Total rata-rata naik 2,8% dan 6,4%. Di Studio, draw calls turun 187 → 175 saat berdiri dan 191 → 179 saat duduk. Segitiga berdiri naik 80.890 → 87.290, duduk 82.610 → 87.178. Pengurangan draw calls belum menghasilkan ekspor lebih cepat. Dua putaran belum cukup untuk memisahkan biaya skinning dari variasi sistem atau memprediksi waktu episode.

## Verifikasi

- Turbo A/B berhasil didekode 630/630 frame. Pemeriksaan variasi luminans area kepala tiap panel tidak menemukan panel kosong. Galat absolut rata-rata luma MP4 terhadap PNG seek langsung di tujuh frame berkisar 0,51–0,58 pada skala 8 bit.
- Audio dialog frame 270–351 dibanding sumber s4b mulai frame 109 pada 48 kHz. Korelasi 0,99997 dengan lag nol. PCM A dan B identik di putaran pertama gestur. Mulut mengikuti envelope dialog yang sama.
- Studio seek tujuh pose lalu kembali ke 315. Posisi dunia kedua manset identik A/B, galat jangkar lengan organik di bawah 1,4 × 10⁻⁸ unit. Screenshot ulang berbeda satu piksel di panel A, panel B identik.
- Registry hanya bertambah satu komposisi. PNG Vulkan P1 frame 2490 identik dengan checkout awal. P1 2490, Shared-Ijal-Polish-Compare 0 dan S4-Ep05-TutupBuku 30 identik dengan bundle V2.4D.
- `npm run lint` dan `tsc --noEmit` lulus. Hanya preview dan sampel pendek yang dirender. Pertahankan legacy sebagai default sampai review visual.
