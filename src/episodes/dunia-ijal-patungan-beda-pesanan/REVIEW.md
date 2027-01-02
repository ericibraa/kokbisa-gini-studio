# Makan 20 Ribu, Bayar 60 Ribu

Buka `DuniaIjal-Patungan-BedaPesanan` di Studio. Revisi visual dari master `f86903e` mengikuti VO `72961d8`. Durasi 3.165 frame pada 30 fps, atau 105,50 detik. Nomor frame mulai dari nol.

## Audio lokal

Sediakan tujuh MP3 scene dan tiga MP3 tawa sesuai `vo_manifest.json` serta pustaka Foley V2.10A. Dari root checkout dengan Node 24, jalankan perintah pertama untuk menyiapkan stem Foley lokal dan perintah kedua untuk verifikasi tanpa menulis audio.

```sh
node src/episodes/dunia-ijal-patungan-beda-pesanan/qa.mjs --build
node src/episodes/dunia-ijal-patungan-beda-pesanan/qa.mjs
```

Pemeriksa memvalidasi SHA-256 naskah, timing dan sepuluh MP3 sebelum membangun stem. Caption mengikuti awal audio. Envelope dialog dan ducking memakai waktu lokal scene yang sudah mencakup jeda VO. Ketiga tawa terpisah memiliki gain 0,64 per trek. Gerak mulut saat tawa mengikuti puncak RMS tiap tiga frame dari rekaman yang disetujui.

## Titik review

- 0–204 • Reaksi Lole, nota dan kalkulator. Properti mengikuti keadaan meja di frame 1282.
- 205–730 • Kilas balik di warung nasi. Lole melihat kedua teman, Sari menggeser menu dan Yuni mencatat. Paket Rp60.000 mencakup lauk dan es teh.
- 731–977 • Yuni menyerahkan piring ke Mira. Jam menandai waktu yang berlalu sebelum suapan terakhir Lole. Cek sendok di 785–843, penolakan lauk dan piring kosong saat Lole bilang kenyang.
- 978–2373 • Match cut dari atas meja. Cek hitungan Mira, jempol Lole yang batal mengonfirmasi, tatapan Sari dan jeda setelah Lole menjelaskan anggarannya.
- 2374–2819 • Tiga pembayaran terpisah di 2630, 2683 dan 2720. Layar penerima menampilkan total kumulatif. Ketiganya menggeser kursi dan bangkit bergantian.
- 2820–3164 • Rute jalan dimulai dari posisi kaki akhir tiap kursi. Sari menunggu Lole dan Mira di mulut warung. Cek dua jari di 3034–3060 dan tawa Mira, Sari, Lole mulai 3062, 3067, 3073.

## QA Studio

Sampel Full Quality di ketujuh scene, direct seek, Fast Preview, serta playback Full Quality saat makan dan keluar warung. Uji seluruh frame mencakup perpindahan telapak tertanam, jarak antar-root, ruang terhadap meja dan kursi saat berjalan, serta target tangan terhadap HP. Kontak permukaan mesh diperiksa secara visual pada sampel.

Simulasi mix lokal menghasilkan sekitar −17,06 LUFS. Puncak setelah encode/decode AAC 192 kbps dengan pengukuran 2× sekitar −4,39 dBFS. Pada simulasi mono 250–8.000 Hz, selisih RMS dialog terhadap Foley minimal 19,3 dB per giliran bicara. Dengarkan kembali di HP fisik saat review. Belum ada ekspor final revisi ini.
