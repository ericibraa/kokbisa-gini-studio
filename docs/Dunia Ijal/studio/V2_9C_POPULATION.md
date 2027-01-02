# V2.9C · Population & Extras

Buka `Universe-Population-V29C` di Remotion Studio. Demo pagi berdurasi 590 frame, 30 fps, 1920×1080, tanpa audio. Ubah prop **density** di Studio. Nilai awal demo adalah `ramai`. Nama di sini merupakan ID produksi figuran. Tidak ada penetapan relasi, cerita atau VO baru.

| Frame | Lokasi dan fokus |
|---|---|
| 0–214 | Gang rumah Ijal. Ikuti dua anak lewat, sapu Nini, respons Joko dari bangku dan langkah Lina dari arah sebaliknya. |
| 215–389 | Warung Pagi. Damar dan Yuni menyapa, Ari memegang kiriman dengan dua tangan. |
| 390–589 | Mart Melati. Ratih mengambil teh dari meja, mendekati Raka dan menyerahkan botol. Cek kedua genggaman di f530–534. |

## Katalog

| ID | Skala | Ciri dan fungsi |
|---|---:|---|
| ina | 0,702 | Anak berkuncir dua, ransel kuning, langkah pendek dan lambaian |
| bayu | 0,778 | Anak bertopi merah, ransel jingga dan sepatu senada |
| nini | 0,927 | Lansia beruban, sanggul, kacamata bulat, blus ungu bermotif |
| joko | 1,02 | Lansia berkumis kelabu, peci dan kemeja motif wajik |
| lina | 1 | Perempuan dewasa berambut ekor kuda, tas selempang dan baju madu |
| ari | 1,015 | Kurir berhelm hijau, jaket strip reflektif dan paket bertanda kirim |
| damar | 1,11 | Satpam tinggi, kumis, baret berpin dan pangkat bahu |
| yuni | 0,98 | Pedagang berkerudung plum, bros dan celemek berkantong |
| ratih | 1,04 | Kasir berpotongan rambut pendek, jepit emas, seragam hijau berkerah kuning |

## Pemakaian

`src/shared/three/population/schedule.ts` menyimpan profil dan cue. Siapkan track sekali di luar komponen. Contoh berikut memakai koordinat kampung V2.9A dan frame lokal dari scene. Pasang di dalam Neighborhood yang sudah menyediakan ClayLibrary.

```tsx
import { Population } from "../population/Extra";
import { resident } from "../population/schedule";

const extras = [
  resident("nini", "gang", [-1.31, 2.91, 0.34],
    { task: "sweep", look: [50, 0.6], level: "sepi" }),
  resident("ina", "gang", [-2.79, 4.135, Math.PI / 2],
    { id: "anak-berangkat", start: 15, end: 250, wave: 83 },
    [{ kind: "walk", x: 1.24, z: 4.135, steps: 23, end: 210 },
     { kind: "stop", end: 235 }]),
];

function Pagi({ frame }: { frame: number }) {
  return <Population site="gang" frame={frame} density="normal" cues={extras} />;
}
```

- `site` memilih gang, warung atau mart. Gang dan warung memakai koordinat dunia, toko memakai koordinat lokal V2.9B. Untuk set lain, pasang grup dengan transform lokal dan masukkan daftar cue sendiri. Gunakan `floor` untuk permukaan yang lebih tinggi. Identitas cue default menggabungkan lokasi dan profil. Beri id unik jika mengulang profil.
- Rentang cue meliputi start dan berakhir sebelum end. Default 0–899. Hitung wave, look dan akhir langkah relatif terhadap start. `look: [frame, yaw]` memakai radian. `resident` menerima posisi awal [x, z, yaw] dan daftar gerak motionTrack. Langkah dihitung pada skala profil. Posisikan awal dan akhir di luar kamera bila memakai cue parsial.
- `off` mematikan semua figuran, cocok untuk adegan horor. `sepi` mengaktifkan cue level sepi, `normal` menambah level normal, `ramai` menambah semua cue. Default komponen Population dan level per cue adalah normal. Demo juga menyembunyikan seluruh transaksi termasuk Raka saat off agar botol tidak berpindah sendiri. Aktor di luar Population dan transaksi khusus tetap dikendalikan oleh pemilik adegan.
- `task` mendukung idle, sweep, parcel, seat dan sell. Pakai seat pada posisi tetap untuk duduk di Stool. Tanpa daftar gerak, karakter sudah duduk pada awal cue. Sweep dan parcel mengambil alih tangan kanan sehingga lambaian hanya dipakai saat tangan bebas. Sell memberi pose pedagang. Untuk transaksi fisik gunakan `<StaffedSale frame={f} />` di bawah Market dan ClayLibrary dengan f 0–199. Gunakan waiting dan f=0 untuk menunggu pembeli. Slot clerk pada Sale mempertahankan Dimas sebagai default V2.9B.
- Rangka memakai motionTrack, footLock, loadPelvis, reach dan transfer V2.6C. Extra merender pose lokal. Jaga skala, tangan kiri dan posisi counter saat memakai ulang lintasan Ratih. Untuk blocking lain periksa ulang jangkauan dan jarak bebas. Residents, Shopkeeper dan rig Premium lama masih tersedia.
- Geometri serta material Form dipakai bersama dalam ClayLibrary. Kostum dan pahatan kepala statis memakai memo. `far` mengurangi detail halus untuk pemeran jauh. Hindari pergantian detail di tengah shot. Hanya cue aktif yang dipasang. Tidak ada pencarian jalur otomatis.

## QA lokal

- `npm run lint`, `tsc --noEmit`, registry dan sepuluh skrip lulus. Jalankan `node scripts/check_population.mjs` dengan Node 24. Regresi mencakup check_interiors, check_living, check_commons, check_motion, check_sari_blocking, check_ijal_blocking, check_p1_premium, check_sw03_blocking dan check_cast_blocking.
- Seluruh frame demo ramai diuji secara numerik. Drift titik kaki tertanam maksimum 4,45 × 10⁻¹⁶ unit. Galat panjang tulang, kontak sapu dan grip botol masing-masing di bawah 10⁻⁷. Sisa jarak terkecil 0,109 unit pada pendekatan cakram terhadap pemeran, batas jalur, bangku, tiang dan rak yang diuji. Paket diperiksa lewat jangkauan telapak. Angka bukan jaminan semua permukaan baju atau jari bebas penetrasi.
- Inspeksi visual sampel sebelum dan sesudah cut. Kamera awal terhalang anak yang lewat, balkon serta rak gantung. Sudut kamera digeser dan posisi kurir dijauhkan dari bangku. Cek ulang blocking bila mengganti lokasi atau jumlah pemeran karena kamera demo disusun untuk ramai.
- Demo H.264 di `out/Population.mp4` berhasil didekode 590 frame. Turbo Vulkan Headless Shell concurrency 4 selesai 41,98 detik dari bundle siap pakai termasuk startup dan encode. Sebagian waktu beririsan dengan pemeriksaan kode. Tidak ada audio demo atau episode penuh.
- Chrome Studio 1500×875, DPR 1. Direct seek ke f20 lalu putar 5,1 detik di gang. Perubahan nomor frame unik via requestAnimationFrame memberi 28,66 FPS Full dan 28,74 FPS Fast. Lebar buffer 1920 dan 960. Fast mematikan shadow. Ini sampel lokal dengan lima figuran, bukan pengukuran seluruh lokasi.
- Still off di f100, f272 dan f516 kosong dari pemeran. Bandingkan sepi, normal dan ramai di f100. PNG Universe-Interiors-V29B f601, Universe-Living-Kampung-V29A f81 dan Universe-Kampung-V26B f335 identik byte demi byte dengan bundle 614b518 pada jalur yang sama.
