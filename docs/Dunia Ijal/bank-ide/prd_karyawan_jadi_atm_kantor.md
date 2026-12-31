# PRD Standalone — Karyawan Jadi ATM Kantor

**Slug usulan:** `standalone-karyawan-jadi-atm-kantor` | **Status:** Naskah lengkap, kandidat produksi (belum dijadwalkan/dirender)  
**Riset:** 27 Desember 2026 | **Skor konsep awal (editorial):** 47/50 (relatability/originality/emotional impact/discussion potential/production feasibility: 10/9/9/9/10)  
**Format:** Fiksi original `@kokbisa.gini`, episodik dalam dunia Ijal pasca-finale S4. Cerita tuntas satu video, bukan S5 atau adaptasi Curhat Anonim; kejadian baru menjadi canon saat dipilih dan benar-benar diproduksi.  
**Output:** 1080×1920, 9:16, 30 fps, target 66 detik (1980 frame). Timing di bawah adalah target editorial, bukan timing TTS aktual.

## 1. Creative brief

Komedi getir yang menguji apakah proses kantor sehat juga bisa terasa membingungkan bagi pegawai baru. Ijal di PT Nusantara tidak kembali ke kantor lama; pengalaman lama membuat dia refleks mau nombok, tapi kali ini ia bisa bertanya. Waktu beberapa minggu setelah S4, tidak bergantung pada episode lain. Prioritas #1.

**Hook frame 0:** `SALDO 300 RB • TUGAS BELANJA 2 JT`  
**Konflik:** Ijal dapat permintaan membeli kebutuhan acara Rp2 juta dan mengira harus pakai rekening sendiri, sementara kos jatuh tempo.  
**Twist:** Mas Dimas justru kaget Ijal mengira uang pribadi wajib dipakai. Ada jalur uang muka vendor di kantor fiksi ini.  
**Ending/payoff:** Ijal pakai jalur resmi dan belajar bahwa tidak semua permintaan kerja harus dipikul sendiri; Lole menyindir dengan hangat.  
**DM-share trigger:** “Gua pegawai, bukan saldo darurat kantor.”

## 2. Cast dan aset

- Ijal: `IjalCharacter3D`, `voice_8mhh7inxn16e`; Mas Dimas: `MasDimasCharacter3D`, `voice_n7za1a7s4hqu`; Lole: `LoleCharacter3D`, `id-id-assistant-1`, hadir melalui chat atau bertemu setelah jam kerja, bukan sekantor.
- Admin acara dan finance hanya panel chat generik, bukan Bu Sinta. `OfficeDeskSet` (`officeVariant=nusantara`, `phoneLit=true` saat notifikasi); `MeetingRoomSet` bila perlu. Payoff outdoor dengan `OfficeExteriorStreetSet` (`lightingPreset=sunset_orange`, `wideBench=true`). Alternatif lebih fresh setelah P0 tersedia: warung di jalan lingkungan; tidak menunggu set baru untuk produksi.

Jaga keseluruhan desain, suara, hubungan dan perilaku canon. Gunakan `season3Quality={true}` pada cast lama yang mendukung. Tokoh baru offscreen/chat tidak perlu rig atau suara tambahan. Jangan tampilkan badge S4/SW. [Panduan Dunia Ijal dan roadmap aset](../studio/WORLD_AND_ASSET_ROADMAP.md). Set yang diusulkan tapi belum ada tidak boleh disebut siap; fallback yang tercantum tetap boleh digunakan.

## 3. Naskah produksi lengkap

Rentang scene [awal, akhir); timing editorial, sinkronkan ke VO aktual. Dialog final editorial, teks panel tidak perlu dibacakan. Tidak ada narator pembuka. 

### S1 — s1_saldo (00:00–00:09 | 270f)
- **00:00–00:03** CU chat tugas `BELI PERLENGKAPAN ACARA: Rp2.000.000` di atas HUD `SALDO Rp300.000`. Ijal: “Talang dua juta? Duit gua tiga ratus ribu!” Bunyi notif.
- **00:03–00:09** Cut medium Ijal, lirik pesan kedua `Cek proses pembelian ke Mas Dimas ya`. Ijal (reflex nervous): “Waduh, besok bayar kos lagi.”

### S2 — s2_refleks (00:09–00:23 | 420f)
- **00:09–00:15** OTS, Ijal ketik ke Lole: “Pernah talang kantor sampai gajian berikutnya, kan?” Lole (voice note): “Ya iyalah, trauma masa lalu tuh.”
- **00:15–00:23** Ijal: “Mau nanya dulu aja kali ya.” Lole: “Tanya. Rekening bukan ATM kantor, Jal.” Ijal tersenyum, berdiri, cut langkah.

### S3 — s3_tanya (00:23–00:37 | 420f)
- **00:23–00:29** Medium Dimas di meja. Ijal: “Mas, saya boleh enggak talang dulu? Saldo saya enggak cukup.”
- **00:29–00:37** Dimas (confused, kind): “Loh, kenapa harus pakai uang kamu? Ajukan uang muka aja. Sini, saya tunjukin.” Panel `PERMINTAAN UANG MUKA` 4 detik.

### S4 — s4_keputusan (00:37–00:52 | 450f)
- **00:37–00:43** OTS Dimas dan Ijal cek formulir. Ijal: “Oh, jadi yang bayar tetap kantor, Mas?” Dimas: “Iya. Itu kan kebutuhan acara.”
- **00:43–00:52** HUD `PENGAJUAN DISETUJUI • DANA KANTOR` bukan klaim aturan universal. Dimas: “Kalau ada permintaan yang bikin bingung, tanya aja dulu.” Ijal: “Siap, Mas.” Reaksi lega.

### S5 — s5_payoff (00:52–01:06 | 420f)
- **00:52–00:59** Bangku/jalan selepas kerja. Lole: “Gimana, jadi nombok?” Ijal: “Enggak, Le. Gua pegawai, bukan saldo darurat kantor.”
- **00:59–01:06** Lole: “Nah. Tapi kopi gua boleh lu talang enggak?” Ijal: “Kaga!” Lole nyengir, cut pada tawa mereka. Teks akhir ringan “Biaya kantor ≠ uang pribadi.”

## 4. Implementasi Remotion & TTS

- Folder usulan `src/episodes/standalone-karyawan-jadi-atm-kantor/` (buat saat ide dipilih, bukan sekarang). Ikuti pola episode multi-dialog terbaru: `script.json`, `timing.json`, `Video.tsx`, `scenes/`, data/props seperlunya, registrasi komposisi + Still di `src/Root.tsx`.
- Tiap baris dialog menjadi satu `lines[]` beat unik dengan `speaker`, `voice` eksplisit sesuai cast di atas, `style` bahasa Inggris sesuai emosi, `text` fonetik Indonesia, `pause_after_ms` 100–250 sesuai beat (boleh lebih untuk reaksi bermakna). Model `gemini-3.8-flash-lite-tts` default; `gemini-3.8-flash-tts` untuk hook dan payoff emosional. Jangan mengandalkan `tts_text` saja untuk pengucapan. Gunakan "gua/lu" dan "saya/Pak/Bu" sesuai hubungan.
- `vo_delay_frames` awal 6–8, hook visual sudah ada frame 0; transisi cut/J-cut, tidak ada intro/logo; perubahan framing atau detail visual tiap 2–4 detik tanpa memotong reaksi penting. Overlay sederhana 2D bila bukan komponen existing, bukan 3D baru.
- Fredoka untuk headline/subtitle, Plus Jakarta Sans untuk HUD, cream/amber kontras tinta; subtitle mengikuti word timestamp, area di atas y=1480, margin kanan ≥140 px, tahan angka/bukti penting minimal 105 frame. Tanpa emoji OS di overlay. Jaga cover crop 4:5 dan zona aman lintas platform.
- Gunakan SFX/BGM original proyek yang sudah tersedia setelah cek nama file; cue deskriptif bukan nama file yang dikarang. BGM rendah, beri ruang dialog, tidak ada musik berlisensi eksternal; normalisasi audio sesuai workflow proyek.
- Jalankan `.venv/bin/python scripts/generate_audio.py --episode standalone-karyawan-jadi-atm-kantor`, baca timing aktual, cek apakah VO muat, pendekkan jeda tak perlu sebelum menambah durasi. `npm run lint`, `npx remotion compositions`, preview frame 0–89, semua cue angka, transisi, akhir dan cover; render dengan ID komposisi aktual. Jangan pakai ID yang belum diregistrasi.
- Acceptance: hook terlihat tanpa suara pada frame 0 dan taruhan terdengar dalam 3 detik, aktor tidak tumpang tindih, overlay tidak menutup ekspresi, alur dimengerti tanpa konteks seri, payoff tuntas, tidak ada klaim hukum/keuangan universal, tanpa watermark platform.

## 5. Paket distribusi (draft, tidak menjadwalkan/publikasi)

- **Cover:** SALDO 300 RB / TALANG 2 JT, Ijal + ponsel.
- **Caption IG/TikTok/FB:** Gajinya karyawan, saldo pribadi bukan anggaran kantor. Pernah refleks mau nombokin kebutuhan kerja?
- **Judul YouTube Shorts:** Saldo Rp300 Ribu, Tugas Belanja Rp2 Juta
- **Pin comment:** Paling lama reimburse lu cair berapa hari?
- **Eksperimen:** Pantau hook/skip 3s bila tersedia, AVD relatif durasi, shares per 1.000 views, saves dan jenis komentar, bandingkan umur publikasi 24 jam/72 jam/7 hari hanya bila tersedia; tidak menjamin viral.

## 6. Riset dan batas klaim

- [Aduan warga Sleman, 29 Januari 2026 (tanggapan 3 Februari)](https://slemankab.go.id/aduan-warga/?id=52748): contoh pertanyaan publik soal penggantian biaya; tidak dijadikan dasar hukum universal. Proses uang muka di cerita hanya kebijakan kantor fiktif.

Nama, percakapan, nilai ilustratif dan kejadian adalah fiksi. Hubungan yang sudah terjadi dalam S1–S4 dipertahankan; kejadian/relasi baru masih kandidat cerita. Sumber hanya inspirasi fenomena, bukan bukti bahwa cerita terjadi. Skor adalah penilaian editorial, bukan data prediksi performa.
