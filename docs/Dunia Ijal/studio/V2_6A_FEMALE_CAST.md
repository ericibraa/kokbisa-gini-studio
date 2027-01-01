# V2.6A · Sari dan Mira

2 Januari 2027 · Premium dari `c48b69d` · Desain disetujui Eric, QA dua karakter

Eric memilih desain A untuk Sari dan desain B untuk Mira. Keduanya punya identitas dan kontrol sendiri. Pekerjaan, suara dan relasi mereka masih terbuka. Belum ada integrasi episode atau perubahan pada `productionCast`.

[Buka Shared-Sari-V26A di Studio](http://localhost:3000/Shared-Sari-V26A) dengan `npm run dev`. [MP4 lokal](../../../out/drape-t9GEZO/Sari-Mira.mp4) dan [lembar pembanding sebelum polish wajah](../../../out/duo-wQ9xAp/finalQA/Sari-Mira-review.jpg) tersedia di mesin QA. Preview tanpa suara berdurasi 15,83 detik, 1920×1080 pada 30 fps. 105 frame terakhir memperlihatkan siluet kedua karakter.

## Desain dan acting

**Sari** mempertahankan poni menyamping, kardigan hijau laut, bros bunga dan sepatu bata. Ikat kunyit kini berada di belakang kepala, sedikit di atas garis telinga. Alur pada permukaan rambut mengarah ke ikat. Penampang rambut melebar perlahan lalu meruncing dengan ujung melengkung. Ayunan kecil mengikuti langkah dan gestur secara deterministik.

Warna dasar kulit Sari `#efb992` dipakai bersama pada wajah, kelopak, telinga, leher dan tangan. Blush hangat dibaurkan ke vertex pipi. Enam bintik studi awal dihapus dari wajah Sari. Satu tahi lalat kecil berada di pipi kiri dekat telinga. Saat wajah menghadap +Z, kiri anatomis berada di +X lokal, di kanan gambar frontal. Periksa f391 untuk melihat posisi dan kontrasnya.

Sari mengamati sebelum bereaksi. Mata mendahului kepala, satu alis naik, telapak terbuka untuk meminta penjelasan. Saat kecewa, tatapan turun dan ia memberi jeda sebelum bergerak lagi.

**Mira** mempertahankan bob gelap, jepit mint, wajah yang lebih lebar, bintik pipi, kacamata oval merah anggur dan blus koral berkerah bulat. Pada shot pembuka Mira menanggapi senyum Sari dengan sedikit jeda. Siklus napas dan kedipnya terpisah.

## Titik review

| Frame | Pemeriksaan |
|---|---|
| 0–49 | Sari di kiri dan Mira di kanan. Frontal lalu saling menoleh. |
| 50–89 | Ijal, Raka, Sari, Mira, Lole, Mas Dimas. Satu kamera, lantai dan pencahayaan pagi yang sama. |
| 90–203 | Close-up Sari dan Mira berdampingan. Netral f95, bukaan ringan f105, bicara sambil tersenyum f123 dan f142, kesal f145, kedip Mira f119 dan Sari f152, respons sedih f175 dan f188. |
| 204–369 | Sari duduk f216–244, merespons dengan tangan f241–266, bangkit f264–292 lalu berjalan empat langkah f300–352. Mira memakai rute kedua dengan jeda tujuh frame dan gestur tangan yang lebih kecil. |
| 370–474 | Studi putar Sari dan Mira. Frontal f370, tiga perempat f391, profil kiri f417, ikat dan bob f442, belakang f462. |

## API bersama

Gunakan [SariCharacter3D](../../../src/shared/three/SariCharacter3D.tsx) dan [MiraCharacter3D](../../../src/shared/three/MiraCharacter3D.tsx) secara terpisah. Pemanggilan lama dengan `study="bob"` sudah diganti di [SariReview](../../../src/shared/three/SariReview.tsx).

```tsx
<group position={[-0.52, 0, 0]}>
  <SariCharacter3D headYaw={0.35} smile={0.6} />
</group>
<group position={[0.52, 0, 0]}>
  <MiraCharacter3D headYaw={-0.35} smile={0.3} />
</group>
```

Setiap komponen membawa profil desain berisi proporsi, palet, rambut, detail wajah, pakaian dan seed. [FemaleClayRig](../../../src/shared/three/FemaleClayRig.tsx) menangani mesh shirt-v1, sendi, manset, tangan, iris, kelopak, mulut dan pose. Kontrol `FemaleActing` menerima `smile`, `annoyed`, `sad`, `gesture`, `mouthOpen` dan `sitProgress` pada rentang 0–1. `headYaw` dan `gaze` memakai radian. Kedua override lengan menerima `ArmJointConfig`.

Untuk duduk statis gunakan `sitProgress`. Saat berjalan, ikuti [sariMotion](../../../src/shared/three/sariBlocking.ts) dan pola SW03 `28f6563`. Teruskan `feet`, `sitProgress={sit}`, `lean`, `stride` serta transform grup dari sampel yang sama. Gunakan skala 1 tanpa interpolasi tambahan setelah footLock. Untuk bangku rendah dengan permukaan Y 0,17 gunakan `lowSeatStance`. Koreksi panggul dan panjang betis mempertahankan posisi sol selama duduk.

## Aset produksi

Blender 5.3.1 menghasilkan tiga GLB di `public/shared/female/`. Jalankan dari akar repo untuk membuat ulang aset.

```sh
blender -b -t 2 --factory-startup --python-exit-code 1 -P scripts/author_ijal_organic.py -- --sari
blender -b -t 2 --factory-startup --python-exit-code 1 -P scripts/author_ijal_organic.py -- --mira
blender -b -t 2 --factory-startup --python-exit-code 1 -P scripts/author_female_hair.py
```

`cardigan-v1.glb` dan `blouse-v1.glb` memakai kerangka yang sama, dengan pola pinggang, manset dan lipatan lengan masing-masing. Bob dan poni memakai `locks-v1.glb`. Three.js tetap mengatur ikat, ayunan rambut, pose, warna dan ekspresi. Jangan lepaskan shape key `SeatedHem` ketika mengekspor ulang. Pengaruhnya mengikuti `sitProgress` bersama kancing kardigan agar paha tidak menembus tepi pakaian.

## Siluet pakaian setelah eb78ed9

Panel depan cardigan Sari mengikuti kontur dada dengan transisi halus ke pinggang. Blus Mira lebih longgar di tengah. Blender membentuk kain sebelum membuat `SeatedHem`, sehingga perubahan posisi duduk tetap memakai rig yang sama. Kerah, lapisan dalam, bros, kancing dan tepi saku mengikuti permukaan kain baru.

Periksa siluet dari samping di f417 dan posisi aksesori di f15, f252, f326 serta f391. Uji blocking tetap mencatat empat langkah dan 21 frame duduk penuh per tokoh.

## Acting wajah setelah d8dee0f

[claySpeech](../../../src/shared/three/claySpeech.ts) memproyeksikan satu mesh ke permukaan wajah. Profil mengatur lebar, tinggi dasar, bukaan rahang dan lengkung senyum. Bukaan dan anggukan mengikuti nilai kontinu `mouthOpen`. Kedalaman mata berkurang dari 0,025 ke 0,020 dan kelopak bertemu saat kedip penuh. Kacamata, iris dan aset Blender tetap.

- `node scripts/check_clay_speech.mjs` menguji empat ekspresi pada 101 tingkat bukaan, termasuk pemeriksaan tambahan di kedua sisi 0,06 dan pengulangan pose.
- Studio Full dan Fast memakai cue tanpa suara. Bukaan tengah Sari f123 sebesar 0,05256 dan Mira f142 sebesar 0,05792. Mulut pendengar tetap 0,012. Sinkronisasi terhadap VO final belum diuji.
- Turbo Vulkan c4 menghasilkan 475 frame yang berhasil didekode. Registri dan lima sampel regresi di bawah dibandingkan ulang dengan `d8dee0f`.

## QA dan batasan sebelum polish wajah

- `npm run lint`, `tsc --noEmit` dan uji blocking Sari/Mira, SW03, Ijal, cast dan P1 lulus. `node scripts/check_sari_blocking.mjs` di Node 24 memeriksa 166 frame per tokoh. Masing-masing punya empat ayunan kaki bergantian dan 21 frame duduk penuh. Pergeseran maksimum kaki tumpu di bawah 4 × 10⁻¹⁶ satuan.
- Pemeriksaan vertex celana pada kedua GLB menemukan penetrasi awal 0,01117 satuan. Setelah kalibrasi, jarak terendah ke bidang bangku saat duduk penuh kurang dari 0,0001. Kamera sampel mencakup tatapan, angkat tangan, bahu, manset, lipatan duduk, bangkit dan langkah. Tidak terlihat clipping mencolok pada sampel akhir. Pengujian belum mencakup semua pose ekstrem, tinggi kursi lain, properti atau VO.
- Turbo Vulkan Headless Shell c4 menyelesaikan preview dari bundle siap pakai dalam 25,69 detik. Puncak VRAM perangkat 1.647 MiB pada polling 200 ms. Semua 475 frame H.264 berhasil didekode. Lint berjalan bersamaan sebagian waktu, jadi hasil ini hanya catatan satu render.
- Direct seek f252 → 71 → 145 → 326 → 252 di Studio Full Quality dan Fast Preview lulus. Tangkapan f252 identik pada pengulangan masing-masing mode. Full Quality dipulihkan. Statistik Three.js mencatat 128 draw call pada close-up, 199 pada gerak bersama bangku dan 644 pada lineup.
- Registri sama dengan `c48b69d`. Lima PNG Vulkan identik per byte pada Shared-Cast-V25F f315, SW03 f34, P1 Premium QA f826, P1 legacy f1375 dan S4 EP1 f1160.
