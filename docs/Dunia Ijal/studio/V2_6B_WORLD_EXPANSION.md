# V2.6B · Dari gang Ijal ke lapangan

[Buka Universe-Kampung-V26B](http://localhost:3000/Universe-Kampung-V26B) di Remotion Studio atau lihat [MP4 QA lokal](../../../out/world-2bd3WR/Kampung-final.mp4). Preview tanpa audio, 474 frame pada 30 fps, 1080 × 1920, 15,8 detik. Nama Gang Melati dan Mart Melati adalah usulan untuk papan set.

## Memakai kawasan

```tsx
<Neighborhood areas={["home", "terrace", "commons"]} quality="pagi" profile="production">
  {actors}
</Neighborhood>
```

`commons` menyertakan sudut warung dan deretan seberang karena jendela samping menempel pada rumah lama. Komposisi lama tetap memakai pilihan area semula. Gunakan satu Neighborhood untuk lantai, cahaya dan kabut. Profil pagi memusatkan bayangan kawasan baru di [13, 1, 13]. Aktor dan aktivitas dipasang terpisah dari [set statis](../../../src/shared/three/sets/lane/Commons.tsx).

[commonsMap.ts](../../../src/shared/three/sets/lane/commonsMap.ts) menyimpan `commonsLots`, `road`, dan `links`. Arah depan lokal +Z. Pakai `anchor(lot, offset)` untuk mengubah titik lokal menjadi koordinat dunia. Peta lama tetap menjadi sumber posisi rumah Ijal dan warung.

| Tujuan | X, Z | Akses |
| --- | --- | --- |
| Pagar rumah Ijal | 0 dan 1,83 | Keluar lewat jembatan, lalu +X di gang |
| Warung lama | 10 dan 1,38 | Belok ke −Z sebelum simpang |
| Jalan lingkungan | 11,75–16,25 di X | Ikuti +Z. Rumah sudut menjorok ke jalan sampai X 12,63 |
| Minimarket | 11,4 dan 15,94 | Sisi −X, di antara rumah sudut dan balkon |
| Pos ronda | 16,92 dan 16 | Sisi +X, dekat kentongan dan papan jadwal |
| Tepi lapangan | 16,85 dan 21 | Masuk di samping gawang |
| Sambungan | 14 dan 34 atau 25,75 dan 18 | Lanjut +Z di jalan atau +X di belakang gawang |

Fasad tambahan memakai rumah pelana, balkon dan rumah beranda dengan tandon. Pagar, kisi, marka, garis atap dan jaring gawang memakai instancing per deret. Pos terbuka dan lapangan dapat dipakai untuk blocking baru. Minimarket masih eksterior. Titik sambungan adalah batas rencana perluasan, belum ada rute keluar peta.

## Review dan QA

- f0–64 menghadap kembali ke rumah. f65–125 mengikuti Sari menuju warung. f126–206 memperlihatkan belokan. f207–271 melacak papasan dengan pesepeda. f272–317 memuat Mira dan pembeli. f318–372 melewati pos. f373–473 membuka pandangan ke lapangan dan warga menyapu.
- [Preview](../../../src/shared/three/universe/CommonsPreview.tsx) memakai cut untuk melewati ruas lurus. Sari dan Mira berbagi waktu perjalanan 0–900. Warga dan sepeda memakai waktu shot dalam komposisi. Untuk pengambilan kontinu, atur ulang cue mereka dan uji jarak lagi.
- Jalankan `node scripts/check_commons.mjs` di Node 24. Pada 901 sampel per karakter, minimal satu kaki menapak, pergeseran kaki tumpu maksimum 8,89 × 10⁻¹⁶. Sisa jarak minimum 0,07 satuan terhadap hambatan yang diuji dan 0,18 antarpelintas. Angka berasal dari jejak denah dan kapsul sepeda. Pengujian tidak mencakup setiap vertex tangan, rambut dan properti.
- Kamera awal terhalang tajuk. Jalur Mira terlalu dekat dengan dinding rumah sudut. Kamera dan jalur digeser, rumah tetap. Inspeksi sampel mencakup kedua sisi tiap cut. Full Quality dan Fast Preview menghasilkan tangkapan f335 identik saat diulang dalam mode masing-masing.
- Chrome lokal, viewport 1500 × 875, playback mulai f205 selama sekitar 5,1 detik. Pengamatan perubahan nomor frame Studio via requestAnimationFrame memberi 24,91 FPS Full dan 28,63 FPS Fast. Ini sampel playback, bukan pengukuran waktu GPU. Pada sembilan frame Full, Three.js mencatat 213–652 draw call di pass yang diamati.
- Turbo Vulkan Headless Shell c4 dari bundle siap pakai menyelesaikan preview dalam 34,02 detik, puncak VRAM perangkat 1.905 MiB saat polling 200 ms. Lint berjalan bersamaan. Seluruh 474 frame H.264 berhasil didekode. Setelah pengaktifan otomatis area pendukung, render ulang 34,20 detik (1.918 MiB) menghasilkan MP4 identik per byte.
- Registry hanya bertambah satu ID. Delapan PNG Vulkan identik per byte terhadap d584bc1 pada Connected Neighborhood f154, Neighborhood Life C f122, Visual Polish f86, Cast V25F f315, SW03 f34, P1 Premium f826, P1 lama f1375 dan S4 EP1 f1160. Lint, TypeScript, uji blocking Sari, cast, Ijal, SW03, P1 serta clay speech lulus. Tidak ada render episode.
