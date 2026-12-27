# PRD Standalone — Karyawan Jadi ATM Kantor

**Slug usulan:** `standalone-karyawan-jadi-atm-kantor` | **Status:** Naskah lengkap, kandidat produksi (belum dijadwalkan/dirender)  
**Riset:** 27 Desember 2026 | **Skor editorial:** 47/50 (relatability/originality/emotional impact/discussion potential/production feasibility: 10/9/9/9/10)  
**Format:** Fiksi original `@kokbisa.gini`, cerita tuntas satu video, bukan episode canon S4 dan bukan adaptasi kiriman Curhat Anonim.  
**Output:** 1080×1920, 9:16, 30 fps, target 66 detik (1980 frame). Timing di bawah adalah target editorial, bukan timing TTS aktual.

## 1. Creative brief

Komedi getir mengenai biaya kerja yang dipindah ke rekening pribadi. Penonton langsung melihat uang yang dibutuhkan dan saldo pekerja yang tidak cukup. Bukan kisah bos jahat dihukum: atasan juga terburu-buru, akar konflik adalah proses yang tidak jelas. Prioritas produksi #1; satu kantor, empat pemain maksimal, angka sederhana.

**Hook frame 0:** `SALDO 300 RIBU • DISURUH TALANG 2 JUTA`  
**Konflik:** Ardi diminta bayar kebutuhan kantor dengan uang pribadi, sementara klaim sebelumnya belum cair dan tagihan kos jatuh tempo.  
**Twist:** Finance ternyata punya jalur uang muka, tetapi permintaan sebelumnya tidak pernah diajukan lengkap.  
**Ending/payoff:** Atasan setuju meminta uang muka kantor; Ardi bisa membayar kos dan kolega akhirnya tahu jalurnya.  
**DM-share trigger:** “Gua pegawai kantor, bukan saldo darurat kantor.”

## 2. Cast dan aset (strict reuse)

- Ardi (staf): `MasDimasCharacter3D`, `voice_n7za1a7s4hqu`; lelah tapi sopan. Joni (rekan): `LoleCharacter3D`, `id-id-assistant-1`; satir ringan. Pak Wawan (atasan): `PakHendraCharacter3D`, `voice_r2coi3z0snvd`; terburu-buru, bukan penjahat. Bu Nina (finance): `BuSintaCharacter3D`, `voice_hrda1aespbf7`; tegas dan solutif.
- `OfficeDeskSet` (`mood` normal kantor, `phoneLit=true` saat notifikasi), `MeetingRoomSet` (`preset=meeting_room`, `showResignationLetter=false`). HUD saldo, kuitansi dan formulir uang muka berupa panel 2D orisinal. Tidak tampilkan nomor rekening.

Tidak ada set/rig baru. Nama pemeran baru adalah peran fiksi/aktor reuse, bukan perubahan riwayat karakter canon. Jangan memakai badge CERITA IJAL S4 atau SPESIAL WEEKEND. Jika perlu label, cukup kecil `CERITA FIKSI` setelah hook. Jangan tampilkan logo kantor/instansi atau merek yang bisa dikenali. Ijal tetap memakai desain resmi dan suara yang sama jika dipakai; tidak diposisikan sebagai penyelamat.

## 3. Naskah produksi lengkap

Rentang scene bersifat [awal, akhir); semua dialog di sini adalah VO final editorial. Baris tanpa dialog berarti aksi/hold. Timing gerak mengikuti audio aktual, bukan memotong kalimat untuk mengejar tabel.

### S1 — s1_saldo (00:00–00:09 | 270f)
- **00:00–00:03** CU ponsel dengan saldo Rp300.000; notifikasi kerja masuk tepat frame 0. Pak Wawan (offscreen, urgent): “Ardi, talang dua juta dulu!” SFX notif pendek; freeze reaksi setengah detik.
- **00:03–00:09** Cut medium Ardi, lirik saldo. Ardi (incredulous): “Dua juta, Pak? Saldo saya tiga ratus ribu.” Pak Wawan: “Nanti di-reimburse kok.”

### S2 — s2_bukti (00:09–00:23 | 420f)
- **00:09–00:15** OTS monitor; klaim Rp450.000, status MENUNGGU (2 minggu), hold 4 detik. Ardi: “Yang empat ratus lima puluh ribu aja belum turun, Jon.”
- **00:15–00:23** Medium 2-shot. Joni: “Terus kos lu?” Ardi: “Besok jatuh tempo.” Joni melirik ponsel: “Lah, kantor punya anggaran. Kok rekening lu yang lembur?” Beat hening 0,4 detik.

### S3 — s3_jalur (00:23–00:37 | 420f)
- **00:23–00:29** Cut ruang rapat, Bukti kuitansi di meja. Ardi (respectful): “Bu, bisa pakai uang kantor aja? Saya enggak sanggup talang.”
- **00:29–00:37** CU Bu Nina, tunjuk layar sederhana `PERMINTAAN UANG MUKA`. Bu Nina: “Bisa ajukan uang muka. Tapi yang kemarin belum lengkap persetujuannya. Kita beresin juga.” SFX lembar dokumen, tidak ada buzzer komedi.

### S4 — s4_keputusan (00:37–00:52 | 450f)
- **00:37–00:43** OTS Pak Wawan baca formulir. Pak Wawan: “Oh... yang itu belum saya setujui, ya?” Ardi mengangguk.
- **00:43–00:52** Medium Pak Wawan dan Bu Nina. Pak Wawan: “Oke. Yang dua juta ajukan uang muka. Kalau klaim lama, saya cek sekarang.” Ardi: “Makasih, Pak.” Monitor: PENGAJUAN DIKIRIM, bukan uang sudah cair.

### S5 — s5_payoff (00:52–01:06 | 420f)
- **00:52–00:59** Kembali desk, Ardi bayar kos lebih dulu (saldo tidak berubah karena tugas kantor). Joni: “Tumben lu enggak minjem duit.” Ardi: “Gua pegawai kantor, bukan saldo darurat kantor.”
- **00:59–01:06** Wide dua orang; Joni mengangkat mug, Ardi senyum tipis. Notif klaim lama `DISETUJUI – MENUNGGU TRANSFER`. Hold, cut. Teks akhir: “Biaya kantor jangan diam-diam jadi beban pribadi.” Tanpa CTA suara.

## 4. Implementasi Remotion & TTS

- Folder usulan `src/episodes/standalone-karyawan-jadi-atm-kantor/` (buat saat ide dipilih, bukan sekarang). Ikuti pola episode multi-dialog terbaru: `script.json`, `timing.json`, `Video.tsx`, `scenes/`, data/props seperlunya, registrasi komposisi + Still di `src/Root.tsx`.
- Tiap baris dialog menjadi satu `lines[]` beat unik dengan `speaker`, `voice` eksplisit sesuai cast di atas, `style` bahasa Inggris sesuai emosi, `text` fonetik Indonesia, `pause_after_ms` 100–250 sesuai beat (boleh lebih untuk reaksi bermakna). Model `gemini-3.8-flash-lite-tts` default; `gemini-3.8-flash-tts` untuk hook dan payoff emosional. Jangan mengandalkan `tts_text` saja untuk pengucapan. Gunakan "gua/lu" dan "saya/Pak/Bu" sesuai hubungan.
- `vo_delay_frames` awal 6–8, hook visual sudah ada frame 0; transisi cut/J-cut, tidak ada intro/logo; perubahan framing atau detail visual tiap 2–4 detik tanpa memotong reaksi penting. Overlay sederhana 2D bila bukan komponen existing, bukan 3D baru.
- Fredoka untuk headline/subtitle, Plus Jakarta Sans untuk HUD, cream/amber kontras tinta; subtitle mengikuti word timestamp, area di atas y=1480, margin kanan ≥140 px, tahan angka/bukti penting minimal 105 frame. Tanpa emoji OS di overlay. Jaga cover crop 4:5 dan zona aman lintas platform.
- Gunakan SFX/BGM original proyek yang sudah tersedia setelah cek nama file; cue deskriptif bukan nama file yang dikarang. BGM rendah, beri ruang dialog, tidak ada musik berlisensi eksternal; normalisasi audio sesuai workflow proyek.
- Jalankan `.venv/bin/python scripts/generate_audio.py --episode standalone-karyawan-jadi-atm-kantor`, baca timing aktual, cek apakah VO muat, pendekkan jeda tak perlu sebelum menambah durasi. `npm run lint`, `npx remotion compositions`, preview frame 0–89, semua cue angka, transisi, akhir dan cover; render dengan ID komposisi aktual. Jangan pakai ID yang belum diregistrasi.
- Acceptance: hook terlihat tanpa suara pada frame 0 dan taruhan terdengar dalam 3 detik, aktor tidak tumpang tindih, overlay tidak menutup ekspresi, alur dimengerti tanpa konteks seri, payoff tuntas, tidak ada klaim hukum/keuangan universal, tanpa watermark platform.

## 5. Paket distribusi (draft, tidak menjadwalkan/publikasi)

- **Cover:** SALDO 300 RB / TALANG 2 JT; ekspresi Ardi dan ponsel.
- **Caption IG/TikTok/FB:** Gajinya karyawan, limitnya dianggap dana operasional. 😭 Pernah nombokin biaya kantor sampai uang pribadi ikut seret? Cerita ini fiksi.
- **Judul YouTube Shorts:** Saldo Rp300 Ribu, Disuruh Talang Rp2 Juta
- **Pin comment:** Paling lama reimburse lu cair berapa hari?
- **Eksperimen:** Hook angka eksplisit vs benchmark episode lain dengan taruhan konkret; catat apakah komentar membahas pengalaman reimburse, bukan sekadar menyalahkan bos. Catat skip 3s bila tersedia, AVD relatif durasi, shares per 1.000 views, saves dan komentar; bandingkan pada usia publikasi setara 24 jam/72 jam/7 hari, bukan hasil akhir episode lama. Tidak menjamin viral.

## 6. Riset dan batas klaim

- [Aduan warga Sleman, 29 Januari 2026 (tanggapan 3 Februari)](https://slemankab.go.id/aduan-warga/?id=52748): contoh pertanyaan publik soal penggantian biaya; tidak dijadikan dasar hukum universal. Proses uang muka di cerita hanya kebijakan kantor fiktif.

Semua nama, percakapan, nilai ilustratif dan kejadian dalam naskah adalah rekaan. Sumber hanya inspirasi fenomena, bukan bukti bahwa cerita terjadi. Skor adalah penilaian editorial, bukan data prediksi performa.
