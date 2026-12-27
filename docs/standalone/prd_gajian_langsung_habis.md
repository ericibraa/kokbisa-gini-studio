# PRD Standalone — Gajian, Langsung Habis

**Slug usulan:** `standalone-gajian-langsung-habis` | **Status:** Naskah lengkap, kandidat produksi (belum dijadwalkan/dirender)  
**Riset:** 27 Desember 2026 | **Skor editorial:** 43/50 (relatability/originality/emotional impact/discussion potential/production feasibility: 10/8/10/9/6)  
**Format:** Fiksi original `@kokbisa.gini`, cerita tuntas satu video, bukan episode canon S4 dan bukan adaptasi kiriman Curhat Anonim.  
**Output:** 1080×1920, 9:16, 30 fps, target 78 detik (2340 frame). Timing di bawah adalah target editorial, bukan timing TTS aktual.

## 1. Creative brief

Drama kecil generasi sandwich. Berangkat dari angka, payoff datang dari percakapan keluarga, bukan nasihat 'hemat saja'. Tokoh memiliki kebutuhan sendiri; orang tua bukan antagonis. Jangan menyiratkan semua keluarga mampu mengurangi biaya atau wajib menyisihkan angka tertentu.

**Hook frame 0:** `GAJI MASUK • SISA 150 RIBU`  
**Konflik:** Mira membagi gaji untuk rumah, kos, transport dan tagihan, lalu menunda kebutuhan pribadinya.  
**Twist:** Ibunya tidak tahu Mira menahan kebutuhan sendiri; setelah melihat bebannya, keluarga membicarakan pembagian yang lebih realistis.  
**Ending/payoff:** Mira menyisakan dana untuk kebutuhan sendiri dan keluarga sepakat mengevaluasi ulang pembagian, meski masalah ekonomi belum berakhir.  
**DM-share trigger:** “Gua seneng bisa bantu rumah. Cuma kadang gua lupa, gua juga perlu dibantu.”

## 2. Cast dan aset (strict reuse)

- Mira: `BuSintaCharacter3D`, `voice_hrda1aespbf7`; styling dan framing beda dari canon. Rekan (Dewi, offscreen): `id-id-assistant-1` dengan gaya lembut, tanpa penamaan Lole. Ibu (telepon offscreen): `id-id-podcaster-1`, style warm motherly; cek hasil TTS sebelum produksi, jangan kloning suara pribadi.
- `OfficeDeskSet`, `BedroomSet3D` (`cozy_morning`/preset malam yang benar divalidasi saat implementasi). Panel transaksi fiktif dan tabel angka; tidak tampilkan nama bank atau data pribadi. Tidak ada rig keluarga baru.

Tidak ada set/rig baru. Nama pemeran baru adalah peran fiksi/aktor reuse, bukan perubahan riwayat karakter canon. Jangan memakai badge CERITA IJAL S4 atau SPESIAL WEEKEND. Jika perlu label, cukup kecil `CERITA FIKSI` setelah hook. Jangan tampilkan logo kantor/instansi atau merek yang bisa dikenali. Ijal tetap memakai desain resmi dan suara yang sama jika dipakai; tidak diposisikan sebagai penyelamat.

## 3. Naskah produksi lengkap

Rentang scene bersifat [awal, akhir); semua dialog di sini adalah VO final editorial. Baris tanpa dialog berarti aksi/hold. Timing gerak mengikuti audio aktual, bukan memotong kalimat untuk mengejar tabel.

### S1 — s1_gajian (00:00–00:10 | 300f)
- **00:00–00:03** HUD `GAJI Rp5.000.000 → SISA Rp150.000`, bunyi notif. Mira: “Gajian. Sisa seratus lima puluh ribu.” CU senyum hilang pelan.
- **00:03–00:10** Rincian rekaan: rumah Rp2.000.000, kos Rp1.500.000, transport/makan Rp1.100.000, tagihan Rp250.000, sisa Rp150.000. Tahan minimal 4 detik; tidak ada montase terlalu cepat.

### S2 — s2_diri (00:10–00:24 | 420f)
- **00:10–00:17** Desk, Dewi (offscreen): “Mir, jadi beli sepatu kerja?” Mira (menutup tab): “Nanti aja. Yang lama masih bisa.”
- **00:17–00:24** CU layar satu gambar ikon sepatu aus, tangan kembali ke keyboard. Dewi: “Lu selalu bilang nanti, deh.” Mira (ketawa kecil): “Nunggu gajian berikutnya.” Beat.

### S3 — s3_telepon (00:24–00:40 | 480f)
- **00:24–00:32** Malam, chat keluarga “Uang sudah masuk, Nak. Makasih.” Mira: “Iya, Bu. Buat belanja dulu ya.” Ibu (telepon): “Kamu sendiri cukup?”
- **00:32–00:40** CU Mira, jawaban tertahan. Mira: “Cukup kok... sebenernya, bulan ini agak mepet, Bu.” Musik tipis berhenti saat ia jujur.

### S4 — s4_berdua (00:40–00:58 | 540f)
- **00:40–00:48** Ibu: “Kok baru bilang? Ibu kira kamu masih bisa nyisihin.” Mira: “Gua seneng bisa bantu rumah.” (VO batin, beda framing) “Cuma kadang gua lupa, gua juga perlu dibantu.”
- **00:48–00:58** Mira (kembali telepon, sopan): “Kita coba hitung bareng ya, Bu? Saya juga ada kebutuhan.” Ibu: “Iya, Nak. Kita obrolin sama adik. Jangan kamu pikul sendiri.”

### S5 — s5_anggaran (00:58–01:18 | 600f)
- **00:58–01:08** Kalender `BULAN BERIKUTNYA`, HUD “Anggaran rumah — dibicarakan bersama / kebutuhan Mira — dicatat juga”. Tidak mengarang angka hasil penghematan. Dewi: “Jadi beli sepatu?”
- **01:08–01:18** Mira melihat daftar: “Belum beli. Tapi udah gua masukin anggaran. Gua juga berhak punya kebutuhan, kan?” Dewi: “Ya iyalah.” Mira tersenyum lega. Hold layar rendah, teks akhir: “Bantu keluarga bukan berarti melupakan diri.”

## 4. Implementasi Remotion & TTS

- Folder usulan `src/episodes/standalone-gajian-langsung-habis/` (buat saat ide dipilih, bukan sekarang). Ikuti pola episode multi-dialog terbaru: `script.json`, `timing.json`, `Video.tsx`, `scenes/`, data/props seperlunya, registrasi komposisi + Still di `src/Root.tsx`.
- Tiap baris dialog menjadi satu `lines[]` beat unik dengan `speaker`, `voice` eksplisit sesuai cast di atas, `style` bahasa Inggris sesuai emosi, `text` fonetik Indonesia, `pause_after_ms` 100–250 sesuai beat (boleh lebih untuk reaksi bermakna). Model `gemini-3.8-flash-lite-tts` default; `gemini-3.8-flash-tts` untuk hook dan payoff emosional. Jangan mengandalkan `tts_text` saja untuk pengucapan. Gunakan "gua/lu" dan "saya/Pak/Bu" sesuai hubungan.
- `vo_delay_frames` awal 6–8, hook visual sudah ada frame 0; transisi cut/J-cut, tidak ada intro/logo; perubahan framing atau detail visual tiap 2–4 detik tanpa memotong reaksi penting. Overlay sederhana 2D bila bukan komponen existing, bukan 3D baru.
- Fredoka untuk headline/subtitle, Plus Jakarta Sans untuk HUD, cream/amber kontras tinta; subtitle mengikuti word timestamp, area di atas y=1480, margin kanan ≥140 px, tahan angka/bukti penting minimal 105 frame. Tanpa emoji OS di overlay. Jaga cover crop 4:5 dan zona aman lintas platform.
- Gunakan SFX/BGM original proyek yang sudah tersedia setelah cek nama file; cue deskriptif bukan nama file yang dikarang. BGM rendah, beri ruang dialog, tidak ada musik berlisensi eksternal; normalisasi audio sesuai workflow proyek.
- Jalankan `.venv/bin/python scripts/generate_audio.py --episode standalone-gajian-langsung-habis`, baca timing aktual, cek apakah VO muat, pendekkan jeda tak perlu sebelum menambah durasi. `npm run lint`, `npx remotion compositions`, preview frame 0–89, semua cue angka, transisi, akhir dan cover; render dengan ID komposisi aktual. Jangan pakai ID yang belum diregistrasi.
- Acceptance: hook terlihat tanpa suara pada frame 0 dan taruhan terdengar dalam 3 detik, aktor tidak tumpang tindih, overlay tidak menutup ekspresi, alur dimengerti tanpa konteks seri, payoff tuntas, tidak ada klaim hukum/keuangan universal, tanpa watermark platform.

## 5. Paket distribusi (draft, tidak menjadwalkan/publikasi)

- **Cover:** GAJIAN 5 JT / SISA 150 RB
- **Caption IG/TikTok/FB:** Saat gaji bukan hanya buat diri sendiri, kata 'nanti' sering jadi kebiasaan. Buat yang lagi berusaha menopang keluarga sambil bertahan, semoga kalian juga punya ruang untuk diri sendiri. Fiksi.
- **Judul YouTube Shorts:** Gajian Rp5 Juta, Kok Sisa Rp150 Ribu?
- **Pin comment:** Apa hal buat diri sendiri yang paling sering lu tunda?
- **Eksperimen:** Uji emotional payoff tanpa hukuman atau villain; baca komentar secara anonim dan hormati privasi. Catat skip 3s bila tersedia, AVD relatif durasi, shares per 1.000 views, saves dan komentar; bandingkan pada usia publikasi setara 24 jam/72 jam/7 hari, bukan hasil akhir episode lama. Tidak menjamin viral.

## 6. Riset dan batas klaim

- [Media Keuangan Kemenkeu: Generasi sandwich, 15 November 2026](https://mediakeuangan.kemenkeu.go.id/article/show/generasi-sandwich-7-cara-mengelola-keuangan-agar-masa-depan-tetap-terjaga): inspirasi fenomena beban lintas generasi. Angka rekaan, bukan kisaran gaji umum, saran finansial personal atau formula universal.

Semua nama, percakapan, nilai ilustratif dan kejadian dalam naskah adalah rekaan. Sumber hanya inspirasi fenomena, bukan bukti bahwa cerita terjadi. Skor adalah penilaian editorial, bukan data prediksi performa.
