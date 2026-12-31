# PRD Standalone — Kerja 8 Jam, Hidup Habis 12 Jam

**Slug usulan:** `standalone-kerja-8-jam-hidup-habis-12-jam` | **Status:** Naskah lengkap, kandidat produksi (belum dijadwalkan/dirender)  
**Riset:** 27 Desember 2026 | **Skor konsep awal (editorial):** 45/50 (relatability/originality/emotional impact/discussion potential/production feasibility: 10/8/10/9/8)  
**Format:** Fiksi original `@kokbisa.gini`, episodik dalam dunia Ijal pasca-finale S4. Cerita tuntas satu video, bukan S5 atau adaptasi Curhat Anonim; kejadian baru menjadi canon saat dipilih dan benar-benar diproduksi.  
**Output:** 1080×1920, 9:16, 30 fps, target 72 detik (2160 frame). Timing di bawah adalah target editorial, bukan timing TTS aktual.

## 1. Creative brief

Slice of life Lole beberapa minggu setelah mulai kerja baru. Hari kerja yang wajar pun dapat melelahkan karena jarak rumah–kantor. Delapan jam di kantor (termasuk jeda) plus empat jam perjalanan sama dengan 12 jam di luar rumah. Prioritas #2; kesempatan visual kota (halte, trotoar, warung) bukan drama bos lagi.

**Hook frame 0:** `KERJA 8 JAM • 4 JAM DI JALAN`  
**Konflik:** Lole tak punya energi bertemu teman setelah jam kerja karena perjalanan dua jam sekali jalan.  
**Twist:** Ijal tidak menyuruh resign/pindah mendadak; mereka menyadari waktu dan biaya perjalanan juga bagian dari biaya hidup.  
**Ending/payoff:** Lole coba opsi rute, memilih satu malam untuk bertemu Ijal di lokasi dekat jalan pulang. Tidak memecahkan semua problem komuter.  
**DM-share trigger:** “Jam kerja kelar, hari gua belum.”

## 2. Cast dan aset

- Lole: `LoleCharacter3D`, `id-id-assistant-1`; Ijal: `IjalCharacter3D`, `voice_8mhh7inxn16e`. Lole bekerja di tempat baru sesuai finale; tidak otomatis kantor Ijal. Tidak menetapkan pasangan/keluarga baru.
- **Aset ideal (belum dibuat):** kit Neighborhood Street P0-A dengan preset gang, halte, jalan niaga, warung P0-B opsional. **Fallback existing:** `BedroomSet3D`, `OfficeExteriorStreetSet` daylight + sunset dengan framing netral dari trotoar (jangan menyiratkan fasad kantor sama), `OfficeDeskSet` untuk insert jam saja. HUD perjalanan via ikon, tidak perlu rig kereta. Jangan melihat ponsel saat berkendara.

Jaga keseluruhan desain, suara, hubungan dan perilaku canon. Gunakan `season3Quality={true}` pada cast lama yang mendukung. Tokoh baru offscreen/chat tidak perlu rig atau suara tambahan. Jangan tampilkan badge S4/SW. [Panduan Dunia Ijal dan roadmap aset](../studio/WORLD_AND_ASSET_ROADMAP.md). Set yang diusulkan tapi belum ada tidak boleh disebut siap; fallback yang tercantum tetap boleh digunakan.

## 3. Naskah produksi lengkap

Rentang scene [awal, akhir); timing editorial, sinkronkan ke VO aktual. Dialog final editorial, teks panel tidak perlu dibacakan. Tidak ada narator pembuka. 

### S1 — s1_jam (00:00–00:09 | 270f)
- **00:00–00:03** Split jam 06:00 berangkat / 08:00 tiba, Lole jalan membawa tas. Lole (VO): “Kerja delapan jam. Di jalan empat jam.” SFX alarm → ambience.
- **00:03–00:09** Insert chat Ijal: “Ngopi pulang kerja?” Lole berdiri di trotoar, balas “Bisa harusnya.”

### S2 — s2_rutinitas (00:09–00:23 | 420f)
- **00:09–00:15** Match cut sepatu, jam 08:00, kaki meja kantor. Lole (VO): “Kos jauh biar murah. Ongkosnya ya... lumayan.”
- **00:15–00:23** 16:00, laptop tutup. Cut halte/toh trotoar, jam 18:00. Lole: “Jam kerja kelar, hari gua belum.” SFX lalu lintas rendah, gerak wajar.

### S3 — s3_batal (00:23–00:38 | 450f)
- **00:23–00:29** CU chat Ijal: “Gua udah di warung. Lu di mana?” Lole mengetik: “Udah hampir kos. Sorry, capek banget.”
- **00:29–00:38** Kamar, tas ditaruh, Lole menelepon. Ijal: “Aman, Le. Besok aja.” Lole: “Rasanya gua di kos cuma numpang tidur.” Musik turun.

### S4 — s4_hitung (00:38–00:54 | 480f)
- **00:38–00:46** Panel `SEWA + ONGKOS + WAKTU`; 4 jam × 5 hari = 20 jam/minggu, ilustrasi. Ijal: “Kos lu murah. Tapi ongkos sama waktu lu juga dihitung, Le.”
- **00:46–00:54** Lole: “Belum bisa pindah sih.” Ijal: “Enggak harus. Cek rute lain dulu, sama kita ngopi deket jalur pulang lu aja.” Lole mengangguk.

### S5 — s5_ngopi (00:54–01:12 | 540f)
- **00:54–01:02** Kartu `MINGGU BERIKUTNYA`. Lole coba opsi rute, mengirim chat setelah turun, bukan di jalan saat berkendara: “Jal, gua udah sampe.”
- **01:02–01:12** Wide warung/bench jalan. Ijal: “Tumben jam segini masih punya tenaga.” Lole: “Dua puluh menit doang ya. Besok kerja.” Ijal ketawa; dua gelas kopi. Teks akhir “Waktu lu juga berharga.”

## 4. Implementasi Remotion & TTS

- Folder usulan `src/episodes/standalone-kerja-8-jam-hidup-habis-12-jam/` (buat saat ide dipilih, bukan sekarang). Ikuti pola episode multi-dialog terbaru: `script.json`, `timing.json`, `Video.tsx`, `scenes/`, data/props seperlunya, registrasi komposisi + Still di `src/Root.tsx`.
- Tiap baris dialog menjadi satu `lines[]` beat unik dengan `speaker`, `voice` eksplisit sesuai cast di atas, `style` bahasa Inggris sesuai emosi, `text` fonetik Indonesia, `pause_after_ms` 100–250 sesuai beat (boleh lebih untuk reaksi bermakna). Model `gemini-3.8-flash-lite-tts` default; `gemini-3.8-flash-tts` untuk hook dan payoff emosional. Jangan mengandalkan `tts_text` saja untuk pengucapan. Gunakan "gua/lu" dan "saya/Pak/Bu" sesuai hubungan.
- `vo_delay_frames` awal 6–8, hook visual sudah ada frame 0; transisi cut/J-cut, tidak ada intro/logo; perubahan framing atau detail visual tiap 2–4 detik tanpa memotong reaksi penting. Overlay sederhana 2D bila bukan komponen existing, bukan 3D baru.
- Fredoka untuk headline/subtitle, Plus Jakarta Sans untuk HUD, cream/amber kontras tinta; subtitle mengikuti word timestamp, area di atas y=1480, margin kanan ≥140 px, tahan angka/bukti penting minimal 105 frame. Tanpa emoji OS di overlay. Jaga cover crop 4:5 dan zona aman lintas platform.
- Gunakan SFX/BGM original proyek yang sudah tersedia setelah cek nama file; cue deskriptif bukan nama file yang dikarang. BGM rendah, beri ruang dialog, tidak ada musik berlisensi eksternal; normalisasi audio sesuai workflow proyek.
- Jalankan `.venv/bin/python scripts/generate_audio.py --episode standalone-kerja-8-jam-hidup-habis-12-jam`, baca timing aktual, cek apakah VO muat, pendekkan jeda tak perlu sebelum menambah durasi. `npm run lint`, `npx remotion compositions`, preview frame 0–89, semua cue angka, transisi, akhir dan cover; render dengan ID komposisi aktual. Jangan pakai ID yang belum diregistrasi.
- Acceptance: hook terlihat tanpa suara pada frame 0 dan taruhan terdengar dalam 3 detik, aktor tidak tumpang tindih, overlay tidak menutup ekspresi, alur dimengerti tanpa konteks seri, payoff tuntas, tidak ada klaim hukum/keuangan universal, tanpa watermark platform.

## 5. Paket distribusi (draft, tidak menjadwalkan/publikasi)

- **Cover:** KERJA 8 JAM / 4 JAM DI JALAN, Lole di trotoar dengan jam.
- **Caption IG/TikTok/FB:** Jam kerja selesai. Perjalanan pulang belum. Buat yang udah capek duluan sebelum sampai rumah.
- **Judul YouTube Shorts:** Kerja 8 Jam, Tapi 4 Jam Habis di Jalan
- **Pin comment:** Lu habis berapa jam di jalan tiap hari?
- **Eksperimen:** Pantau hook/skip 3s bila tersedia, AVD relatif durasi, shares per 1.000 views, saves dan jenis komentar, bandingkan umur publikasi 24 jam/72 jam/7 hari hanya bila tersedia; tidak menjamin viral.

## 6. Riset dan batas klaim

- [KAI: Commuter Line layani 178 juta perjalanan pada semester I 2026](https://www.kai.id/publikasi/siaran-pers/commuter-line-layani-178-juta-perjalanan-mengantar-tulang-punggung-keluarga-menjemput-rezeki): konteks penggunaan angkutan komuter; jumlah perjalanan bukan jumlah individu. Empat jam waktu tempuh adalah ilustrasi rekaan, bukan rata-rata Indonesia.

Nama, percakapan, nilai ilustratif dan kejadian adalah fiksi. Hubungan yang sudah terjadi dalam S1–S4 dipertahankan; kejadian/relasi baru masih kandidat cerita. Sumber hanya inspirasi fenomena, bukan bukti bahwa cerita terjadi. Skor adalah penilaian editorial, bukan data prediksi performa.
