# V2.5B — Ijal Premium Character Polish & Natural Acting

Basis `main` pada `9ace39a`. **Review visual Eric masih diperlukan.** Varian produksi tetap legacy. V2.5A tetap tersedia. Tidak ada migrasi cast, perubahan episode, VO atau master.

## Review berdampingan

Buka [Studio](http://localhost:3000/Shared-Ijal-Polish-V25B) setelah menjalankan `npm run dev`. [MP4 lokal](../../../out/v25b-2DxFcH/Ijal-Premium-AB.mp4) adalah studi gerak tanpa suara, 1600 × 1080, 30 fps, 22 detik. A di kiri memakai mesh organik V2.5A. B di kanan memakai Premium. Kamera, exposure, tiga arah cahaya, timing, panggung dan kontrol pose sama. Cahaya tepi hangat memisahkan rambut dan bahu dari latar krem. Kedua panel memakai tangan khusus yang sama pada adegan mug agar kontak dapat dibandingkan.

| Frame | Bahan review lokal | Yang perlu dilihat |
|---|---|---|
| 0–59 | [Senang](../../../out/v25b-2DxFcH/c-30.png) | Sudut senyum terangkat, mata menyipit, telapak menyapa |
| 60–119 | [Kaget](../../../out/v25b-2DxFcH/c-90.png) | Pupil mengecil, alis dan kedua tangan naik, badan mundur |
| 120–179 | [Ragu](../../../out/v25b-2DxFcH/c-150.png) | Tatapan menyamping, alis tidak simetris, kepala miring |
| 180–239 | [Sedih](../../../out/v25b-2DxFcH/c-210.png) | Alis dalam terangkat dan bibir turun mengikuti dagu |
| 240–299 | [Tertawa](../../../out/v25b-2DxFcH/c-270.png) | Mata melengkung, gerak mulut dan bahu berirama |
| 300–404 | [Duduk](../../../out/v25b-2DxFcH/c-300.png) · [Bangkit](../../../out/v25b-2DxFcH/c-360.png) | Badan condong sebelum panggul naik, telapak tetap di lantai |
| 405–481 | [Beban bergeser](../../../out/v25b-2DxFcH/c-410.png) · [Raih](../../../out/v25b-2DxFcH/c-440.png) · [Genggam](../../../out/v25b-2DxFcH/c-476.png) | Lengan mendekat dari sisi dalam, ibu jari menutup dari sisi berlawanan |
| 482–659 | [Angkat](../../../out/v25b-2DxFcH/c-530.png) · [Lepas](../../../out/v25b-2DxFcH/c-590.png) · [Akhir](../../../out/v25b-2DxFcH/c-659.png) | Satu mug kembali menyentuh meja sebelum jari membuka |

Artefak QA di atas hanya ada di mesin uji. Untuk membuat ulang, pilih komposisi di Studio atau gunakan direktori output baru.

```sh
mkdir -p out
qa=$(mktemp -d out/v25b-XXXXXX)
npm run render:turbo -- src/index.ts Shared-Ijal-Polish-V25B "$qa/AB.mp4"
npx remotion still src/index.ts Shared-Ijal-Polish-V25B "$qa/laugh.png" --frame=270 --gl=vulkan --chrome-mode=headless-shell
node scripts/check_ijal_blocking.mjs
```

## Pilihan bentuk dan gerak

- Siluet kepala, jambul tanda tanya, hidung, lingkar kacamata dan palet tetap mengacu pada Ijal S3. Garis rambut melengkung memberi ruang pada alis. Pipi bertambah volume dengan gradasi warna vertex. Pupil, pantulan kecil dan bukaan mata mengikuti ekspresi. Satu permukaan mulut melengkung membatasi warna gigi serta lidah, sehingga sudut senyum tidak terpisah ketika mulut membuka.
- Blender 5.3.1 menghasilkan `public/shared/ijal/premium-v2.glb` berukuran 482.276 byte. Dua pakaian, 16 tulang dan 15.040 segitiga. Jalankan `blender -b -t 2 --factory-startup --python-exit-code 1 -P scripts/author_ijal_organic.py -- --premium`. Tanpa flag tersebut skrip menulis ulang aset V2.5A. SHA-256 Premium `8a37fc0df77247e4d107b7302d91224b53504c5cacfa9158b63eb0f458c3ea9b`.
- Volume bahu dibagi ke tiga lingkar vertex. Sisi dalam lengan dilonggarkan, siku dan lutut dipertebal agar tidak tampak gepeng ketika menekuk. Manset pinggang lebih rapat, tali hoodie tidak simetris, saku lebih lebar dan tepian sol diberi aksen madu. Tekstur rajutan memakai sumber S3.
- Aktifkan dengan `season3Quality bodyVariant="premium" outfit="casual" fittedHoodie`. Properti `feeling` mengontrol smile (−1 hingga 1), surprise, doubt dan laugh (0 hingga 1). Pose ranjang dan lutut terangkat memakai fallback lama.
- Pada Premium, berikan `sitProgress` sepanjang transisi termasuk 0 dan 1. Pergantian cabang lama pada 0,001 mengubah jarak antarkaki dan panjang betis. Jalur baru memakai satu sudut paha kontinu, rotasi betis berlawanan serta kompensasi panggul saat `weightShift` berubah. Kursi rendah memakai tinggi 0,172 dalam koordinat lokal. Untuk mereplikasi kursi tinggi V2.5A gunakan `plantFeet={false}`. Pose jalan menggunakan kontrol biasa dengan sitProgress tidak diisi.
- Frame 300–659 satu shot tanpa cut. Sol mengikuti dimensi kapsul sepatu. Kinematika invers dua ruas mengarahkan manset ke pergelangan. Posisi mug berada di ruang panggung sejak awal. Jari menutup pada 463–477, mug mulai bergerak setelah 481, kembali pada 583 dan genggaman baru dibuka setelah 587. Solver ini dirancang untuk gagang dan tinggi meja preview. Prop lain perlu kalibrasi sendiri.

## Performa dan QA

Radeon 680M, Turbo Vulkan Headless Shell concurrency 4. Seperti V2.5A, satu karakter di panel 800 × 1080 pada output 1600 × 1080, bundle sudah tersedia, 30 fps. Gunakan komposisi V2.5B dengan `--props='{"benchmark":true,"view":"premium"}'` atau view organic dan `--frames=288-377` atau `--frames=468-557`. Mode ini menggunakan pose, cahaya, kamera, audio dan bangku asli komposisi V2.5A. Urutan B/A lalu A/B, seluruh ekspor bergiliran.

| Sampel dan varian | Total dua run (s) | Rerata ms/frame termasuk startup | Fase render rerata (s) | Puncak PSS / VRAM (MiB) |
|---|---|---:|---:|---:|
| Gestur → jalan A | 5,098 / 5,121 | 56,8 | 3,252 | 1548 / 1721 |
| Gestur → jalan B | 5,344 / 5,446 | 59,9 | 3,527 | 1624 / 1725 |
| Duduk → mug A | 5,126 / 5,096 | 56,8 | 3,268 | 1542 / 1726 |
| Duduk → mug B | 5,092 / 5,006 | 56,1 | 3,260 | 1570 / 1717 |

Pada bundle akhir, waktu total rata-rata naik 5,6% untuk gestur dan turun 1,2% untuk duduk. Pengukuran sebelumnya memberi +3,2% dan +5,1%. Satu proses awal terhenti saat encoding, lalu putaran itu diulang. Semua delapan ekspor bundle akhir selesai. Selisih duduk berubah arah sehingga belum ada bukti percepatan. Studio pada frame 530 mencatat 198 → 238 draw calls dan 93.186 → 112.850 segitiga per panel. Bila akan dipakai bersama banyak karakter, profil ulang detail rajutan dan wajah dalam scene produksi.

- **PASS** untuk uji numerik 360 frame dan batas sitProgress di sekitar 0, 0,001, 0,05 dan 1. Galat maksimum terhadap jangkar telapak 5,93 × 10⁻¹⁷ unit, pergelangan dan genggaman 2,99 × 10⁻¹⁶ unit. Perpindahan per frame maksimum masing-masing 0,01099 untuk pergelangan dan 0,01093 untuk mug. Ini pengukuran transformasi sendi. Inspeksi [20 sampel tangan](../../../out/v25b-2DxFcH/grip.jpg) melengkapi pemeriksaan kontak.
- **PASS** untuk H.264 660/660 frame. Variasi luminans di tengah kedua panel tetap terdeteksi sepanjang video. Selisih absolut rata-rata luma 14 frame terhadap PNG direct seek sebesar 0,47–0,56 dalam skala 8 bit. Dua ekspor A/B sebelum dan setelah penguncian kaki dijadikan default Premium dengan sitProgress identik byte demi byte. PCM dua varian pada benchmark gestur putaran pertama identik.
- **PASS** untuk seek ulang Studio 530 setelah kembali dari 659, screenshot identik. Registry bertambah satu. PNG P1 frame 2490, Shared-Ijal-Polish-Compare 0, S4-Ep05-TutupBuku 30 dan Shared-Ijal-Organic-V25A 495 identik dengan referensi V2.5A. Lint, TypeScript dan pemeriksaan diff lulus.
- **Review visual** masih diperlukan pada lipatan ketiak yang terlihat saat lengan turun, kedalaman genggaman dan karakter senyum. Tidak terlihat kaki bergeser, jari lepas selama pengangkatan, mug berpindah mendadak atau clipping besar pada sampel. Pemeriksaan ini tidak menjamin bebas interseksi submilimeter atau pose ekstrem di luar preview. Pertahankan pilihan legacy dan organik lama sampai Eric menyetujui.
