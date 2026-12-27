# PRD Standalone — Kontrak Sampai Besok, Target Sampai Tahun Depan

**Slug usulan:** `standalone-kontrak-sampai-besok` | **Status:** Naskah lengkap, kandidat produksi (belum dijadwalkan/dirender)  
**Riset:** 27 Desember 2026 | **Skor editorial:** 44/50 (relatability/originality/emotional impact/discussion potential/production feasibility: 9/9/9/9/8)  
**Format:** Fiksi original `@kokbisa.gini`, cerita tuntas satu video, bukan episode canon S4 dan bukan adaptasi kiriman Curhat Anonim.  
**Output:** 1080×1920, 9:16, 30 fps, target 69 detik (2070 frame). Timing di bawah adalah target editorial, bukan timing TTS aktual.

## 1. Creative brief

Satire pekerja kontrak menghadapi target jangka panjang tanpa kepastian kerja. Konflik bukan resign atau penalti, tapi ketidakselarasan target bisnis dan kepastian. Manajer tidak punya keputusan anggaran, tetapi bisa menjanjikan komunikasi yang jujur.

**Hook frame 0:** `KONTRAK BESOK HABIS • TARGET 12 BULAN`  
**Konflik:** Nadim menerima target tahunan tetapi tidak tahu apakah dirinya masih bekerja lusa.  
**Twist:** Manajer pun belum mendapat keputusan anggaran, sesuatu yang bisa diakui tanpa janji palsu.  
**Ending/payoff:** Manajer memberi status tertulis bahwa kontrak tidak diperpanjang dan mengatur serah terima; Nadim kecewa tetapi dapat merencanakan langkah berikutnya daripada terus menunggu.  
**DM-share trigger:** “Target saya sampai Desember. Kontrak saya sampai besok.”

## 2. Cast dan aset (strict reuse)

- Nadim: `MasDimasCharacter3D`, `voice_n7za1a7s4hqu`; Pak Beni: `PakHendraCharacter3D`, `voice_r2coi3z0snvd`; Seno: `LoleCharacter3D`, `id-id-assistant-1`.
- `MeetingRoomSet` (preset meeting_room, `showResignationLetter=false`, `boardHighlight="TARGET 12 BULAN"`), `OfficeDeskSet`. Panel kalender dan dokumen kontrak tanpa nama perusahaan.

Tidak ada set/rig baru. Nama pemeran baru adalah peran fiksi/aktor reuse, bukan perubahan riwayat karakter canon. Jangan memakai badge CERITA IJAL S4 atau SPESIAL WEEKEND. Jika perlu label, cukup kecil `CERITA FIKSI` setelah hook. Jangan tampilkan logo kantor/instansi atau merek yang bisa dikenali. Ijal tetap memakai desain resmi dan suara yang sama jika dipakai; tidak diposisikan sebagai penyelamat.

## 3. Naskah produksi lengkap

Rentang scene bersifat [awal, akhir); semua dialog di sini adalah VO final editorial. Baris tanpa dialog berarti aksi/hold. Timing gerak mengikuti audio aktual, bukan memotong kalimat untuk mengejar tabel.

### S1 — s1_target (00:00–00:09 | 270f)
- **00:00–00:03** Split deadline BESOK vs target 12 BULAN, CU Nadim. Nadim: “Kontrak saya habis besok, Pak.” Pak Beni (cut-in): “Target setahun ini kamu pegang.”
- **00:03–00:09** OTS presentasi. Nadim: “Berarti kontraknya udah diperpanjang?” Pak Beni: “Ehm. Nanti dibahas.”

### S2 — s2_gantung (00:09–00:23 | 420f)
- **00:09–00:15** Desk, Nadim scroll chat kosong. Seno: “Udah ada kabar, Dim?” Nadim: “Belum. Padahal targetnya udah turun.”
- **00:15–00:23** CU kalender. Nadim: “Mau bayar kos juga bingung bulan depan gimana.” Seno: “Target bisa dibikin setahun. Kepastian buat orangnya kok enggak bisa?”

### S3 — s3_tanya (00:23–00:38 | 450f)
- **00:23–00:30** Meeting 2-shot, Nadim menahan napas. Nadim: “Pak, saya perlu tahu. Besok terakhir kontrak saya. Kalau belum ada keputusan, apa yang harus saya siapkan?”
- **00:30–00:38** CU Pak Beni, turunkan laptop. Pak Beni: “Jujur, anggaran tim belum disetujui. Saya enggak mau asal janji.” Hold ekspresi, tanpa sting komedi.

### S4 — s4_batas (00:38–00:54 | 480f)
- **00:38–00:45** OTS, Nadim: “Saya ngerti, Pak. Tapi target saya sampai Desember. Kontrak saya sampai besok.” Beat.
- **00:45–00:54** Pak Beni: “Saya koordinasi sama HR sekarang. Paling lambat besok jam dua, saya kasih status tertulis. Kalau belum lanjut, kita atur serah terima yang jelas.” HUD `UPDATE STATUS: BESOK 14.00` hold 4 detik.

### S5 — s5_jelas (00:54–01:09 | 450f)
- **00:54–01:02** Desk esok hari, notifikasi jam 14.00: `KONTRAK TIDAK DIPERPANJANG — HR AKAN KOORDINASI ADMINISTRASI`. Seno: “Gimana?” Nadim: “Enggak lanjut, ternyata.”
- **01:02–01:09** CU Nadim tutup laptop, menatap Seno. Nadim: “Gua kecewa. Tapi sekarang gua bisa rencanain langkah berikutnya.” Teks akhir: “Kepastian juga bagian dari menghargai pekerja.”

## 4. Implementasi Remotion & TTS

- Folder usulan `src/episodes/standalone-kontrak-sampai-besok/` (buat saat ide dipilih, bukan sekarang). Ikuti pola episode multi-dialog terbaru: `script.json`, `timing.json`, `Video.tsx`, `scenes/`, data/props seperlunya, registrasi komposisi + Still di `src/Root.tsx`.
- Tiap baris dialog menjadi satu `lines[]` beat unik dengan `speaker`, `voice` eksplisit sesuai cast di atas, `style` bahasa Inggris sesuai emosi, `text` fonetik Indonesia, `pause_after_ms` 100–250 sesuai beat (boleh lebih untuk reaksi bermakna). Model `gemini-3.8-flash-lite-tts` default; `gemini-3.8-flash-tts` untuk hook dan payoff emosional. Jangan mengandalkan `tts_text` saja untuk pengucapan. Gunakan "gua/lu" dan "saya/Pak/Bu" sesuai hubungan.
- `vo_delay_frames` awal 6–8, hook visual sudah ada frame 0; transisi cut/J-cut, tidak ada intro/logo; perubahan framing atau detail visual tiap 2–4 detik tanpa memotong reaksi penting. Overlay sederhana 2D bila bukan komponen existing, bukan 3D baru.
- Fredoka untuk headline/subtitle, Plus Jakarta Sans untuk HUD, cream/amber kontras tinta; subtitle mengikuti word timestamp, area di atas y=1480, margin kanan ≥140 px, tahan angka/bukti penting minimal 105 frame. Tanpa emoji OS di overlay. Jaga cover crop 4:5 dan zona aman lintas platform.
- Gunakan SFX/BGM original proyek yang sudah tersedia setelah cek nama file; cue deskriptif bukan nama file yang dikarang. BGM rendah, beri ruang dialog, tidak ada musik berlisensi eksternal; normalisasi audio sesuai workflow proyek.
- Jalankan `.venv/bin/python scripts/generate_audio.py --episode standalone-kontrak-sampai-besok`, baca timing aktual, cek apakah VO muat, pendekkan jeda tak perlu sebelum menambah durasi. `npm run lint`, `npx remotion compositions`, preview frame 0–89, semua cue angka, transisi, akhir dan cover; render dengan ID komposisi aktual. Jangan pakai ID yang belum diregistrasi.
- Acceptance: hook terlihat tanpa suara pada frame 0 dan taruhan terdengar dalam 3 detik, aktor tidak tumpang tindih, overlay tidak menutup ekspresi, alur dimengerti tanpa konteks seri, payoff tuntas, tidak ada klaim hukum/keuangan universal, tanpa watermark platform.

## 5. Paket distribusi (draft, tidak menjadwalkan/publikasi)

- **Cover:** KONTRAK BESOK HABIS / TARGET SETAHUN
- **Caption IG/TikTok/FB:** Target perusahaan bisa direncanakan jauh-jauh hari. Kabar kontrak pekerjanya kapan? Cerita fiksi tentang ketidakpastian yang sering terasa sangat nyata.
- **Judul YouTube Shorts:** Kontrak Habis Besok, Malah Dikasih Target Setahun
- **Pin comment:** Biasa dikasih kabar perpanjangan H-berapa?
- **Eksperimen:** Perhatikan komentar soal kontrak dan komunikasi, jangan mengejar debat hukum yang tidak didukung cerita. Catat skip 3s bila tersedia, AVD relatif durasi, shares per 1.000 views, saves dan komentar; bandingkan pada usia publikasi setara 24 jam/72 jam/7 hari, bukan hasil akhir episode lama. Tidak menjamin viral.

## 6. Riset dan batas klaim

- [Satu Data Kemnaker, publikasi 183](https://satudata.kemnaker.go.id/publikasi/183): konteks riset, isi lengkap belum dapat diperiksa; tidak mengutip angka atau kesimpulan.
- [JDIH Sukoharjo, 5 Oktober 2026: pekerja harian lepas dan bulanan](https://jdih.sukoharjokab.go.id/berita/bedanya-pekerja-harian-lepas-dan-pekerja-bulanan): konteks perbedaan jenis hubungan kerja/pembayaran; tidak menyamakan interval gaji dengan masa kontrak. Cerita tidak membuat klaim legal tentang PKWT.
- Satu komentar yang Eric perlihatkan saat SW02 menyinggung kontrak harian/bulanan; ini sinyal kualitatif kecil, bukan tren terukur.

Semua nama, percakapan, nilai ilustratif dan kejadian dalam naskah adalah rekaan. Sumber hanya inspirasi fenomena, bukan bukti bahwa cerita terjadi. Skor adalah penilaian editorial, bukan data prediksi performa.
