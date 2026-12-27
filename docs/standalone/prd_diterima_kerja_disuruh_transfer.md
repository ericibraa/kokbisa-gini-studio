# PRD Standalone — Diterima Kerja, Disuruh Transfer

**Slug usulan:** `standalone-diterima-kerja-disuruh-transfer` | **Status:** Naskah lengkap, kandidat produksi (belum dijadwalkan/dirender)  
**Riset:** 27 Desember 2026 | **Skor editorial:** 41/50 (relatability/originality/emotional impact/discussion potential/production feasibility: 9/7/8/8/9)  
**Format:** Fiksi original `@kokbisa.gini`, cerita tuntas satu video, bukan episode canon S4 dan bukan adaptasi kiriman Curhat Anonim.  
**Output:** 1080×1920, 9:16, 30 fps, target 57 detik (1710 frame). Timing di bawah adalah target editorial, bukan timing TTS aktual.

## 1. Creative brief

Thriller ringan sudut pandang pencari kerja. Fokus langkah defensif, tidak meniru skenario modus detail, tautan palsu atau identitas perusahaan. Pelamar berdaya karena berhenti dan memeriksa sumber independen, bukan mempermalukan korban.

**Hook frame 0:** `KETERIMA KERJA • KOK DIMINTA TRANSFER?`  
**Konflik:** Rafi gembira mendapat kabar lolos, lalu diminta uang. Ia hampir percaya karena sudah lama mencari kerja.  
**Twist:** Rafi mengonfirmasi lewat kanal resmi yang ia cari sendiri; pesan tersebut bukan proses rekrutmen perusahaan.  
**Ending/payoff:** Ia tidak mengirim uang/data, menutup pesan, melaporkan/memblokir akun dan memperingatkan temannya tanpa menyebar identitas pribadi.  
**DM-share trigger:** “Yang gua cari kerja, bukan tagihan.”

## 2. Cast dan aset (strict reuse)

- Rafi: `RakaCharacter3D`, `voice_e48gckywmef2`. Ijal (`IjalCharacter3D`, `voice_8mhh7inxn16e`): teman/observer, bukan bagian canon kantor S4. Kontak resmi (offscreen, jika diperlukan): `voice_hrda1aespbf7`.
- `BedroomSet3D` `cozy_morning`, `OfficeExteriorStreetSet` `lightingPreset=daylight` opsional. Chat visual generik berupa kotak teks TANPA URL, nomor, QR, metode pembayaran, logo, atau template penipuan yang bisa digunakan ulang.

Tidak ada set/rig baru. Nama pemeran baru adalah peran fiksi/aktor reuse, bukan perubahan riwayat karakter canon. Jangan memakai badge CERITA IJAL S4 atau SPESIAL WEEKEND. Jika perlu label, cukup kecil `CERITA FIKSI` setelah hook. Jangan tampilkan logo kantor/instansi atau merek yang bisa dikenali. Ijal tetap memakai desain resmi dan suara yang sama jika dipakai; tidak diposisikan sebagai penyelamat.

## 3. Naskah produksi lengkap

Rentang scene bersifat [awal, akhir); semua dialog di sini adalah VO final editorial. Baris tanpa dialog berarti aksi/hold. Timing gerak mengikuti audio aktual, bukan memotong kalimat untuk mengejar tabel.

### S1 — s1_lolos (00:00–00:09 | 270f)
- **00:00–00:03** Frame 0 panel `LOLOS SELEKSI!` langsung berubah `DIMINTA BAYAR`. Rafi: “Keterima kerja, kok malah disuruh transfer?” SFX notif.
- **00:03–00:09** CU Rafi senyum lalu mengernyit. Rafi: “Udah dua bulan gua cari kerja. Masa iya gagal lagi cuma gara-gara ini?”

### S2 — s2_ragu (00:09–00:21 | 360f)
- **00:09–00:15** Rafi menatap ponsel, ikon `JEDA` sebelum ada tindakan. Tidak tampilkan layar transfer. Rafi telepon teman: “Jal, gua baru dapet kabar lolos. Tapi disuruh bayar.”
- **00:15–00:21** Cut CU Ijal: “Tahan dulu, Fi. Cek dari kanal resmi yang lu cari sendiri. Jangan lewat kontak di pesan itu.”

### S3 — s3_cek (00:21–00:36 | 450f)
- **00:21–00:28** OTS HUD pencarian `KANAL RESMI PERUSAHAAN` tanpa alamat atau brand. Rafi: “Gua tanya langsung ke kontak resmi mereka, ya.”
- **00:28–00:36** Panel jawaban fiksi `BUKAN PROSES REKRUTMEN KAMI`; kontak resmi (netral): “Kami tidak mengirim pesan tersebut.” Hold 4 detik, Rafi tarik napas. Tidak menjelaskan teknik penipu.

### S4 — s4_batal (00:36–00:47 | 330f)
- **00:36–00:42** CU, Rafi menutup pesan, panel `TIDAK ADA UANG DIKIRIM`. Rafi: “Hampir aja. Yang gua cari kerja, bukan tagihan.”
- **00:42–00:47** Ijal: “Wajar lu berharap. Yang penting lu cek dulu.” Rafi mengangguk. Tidak ada ejekan korban.

### S5 — s5_pulang (00:47–00:57 | 300f)
- **00:47–00:53** Rafi laporkan/blokir seperti aksi generik, chat teman: “Kalau diminta bayar, verifikasi dulu lewat kanal resminya.”
- **00:53–00:57** Rafi membuka kembali daftar lowongan, bukan tawaran baru yang menjamin hasil. Teks akhir `BERHENTI. CEK RESMI. JANGAN KIRIM UANG / DATA.` Cut akhir.

## 4. Implementasi Remotion & TTS

- Folder usulan `src/episodes/standalone-diterima-kerja-disuruh-transfer/` (buat saat ide dipilih, bukan sekarang). Ikuti pola episode multi-dialog terbaru: `script.json`, `timing.json`, `Video.tsx`, `scenes/`, data/props seperlunya, registrasi komposisi + Still di `src/Root.tsx`.
- Tiap baris dialog menjadi satu `lines[]` beat unik dengan `speaker`, `voice` eksplisit sesuai cast di atas, `style` bahasa Inggris sesuai emosi, `text` fonetik Indonesia, `pause_after_ms` 100–250 sesuai beat (boleh lebih untuk reaksi bermakna). Model `gemini-3.8-flash-lite-tts` default; `gemini-3.8-flash-tts` untuk hook dan payoff emosional. Jangan mengandalkan `tts_text` saja untuk pengucapan. Gunakan "gua/lu" dan "saya/Pak/Bu" sesuai hubungan.
- `vo_delay_frames` awal 6–8, hook visual sudah ada frame 0; transisi cut/J-cut, tidak ada intro/logo; perubahan framing atau detail visual tiap 2–4 detik tanpa memotong reaksi penting. Overlay sederhana 2D bila bukan komponen existing, bukan 3D baru.
- Fredoka untuk headline/subtitle, Plus Jakarta Sans untuk HUD, cream/amber kontras tinta; subtitle mengikuti word timestamp, area di atas y=1480, margin kanan ≥140 px, tahan angka/bukti penting minimal 105 frame. Tanpa emoji OS di overlay. Jaga cover crop 4:5 dan zona aman lintas platform.
- Gunakan SFX/BGM original proyek yang sudah tersedia setelah cek nama file; cue deskriptif bukan nama file yang dikarang. BGM rendah, beri ruang dialog, tidak ada musik berlisensi eksternal; normalisasi audio sesuai workflow proyek.
- Jalankan `.venv/bin/python scripts/generate_audio.py --episode standalone-diterima-kerja-disuruh-transfer`, baca timing aktual, cek apakah VO muat, pendekkan jeda tak perlu sebelum menambah durasi. `npm run lint`, `npx remotion compositions`, preview frame 0–89, semua cue angka, transisi, akhir dan cover; render dengan ID komposisi aktual. Jangan pakai ID yang belum diregistrasi.
- Acceptance: hook terlihat tanpa suara pada frame 0 dan taruhan terdengar dalam 3 detik, aktor tidak tumpang tindih, overlay tidak menutup ekspresi, alur dimengerti tanpa konteks seri, payoff tuntas, tidak ada klaim hukum/keuangan universal, tanpa watermark platform.

## 5. Paket distribusi (draft, tidak menjadwalkan/publikasi)

- **Cover:** LOLOS SELEKSI? / KOK DISURUH BAYAR?
- **Caption IG/TikTok/FB:** Lagi butuh kerja bikin kita pengin percaya kabar baik. Kalau ada permintaan uang, berhenti dan verifikasi lewat kanal resmi yang kamu cari sendiri. Jangan kirim uang atau data sebelum jelas. Cerita fiksi.
- **Judul YouTube Shorts:** Diterima Kerja, Kok Malah Disuruh Transfer?
- **Pin comment:** Pernah dapat lowongan yang bikin curiga?
- **Eksperimen:** Ukur share dan save sebagai potensi nilai praktis; komentar jangan diminta mengungkap nomor, rekening atau identitas. Catat skip 3s bila tersedia, AVD relatif durasi, shares per 1.000 views, saves dan komentar; bandingkan pada usia publikasi setara 24 jam/72 jam/7 hari, bukan hasil akhir episode lama. Tidak menjamin viral.

## 6. Riset dan batas klaim

- [BPSDM Komdigi Medan, 26 November 2026: imbauan waspada lowongan mencurigakan](https://bpsdm.komdigi.go.id/upt/medan/berita-gaji-fantastis-syarat-mudah-patut-curiga-sumut-go-digital-imbau-fresh-gradu-5-297): inspirasi literasi dan verifikasi. Tidak menyalin modus atau menuduh perusahaan tertentu.

Semua nama, percakapan, nilai ilustratif dan kejadian dalam naskah adalah rekaan. Sumber hanya inspirasi fenomena, bukan bukti bahwa cerita terjadi. Skor adalah penilaian editorial, bukan data prediksi performa.
