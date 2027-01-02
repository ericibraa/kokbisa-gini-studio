# Dunia Ijal — Mulai dari Nol (single episode)

**Review cut, belum disetujui tayang.** P1/P2 adalah sumber produksi, bukan dua rilis terpisah. Keputusan Eric 2 Januari 2027: satukan cerita maksimal 120 detik; jangan regenerate dialog.

- Composition ID: `DuniaIjal-MulaiDariNol-Full` · 1080×1920 · 30 fps · 3.594 frame (119,80 detik).
- Narator pembuka: satu kalimat di `src/episodes/dunia-ijal-mulai-dari-nol-full/script.json`, memakai voice dan model terkunci. Preflight lulus, tetapi permintaan TTS timeout 75 detik; tidak ada file audio narator. Review sementara menggunakan judul konteks dan pembuka asli Raka; tidak mengklaim narator sudah direkam.
- Visual: reuse Premium P1 dan Astra P2 pada frame sumber secara presisi. Tidak mempercepat percakapan; kamera, lip-sync, subtitle dan Foley mengikuti clock sumber. P2 hideHook hanya opt-in agar tidak ada hook kedua.

## Alur dan payoff

Raka baru mengajukan resign, cemas ditanya kerjaan, datang ke rumah Ijal. Ia mengakui dulu terlalu mengandalkan keluarga dan meminta bantuan melihat CV. Keesokan pagi, Raka harus memilih pekerjaan berdasarkan skill, bukan status jabatan. Ia sendiri menemukan kesalahan stok fiktif (12 + 5 − 4 = 13, bukan 12), mengoreksi CV, menerima ada keterampilan yang perlu dipelajari dan mengirim lamaran. Kopi dingin menjadi payoff komedi. Lamaran terkirim tidak berarti diterima.

## Timeline recut / naskah VO yang dipertahankan

### 0.00–3.17s · Raka takut ditanya kerjaan
Sumber P1 frame 0–95 (end-exclusive).

- **Raka:** Gua harus bilang apa kalau ditanya kerjaan?

### 3.17–5.20s · Gang Kenanga — perjalanan menuju rumah Ijal
Sumber P1 frame 231–292 (end-exclusive).


### 5.20–10.63s · Ijal menyambut Raka
Sumber P1 frame 805–968 (end-exclusive).

- **Ijal:** Woy, Rak! Sini, sini!
- **Raka:** Eh... gua bentar doang, ya.

### 10.63–16.47s · Pertanyaan keluarga
Sumber P1 frame 1315–1490 (end-exclusive).

- **Raka:** Tadi di grup keluarga ditanya, habis keluar mau kerja di mana. Gua belum bales.

### 16.47–20.73s · Ngopi bukan laporan pencapaian
Sumber P1 frame 2011–2139 (end-exclusive).

- **Ijal:** Rak, kita ngajak lu ngopi, bukan minta laporan pencapaian.

### 20.73–26.23s · Raka memilih jalannya sendiri
Sumber P1 frame 2552–2717 (end-exclusive).

- **Raka:** Dulu gua kebanyakan ngandelin koneksi keluarga. Sekarang gua mau cari kerja sendiri.

### 26.23–32.80s · Minta bantuan CV
Sumber P1 frame 2871–3068 (end-exclusive).

- **Raka:** Eh, besok lu kosong enggak? Gua mau minta tolong liat CV gua.
- **Ijal:** Boleh. Tapi sekarang ngopi dulu.

### 32.80–41.20s · Keesokan pagi — junior atau jabatan?
Sumber P2 frame 0–252 (end-exclusive).

- **Raka:** Junior? Lah, kemarin gua punya anak buah, Jal.
- **Ijal:** Emang lu nyari kerjaan, apa nyari jabatan?

### 41.20–81.50s · CV lama, bukti rekap, revisi CV
Sumber P2 frame 370–1579 (end-exclusive).

- **Ijal:** Gua liat CV lu dulu. Ini, memimpin semua proyek. Lu sendiri ngerjain bagian mana?
- **Raka:** Ya... laporan akhirnya gua yang kirim.
- **Ijal:** Yang nyusun datanya?
- **Raka:** Tim. Gua lebih sering ngecek rekap sama bikin rangkuman.
- **Ijal:** Kalau itu kerjaan lu, coba tunjukin contohnya yang bisa lu jelasin sendiri.
- **Raka:** Nih, stok awal dua belas, masuk lima, keluar empat. Harusnya tiga belas. Ini malah dua belas.
- **Ijal:** Nah, lu tahu salahnya di mana.
- **Raka:** Ternyata yang bisa gua tulis nggak sebanyak yang udah ada di CV.

### 81.50–92.33s · Syarat junior yang sesuai
Sumber P2 frame 1903–2228 (end-exclusive).

- **Raka:** Ini dua kerjaan gua bisa. Yang bikin grafik, gua masih mesti belajar.
- **Ijal:** Kalau persyaratannya cocok, coba. Yang belum bisa, ya pelajari.

### 92.33–119.80s · Kirim lamaran dan payoff kopi
Sumber P2 frame 2500–3324 (end-exclusive).

- **Raka:** Ya udah. Kalau nanti ditanya, gua nggak perlu ngarang-ngarang lagi.
- **Raka:** Udah kekirim. Besok gua belajar bikin grafik deh.
- **Ijal:** Sip. Sekarang baru kopi.
- **Ijal:** Lah, kopi gua udah dingin.
- **Raka:** Sini, gua bikinin lagi. Yang ini jangan masuk CV, ya.
- **Ijal:** Bisa aja lu.

## QA dan handoff

- Jalankan `node src/episodes/dunia-ijal-mulai-dari-nol-full/qa.mjs`; seluruh potongan harus berada di luar turn yang sedang diucapkan. Lulus: 26 turn, 11 segmen, 3594 frame; tanpa potongan turn.
- Periksa hook, kontinuitas pintu/gang → meja, label keesokan pagi, stok 12+5−4, status lamaran terkirim, payoff kopi, subtitle, suara masing-masing karakter, serta flicker di permukaan dan kursi di frame berurutan.
- Original P1/P2 tidak dihapus. Video review `out/DuniaIjal-MulaiDariNol-Full-Review.mp4`; jangan publikasikan atau jadwalkan tanpa izin Eric.
- Bila intro narator berhasil dibuat kemudian, sesuaikan ulang edit map agar durasi tidak melampaui 3600 frame; hindari memotong kalimat atau mengubah playback rate. Jaga hook pada 3–5 detik pertama.

### Review render 2 Januari 2027

- File 60.281.551 byte, H.264 1080×1920, 30 fps, 3.594 frame, AAC, durasi kontainer 119,808 detik.
- Seluruh 26 turn audio terkonfirmasi cocok dengan sumber VO (korelasi potongan sampel minimum 0,97); peak mono 0,622. Bukan penilaian kualitas VO melalui pendengaran langsung.
- 42 frame sampling mencakup hook, seluruh sambungan, revisi CV, bukti rekap, klik/apply, ending; empat rentang delapan frame berturutan pada area kursi/teras diperiksa, tidak terlihat flicker seperti Patungan.
- Review text-based opening ini lengkap dan tidak berstatus master narator final. Menunggu review Eric.
