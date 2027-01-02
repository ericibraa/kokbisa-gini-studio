# Dunia Ijal — Mulai dari Nol (single episode)

**Review cut dengan narator, belum disetujui tayang.** P1/P2 adalah sumber produksi, bukan dua rilis terpisah. Keputusan Eric 2 Januari 2027: satukan cerita maksimal 120 detik; jangan regenerate dialog.

- Composition ID: `DuniaIjal-MulaiDariNol-Full` · 1080×1920 · 30 fps · 3.582 frame (119.40 detik).
- Narator pembuka: satu kalimat, voice canon `id-id-podcaster-1` dan model `gemini-3.8-flash-tts`. Key 4 sukses setelah transport timeout pada key sebelumnya; tanpa fallback voice/model. MP3 4,28 detik, transkrip tepat, tidak clipping. Dialog P1/P2 tidak digenerate ulang.
- Visual: reuse LivingKampung V2.9A, Premium P1 dan Astra P2 pada frame sumber secara presisi. Tidak mempercepat percakapan; kamera, lip-sync, subtitle dan Foley mengikuti clock sumber. P2 hideHook hanya opt-in agar tidak ada hook kedua.

## Alur dan payoff

Raka baru mengajukan resign, cemas ditanya kerjaan, datang ke rumah Ijal. Ia mengakui dulu terlalu mengandalkan keluarga dan meminta bantuan melihat CV. Keesokan pagi, Raka harus memilih pekerjaan berdasarkan skill, bukan status jabatan. Ia sendiri menemukan kesalahan stok fiktif (12 + 5 − 4 = 13, bukan 12), mengoreksi CV, menerima ada keterampilan yang perlu dipelajari dan mengirim lamaran. Kopi dingin menjadi payoff komedi. Lamaran terkirim tidak berarti diterima.

## Timeline recut / naskah VO yang dipertahankan

### 0.00–4.67s · Pembuka Dunia Ijal
Establishing LivingKampung: aerial drone shot mulai dari atas atap dan gang, bergerak turun mendekati Ijal dan aktivitas warga; kucing hanya unsur latar. Judul Dunia Ijal, narator tetap.

- **Narator:** Ini Dunia Ijal. Tahun baru, Raka mulai dari nol.

### 4.67–7.83s · Raka takut ditanya kerjaan
Sumber P1 frame 0–95 (end-exclusive).

- **Raka:** Gua harus bilang apa kalau ditanya kerjaan?

### 7.83–10.23s · Ijal menyambut Raka
Sumber P1 frame 805–877 (end-exclusive).

- **Ijal:** Woy, Rak! Sini, sini!

### 10.23–16.07s · Pertanyaan keluarga
Sumber P1 frame 1315–1490 (end-exclusive).

- **Raka:** Tadi di grup keluarga ditanya, habis keluar mau kerja di mana. Gua belum bales.

### 16.07–20.33s · Ngopi bukan laporan pencapaian
Sumber P1 frame 2011–2139 (end-exclusive).

- **Ijal:** Rak, kita ngajak lu ngopi, bukan minta laporan pencapaian.

### 20.33–25.83s · Raka memilih jalannya sendiri
Sumber P1 frame 2552–2717 (end-exclusive).

- **Raka:** Dulu gua kebanyakan ngandelin koneksi keluarga. Sekarang gua mau cari kerja sendiri.

### 25.83–32.40s · Minta bantuan CV
Sumber P1 frame 2871–3068 (end-exclusive).

- **Raka:** Eh, besok lu kosong enggak? Gua mau minta tolong liat CV gua.
- **Ijal:** Boleh. Tapi sekarang ngopi dulu.

### 32.40–40.80s · Keesokan pagi — junior atau jabatan?
Sumber P2 frame 0–252 (end-exclusive).

- **Raka:** Junior? Lah, kemarin gua punya anak buah, Jal.
- **Ijal:** Emang lu nyari kerjaan, apa nyari jabatan?

### 40.80–81.10s · CV lama, bukti rekap, revisi CV
Sumber P2 frame 370–1579 (end-exclusive).

- **Ijal:** Gua liat CV lu dulu. Ini, memimpin semua proyek. Lu sendiri ngerjain bagian mana?
- **Raka:** Ya... laporan akhirnya gua yang kirim.
- **Ijal:** Yang nyusun datanya?
- **Raka:** Tim. Gua lebih sering ngecek rekap sama bikin rangkuman.
- **Ijal:** Kalau itu kerjaan lu, coba tunjukin contohnya yang bisa lu jelasin sendiri.
- **Raka:** Nih, stok awal dua belas, masuk lima, keluar empat. Harusnya tiga belas. Ini malah dua belas.
- **Ijal:** Nah, lu tahu salahnya di mana.
- **Raka:** Ternyata yang bisa gua tulis nggak sebanyak yang udah ada di CV.

### 81.10–91.93s · Syarat junior yang sesuai
Sumber P2 frame 1903–2228 (end-exclusive).

- **Raka:** Ini dua kerjaan gua bisa. Yang bikin grafik, gua masih mesti belajar.
- **Ijal:** Kalau persyaratannya cocok, coba. Yang belum bisa, ya pelajari.

### 91.93–119.40s · Kirim lamaran dan payoff kopi
Sumber P2 frame 2500–3324 (end-exclusive).

- **Raka:** Ya udah. Kalau nanti ditanya, gua nggak perlu ngarang-ngarang lagi.
- **Raka:** Udah kekirim. Besok gua belajar bikin grafik deh.
- **Ijal:** Sip. Sekarang baru kopi.
- **Ijal:** Lah, kopi gua udah dingin.
- **Raka:** Sini, gua bikinin lagi. Yang ini jangan masuk CV, ya.
- **Ijal:** Bisa aja lu.

## QA dan handoff

- Jalankan `node src/episodes/dunia-ijal-mulai-dari-nol-full/qa.mjs`; seluruh potongan harus berada di luar turn yang sedang diucapkan. QA map: 25 turn sumber + 1 narator, 10 segmen sumber, 3582 frame, tanpa potongan turn.
- Narator memakai `vo_manifest.json` dengan SHA-256; audio tetap di folder lokal sesuai workflow repo. Jangan regenerate dialogue sumber.
- Periksa hook, kontinuitas pintu/gang → meja, label keesokan pagi, stok 12+5−4, status lamaran terkirim, payoff kopi, subtitle, suara masing-masing karakter, serta flicker di permukaan dan kursi di frame berurutan.
- Original P1/P2 dan review text-only 119,808 detik (commit `86eeef1`) tetap disimpan. Review terbaru `out/DuniaIjal-MulaiDariNol-Full-Drone.mp4` menggantikan versi close-up kucing `out/DuniaIjal-MulaiDariNol-Full-Narator.mp4` sesuai arahan Eric. Audio, durasi dan frame setelah pembuka tetap. Jangan publikasi atau jadwalkan tanpa izin Eric.

### QA render narator 2 Januari 2027

- H.264 1080×1920, 3.582 frame, AAC, kontainer 119,403 detik, 60.830.577 byte. Semua 26 turn termasuk narator terkonfirmasi cocok dengan sumber audio (korelasi minimum 0,975, narator 1,0); peak mono 0,622. Tidak melakukan klaim penilaian pendengaran subjektif.
- Sampling 25 frame mencakup pengenalan kampung, transisi ke Raka, datang ke rumah Ijal, pergantian hari, rekap, status lamaran dan payoff. Empat rentang 8 frame berturutan di jalan/kursi/teras stabil pada sampel.
- Review lengkap dengan narator, menunggu persetujuan Eric; belum dijadwalkan.

### QA revisi opening drone

- Arahan Eric 20.43 WIB: jangan buka dengan close-up kucing; mulai aerial Kampung Ijal. Satu shot oblique turun dari atas dua sisi rumah menuju gang, 140 frame. Default demo LivingKampung tidak berubah.
- Export `DuniaIjal-MulaiDariNol-Full-Drone.mp4`: 3.582 frame, durasi 119,403 detik, 61.507.602 byte. Audio PCM hasil decode identik SHA-256 dengan versi narator sebelumnya; sepuluh sampel frame 140–3578 identik setelah downsample, lint/TypeScript/QA lulus.
- Review terbaru, belum disetujui tayang.
