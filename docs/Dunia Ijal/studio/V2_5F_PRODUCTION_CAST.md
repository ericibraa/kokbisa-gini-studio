# V2.5F — Integrasi cast produksi

Eric menyetujui Ijal Premium Two-block, Lole Premium rambut classic dan mata alert, Raka Premium serta Mas Dimas Premium. [Playbook](PRODUCTION_PLAYBOOK.md) memuat cara memilih [productionCast](../../../src/shared/three/productionCast.ts). Default helper adalah legacy S3. Gunakan `const cast = productionCast("premium")` untuk produksi baru dan sebar `cast.ijal`, `cast.lole`, `cast.raka` atau `cast.dimas` sebelum props khusus shot. Helper tidak memilih kostum, emosi, properti atau posisi.

## Review adegan

[Buka Studio](http://localhost:3000/Shared-Cast-V25F) · [MP4 Premium](../../../out/v25f-8iwh68/Cast-Premium.mp4) · [MP4 legacy](../../../out/v25f-8iwh68/Cast-Legacy.mp4) · [Cuplikan](../../../out/v25f-8iwh68/grid.jpg)

Output lokal di mesin QA. [CastReview](../../../src/shared/three/CastReview.tsx) adalah studi hening 17 detik di gang rumah Ijal pada pagi hari. Satu jam aksi berlanjut melewati sembilan cut. Tidak ada trek suara. Adegan menguji perpindahan perhatian antartokoh melalui gestur.

| Frame | Aksi dan titik periksa |
| --- | --- |
| 0–79 | Ijal berjalan empat langkah lalu menyapa. Kamera mendekat, kemudian memotong ke profil Ijal. Perhatikan ujung sepatu dan tangan yang menyapa. |
| 80–150 | Raka menoleh ke Ijal. Dimas mengamati Lole yang mengangkat HP lalu mengalihkan pandangan. Kedua bangku tetap di tempat. |
| 151–263 | Dimas berdiri lebih dahulu sambil membawa tumbler. Raka menyusul setelah ragu. Periksa lutut, manset dan arah tatapan selama perbedaan tinggi kepala berubah. |
| 264–355 | Dimas menawarkan tumbler. Raka menyentuhnya pada 305, menutup genggaman pada 315. Dimas mulai membuka jari setelah 318 dan menarik tangan setelah 329. |
| 356–452 | Raka menarik tumbler mendekat, tersenyum lega dan mengangguk. Lole menanggapi dengan tangan bebas. Dimas menoleh kepadanya. |
| 453–509 | Kembali ke wide. Tumbler tetap di tangan Raka, HP tetap di kanan Lole. |

## Temuan dan kontrol rig

- Dimas sebelumnya memakai pose biner. Pakai `plantFeet sitProgress={s}` bersama pose idle untuk Dimas dan Raka. Rentang 0–1 menggerakkan panggul mengitari lutut di atas kedua telapak. Gunakan pitch tubuh untuk memindahkan berat sebelum bangkit. Bangku studi setinggi 0,17 kali skala karakter dengan pusat dudukan di Z lokal −0,29.
- [Blocking](../../../src/shared/three/castBlocking.ts) menghitung satu lintasan gelas di ruang dunia. `rightWrist` Raka dan `leftWrist` Dimas adalah target lokal terhadap grup panggul sesudah transformasi stance. Kedua kontrol ini menggantikan override lengan dan tangan standar di sisi itu. Adegan harus memasok tangan serta objek, menggunakan pivot S3 dan menjaga jarak bahu ke pergelangan dalam jangkauan lengan 0,012–0,348. Gerak napas masuk ke perhitungan bahu. Untuk genggaman Dimas biasa gunakan `holdingTumbler` saja.
- Pada langkah Ijal, rotasi sepatu mengikuti tulang kering dan kompensasi vertikal lama memakai 0,49 sementara panjang sampai pergelangan 0,44. Opsi `levelStride` menjaga sepatu horizontal dan menghitung tinggi dari panjang aktual untuk jalan datar. Pasangkan dengan fase dan kecepatan yang mengikuti jarak. Jangan menambah offset tinggi sol kedua kali.
- Pada still awal pantulan HP memutihkan dagu Lole. `phoneLightIntensity={0.055}` menjaga layar tetap aktif di siang terang. Default lama 0,52 tetap tersedia. Cahaya pantul hangat dari depan kanan khusus shot ini memperjelas mata Raka di sisi teduh. Bayangan matahari dan MiniatureLens tetap aktif saat ekspor.

## Reproduksi

```sh
node scripts/check_cast_blocking.mjs
node scripts/check_ijal_blocking.mjs
qa=$(mktemp -d "$PWD/out/v25f-XXXXXX")
npx remotion bundle src/index.ts --out-dir="$qa/bundle"
for take in premium-1 legacy-1 legacy-2 premium-2; do
  npm run render:turbo -- "$qa/bundle" Shared-Cast-V25F "$qa/$take.mp4" \
    --props="{\"view\":\"${take%-*}\"}" --frames=0-509 --is-production=false
done
```

## Turbo Vulkan

Radeon 680M Linux, Chrome Headless Shell, concurrency 4, satu viewport vertikal 1080×1920 Full Quality, 30 fps. Dua putaran dari satu bundle, empat pekerjaan berurutan. Keduanya memakai kontrol blocking baru, set, cahaya, kamera, tangan khusus dan properti yang sama. Pembanding memakai tubuh S3 legacy. Perbedaan ekspresi yang didukung tiap rig tetap terlihat.

| Cast | Total 1 / 2 (s) | Rerata (s) | Startup (s) | Render (s) | Akhir encode (s) | Total ms/frame | PSS / VRAM puncak (MiB) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Legacy | 33,00 / 32,21 | 32,61 | 1,97 | 30,15 | 0,48 | 63,93 | 2075 / 2316 |
| Premium | 35,29 / 36,13 | 35,71 | 2,26 | 32,96 | 0,49 | 70,03 | 2294 / 2468 |

Waktu total Premium naik 9,5%. Pengukuran memakai monitor [benchmark P1](../../../scripts/benchmark_p1.py) dengan perintah di atas dan rentang 0–509. Startup dihitung hingga laporan frame 0, tanpa bundling. Encoding berjalan tumpang tindih dengan render. Hasil akhir encode hanya mencakup penyelesaian encode dan mux. PSS menjumlahkan memori proporsional pohon proses. VRAM adalah pembacaan amdgpu seluruh perangkat, termasuk desktop. Kedua puncak merupakan sampel maksimum dari dua putaran. CPU mencapai 78,4 °C dan GPU 71 °C.

## QA

- Empat ekspor H.264 berhasil didekode secara streaming, masing-masing 510 frame, 17 detik. SHA-256 kedua MP4 per versi identik. Perbandingan RGB per versi juga cocok di 510/510 frame. Tidak ada pasangan frame berurutan yang beku pada grid sampel. Sembilan lonjakan terbesar selisih gambar tepat di cut 46, 80, 110, 151, 264, 287, 356, 408 dan 453.
- Inspeksi cuplikan memperlihatkan respons tatapan, cahaya layar, gerak turun dan bangkit, kontak kedua tangan dan arah gelas yang konsisten. Frame 315 menyorot tangan dengan wajah di tepi gambar. Raka lebih teduh daripada Dimas karena arah matahari pagi. Mata masih terbaca.
- [Uji numerik](../../../scripts/check_cast_blocking.mjs) dengan Node 24 memeriksa 510 frame termasuk empat kombinasi ekstrem napas dan pitch. Selisih maksimum posisi pergelangan terhadap target, tinggi telapak dan pergeseran kaki tumpu di bawah 10⁻⁸ satuan scene. Perpindahan maksimum pusat gelas 0,01171 dan pergelangan 0,02827 per frame. Selalu ada minimal satu genggaman penuh. Pemeriksaan ini terbatas pada model sendi dan titik kontak.
- `npm run lint`, `tsc --noEmit`, uji blocking Ijal dan uji cast lulus. Node menampilkan peringatan tipe modul saat memuat TypeScript langsung.
- Registry hanya bertambah `Shared-Cast-V25F`. Empat belas still Vulkan cocok byte demi byte dengan baseline V2.5E. Dimas (315, 441), Raka (15, 590), Lole canon (0), Lole fringe (15), Ijal Two-block (15), lineup S3 (0), S2 Ep. 5 (2110), S3 Ep. 5 (68, 1068), S4 Ep. 1 (1160), P1 (1561, 2490).

## Studio

Seek 315 → 22 → 101 → 169 → 222 → 289 → 343 → 385 → 431 → 501 → 315 menghasilkan nol piksel berbeda pada dua tangkapan canvas Studio di frame 315. Pusat tumbler tetap di (1, 0,974, 3,407) dengan kedua pergelangan berjarak 0,122 di sisi berlawanan pada frame itu.

Gunakan **Alt+P** di Studio. Satu uji Chrome per mode mulai frame 154 selama sekitar 5,3 detik mencatat 20,75 FPS Full Quality dan 25,12 FPS Fast Preview. Angka ini mengukur panggilan render scene Three.js setelah 450 ms awal, tanpa mengukur presentasi layar. Canvas beralih dari 1080×1920 dengan shadow ke 540×960 tanpa shadow, lalu kembali ke kondisi penuh. Frame 22 memakai 979 draw calls dan 526.097 segitiga, sementara frame 315 memakai 280 dan 192.637. Periksa detail jari, permukaan dan cahaya dalam Full Quality.

## Batas dan rekomendasi P1

Keempat preset siap untuk uji shot produksi baru. Studi ini terbatas pada jalan datar, dua bangku rendah dan satu ukuran tumbler. Belum ada pengujian lintasan bertangga, benturan semua mesh, dialog, lip-sync atau subtitle pada cast gabungan. Dua pengulangan adegan pendek belum cukup untuk memperkirakan durasi render satu episode.

Pertahankan P1 pada versi 3.325 frame yang disetujui. Bila migrasi disetujui, mulai dari salinan komposisi QA dengan [Cast P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Cast.tsx) dan satu tokoh per pengujian. Jangan langsung menambahkan preset ke seluruh P1. Ijal Premium dapat mengaktifkan kaki tertanam saat menerima sitProgress. Audit offset panggul dan tinggi bangku lama, khususnya Lole yang memiliki offset Y 0,144. Uji langkah Ijal, HP Lole, lintasan mug Raka sekitar frame 1250–1848, framing, subtitle 1370–1381 dan 2490–2501 serta sinkronisasi VO dari timing asli. Pertahankan fallback Swangle. Tidak ada ekspor penuh P1, migrasi episode, perubahan VO atau integrasi Kursi Ketiga dalam tahap ini.
