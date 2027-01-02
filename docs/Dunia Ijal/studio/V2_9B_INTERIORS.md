# V2.9B · Dari teras ke meja makan

Buka `Universe-Interiors-V29B` di Remotion Studio. Demo tanpa suara ini berisi 744 frame pada 30 fps, 1920×1080 (24,8 detik). Potongan waktu menghubungkan beberapa contoh blocking. Peran Dimas di kasir hanya untuk uji transaksi.

| Frame | Aksi dan kamera |
|---|---|
| 0–135 | Ijal mendorong pintu teras. Reverse dari dalam mempertahankan lintasan dan sudut daun pintu. |
| 136–277 | Ijal keluar kamar. Sudut atas membuka denah, termasuk jalan menuju dapur. |
| 278–385 | Ijal mengambil sate dari piring, menggigit dan mengunyah. |
| 386–459 | Raka masuk Mart Melati lewat pintu geser. |
| 460–659 | Dimas mengambil teh dari meja kasir dan menyerahkan botol kepada Raka. |
| 660–743 | Ijal duduk di bangku rendah di depan sofa pada malam hari. |

## Dasar lokasi

- `BedroomSet3D` memiliki palet dan blocking sendiri. Set lama tetap tersedia. Kamar baru mengikuti ukuran dan sumbu rumah `CourtyardHouse`, termasuk guling, lampu meja, selimut lurik dan papan foto.
- `sets/lane/map.ts` menempatkan teras di Y 0,30. Di `sets/interiors/blocking.ts`, `homeOrigin` tepat pada daun pintu lama di [0, 0.30, -1.59]. Ambang adalah origin lokal, +Z ke halaman, -Z masuk rumah. Lebar rumah 5,60. Ruang tamu berakhir di Z -3,40. Portal X -0,80 ke kamar dan X +0,80 ke dapur. Ruang belakang sampai Z -6,60 adalah perluasan denah untuk staging. Atap luar canon dipertahankan untuk sudut depan.
- `marketLot` mengambil origin [10, 0, 15.94] dan yaw π/2 dari V2.6B. Area toko 5,05 × 3,80. Galon dan tanaman memakai MarketApron, produk memakai Tea dari ServiceBay. Jalur tengah tetap terbuka, rak membingkai meja kasir di kanan.
- Gunakan koordinat lokal dalam set tersendiri atau tempatkan aktor dan set sebagai satu grup dengan transform lokasi tersebut. Saat memakai lokasi dalam adegan kampung, keluarkan bangunan padat dan latar yang bertumpuk terlebih dahulu. Demo menggunakan set lokal dan latar terbatas, tanpa memuat seluruh V2.9A.

## Pemakaian

Modul di `src/shared/three/sets/interiors` memakai `ClayLibrary` dari `sets/locations/Clay`. Lihat `universe/Interiors.tsx` untuk ShotCamera dan StudioCanvas3D. Contoh berikut memakai frame lokal f mulai dari nol.

```tsx
const cut = ["partition"] as const;

function Sarapan({ f }: { f: number }) {
  return <>
    <RoomLight />
    <ClayLibrary>
      <Home cut={cut}><Meal f={f} /></Home>
    </ClayLibrary>
  </>;
}
```

- `Home` dan `RoomLight` menerima boolean `night`. Set keduanya bersama untuk cahaya dan warna jendela. `cut` menyembunyikan bidang penghalang per shot. Pilih roof untuk denah, front untuk reverse dari depan, partition atau divider untuk shot lintas ruang. Ada pula left, right, back. Jaga referensi array tetap stabil agar shell statis dapat di-memo. Jendela memakai panel cahaya artistik. Set tidak dirancang untuk kamera 360° dari luar atap belakang.
- `Home open={0..1}` mengatur engsel. Gunakan `push(f, breathY, torsoIdlePitch)` dengan `enter(f)` untuk timing tangan. `throughRoom(-1)` dan `throughRoom(1)` menghasilkan fungsi pose keluar kamar dan dapur. `evening(f)` berpasangan dengan Stool V2.6C. Pertahankan motionFeet dan offset root saat memindahkan rig.
- `Market` memakai open untuk pintu geser. Lepas depan dengan `front={false}` sesudah cut ke kasir. `Sale` menggunakan transfer V2.6C bersama Palm dan Tea pada skala 0,618. Pakai waiting saat pelanggan masih masuk, kemudian f 0–199 dan waiting false. `Meal` dan `Sale` adalah contoh blocking cast Premium di Interactions.tsx. Untuk mengganti tokoh, kalibrasi ulang panjang lengan, sisi grip dan posisi mulut.
- Primitif Floor, Window, Door, Table dan Woven dapat dipakai terpisah. Row menginstansiasi nat ubin, kisi, garis kain dan rumbai. Alt+P mengganti Fast Preview di Studio.

## QA lokal

- Lulus `npm run lint`, `tsc --noEmit`, `node scripts/check_interiors.mjs` (Node 24) serta check_living, check_commons, check_motion, check_ijal_blocking, check_sari_blocking, check_cast_blocking, check_p1_premium dan check_sw03_blocking.
- Pada rute pintu, kamar, dapur, toko dan duduk, drift maksimum titik kaki tertanam 1,39 × 10⁻¹⁷ unit. Sisa ruang minimum 0,036 unit untuk pasangan yang diuji. FK pergelangan pada dorongan dan suapan meleset kurang dari 10⁻⁷ unit terhadap target pada batas gerak napas. Jarak terdekat ujung makanan ke perkiraan pusat mulut 0,021 unit. Pengukuran memakai titik sendi, kotak dan radius, bukan simulasi semua permukaan kulit dan kain.
- Inspeksi visual sampel di kedua sisi cut, dorongan pintu, perpindahan kamar, suapan, serah terima dan duduk. Revisi menghilangkan atap yang menutup denah, memindahkan monitor dari garis pandang kamera, menambah fill malam serta mempercepat pelepasan gagang.
- Turbo Vulkan Headless Shell, concurrency 4, bundle siap pakai. Demo H.264 selesai dalam 42,37 detik termasuk startup dan encode (17,56 frame/detik). Semua 744 frame berhasil didekode. Sebagian proses lint dan TypeScript beririsan dengan render. MP4 lokal di `out/Interiors.mp4` tidak masuk Git.
- Studio Chrome 1500×875 DPR 1. Direct seek ke f265 lalu putar sekitar 5,1 detik melintasi dapur dan masuk toko. Jumlah frame timeline berbeda per detik yang teramati melalui requestAnimationFrame mencapai 28,21 Full dan 28,56 Fast. Lebar buffer berubah dari 1920 ke 960 dan bayangan dimatikan saat Fast. Nilai ini sampel lokal, bukan rata-rata seluruh demo.
- Registry lulus. PNG dari Universe-Kampung-V26B f335, Universe-Connected-Neighborhood f154 dan Universe-Living-Kampung-V29A f81 serta f191 identik byte demi byte dengan bundle V2.9A pada jalur Vulkan yang sama.
