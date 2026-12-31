# PRD Standalone — Janjian dari Tahun Lalu

**Riset:** 28 Desember 2026 WIB | **Status:** Kandidat, belum dipilih, diproduksi atau dijadwalkan.  
**Slug usulan:** `standalone-janjian-dari-tahun-lalu` | **POV:** Ijal + Lole + Raka | **Target:** 62 detik (1860 frame), 1080×1920, 30 fps.  
**Skor editorial:** 46/50 (relatability 10/10; originality 9/10; emotional impact 9/10; discussion potential 9/10; production feasibility 9/10). Ini opini editorial, bukan prediksi performa.

Fiksi original untuk **Dunia Ijal** setelah penutupan S4, episodik tuntas. Bukan S5, bukan adaptasi Curhat Anonim, dan bukan salinan kreator lain. Kejadian dan tokoh baru belum canon. [Panduan Dunia Ijal](../studio/WORLD_AND_ASSET_ROADMAP.md).

## Creative brief

**Prioritas #1; kandidat pembuka publik Dunia Ijal.** Sabtu 2 Januari 2027 setelah S4 finale dan sebelum Lole mulai pekerjaan barunya pada Senin. Tidak perlu recap. Alihkan perhatian dari kantor lama ke persahabatan dan waktu yang makin susah disamakan. Ijal dan Lole baru saja menutup tahun lama; sekarang mereka sendiri ingin bertemu Raka, yang masih dalam fase transisi, tanpa mengasumsikan dia sudah kerja di mana pun.
- **Hook frame 0:** `JANJIAN DARI TAHUN LALU. KAPAN JADINYA?` Wajah Lole melihat Ijal, dua gelas di meja teras, satu kursi kosong; Lole menatap chat. 
- **Konflik:** semua ingin nongkrong, semua terus menunggu hari yang benar-benar kosong.
- **Twist:** Raka ternyata sudah dekat, cuma punya sepuluh menit. Pertemuan kecil bisa jadi tanpa acara sempurna.
- **Ending:** tiga teman ketawa di teras, alih-alih menyusun jadwal besar lagi. Koneksi langsung dengan S4 tanpa membahas konflik lama.
- **Alasan skor:** sangat dekat dengan persahabatan dewasa; resolusi konkret, hangat tanpa ceramah; generasi awal karier bisa berbagi pengalaman; dua transisi, tiga rig tersedia, tambahan kursi/meja ringan.

## Cast, lokasi dan aset

- Ijal — `IjalCharacter3D`, voice `voice_8mhh7inxn16e`; hoodie ungu fitted opt-in, rambut/kacamata tetap. Lole — `LoleCharacter3D`, `id-id-assistant-1`, outfit casual yang sudah lolos QA Phase 4. Raka — `RakaCharacter3D`, `voice_e48gckywmef2`; gunakan wardrobe existing, lanyard jangan muncul jika pose mendukung atau jaga crop; tidak mengunci status pekerjaan.
- Existing: `Neighborhood` di `src/shared/three/sets/lane/Neighborhood.tsx`, area home/terrace; `marks.door`, `marks.gate` pada map. Satu teras Ijal, jangan tetapkan alamat asli. 
- Baru wajib: 3 kursi/stoop sederhana, meja mug, thermos dan gelas (jika prop lama cocok reuse). Semua gelas sudah ada sejak awal, dua sedang dipakai. Tidak ada pemilik warung ghaib atau pesanan yang muncul sendiri. Opsional: gunakan bangku `OfficeExteriorStreetSet` yang sudah teruji jika belum siap, tetapi berarti pertemuan di trotoar dekat kantor pada hari libur, bukan rumah; hilangkan klaim teras dan sesuaikan blocking. Neighborhood preferred.

## Naskah lengkap — timeline, dialog, shot dan aksi

Rentang waktu [awal, akhir), frame per scene pada 30 fps. Timing final mengikuti hasil TTS. Dialog bukan kutipan sumber.

### S1 — Janji terus (00:00–00:09 | 270f)
- 00:00–00:03 MCU Lole melihat wajah Ijal dan kursi kosong, teks hook muncul. Lole: “Jal, kita janjian sama Raka dari tahun lalu, loh.”
- 00:03–00:09 OTS HP: chat fiktif 28 Des `Kapan ngopi?`, 30 Des `Nanti ya`, 2 Jan `Kapan?`. Ijal: “Lah, ini baru tanggal dua Januari, Le.” Lole: “Tetep aja tahun lalu.” Beat dry humor, Ijal senyum.
### S2 — Hari yang sempurna (00:09–00:22 | 390f)
- 00:09–00:15 Two-shot, Ijal scroll kalender. Ijal: “Minggu depan aja, kali? Senin lu mulai kerja, kan?” Lole: “Iya. Tapi gua juga belum tau jadwal minggu depan.”
- 00:15–00:22 Ijal: “Minggu depannya lagi?” Lole (melihat kalender lalu menutup): “Kalau nunggu kosong semua, kayaknya ketemu pas Lebaran.” Jeda satu detik. Suara lingkungan, tetangga berjalan di kejauhan bila sudah ada ekstra.
### S3 — Satu pesan (00:22–00:34 | 360f)
- 00:22–00:27 HP bergetar di meja, tangan Ijal mengambilnya. Panel chat Raka `Gua lagi dekat sini. Bisa mampir 10 menit?`. Ijal baca keras: “Rakanya ada deket sini!”
- 00:27–00:34 Lole: “Sepuluh menit doang?” Ijal ketik jawaban, “Mampir aja, Rak.” Wide dari sisi pagar, Ijal berjalan membuka akses. Jangan teleport Raka; cut waktu kecil.
### S4 — Temu singkat (00:34–00:51 | 510f)
- 00:34–00:40 Raka datang dari gang, berhenti di pagar, menyapa. Raka: “Sori, gua bentar doang. Habis ini ada urusan.” Ijal: “Santai. Duduk, Rak.”
- 00:40–00:46 medium three-shot, Raka berdiri di sisi kursi ketiga, menaruh tas di atasnya (atau gunakan pose duduk existing setelah QA), Ijal menuang air dari thermos yang sudah terlihat. Raka: “Gua kira lu pada mau nongkrong lama.”
- 00:46–00:51 Lole: “Gua cuma mau liat muka lu, bukan bikin seminar.” Raka tertawa, Ijal ikut. Beri jeda dan close-up reaksi.
### S5 — Janji baru (00:51–01:02 | 330f)
- 00:51–00:57 Raka mengambil tas dari kursi dan memegang gelas yang sudah kosong, menaruhnya di meja. “Kapan-kapan lagi ya?” Lole mengangkat alis: “Waduh. Kata keramat.”
- 00:57–01:02 Ijal: “Kalau lewat, mampir aja.” Raka melambaikan tangan di pagar, Lole dan Ijal balik duduk sambil tertawa. Teks akhir kecil `10 menit juga jadi.` Tidak ada CTA narator.

## Detail blocking, sound dan paket distribusi (draft)

Periksa tiga kursi cukup jarak, Raka berdiri di sisi kursi, meletakkan tas. Pose sitting_phone memang ada di rig Raka, tetapi bukan alasan memaksakan pose ngobrol sambil minum. Gunakan berdiri sebagai default, baru ubah ke duduk setelah QA. Arah gerak Raka dari gang menuju pagar dan kembali. Gelas di-attach saat dipegang, lepas di tangan menuju meja dengan world-transform continuity. Ambience gang, notifikasi pelan, tuang air, tawa asli/VO original; tidak perlu musik. Uji eyeline tiga tokoh, tidak tampak semua berhadapan kamera. 
**Cover:** tiga kursi, satu kosong, Lole melihat kalender; judul “JANJIAN DARI TAHUN LALU”. **YT:** Janjian dari Tahun Lalu. **Caption:** Makin dewasa, cari waktu nongkrong aja perlu rapat koordinasi. Kadang 10 menit pun berharga. **Pin:** Terakhir ketemu temen lama kapan?
**Eksperimen:** bandingkan share rate/komentar tag teman dengan drama kantor pada usia unggahan sebanding; jika pembuka 2027, lihat apakah non-follower bertahan tanpa recap.

## Implementasi teknis dan quality gate

1. Slug/ID di atas adalah usulan, jangan membuat source sampai dipilih. Ikuti workflow studio: `src/episodes/<slug>/script.json` (scene id unik, `lines[]` dengan speaker, voice eksplisit, style sesuai karakter, text, pause_after_ms), timing TTS/transkripsi kata, Video.tsx + scene komponen, data, root registration. Reuse kamera modular `src/shared/three/universe/ShotCamera.tsx` dan struktur neighborhood/map yang sudah diuji bila relevan; pakai preset yang benar-benar diekspor, jangan menebak API. Karakter lama tidak diganti wajah, warna identitas, atau suara; `season3Quality` dan acting opt-in hanya pada rig yang mendukung. Jangan mengubah implementasi episode lama.
2. `gemini-3.8-flash-lite-tts` untuk dialog biasa, `gemini-3.8-flash-tts` bila butuh emosi; gunakan voice di `src/episodes/kar-voices.json` yang sudah diverifikasi untuk karakter lama. Tokoh baru kandidat butuh voice ID baru teruji, tidak pakai pemetaan tokoh lain atau fallback gender keliru. Jalankan generator audio existing per slug, pakai cache hanya bila voice/model/audio benar; transkrip dan lipsync harus mengikuti audio aktual. Dengarkan untuk memastikan karakter benar sebelum melanjutkan.
3. Hook pada gambar pertama wajah + konflik, VO 6–12f; insert objek maksimal sesuai kebutuhan, jangan menjadikan tangan sebagai pembuka tunggal. Tidak ada intro logo, narator SW, badge S4 atau cliffhanger. Framing berganti ketika aksi/emosi berubah, bukan zoom acak. Jadikan timestamp dan frame di atas target editorial; cek total aktual setelah VO, beri ruang jeda/punchline. Komponen subtitle existing `FloatingCaptions` dari S3: Fredoka, outline jelas, active word, label speaker seperlunya, aman di atas UI app; styling rujuk S3 EP5, bukan overlay kotak kecil custom. Overlay chat/harga fiktif, readable saat mute, hindari emoji OS. Semua aksi ditunjukkan di layar secara fisik, prop handoff memiliki titik kontak dan parent transition, aktor yang berbicara/interaksi harus benar-benar terlihat pada beat yang relevan (chat yang jelas dilabeli tetap boleh).
4. SFX deskriptif: gunakan suara original proyek yang sudah diverifikasi atau buat foley original; tidak mengambil audio berlisensi dari luar. Ambience di bawah dialog, hindari musik berlebihan, normalisasi seperti workflow studio. Gerak deterministik berbasis frame, lighting preset teruji; jaga contact kaki, tatapan karakter, tidak clipping atau wajah beku. 
5. Cek TypeScript, lint, registrasi komposisi, timing, shot 0–90f, properti pose, semua interaksi benda, subtitle, cliff-free ending dan cover 4:5. **STOP di Remotion Studio** untuk review Eric. Jangan render MP4/PNG/thumbnail sebelum pemilik menyetujui preview; tidak ada upload/publikasi tanpa persetujuan.
6. Acceptance: cerita dimengerti tanpa S1–S4, karakter tidak memandang kamera terus-menerus, konflik dibayar tindakan bukan ceramah, tidak memalsukan data atau menganggap kejadian ini fakta. Hanya keputusan canon yang dipilih/diproduksi dicatat. Ukur performa setelah tayang pada 24h/72h/7d setara jika data tersedia, jangan isi data kosong.

## Riset dan sumber

- [Diskusi publik r/indonesia, Desember 2026, tentang menjaga pertemanan](https://www.reddit.com/r/indonesia/comments/1yhn1vf/how_do_i_genuinely_maintain_a_relationship/): pengalaman individual tentang kesulitan mempertahankan hubungan di usia dewasa, bukan bukti statistik atau cerita yang diadaptasi.
- [GoodStats, resolusi masyarakat Indonesia 2026](https://goodstats.id/article/resolusi-tahun-baru-publik-indonesia-2026-mtRf7): rangkuman survei akhir 2025 tentang prioritas relasi dan hidup di luar kerja. Data lama, bukan survei resolusi 2027. Relevansi momentum tahun baru, bukan klaim semua orang mengalami konflik yang sama.

**Batas klaim:** sumber sebagai konteks fenomena, bukan kejadian atau dialog nyata karakter. Diskusi publik bersifat anekdot; tidak mengidentifikasi pengirim curhat atau mengklaim representasi audiens. Data komentar native baru tidak tersedia untuk run ini. Tanggal akses 28 Desember 2026. Rekomendasi ide merupakan hipotesis kreatif untuk diuji, bukan janji viral.
