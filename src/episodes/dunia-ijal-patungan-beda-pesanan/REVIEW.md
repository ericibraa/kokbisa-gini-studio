# Makan 20 Ribu, Bayar 60 Ribu

Buka `DuniaIjal-Patungan-BedaPesanan` di Studio. Durasi 3.169 frame pada 30 fps. Semua nomor frame mulai dari nol.

## Audio lokal

Gunakan tujuh MP3 sesuai `vo_manifest.json` serta pustaka Foley V2.10A. Dari root checkout dengan Node 24, jalankan perintah pertama untuk menyiapkan stem Foley lokal dan perintah kedua untuk verifikasi tanpa menulis audio.

```sh
node src/episodes/dunia-ijal-patungan-beda-pesanan/qa.mjs --build
node src/episodes/dunia-ijal-patungan-beda-pesanan/qa.mjs
```

Pemeriksa memvalidasi SHA-256 naskah, timing dan MP3 sebelum membangun stem. Caption mengikuti awal audio, sedangkan envelope mulut dan ducking memakai waktu lokal scene yang sudah mencakup jeda VO. Tawa penutup memakai acting visual tanpa tambahan suara.

## Titik review

- 0–199 • Reaksi Lole, nota dan kalkulator. Properti mengikuti keadaan meja di frame 1282.
- 200–994 • Kilas balik pesanan, menu bergeser ke Mira, Yuni mencatat dan menyerahkan minuman. Bandingkan porsi pada frame 950 dengan sisa makanan pada 995.
- 995–2377 • Kembali ke masa kini. Cek jempol yang batal mengonfirmasi, jeda Lole dan respons kedua teman.
- 2378–2865 • Konfirmasi terpisah pada 2642, 2704 dan 2759. Layar penerima pada 2776, lalu ketiganya bangkit.
- 2866–3168 • Cut ke jalan, dua jari dan tawa bersama.

QA otomatis memeriksa jarak antar-root, target tangan terhadap HP dan perpindahan telapak tertanam dalam setiap blok. Kontak mesh, ekspresi dan keterbacaan diperiksa pada sampel Studio. Uji audio menggunakan simulasi mono terbatas frekuensi. Dengarkan kembali di HP fisik sebelum menyetujui ekspor.
