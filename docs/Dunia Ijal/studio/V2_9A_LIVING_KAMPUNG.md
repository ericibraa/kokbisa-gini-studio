# V2.9A · Living Kampung Ijal

Komposisi `Universe-Living-Kampung-V29A` adalah tur pagi tanpa audio selama 610 frame (20,33 detik, 1920×1080, 30 fps). Buka di Remotion Studio dan gunakan Alt+P untuk membandingkan Fast Preview dengan Full Quality.

| Frame awal | Fokus review |
|---|---|
| 0, 58 | Kucing oranye, langkah Ijal dan warga menyiram tanaman di teras |
| 112, 164 | Warung di mulut gang, pesepeda dan pejalan kaki di Mart Melati |
| 231, 276 | Respons Lole dan Raka di pos, warga menyapu di tepi lapangan badminton |
| 350, 402 | Gapura Gang Kenanga, ayam berjalan dan mematuk pakan |
| 470, 540 | Salam Sari dan Mira dari teras, pandangan atas sambungan ke jalan utama |

## Memakai set

Di bawah `src/shared/three/sets/lane`, `Neighborhood` dengan area `living` memuat frontage, sudut warung dan jalan V2.6B. Lapangan memakai marka, net, raket dan kok badminton pada lahan lama. Lampu barat digeser menjauhi gapura. Gang Kenanga membentang ke barat dari jalan utama di Z 34,35, lebar 3,2 unit. Tujuh bidang di dua sisi memadukan rumah pelana, balkon, teras dan kios bubur. Ujung barat disediakan untuk perluasan. Area `commons` sendiri tetap memakai lapangan dan latar V2.6B.

Contoh di dalam canvas Studio, dengan frame lokal f dan konstanta areas yang stabil antar-frame.

```tsx
const areas = ["home", "terrace", "living"] as const;
const trip = neighborhoodWalk("gate", "porch");

function Street({ f }: { f: number }) {
  return (
    <Neighborhood areas={areas} quality="pagi" profile="production">
      <ClayAnimal species="cat" route={tabby} frame={f} />
      <ClayAnimal species="hen" route={bantam} frame={f} />
    </Neighborhood>
  );
}
```

- Ambil `neighborhoodWalk`, `tabby`, `bantam` dan `animalPose` dari `livingMap.ts`. Urutan titik jalan adalah gate → warung → corner → mart → court → turn → arch → porch. Pilih dua titik berbeda dalam urutan mana pun. Pakai `trip.frames` untuk durasi dan `trip.pose(f)` untuk pose V2.6C dengan footLock dan pivot. Gunakan adapter rig masing-masing seperti di `universe/LivingKampung.tsx`. Titik mart dan court adalah titik lewat di jalan. Atur penyeberangan dan kontak tambahan bila masuk ke bangunan.
- `AnimalRoute` menentukan titik kaki awal, yaw radian, jarak, depart, arrive, jumlah siklus langkah dan interval forage. Sebelum dan sesudah jalan hewan tetap bernapas dan menoleh. Saat forage kucing mengendus dan ayam mematuk. Untuk tracking, baca `animalPose(species, route, f, scale).position`. Saat mengubah skala, sesuaikan cycles agar panjang langkah lokal tetap sekitar 0,36 untuk kucing atau 0,30 untuk ayam. Jalur hewan berupa ruas lurus, tanpa navigasi otomatis.
- Gunakan kembali `morningRide` dengan Bicycle dan `shopping` dengan ResidentActivity. Jadwalkan aktor per kelompok shot agar hanya warga yang diperlukan yang aktif. Set memanfaatkan batching statis dan instancing untuk pengulangan seperti tali net. Tempatkan `ShadowFocus.Provider` di luar Neighborhood dengan pusat tetap per cut, misalnya [7, 1, 32] untuk Kenanga. Target lama tetap berlaku tanpa provider.

## QA lokal

- `npm run lint`, `tsc --noEmit`, registry dan delapan skrip Node lulus. Jalankan `node scripts/check_living.mjs` dengan Node 24. Regresi lain memakai check_commons, check_motion, check_sari_blocking, check_cast_blocking, check_p1_premium, check_sw03_blocking dan check_ijal_blocking.
- Kedua arah rute penuh, jalur Ijal dan Sari, serta hewan skala 1 dan 0,8 diuji. Drift maksimum titik tumpu 4,45 × 10⁻¹⁶ unit. Sisa ruang terkecil 0,22 unit pada pasangan dan rintangan yang diuji. Ujung paruh minimum 0,0097 unit di atas jalan dan mendekati pusat pakan hingga 0,0064 unit. Uji memakai titik, radius dan kotak, sehingga kontak semua vertex, aksesori dan rute baru masih perlu dilihat per shot.
- Seluruh 610 frame H.264 berhasil didekode. Inspeksi sampel langkah, patukan, pergantian kamera, arah pandang, gapura dan atap dilakukan setelah koreksi framing. Tiga PNG identik dengan referensi lokal sebelumnya, yaitu Universe-Kampung-V26B f335, Universe-Connected-Neighborhood f154 dan Shared-Sari-V26A f252.
- Studio Chrome 1500×875 pada DPR 1, seek f358 dan putar sekitar 5,1 detik per mode. Perubahan nomor frame unik yang teramati lewat requestAnimationFrame mencapai 28,96 FPS Full dan 29,26 FPS Fast (lebar buffer 1920 dan 960). Ini sampel gang utara, bukan jaminan FPS semua shot.
- Turbo Vulkan Headless Shell concurrency 4 pada bundle siap pakai memerlukan 42,69 detik termasuk startup dan encode (14,29 frame/detik). Sebagian pengujian kode berjalan bersamaan. Hasil lokal di `out/LivingKampung.mp4` tidak masuk Git. Pertahankan fallback Swangle. Demo tidak mencakup simulasi pertandingan atau audio dialog.
