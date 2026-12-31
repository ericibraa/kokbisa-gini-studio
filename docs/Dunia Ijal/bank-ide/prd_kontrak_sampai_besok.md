# PRD Standalone — Kontrak Sampai Besok, Target Sampai Tahun Depan

**Slug usulan:** `standalone-kontrak-sampai-besok` | **Status:** Naskah lengkap, kandidat produksi (belum dijadwalkan/dirender)  
**Riset:** 27 Desember 2026 | **Skor konsep awal (editorial):** 44/50 (relatability/originality/emotional impact/discussion potential/production feasibility: 9/9/9/9/8)  
**Format:** Fiksi original `@kokbisa.gini`, episodik dalam dunia Ijal pasca-finale S4. Cerita tuntas satu video, bukan S5 atau adaptasi Curhat Anonim; kejadian baru menjadi canon saat dipilih dan benar-benar diproduksi.  
**Output:** 1080×1920, 9:16, 30 fps, target 69 detik (2070 frame). Timing di bawah adalah target editorial, bukan timing TTS aktual.

## 1. Creative brief

Kandidat masa depan Raka, sesudah fase pencarian kerja pasca S4 dan setelah ia menerima pekerjaan kontrak jangka pendek di tempat lain. Beri cue waktu “BEBERAPA BULAN KEMUDIAN”, agar tidak menganggap S4 berakhir dengan ia sudah diterima. Bukan plot balas dendam atau pengulangan paklaring/ODP. Keputusan kerja baru hanya dikunci kalau ide diproduksi.

**Hook frame 0:** `KONTRAK BESOK HABIS • TARGET 12 BULAN`  
**Konflik:** Raka punya target kerja panjang tetapi kepastian kontraknya justru belum ada.  
**Twist:** Alih-alih menunggu koneksi keluarga atau memanipulasi keadaan, dia bertanya terus terang; manajer belum mendapat anggaran.  
**Ending/payoff:** Raka dapat status tertulis tidak diperpanjang, kecewa tetapi menentukan langkah selanjutnya. Ia tidak kembali memohon bantuan Pak Hendra.  
**DM-share trigger:** “Target saya sampai Desember. Kontrak saya sampai besok.”

## 2. Cast dan aset

- Raka: `RakaCharacter3D`, `voice_e48gckywmef2`; Ijal: `IjalCharacter3D`, `voice_8mhh7inxn16e` (teman, bukan manajer). Manajer baru offscreen berupa chat teks; tidak menggunakan rig/wajah/suara Pak Hendra. Status dari HR baru tertulis; Bu Sinta tidak ikut.
- `BedroomSet3D`, `OfficeDeskSet` insert meja, `MeetingRoomSet` (`preset=meeting_room`, `showResignationLetter=false`, `boardHighlight=TARGET 12 BULAN`) bila perlu wide ruangan kosong. Crop netral dan re-skin kantor baru nanti jika modular variant sudah ada. Outdoor penutup ideal P0-A/P0-B, fallback `OfficeExteriorStreetSet` bangku. Jangan tampilkan identitas kantor lama/PT Nusantara sebagai tempat Raka bekerja.

Jaga keseluruhan desain, suara, hubungan dan perilaku canon. Gunakan `season3Quality={true}` pada cast lama yang mendukung. Tokoh baru offscreen/chat tidak perlu rig atau suara tambahan. Jangan tampilkan badge S4/SW. [Panduan Dunia Ijal dan roadmap aset](../studio/WORLD_AND_ASSET_ROADMAP.md). Set yang diusulkan tapi belum ada tidak boleh disebut siap; fallback yang tercantum tetap boleh digunakan.

## 3. Naskah produksi lengkap

Rentang scene [awal, akhir); timing editorial, sinkronkan ke VO aktual. Dialog final editorial, teks panel tidak perlu dibacakan. Tidak ada narator pembuka. 

### S1 — s1_target (00:00–00:09 | 270f)
- **00:00–00:03** Split kontrak BESOK vs grafik target 12 BULAN. Raka: “Target setahun. Kontrak gua habis besok.” Teks kecil `BEBERAPA BULAN KEMUDIAN` muncul setelah hook.
- **00:03–00:09** Raka membaca chat `Tolong susun target tahun ini`, mengetik “Perpanjangannya gimana, Pak?” Jawaban `Nanti kita bahas`. Reaksi kecut.

### S2 — s2_gantung (00:09–00:23 | 420f)
- **00:09–00:15** Desk, jam bergerak, tab perencanaan. Raka: “Mau nyusun rencana setahun, hidup gua sendiri bulan depan belum jelas.”
- **00:15–00:23** Chat Ijal: “Udah nanya langsung, Rak?” Raka voice note: “Dulu gua tinggal nanya orang dalam, Jal. Sekarang ya harus ngomong sendiri.” Ijal: “Ya udah. Lu boleh minta kabar yang jelas.”

### S3 — s3_tanya (00:23–00:38 | 450f)
- **00:23–00:30** CU Raka menulis voice note formal: “Pak, saya perlu tahu. Besok kontrak saya habis. Kalau belum ada keputusan, apa yang perlu saya siapkan?”
- **00:30–00:38** Panel jawaban: `Anggaran tim belum disetujui. Jangan anggap target sebagai konfirmasi perpanjangan.` Raka menahan napas, baca 4 detik.

### S4 — s4_batas (00:38–00:54 | 480f)
- **00:38–00:45** Raka membalas (VO): “Saya ngerti, Pak. Tapi target saya sampai Desember. Kontrak saya sampai besok.”
- **00:45–00:54** Chat manajer: `Saya koordinasi HR. Besok 14.00 saya beri status tertulis.` Raka simpan jadwal, bukan menyusun rencana jangka panjang sebelum status jelas.

### S5 — s5_jelas (00:54–01:09 | 450f)
- **00:54–01:02** Esok hari, notif jam 14:00 `KONTRAK TIDAK DIPERPANJANG • HR KOORDINASI ADMINISTRASI`. Raka menutup laptop.
- **01:02–01:09** Bangku di luar/warung. Ijal: “Gimana?” Raka: “Enggak lanjut. Kecewa sih, tapi gua udah tahu harus ngapain.” Ijal mengangguk. Cut; tidak ada teaser kontrak berikutnya.

## 4. Implementasi Remotion & TTS

- Folder usulan `src/episodes/standalone-kontrak-sampai-besok/` (buat saat ide dipilih, bukan sekarang). Ikuti pola episode multi-dialog terbaru: `script.json`, `timing.json`, `Video.tsx`, `scenes/`, data/props seperlunya, registrasi komposisi + Still di `src/Root.tsx`.
- Tiap baris dialog menjadi satu `lines[]` beat unik dengan `speaker`, `voice` eksplisit sesuai cast di atas, `style` bahasa Inggris sesuai emosi, `text` fonetik Indonesia, `pause_after_ms` 100–250 sesuai beat (boleh lebih untuk reaksi bermakna). Model `gemini-3.8-flash-lite-tts` default; `gemini-3.8-flash-tts` untuk hook dan payoff emosional. Jangan mengandalkan `tts_text` saja untuk pengucapan. Gunakan "gua/lu" dan "saya/Pak/Bu" sesuai hubungan.
- `vo_delay_frames` awal 6–8, hook visual sudah ada frame 0; transisi cut/J-cut, tidak ada intro/logo; perubahan framing atau detail visual tiap 2–4 detik tanpa memotong reaksi penting. Overlay sederhana 2D bila bukan komponen existing, bukan 3D baru.
- Fredoka untuk headline/subtitle, Plus Jakarta Sans untuk HUD, cream/amber kontras tinta; subtitle mengikuti word timestamp, area di atas y=1480, margin kanan ≥140 px, tahan angka/bukti penting minimal 105 frame. Tanpa emoji OS di overlay. Jaga cover crop 4:5 dan zona aman lintas platform.
- Gunakan SFX/BGM original proyek yang sudah tersedia setelah cek nama file; cue deskriptif bukan nama file yang dikarang. BGM rendah, beri ruang dialog, tidak ada musik berlisensi eksternal; normalisasi audio sesuai workflow proyek.
- Jalankan `.venv/bin/python scripts/generate_audio.py --episode standalone-kontrak-sampai-besok`, baca timing aktual, cek apakah VO muat, pendekkan jeda tak perlu sebelum menambah durasi. `npm run lint`, `npx remotion compositions`, preview frame 0–89, semua cue angka, transisi, akhir dan cover; render dengan ID komposisi aktual. Jangan pakai ID yang belum diregistrasi.
- Acceptance: hook terlihat tanpa suara pada frame 0 dan taruhan terdengar dalam 3 detik, aktor tidak tumpang tindih, overlay tidak menutup ekspresi, alur dimengerti tanpa konteks seri, payoff tuntas, tidak ada klaim hukum/keuangan universal, tanpa watermark platform.

## 5. Paket distribusi (draft, tidak menjadwalkan/publikasi)

- **Cover:** KONTRAK BESOK HABIS / TARGET SETAHUN.
- **Caption IG/TikTok/FB:** Target perusahaan sudah disusun setahun. Kabar kontrak pekerjanya kapan?
- **Judul YouTube Shorts:** Kontrak Habis Besok, Dikasih Target Setahun
- **Pin comment:** Biasa dikasih kabar perpanjangan H-berapa?
- **Eksperimen:** Pantau hook/skip 3s bila tersedia, AVD relatif durasi, shares per 1.000 views, saves dan jenis komentar, bandingkan umur publikasi 24 jam/72 jam/7 hari hanya bila tersedia; tidak menjamin viral.

## 6. Riset dan batas klaim

- [Satu Data Kemnaker, publikasi 183](https://satudata.kemnaker.go.id/publikasi/183): konteks riset, isi lengkap belum dapat diperiksa; tidak mengutip angka atau kesimpulan.
- [JDIH Sukoharjo, 5 Oktober 2026: pekerja harian lepas dan bulanan](https://jdih.sukoharjokab.go.id/berita/bedanya-pekerja-harian-lepas-dan-pekerja-bulanan): konteks perbedaan jenis hubungan kerja/pembayaran; tidak menyamakan interval gaji dengan masa kontrak. Cerita tidak membuat klaim legal tentang PKWT.
- Satu komentar yang Eric perlihatkan saat SW02 menyinggung kontrak harian/bulanan; ini sinyal kualitatif kecil, bukan tren terukur.

Nama, percakapan, nilai ilustratif dan kejadian adalah fiksi. Hubungan yang sudah terjadi dalam S1–S4 dipertahankan; kejadian/relasi baru masih kandidat cerita. Sumber hanya inspirasi fenomena, bukan bukti bahwa cerita terjadi. Skor adalah penilaian editorial, bukan data prediksi performa.
