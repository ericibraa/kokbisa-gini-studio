# V2.6A · Sari dan Mira

2 Januari 2027 · Revisi dari `7ee8fdb` · Menunggu review visual Eric

Eric memilih desain A untuk Sari dan desain B untuk Mira. Keduanya punya identitas dan kontrol sendiri. Pekerjaan, suara dan relasi mereka masih terbuka. Belum ada integrasi episode atau perubahan pada `productionCast`.

[Buka Shared-Sari-V26A di Studio](http://localhost:3000/Shared-Sari-V26A) dengan `npm run dev`. [MP4 lokal](../../../out/sari-mira-K3ogEo/Sari-Mira.mp4) dan [lembar pembanding](../../../out/sari-mira-K3ogEo/Sari-Mira-review.jpg) tersedia di mesin QA. Preview tanpa suara berdurasi 15,83 detik, 1920×1080 pada 30 fps. Penambahan 105 frame di akhir memberi waktu khusus untuk melihat rambut.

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
| 90–203 | Netral f95, senyum f115, uji mulut tanpa VO f119–129, kesal f145, kedip sekitar f151 dan sedih f181. |
| 204–369 | Sari duduk f216–244, merespons dengan tangan f241–266, bangkit f264–292 lalu berjalan empat langkah f300–352. |
| 370–474 | Studi putar Sari. Frontal f370, tiga perempat f391, profil kiri f417, ikat f442 dan belakang f462. |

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

Untuk duduk statis gunakan `sitProgress`. Saat berjalan, ikuti [sariMotion](../../../src/shared/three/sariBlocking.ts) dan pola SW03 `28f6563`. Teruskan `feet`, `sitProgress={sit}`, `lean`, `stride` serta transform grup dari sampel yang sama. Gunakan skala 1 tanpa interpolasi tambahan setelah footLock. Bangku rendah memakai stance dengan permukaan Y 0,17.

## QA dan batasan

- Lint, TypeScript dan uji blocking Sari, SW03, Ijal, cast serta P1 lulus. `node scripts/check_sari_blocking.mjs` pada Node 24 menguji 166 frame. Empat ayunan kaki bergantian, 21 frame duduk penuh, drift maksimum kaki tumpu di bawah 6 × 10⁻¹⁷ dan perpindahan panggul maksimum 0,02154 satuan/frame.
- Turbo Vulkan Headless Shell c4 menyelesaikan preview dalam 23,88 detik dari bundle siap pakai. Puncak VRAM perangkat 1.551 MiB dengan polling 200 ms. Semua 475 frame H.264 berhasil didekode. Proses uji lain sempat berjalan bersamaan, sehingga angka ini hanya catatan satu render.
- Inspeksi sampel meliputi gestur, pakaian, kontak bangku, keempat langkah, pergantian ekspresi dan putaran kepala bersama badan. Tidak tampak rambut menembus bahu pada sampel. Gerak rambut mengikuti pose. Belum ada simulasi tumbukan, pengujian gerak ekstrem, properti atau VO. Mira diuji pada shot berdua dan lineup. Uji gerak seluruh tubuh memakai Sari.
- Studio Chrome Full Quality dan Fast Preview berhasil seek f391 → 15 → 71 → 145 → 252 → 326 → 417 → 462 → 391. Tangkapan f391 identik pada pengulangan dalam setiap mode. Graf Three.js mencatat satu penanda SariLeftCheek pada X lokal +0,235. Full Quality dipulihkan setelah tes. Statistik viewport menunjukkan 58 draw call pada close-up, 98 saat berjalan dan 648 pada lineup enam karakter.
- Dibandingkan dengan bundle `7ee8fdb`, hanya durasi Shared-Sari-V26A berubah pada registri. PNG Vulkan identik per byte pada Shared-Cast-V25F f315, SW03 f34, P1 Premium QA f826, P1 legacy f1375 dan S4 EP1 f1160.
