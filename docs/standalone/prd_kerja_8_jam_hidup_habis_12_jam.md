# PRD Standalone — Kerja 8 Jam, Hidup Habis 12 Jam

**Slug usulan:** `standalone-kerja-8-jam-hidup-habis-12-jam` | **Status:** Naskah lengkap, kandidat produksi (belum dijadwalkan/dirender)  
**Riset:** 27 Desember 2026 | **Skor editorial:** 45/50 (relatability/originality/emotional impact/discussion potential/production feasibility: 10/8/10/9/8)  
**Format:** Fiksi original `@kokbisa.gini`, cerita tuntas satu video, bukan episode canon S4 dan bukan adaptasi kiriman Curhat Anonim.  
**Output:** 1080×1920, 9:16, 30 fps, target 72 detik (2160 frame). Timing di bawah adalah target editorial, bukan timing TTS aktual.

## 1. Creative brief

Drama reflektif tentang biaya tak terlihat dari perjalanan kerja. 8 jam berada di kantor (termasuk jeda) + 4 jam perjalanan pulang-pergi = 12 jam di luar rumah; ilustrasi, bukan norma jam kerja. Tidak menyalahkan pekerja yang belum mampu pindah atau menganggap remote pasti tersedia. Prioritas #2; waktu sebagai karakter visual, cukup kamar dan jalan.

**Hook frame 0:** `KERJA 8 JAM • 4 JAM DI JALAN`  
**Konflik:** Damar menerima sewa lebih murah jauh dari kantor, namun perjalanan 2 jam sekali jalan menghabiskan waktu bersama pasangan.  
**Twist:** Saat mereka menghitung waktu, biaya transport dan sewa bersama, selisih harga saja ternyata bukan seluruh biaya.  
**Ending/payoff:** Mereka tidak langsung pindah; Damar mencoba rute baru dan berkomitmen memeriksa opsi tempat tinggal/shift bersama pasangannya, memulihkan satu momen makan bersama.  
**DM-share trigger:** “Kita hemat biaya kos, tapi waktu hidup kita juga ikut kepotong.”

## 2. Cast dan aset (strict reuse)

- Damar (pekerja): `RakaCharacter3D`, `voice_e48gckywmef2`. Rekan (voice only): `LoleCharacter3D` bila perlu, `id-id-assistant-1`. Pasangan Damar (offscreen/telepon): `voice_hrda1aespbf7`, suara lembut, bukan karakter Bu Sinta.
- `BedroomSet3D` (`preset=cozy_morning` untuk bangun; malam gunakan preset aktual dari tipe `BedroomLightingPreset`), `OfficeExteriorStreetSet` (`lightingPreset=daylight` atau `sunset_orange`), `OfficeDeskSet` (normal). Simulasikan perjalanan melalui jam, langkah kaki, ikon halte dan ambience, tanpa rig kereta/kendaraan baru. Tidak ada perjalanan berbahaya.

Tidak ada set/rig baru. Nama pemeran baru adalah peran fiksi/aktor reuse, bukan perubahan riwayat karakter canon. Jangan memakai badge CERITA IJAL S4 atau SPESIAL WEEKEND. Jika perlu label, cukup kecil `CERITA FIKSI` setelah hook. Jangan tampilkan logo kantor/instansi atau merek yang bisa dikenali. Ijal tetap memakai desain resmi dan suara yang sama jika dipakai; tidak diposisikan sebagai penyelamat.

## 3. Naskah produksi lengkap

Rentang scene bersifat [awal, akhir); semua dialog di sini adalah VO final editorial. Baris tanpa dialog berarti aksi/hold. Timing gerak mengikuti audio aktual, bukan memotong kalimat untuk mengejar tabel.

### S1 — s1_jam (00:00–00:09 | 270f)
- **00:00–00:03** Split jam 06:00 (berangkat) dan 08:00 (tiba). Damar (VO, dry): “Kerja delapan jam. Di jalan empat jam.” Bunyi alarm berhenti saat cut.
- **00:03–00:09** OTS pasangan kirim chat: “Makan bareng nanti?” Damar: “Hari ini bisa, harusnya.” HUD `2 JAM SEKALI JALAN`.

### S2 — s2_rutinitas (00:09–00:23 | 420f)
- **00:09–00:15** Wide jalan pagi, match cut sepatu/ponsel; jam 08:00. Damar (VO): “Kos yang dekat mahal. Yang jauh lebih masuk anggaran.”
- **00:15–00:23** Desk di akhir hari. Rekan: “Udah pulang, Mar?” Damar: “Udah. Tinggal dua jam lagi.” Jam 16:00 (8 jam di kantor termasuk jeda), cut jalan sore 18:00. SFX lalu lintas rendah.

### S3 — s3_makan (00:23–00:38 | 450f)
- **00:23–00:29** CU chat pasangan: “Aku makan dulu ya. Udah lapar.” Damar baca, mengetik “Maaf”, hapus, kirim “Iya, sebentar lagi.”
- **00:29–00:38** Bedroom malam, close-up kunci/ekspresi; pasangan (offscreen): “Kamu capek banget ya?” Damar: “Iya. Rasanya di rumah cuma numpang tidur.” Beat napas, musik turun.

### S4 — s4_hitung (00:38–00:54 | 480f)
- **00:38–00:46** HUD kalkulasi fiktif di atas meja: `SEWA + ONGKOS + WAKTU`, 4 jam × 5 hari = 20 jam/minggu (ilustrasi 5 hari kerja). Pasangan: “Coba kita hitung ulang? Ongkosnya juga enggak sedikit.”
- **00:46–00:54** Medium Damar: “Kita hemat biaya kos, tapi waktu hidup kita juga ikut kepotong. Belum tentu bisa pindah sih.” Pasangan: “Enggak harus hari ini. Kita cari opsi bareng.”

### S5 — s5_satu_makan (00:54–01:12 | 540f)
- **00:54–01:02** Time card `MINGGU BERIKUTNYA`. Damar cek opsi rute/shift di ponsel, chat pasangan “Hari ini jadwalnya lebih awal. Makan bareng?”
- **01:02–01:12** Match cut pintu kamar dibuka; pasangan offscreen: “Aku udah siapin makan.” Damar: “Kali ini kita makan bareng, ya.” Senyum, ponsel ditaruh. HUD `BELUM SEMUA SELESAI. TAPI MALAM INI DIA PULANG.` Tidak klaim solusi semua komuter.

## 4. Implementasi Remotion & TTS

- Folder usulan `src/episodes/standalone-kerja-8-jam-hidup-habis-12-jam/` (buat saat ide dipilih, bukan sekarang). Ikuti pola episode multi-dialog terbaru: `script.json`, `timing.json`, `Video.tsx`, `scenes/`, data/props seperlunya, registrasi komposisi + Still di `src/Root.tsx`.
- Tiap baris dialog menjadi satu `lines[]` beat unik dengan `speaker`, `voice` eksplisit sesuai cast di atas, `style` bahasa Inggris sesuai emosi, `text` fonetik Indonesia, `pause_after_ms` 100–250 sesuai beat (boleh lebih untuk reaksi bermakna). Model `gemini-3.8-flash-lite-tts` default; `gemini-3.8-flash-tts` untuk hook dan payoff emosional. Jangan mengandalkan `tts_text` saja untuk pengucapan. Gunakan "gua/lu" dan "saya/Pak/Bu" sesuai hubungan.
- `vo_delay_frames` awal 6–8, hook visual sudah ada frame 0; transisi cut/J-cut, tidak ada intro/logo; perubahan framing atau detail visual tiap 2–4 detik tanpa memotong reaksi penting. Overlay sederhana 2D bila bukan komponen existing, bukan 3D baru.
- Fredoka untuk headline/subtitle, Plus Jakarta Sans untuk HUD, cream/amber kontras tinta; subtitle mengikuti word timestamp, area di atas y=1480, margin kanan ≥140 px, tahan angka/bukti penting minimal 105 frame. Tanpa emoji OS di overlay. Jaga cover crop 4:5 dan zona aman lintas platform.
- Gunakan SFX/BGM original proyek yang sudah tersedia setelah cek nama file; cue deskriptif bukan nama file yang dikarang. BGM rendah, beri ruang dialog, tidak ada musik berlisensi eksternal; normalisasi audio sesuai workflow proyek.
- Jalankan `.venv/bin/python scripts/generate_audio.py --episode standalone-kerja-8-jam-hidup-habis-12-jam`, baca timing aktual, cek apakah VO muat, pendekkan jeda tak perlu sebelum menambah durasi. `npm run lint`, `npx remotion compositions`, preview frame 0–89, semua cue angka, transisi, akhir dan cover; render dengan ID komposisi aktual. Jangan pakai ID yang belum diregistrasi.
- Acceptance: hook terlihat tanpa suara pada frame 0 dan taruhan terdengar dalam 3 detik, aktor tidak tumpang tindih, overlay tidak menutup ekspresi, alur dimengerti tanpa konteks seri, payoff tuntas, tidak ada klaim hukum/keuangan universal, tanpa watermark platform.

## 5. Paket distribusi (draft, tidak menjadwalkan/publikasi)

- **Cover:** 8 JAM KERJA / 4 JAM DI JALAN, dua jam di kiri dan kanan Damar.
- **Caption IG/TikTok/FB:** Jam kerja selesai. Perjalanan pulang belum. Buat yang setiap hari berangkat sebelum matahari naik dan sampai rumah ketika sudah gelap, ini buat kalian.
- **Judul YouTube Shorts:** Kerja 8 Jam, Tapi 4 Jam Lagi Habis di Jalan
- **Pin comment:** Lu habis berapa jam di jalan tiap hari?
- **Eksperimen:** Uji drama tanpa antagonis, fokus komentar pengalaman dan share rate; tidak simpulkan durasi atau tone sebagai sebab jika sampel kecil. Catat skip 3s bila tersedia, AVD relatif durasi, shares per 1.000 views, saves dan komentar; bandingkan pada usia publikasi setara 24 jam/72 jam/7 hari, bukan hasil akhir episode lama. Tidak menjamin viral.

## 6. Riset dan batas klaim

- [KAI: Commuter Line layani 178 juta perjalanan pada semester I 2026](https://www.kai.id/publikasi/siaran-pers/commuter-line-layani-178-juta-perjalanan-mengantar-tulang-punggung-keluarga-menjemput-rezeki): konteks penggunaan angkutan komuter; jumlah perjalanan bukan jumlah individu. Empat jam waktu tempuh adalah ilustrasi rekaan, bukan rata-rata Indonesia.

Semua nama, percakapan, nilai ilustratif dan kejadian dalam naskah adalah rekaan. Sumber hanya inspirasi fenomena, bukan bukti bahwa cerita terjadi. Skor adalah penilaian editorial, bukan data prediksi performa.
