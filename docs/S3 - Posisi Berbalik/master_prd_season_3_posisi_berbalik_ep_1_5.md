# MASTER PRD: Mini-Series 3D Video — "Cerita Ijal • Season 3"

**Target Channel:** `@kokbisa.gini`  
**Judul Payung:** *Posisi Berbalik*  
**Cakupan:** Episode 1 s.d. Episode 5 (Finale + Post-Credit Teaser Season 4)  
**Tujuan Dokumen:** Panduan produksi *end-to-end* lengkap dengan **naskah dialog penuh**, *hook* 3-channel (mute-first), arahan kamera/lighting, kontras visual 2 kantor, easter egg sponsor, SFX cue sheet, dan paket upload 4 platform (`IG Reels`, `TikTok`, `YT Shorts`, `FB Reels`) agar Season 3 tersambung mulus dengan **Post-Credit Season 2 Ep 5** (`"Ja... Jall?"`) sekaligus bebas AI-slop.

---

## 1. Spesifikasi Teknis Global & Arsitektur
* **Resolusi & Aspect Ratio:** `1080 x 1920` (Vertikal 9:16)
* **Frame Rate:** `30 FPS`
* **Target Durasi:** `±2 menit` per episode (`3.300 – 3.900 frames`, fleksibel mengikuti durasi aktual audio TTS + jeda ekspresi/komedi). Khusus Ep 5: ditambah `2–3 detik` `EndCreditsCard` (`60–90 frames`) + `1 detik` gelap (`30 frames`) + `±25–30 detik` Post-Credit.
* **Tech Stack:** Remotion, `@remotion/three`, Gemini TTS (`src/episodes/kar-voices.json`).
* **Arsitektur Data-Driven (Wajib):**
  * Pisahkan data per episode ke `src/data/s3_ep1.ts` s.d. `src/data/s3_ep5.ts`.
  * Gunakan *preset* kamera (`CloseUp`, `Medium2Shot`, `OverTheShoulder`, `WideShot`, `SlowPushIn`) dengan **pattern interrupt tiap 2–4 detik** dan *preset* lighting lintas episode.
* **Safe Zone 9:16 (Mute-First & Anti-Terpotong UI):**
  * *(Tanpa top badge pojok kiri atas untuk tampilan Season 3 lebih bersih/sinematik.)*
  * Kinetic Captions (Subtitel kata-per-kata): di atas `y: 1480px`, margin kanan minimal `140px`.
  * **Frame 0 Wajib Berisi Aksi + Hook Text:** meskipun ada `vo_delay_frames` (`10–36f`), tampilkan gerak visual + *on-screen hook headline* sejak frame `0` agar penonton tidak *swipe away* sebelum suara masuk.
  * Teks WA/Email/Metadata kritis di `PhoneChatOverlay`, `ProposalSlideOverlay`, `TenderScoreCard`, dan `EmailOverlay`: font besar kontras tinggi (bukan teks kecil di pojok) dan ditahan minimal **`3.5–4 detik`** (`105–120 frames`) dengan *slow push-in* halus supaya penonton *sound-off* selesai membaca.
* **Aturan Register Bahasa & TTS (`scripts/generate_audio.py`):**
  * Gunakan `"gua/lu"` (bukan `"gw"`) dalam `script.json` untuk obrolan Ijal ↔ Lole/Raka; gunakan `"saya/Mas/Pak/Bu"` untuk komunikasi profesional.
  * **Penting:** `scripts/generate_audio.py` membaca **`line["text"]` secara langsung** (bukan `tts_text`). Karena itu, ejaan fonetik untuk angka/singkatan rawan salah baca wajib ditulis langsung di dalam `text` (contoh: `"kiu tiga"` untuk `Q3`, `"pe te"` untuk `PT`, `"es el a"` untuk `SLA`, `"tiga puluh delapan persen"` untuk `38%`, `"jam delapan pagi"` untuk `08.00 WIB`, `"we a"` atau `"chat"` untuk `WA`).
  * Hindari em-dash (`—`) di dalam teks dialog `script.json`; pecah dengan koma, titik, atau `...` untuk jeda napas/komedi TTS.
  * `style` ditulis deskriptif dalam Bahasa Inggris; gunakan `"gemini-3.8-flash-tts"` untuk beat emosional/cliffhanger/pelafalan sensitif (seperti `"Ja... Jall?"` atau ledakan Raka) dan `"gemini-3.8-flash-lite-tts"` sebagai baseline.
  * Tanpa emoji warna OS di komponen Remotion (pakai SVG vektor atau teks bersih).

---

## 2. Benang Merah Cerita & 4 Pondasi Realisme Season 3

1. **Jembatan Mulus S2 Ep 5 → S3 Ep 1 + Anti *Conflict of Interest*:**
   Di canon S1–S2, **Mas Dimas adalah mantan senior/team lead di kantor lama yang juga dulu cabut dari bawah Pak Hendra** (lalu menarik Ijal ke PT Nusantara), dan **Raka** masuk menggantikan kursi Mas Dimas. Di Post-Credit S2 Ep 5, keduanya belum tahu siapa perwakilan vendor yang akan hadir karena pendaftaran tender lewat **nama grup holding**. Di **Ep 1 Scene 1**, Pak Hendra kena *double shock* melihat dua alumni (Mas Dimas & Ijal) sekaligus di meja evaluasi. Di **Ep 1 Scene 2**, Ijal tetap proaktif melaporkan batas *conflict of interest* ke Mas Dimas sehingga keputusan tender 100% dipegang **Mas Dimas + Tim Pengadaan**.
2. **Rantai Logika *Twist 2* (Audit Internal & Panggilan Direksi Pusat):**
   * **Ep 1:** Di layar presentasi PT Lama terbaca tekanan target kuartalan (`Q3/Q4`) dan metadata file lama.
   * **Ep 2:** Pak Hendra nekat WA malam minta bocoran kriteria tender; Mas Dimas mencatatnya resmi untuk berita acara tender.
   * **Ep 3:** Lole menyebut **dua staf lain di tim kita** (satu divisi di bawah Pak Hendra) ikut mengajukan resign setelah Ijal pergi — total 3 staf berturut-turut, membuat pusat mulai menyoroti *turnover*.
   * **Ep 5 Sc 1:** Mas Dimas menyatakan secara resmi bahwa **catatan ketidaksesuaian data proposal dikirim ke manajemen perusahaan Pak Hendra** sebagai dasar penolakan.
   * **Ep 5 Post-Credit (`1 MINGGU KEMUDIAN • MALAM HARI`):** Email panggilan **Direksi Pusat & Audit Internal** masuk ke laptop Pak Hendra di `boss_office` — seluruh potongan bukti (kalah tender + 3 resign di tim yang sama + surat catatan manipulasi data dari PT Nusantara) menyambung 100% logis.
3. **Arc Raka yang Manusiawi (Bertahap, Bukan Mendadak Pahlawan):**
   * **Ep 1:** Masih canggung dan takut sama Pak Hendra.
   * **Ep 3:** Tertekan karena tidak ada Ijal lagi untuk jadi tameng; berani jujur diam-diam lewat WA ke Ijal.
   * **Ep 4:** Meledak jujur di depan klien murni karena harga diri & muak terus dikambinghitamkan saat Pak Hendra menyalahkannya di forum resmi.
   * **Ep 5:** Menerima konsekuensi dengan dewasa dan mendapat respek profesional sewajarnya.
4. **Kontras Visual 2 Dunia (Terbaca dalam `0.5 Detik`):**
   Penonton (*termasuk muted*) wajib langsung merasakan perbedaan **PT Nusantara** (lega, sehat, hangat, transparan) vs **Kantor Lama** (pengap, kaku, dingin, penuh tekanan) tanpa perlu membaca label.

---

## 3. Kebutuhan Aset 3D, Upgrade `season3Quality` & Strategi Reuse

### A. Karakter 3D (*100% Reuse + Opt-in `season3Quality={true}`*)
Semua 7 karakter di `src/shared/three/IjalCharacter3D.tsx` & `src/shared/three/OfficeCharacters3D.tsx` sudah mendukung flag **`season3Quality={true}`** (mulut & alis menempel kurva wajah dari samping 90°, lengan silinder meruncing tanpa garis lipatan, torso *barrel* lurus menyatu dengan kapsul pinggul & celana, tangan 4 jari membulat, kedip kelopak lembut, `loafer` vs `sneaker`, `ribbedCuff` khusus sweater Ijal vs cuff polos kemeja/blazer).

| Karakter | Voice ID (`kar-voices.json`) | Peran & Perkembangan di Season 3 |
| :--- | :--- | :--- |
| **Ijal** | `voice_8mhh7inxn16e` | Analis di **PT Nusantara**. Tetap sopan, kalem, sempat *culture shock* di kantor sehat (Ep 2), profesional saat berhadapan dengan mantan bos. |
| **Mas Dimas** | `voice_n7za1a7s4hqu` | Team Lead di **PT Nusantara**. Tegas soal integritas, mencatat pelanggaran ke berita acara, suportif tanpa drama. |
| **Pak Hendra** | `voice_r2coi3z0snvd` | Makin panik & defensif di bawah tekanan target direksi; mencoba cari bocoran, lalu refleks melempar kesalahan ke Raka. |
| **Raka** | `voice_e48gckywmef2` | Tertekan tanpa Ijal sebagai tameng; akhirnya berani menolak jadi kambing hitam di Ep 4. |
| **Lole** | `id-id-assistant-1` | Masih di kantor lama, ketiban beban sisa Ijal; humor kering yang *DM-send worthy* dan pelan-pelan berani ambil sikap. |
| **Narator** | `id-id-podcaster-1` | Hangat, sedikit jenaka/reflektif; hanya aktif di **Ep 2 (pembuka singkat)** dan **Ep 5 (penutup)** — tidak pernah mengulang gambar di layar. |

### B. 3D Environment Sets (*Sudah Siap Kontras 2 Kantor*)
1. **`MeetingRoomSet` (`preset="modern_bright"`, `season3Quality={true}`):** Ruang meeting **PT Nusantara** — dinding aksen kisi kayu oak vertikal di atas felt charcoal hangat, *linear pendant light*, meja oak bertekstur *wood grain*, pintu kaca + lorong terang, tanaman *clay* membulat (Ep 1, Ep 4, Ep 5 Sc 1).
2. **`MeetingRoomSet` (`preset="boss_office"`, `season3Quality={true}`, `nightMode={true}`):** Ruangan **Pak Hendra** di kantor lama — meja & credenza walnut gelap, tirai *venetian blinds*, plakat **`LOYALITAS & TARGET`**, *moonlight fill* biru dingin + *desk lamp pool* hangat agar tetap terbaca di layar OLED HP (Ep 2 Sc 2, Ep 5 Post-Credit).
3. **`OfficeDeskSet` (`officeVariant="nusantara"`):** Meja kerja *open-space* **PT Nusantara** — DNA kisi kayu oak yang sama, jendela panoramik lebar, partisi rendah *sage-teal*, meja bersih + mug keramik + tanaman meja mini (Ep 2 Sc 1 `sunset_orange`, Ep 5 Sc 2 `morning_bright`).
4. **`OfficeDeskSet` (`officeVariant="legacy"`):** Kubikel tinggi **Kantor Lama** — penuh map & sticky notes, lampu lembur dingin (Ep 3 Sc 1 `night_overtime`).
5. **`BedroomSet` (`cozy_evening_dim`):** Kamar Ijal untuk adegan WA malam (Ep 2 Sc 3, Ep 3 Sc 2–3). *Catatan teknis:* turunkan **`phoneGlowScale`** agar wajah hangat Ijal tidak *over-exposed*.
6. **`OfficeExteriorStreetSet` (`sunset_orange`):** Area luar gedung sore hari untuk penutup santai Ijal & Lole (Ep 5 Sc 3).

### C. Easter Egg Sponsor (`BELUM DI-SPONSOR`)
* Pasang teks halus **`BELUM DI-SPONSOR`** (dengan `?` kecil ala `@kokbisa.gini`, kontras bersih, lewat `CanvasTexture` *ready-to-swap* di sleeve cokelat gelas kopi) khusus pada **gelas kopi Lole** di **Ep 3 Sc 1–2** dan **Ep 5 Sc 3** (serta opsional meja Ijal di Ep 2 Sc 1).
* **Sengaja TIDAK ditonjolkan** di **Ep 4** (puncak konflik) dan **Ep 5 Post-Credit** (email Audit Direksi) agar tensi drama tetap utuh.

### D. Komponen UI Overlay (*Reuse* + 3 Overlay 2D Ringan)
* **Reuse:** `SeriesBadge` (`CERITA IJAL • S3`), `PhoneChatOverlay` (WA Dark Mode), `TimeSkipCard`, `ClockHUD` (`17:00` di Ep 2 sebagai *callback* ke `17:55` di S2 Ep 3), `CliffhangerEndCard` (`BERSAMBUNG...`), `EndCreditsCard` (`2–3 detik`).
* **Overlay 2D Baru (Low-Cost, Gaya Seragam `ExcelErrorOverlay`):**
  1. `ProposalSlideOverlay`: Insert layar presentasi PT Lama (`PT LAMA — VENDOR PROPOSAL`) dengan **highlight callout zoom besar (`≥28–32px`)** pada baris metadata: **`Author: Ijal | Q3_Master_FINAL_v2 • Updated: 2 Bln Lalu`**.
  2. `TenderScoreCard`: Ringkasan evaluasi objektif `TIM PENGADAAN` di Ep 5 (`INTEGRITAS DATA: GAGAL | VERIFIKASI SLA: TIDAK TERPENUHI | CATATAN KOMUNIKASI: PELANGGARAN | KEPUTUSAN: DITOLAK`).
  3. `EmailOverlay`: Layar email masuk resmi di Post-Credit Ep 5 (**Pengirim:** `Direksi Pusat — Audit Internal`, **Subjek:** `Panggilan Evaluasi Kinerja & Turnover Divisi`).

---

## 4. Panduan Pola VO Narator (`85% Dialog / 15% VO`)
* **Ep 1:** **0% VO** (langsung sambung `"Ja... Jall?"` biar efek kejutnya utuh).
* **Ep 2:** **VO Pembuka Singkat** (refleksi humor *culture shock* di kantor sehat).
* **Ep 3:** **0% VO** (fokus tekanan & kejujuran).
* **Ep 4:** **0% VO** (100% ketegangan ruang meeting).
* **Ep 5:** **VO Penutup Hangat** (sebelum `EndCreditsCard` `2–3s` + Post-Credit dingin tanpa VO).

---

## 5. Breakdown Produksi & Naskah Dialog Penuh (Ep 1 – Ep 5)

---

### EPISODE 1 — "JA... JALL?" (`SALAH MEJA, PAK`)
* **File Data:** `src/data/s3_ep1.ts` | **Estimasi Durasi:** `~115–125 detik` (`~3.450–3.750 frames`) | **VO:** Tidak ada
* **On-Screen Hook Frame 0 (Mute-First):** `MANTAN BOS DATANG SEBAGAI VENDOR?`
* **3 Varian Hook Pembuka (`hook-writer`):**
  1. **Direct Shock Continuation *(Rekomendasi — Dipakai)*:** Frame `0` langsung *replay* `CloseUp` wajah Raka `"Ja... Jall?"` dari akhir S2 Ep 5 + teks atas `MANTAN BOS DATANG SEBAGAI VENDOR?` + `sfx_bass_drop` ringan. *(Alasan: nyambung 0 detik dari finale S2 dan langsung membuka curiosity gap bagi penonton baru.)*
  2. *Visual Proof Hook:* Tight shot layar `PROJECT PROPOSAL` menampilkan `VENDOR: PT LAMA` sebelum pintu terbuka.
  3. *Stakes Line Hook:* Pak Hendra tertawa kaku: *"Lho, ternyata kamu pindah ke sini toh, Jal..."*

#### Scene 1 — Ruang Meeting PT Nusantara (`MeetingRoomSet`, `modern_bright`, `season3Quality` | `~1.350 frames`)
* *Visual:* Melanjutkan *persis* 0 detik dari S2 Ep 5. Pintu kaca masih setengah terbuka. Raka terpaku memegang tas laptop. Pak Hendra berhenti tersenyum setengah detik, lalu memasang senyum sopan penuh gengsi.
* **RAKA *(pelan, masih kaget)*:** *"Ja... Jall?"*
* **MAS DIMAS *(santai, penuh arti)*:** *"Oh, Pak Hendra. Lama nggak ketemu ya. Kenalin juga, sekarang Ijal satu tim sama saya. Silakan duduk, Pak Hendra, Mas Raka."*
* *Visual:* Pak Hendra & Raka berdiri di sisi kanan meja (`Vendor 2-Shot`). Pak Hendra melirik layar `PT NUSANTARA`, lalu menatap Mas Dimas & Ijal dengan senyum kaku.
* **PAK HENDRA:** *"Dimas... Jal... wah, dunia sempit banget ya. Nggak nyangka ketemu alumni di meja evaluasi. Hati-hati loh, Jal, baru dua minggu di sini, jangan sampai kewalahan."*
* **IJAL *(tenang, profesional)*:** *"Alhamdulillah aman, Pak. Mas Dimas, saya izin koordinasi sebentar di luar ya, biar nanti sesinya enak."* *(Jembatan organik ke batas COI Scene 2 — konsisten dengan canon S1–S2.)*
* **PAK HENDRA *(terkekeh kaku, lalu menepuk pundak Raka)*:** *"Oh, silakan. Kami sudah siapkan proposal paling rapi buat PT Nusantara. Raka, buka materinya. Ini penting banget buat nutup target kuartal kita."* *(Foreshadowing #1: tekanan target).*
* *Visual:* Raka mengangguk gugup, membuka laptop (`sfx_keyboard_click`).

#### Scene 2 — Lapor Jujur *Conflict of Interest* (`MeetingRoomSet` luar pintu / sudut koridor `modern_bright` | `~1.050 frames`)
* *Transisi:* `TimeSkipCard` singkat **`10 MENIT KEMUDIAN`** *(sebelum presentasi dimulai)*.
* *Visual:* Ijal berbicara berdua dengan Mas Dimas (`Medium2Shot` -> `OverTheShoulder`).
* **IJAL:** *"Mas, saya nggak nyangka yang masuk ternyata Pak Hendra. Biar nggak ada konflik kepentingan, penilaian hari ini Mas Dimas sama tim pengadaan aja ya yang pegang penuh."*
* **MAS DIMAS *(paham & sedikit tersenyum tahu tabiat bos lama)*:** *"Bagus kamu ingetin, Jal. Saya juga baru ngeh pas lihat Pak Hendra di pintu. Soalnya tender yang daftar kemarin pakai nama grup holdingnya."*
* **IJAL:** *"Iya, Mas. Saya cukup bantu catatan fakta teknis aja kalau nanti dibutuhin."*
* **MAS DIMAS *(mengangguk respek)*:** *"Setuju, bersih ya. Keputusan akhir tetap bareng tim pengadaan."* *(Melirik catatan kecil)* *"Tapi jujur, Jal... pas lihat sekilas halaman depan file mereka tadi, kayak ada yang ganjil."*

#### Scene 3 — Kembali ke Ruang Meeting & Cliffhanger (`MeetingRoomSet`, `modern_bright`, `season3Quality` | `~1.050 frames`)
* *Visual:* Kembali ke dalam ruangan. Layar besar menampilkan `ProposalSlideOverlay`: **`PT LAMA — PROJECT PROPOSAL`**. Pak Hendra berdiri percaya diri.
* **PAK HENDRA:** *"Jadi ini gambaran efisiensi operasional kami tahun ini, Mas Dimas. Datanya sudah kami pastikan solid."*
* *Visual (`SlowPushIn` ke `ProposalSlideOverlay`, tahan **`4 detik`**):* Kotak sorot kuning/merah memperbesar baris metadata hingga **`≥28–32px`**: **`Author: Ijal | Q3_Master_FINAL_v2 • Updated: 2 Bln Lalu`**, plus satu grafik Q3 masih memakai angka lama.
* *Reaction Shot (`CloseUp` Mas Dimas -> `CloseUp` Ijal):* Alis Mas Dimas berkerut pelan, melirik Ijal. Ijal menahan ekspresi datar-serius (tidak senyum lebar, tetap profesional di depan klien).
* **Ending Cliffhanger Ep 1 (`~270 frames`):**
  * **MAS DIMAS *(tenang, tajam)*:** *"Pak Hendra, maaf potong sebentar. Ini data kuartal tiganya kok persis sama kayak template kantor lama... dan di pojok bawah masih ada nama staf saya?"*
  * *Eksekusi Cut:* BGM *hard cut* -> `sfx_bass_drop` -> *close-up* Pak Hendra pucat kaku -> layar hitam **`BERSAMBUNG...` (1.5 detik / 45f)**.

* **SFX Cue Sheet Ep 1:** `sfx_room_tension` -> `sfx_chair_slide` -> `sfx_keyboard_click` -> `sfx_ui_pop` (`10 MENIT KEMUDIAN`) -> `sfx_footsteps_calm` -> `sfx_ui_pop` (`ProposalSlideOverlay`) -> `sfx_bass_drop` pada *hard cut* **`BERSAMBUNG...`**.

---

### EPISODE 2 — "CULTURE SHOCK & WA MALAM"
* **File Data:** `src/data/s3_ep2.ts` | **Estimasi Durasi:** `~115–125 detik` (`~3.450–3.750 frames`) | **VO:** Pembuka singkat Scene 1
* **On-Screen Hook Frame 0 (Mute-First):** `JAM 17:00... KOK MALAH BINGUNG?`
* **3 Varian Hook Pembuka (`hook-writer`):**
  1. **Callback Time Pressure *(Rekomendasi — Dipakai)*:** Tight shot `ClockHUD` **`17:00`** + teks `JAM 17:00... KOK MALAH BINGUNG?` -> cut ke tangan Ijal ragu menekan *Shut Down*. *(Alasan: memicu nostalgia langsung ke `17:55` di S2 Ep 3 sekaligus memancing DM sends "kantor sehat vibes".)*
  2. *Contrast Line Hook:* *"Pindah dari kantor toksik itu anehnya di sini: jam lima nggak deg-degan."*
  3. *Notification Tease Hook:* Tampilan kilat WA Pak Hendra *"kriteria penilaian apa aja ya..."* sebelum kembali ke sore jam `17:00`.

#### Scene 1 — Kantor PT Nusantara, Sore (`OfficeDeskSet`, `officeVariant="nusantara"`, `sunset_orange`, `ClockHUD`: `17:00` | `~1.450 frames`)
* *Visual:* Cahaya senja hangat masuk lewat jendela panoramik lebar. Ijal masih duduk rapi di meja oak bersih, kursor ragu-ragu di tombol *Shut Down*.
* **NARATOR (V.O. — hangat, jenaka):** *"Pindah dari kantor lama itu lucunya di sini. Ternyata kerja normal nggak harus bikin deg-degan."*
* *Visual:* Mas Dimas lewat santai membawa ransel (`sfx_footsteps_calm`).
* **MAS DIMAS:** *"Eh Jal, belum pulang? Udah jam lima lewat tuh."*
* **IJAL *(kaget refleks, langsung tegak)*:** *"Eh, iya Mas! Bentar, saya lagi rapihin rekap besok. Kalau Mas Dimas perlu revisi malam ini, saya siap standby kok."*
* **MAS DIMAS *(tertawa kecil bingung)*:** *"Ngapain standby? Besok pagi kan masih ada waktu. Tutup aja, istirahat."*
* **IJAL *(melongo ragu)*:** *"Oh... beneran aman nih, Mas?"*
* **MAS DIMAS:** *"Aman. Oh iya, catatan teknis yang kamu kirim tadi rapi banget. Makasih ya."* *(Melangkah keluar sambil melambai santai).*
* *Visual:* Ijal terdiam sebentar menatap pintu, lalu menghela napas geli sendiri.
* **IJAL *(bergumam pelan)*:** *"Dipuji nggak pake kata 'tapi'... kok malah kerasa aneh ya."* *(Tersenyum lega sambil menutup laptop).*

#### Scene 2 — Ruangan Pak Hendra, Malam (`MeetingRoomSet`, `boss_office`, `season3Quality`, `nightMode` | `~850 frames`)
* *Transisi:* `TimeSkipCard` **`MALAM HARI • 20:15`**.
* *Visual:* Kontras keras ke ruangan walnut gelap dingin, *venetian blinds* tertutup, lampu meja hangat menyorot Pak Hendra. Di layar laptop terbaca merah: **`TARGET KUARTAL: KRITIS`** *(Foreshadowing #2)*. Dia mengambil HP dengan gelisah.
* **PAK HENDRA *(bergumam sambil mengetik)*:** *"Gara-gara si Raka teledor pakai file lama... kalau tender ini lepas, habis saya sama direksi."*

#### Scene 3 — Kamar Ijal & Cliffhanger (`BedroomSet`, `cozy_evening_dim`, turunkan `phoneGlowScale` | `~1.300 frames`)
* *Visual:* Ijal santai di kamar, HP bergetar (`sfx_phone_vibrate` + `sfx_wa_ting`). `PhoneChatOverlay` muncul (tahan **`4 detik`**):
  * **PAK HENDRA (WA → IJAL):** *"Malam Jal, maaf ganggu. Tadi cuma salah kirim file lama kok. Ngomong-ngomong, buat revisi besok, kriteria penilaian apa aja ya yang paling dilihat tim Mas Dimas? Biar silaturahmi kita tetap jalan baik."*
* *Visual:* Senyum santai Ijal menghilang, alisnya naik sedikit. Ia menggeleng pelan dan mengetik tenang (`sfx_wa_outgoing`):
  * **IJAL (WA → PAK HENDRA):** *"Malam Pak. Soal kriteria penilaian sudah tertulis lengkap di dokumen undangan tender ya, Pak. Untuk menjaga keadilan semua peserta, saya nggak bisa kasih info tambahan di luar forum."*
* *Visual:* Ijal langsung menekan tombol *screenshot* (`sfx_camera_shutter` halus) dan membuka ruang chat **`Mas Dimas`**.
* **Ending Cliffhanger Ep 2 (`~270 frames`):**
  * *Visual (`PhoneChatOverlay`, tahan **`4 detik`**):*
  * **IJAL (CHAT → MAS DIMAS):** *"Mas, izin forward. Malam ini vendor PT Lama WA pribadi tanya kriteria tender. Sudah saya tolak sesuai aturan."*
  * *Balasan cepat muncul (`sfx_wa_ting`, **audio drop**):*
  * **MAS DIMAS:** *"Oke, Jal. Simpan screenshot-nya. Besok kita catat resmi di berita acara tender."*
  * *Eksekusi Cut:* `sfx_bass_drop` -> *close-up* wajah Ijal mengangguk tegas-serius -> layar hitam **`BERSAMBUNG...`**.

* **SFX Cue Sheet Ep 2:** `sfx_clock_tick` (`17:00`) -> `bgm_morning_optimistic` -> `sfx_ui_pop` (`MALAM HARI • 20:15`) -> `sfx_room_tension` -> `sfx_phone_vibrate` + `sfx_wa_ting` -> `sfx_wa_outgoing` -> `sfx_camera_shutter` -> `sfx_wa_ting` -> `sfx_bass_drop` pada *hard cut* **`BERSAMBUNG...`**.

---

### EPISODE 3 — "GILIRAN LOLE & PENGAKUAN RAKA"
* **File Data:** `src/data/s3_ep3.ts` | **Estimasi Durasi:** `~115–130 detik` (`~3.450–3.900 frames`) | **VO:** Tidak ada
* **On-Screen Hook Frame 0 (Mute-First):** `IJAL PERGI, SIAPA JADI TAMENG?`
* **Easter Egg:** Gelas kopi Lole ber-sleeve **`BELUM DI-SPONSOR`** (Sc 1 & Sc 2).
* **3 Varian Hook Pembuka (`hook-writer`):**
  1. **Stakes / Aftermath Hook *(Rekomendasi — Dipakai)*:** Kubikel gelap lembur + tumpukan map di meja Lole + teks `IJAL PERGI, SIAPA JADI TAMENG?` tepat saat Pak Hendra menunjuk berkas. *(Alasan: langsung mengaitkan konsekuensi kepergian Ijal dan sangat DM-shareable.)*
  2. *Quote Hook:* Mulai langsung dari celetukan Lole *"Keluarga, tapi bagian cuci piring doang."*
  3. *Notification Hook:* Flash chat Raka *"Besok kalau ketahuan, pasti gua lagi yang kena"* lalu rewind `1 JAM SEBELUMNYA`.

#### Scene 1 — Kantor Lama, Lembur (`OfficeDeskSet`, `officeVariant="legacy"`, `night_overtime` | `~1.350 frames`)
* *Visual:* Kontras keras ke kubikel tinggi gelap dingin. Tumpukan map & 3 cangkir kopi (`BELUM DI-SPONSOR` di gelas Lole). Pak Hendra menunjuk berkas di meja Lole dengan nada tinggi tapi tertahan.
* **PAK HENDRA:** *"Le, revisi proposal buat PT Nusantara harus beres malam ini. Besok pagi kita presentasi ulang."*
* **LOLE *(lelah, tetap sopan)*:** *"Pak, ini aslinya bukan bagian kerjaan saya. Data dari divisi lain juga belum dikirim."*
* **PAK HENDRA:** *"Ya jangan alasan terus. Raka juga lagi beresin angkanya. Kalau tender ini gagal, satu divisi kena evaluasi semua."* *(Pak Hendra berbalik masuk ruangan & menutup pintu pelan tapi tegas).*
* *Visual:* Raka menghela napas berat di meja sebelah, memegang pelipisnya.
* **LOLE *(pelan, sinis ke Raka)*:** *"Lihat kan, Rak? Sekarang giliran gua yang jadi Ijal dulu."*
* **LOLE *(ketawa kering, melirik tumpukan map)*:** *"Dulu katanya kita keluarga. Pas lembur dadakan begini baru kerasa... keluarga, tapi bagian cuci piring doang."* *(Momen DM-Send utama!)*
* **RAKA *(lirih, tidak membela diri)*:** *"Sori, Le. Gua juga baru kerasa sekarang. Pas Ijal nggak ada, ternyata gua nggak bisa nutup semua lubang sendiri."*

#### Scene 2 — Lole Curhat ke Ijal (`OfficeDeskSet` `legacy` ↔ `BedroomSet` `cozy_evening_dim` | `~1.150 frames`)
* *Transisi:* `TimeSkipCard` **`22:10 • DI LUAR KANTOR`**.
* *Visual:* Lole duduk lemas memegang gelas kopi **`BELUM DI-SPONSOR`**, menelpon Ijal; kamera potong bolak-balik ke kamar Ijal (`phoneGlowScale` redup hangat).
* **LOLE:** *"Jal... gua kayaknya udah mentok banget."*
* **IJAL:** *"Kenapa, Le? Masih disuruh lembur lagi?"*
* **LOLE:** *"Parah. Proposal tender besok dilempar ke gua sama Raka. Mana dua anak di tim kita juga udah ngajuin resign minggu ini... orang pusat mulai nanya kenapa banyak yang keluar."* *(Foreshadowing #3 — tepat 3 staf di bawah Pak Hendra!)*
* **IJAL *(tenang, empatik)*:** *"Lu inget nggak obrolan kita di parkiran dulu?"*
* **LOLE *(ketawa tipis pasrah)*:** *"Inget. Gua terlalu lama takut keluar."*
* **IJAL:** *"Nggak usah buru-buru resign besok pagi kalau belum siap, Le. Tapi mulai sekarang, catat semua kerjaan tambahan lu. Berhenti nunggu kantor itu berubah sendiri."*
* **LOLE:** *"Iya, Jal. Besok gua mulai rapihin portofolio deh. Makasih ya udah dengerin."*

#### Scene 3 — Cliffhanger: Chat dari Raka (`BedroomSet`, `cozy_evening_dim` | `~900 frames`)
* *Visual:* Setelah telpon ditutup, HP Ijal menyala lagi (`sfx_phone_vibrate` + `sfx_wa_ting`). Nama pengirim: **`Raka`**.
* *Tahan `PhoneChatOverlay` (**`4 detik`**, `SlowPushIn`):*
  * **RAKA:** *"Jal, tenang, gua nggak minta dibantuin."*
  * **RAKA:** *"Angka efisiensi di slide besok aslinya belum tercapai. Pak Hendra tetap maksa dipasang."*
* *Reaction Shot:* Mata Ijal melebar pelan.
* **Ending Cliffhanger Ep 3 (`~270 frames`):**
  * **RAKA *(pesan terakhir, **audio drop**):*** *"Besok kalau ketahuan, pasti gua lagi yang kena."*
  * *Eksekusi Cut:* `sfx_bass_drop` -> *close-up* wajah Ijal menegang memikirkan rapat besok -> layar hitam **`BERSAMBUNG...`**.

* **SFX Cue Sheet Ep 3:** `sfx_room_tension` + `sfx_keyboard_panic` -> `sfx_door_shut` -> `sfx_ui_pop` (`22:10`) -> `sfx_phone_ring` -> `sfx_phone_vibrate` + `sfx_wa_ting` (x3) -> `sfx_bass_drop` pada *hard cut* **`BERSAMBUNG...`**.

---

### EPISODE 4 — "HARI PENENTUAN TENDER" *(Puncak Konflik)*
* **File Data:** `src/data/s3_ep4.ts` | **Estimasi Durasi:** `~120–135 detik` (`~3.600–4.050 frames`) | **VO:** Tidak ada
* **On-Screen Hook Frame 0 (Mute-First):** `3 PERTANYAAN PENENTU TENDER`
* **Easter Egg:** *Tidak dipasang di episode ini* (tensi drama penuh).
* **3 Varian Hook Pembuka (`hook-writer`):**
  1. **Tension Stakes Visual *(Rekomendasi — Dipakai)*:** `SlowPushIn` ke slide `EFISIENSI: +38%` + teks `3 PERTANYAAN PENENTU TENDER` -> cut ke tangan Raka meremas pulpen. *(Alasan: langsung mengunci struktur 1-2-3 yang menahan penonton sampai akhir.)*
  2. *Outburst Tease:* 1 detik kilas suara Raka *"Kali ini saya nggak bisa diem aja"* -> *rewind* `"FINAL REVIEW"`.
  3. *Contrast Hook:* Pak Hendra senyum penuh percaya diri di depan angka `+38%` sementara Raka menunduk pucat.

#### Scene 1 — Pembukaan Meeting Final (`MeetingRoomSet`, `modern_bright`, `season3Quality` | `~1.050 frames`)
* *Visual:* Pak Hendra berdiri di depan `ProposalSlideOverlay` (`EFISIENSI: +38%`). Raka duduk di sampingnya, meremas pulpen.
* **PAK HENDRA *(percaya diri penuh)*:** *"Setelah kami revisi semalam, kami jamin SLA operasional kami stabil di angka sembilan puluh sembilan persen. Efisiensinya naik hampir empat puluh persen dari tahun lalu."*
* **MAS DIMAS *(santai tapi tajam)*:** *"Menarik, Pak. Sebelum tim pengadaan ambil keputusan, ada tiga hal yang perlu dikonfirmasi biar datanya klir ya."*
* **PAK HENDRA *(senyum tipis mulai kaku)*:** *"Oh, silakan."*

#### Scene 2 — Tiga Pertanyaan Terukur Tanpa Emosi (`MeetingRoomSet`, `modern_bright`, `season3Quality` | `~1.650 frames`)
* *Catatan Kamera:* Potong cepat bergantian (`CloseUp` Ijal ↔ Pak Hendra ↔ Raka ↔ `OverTheShoulder` Mas Dimas) setiap 2–3 detik.
* **IJAL *(nada datar profesional, melihat catatan)*:** *"Pertama, Pak. Angka efisiensi naik tiga puluh delapan persen ini dihitung dari periode mana?"*
* **PAK HENDRA:** *"Ya... rata-rata kinerja tim tahun ini."*
* **IJAL:** *"Kedua, di dokumen tertulis dukungan teknis tersedia dua puluh empat jam penuh. Saat ini ada berapa personel aktif yang pegang sistemnya?"*
* **PAK HENDRA *(mulai melirik gelisah)*:** *"Cukup kok, tim kami sudah siap semua."*
* **MAS DIMAS *(menyambung tenang, menunjukkan catatan berita acara)*:** *"Ketiga, Pak. Karena tadi malam ada catatan komunikasi pribadi di luar forum, tim pengadaan butuh bukti log aktual bulan terakhir. Boleh dibuka lampirannya, Mas Raka?"* *(Callback langsung ke janji Mas Dimas di akhir Ep 2!)*
* *Visual:* Rahang Pak Hendra mengeras. Raka menatap layar laptop, lalu menatap Pak Hendra dengan napas berat.

#### Scene 3 — Lempar Salah & Cliffhanger (`MeetingRoomSet`, `modern_bright`, `season3Quality` | `~950 frames`)
* *Visual:* Pak Hendra menoleh cepat ke Raka dengan suara meninggi menahan panik.
* **PAK HENDRA:** *"Raka, lampiran data yang saya minta semalam mana? Kenapa di sini cuma angka ringkasan? Masa file sepenting ini masih aja berantakan?!"*
* *Reaction Shot:* Mas Dimas & Ijal terdiam dingin melihat cara Pak Hendra menyalahkan timnya di depan klien.
* **PAK HENDRA *(berusaha tersenyum paksa ke Mas Dimas)*:** *"Mohon maaf, Mas Dimas. Ini staf saya kurang teliti waktu menyusun angka revisinya semalam."*
* *Visual (`CloseUp` Raka):* Flash singkat `0.5 detik` bayangan chat Ep 3 (*"pasti gua lagi yang kena"*). Tangan Raka berhenti meremas pulpen. Matanya naik menatap Pak Hendra.
* **Ending Cliffhanger Ep 4 (`~270 frames`):**
  * **RAKA *(tegas, sedikit bergetar tapi jelas)*:** *"Maaf, Pak Hendra. Kali ini saya nggak bisa diem aja."*
  * **RAKA *(menoleh ke Mas Dimas & Ijal, **audio drop**):*** *"Angka itu bukan salah ketik saya. Datanya memang belum tercapai, tapi Bapak tetap nyuruh saya tulis di slide."*
  * *Eksekusi Cut:* `sfx_bass_drop` -> *close-up* Pak Hendra membeku total tanpa bisa membantah -> layar hitam **`BERSAMBUNG...`**.

* **SFX Cue Sheet Ep 4:** `sfx_room_tension` -> `sfx_ui_pop` (`ProposalSlideOverlay` +38%) -> `sfx_paper_slide` -> detak halus ketegangan di 3 pertanyaan -> `sfx_chair_scrape` -> **BGM hard cut** + `sfx_bass_drop` tepat setelah kalimat Raka -> **`BERSAMBUNG...`**.

---

### EPISODE 5 — "TUTUP BUKU" *(Finale + Post-Credit Twist 2)*
* **File Data:** `src/data/s3_ep5.ts` | **Estimasi Durasi:** `~110–115 detik` Ep Utama + `2–3 detik` End Credits + `~25–30 detik` Post-Credit (`Total ~4.150–4.400 frames`) | **VO:** Penutup Hangat (Scene 3)
* **On-Screen Hook Frame 0 (Mute-First):** `AKHIRNYA... POSISI BERBALIK`
* **Easter Egg:** Gelas kopi Lole ber-sleeve **`BELUM DI-SPONSOR`** (khusus Scene 3; **tidak** ada di Scene 5 Post-Credit).
* **3 Varian Hook Pembuka (`hook-writer`):**
  1. **Direct Fallout Hook *(Rekomendasi — Dipakai)*:** Langsung tahan keheningan ruang meeting `0.5s` tepat setelah kalimat Raka + `TenderScoreCard` **`DITOLAK`** + teks `AKHIRNYA... POSISI BERBALIK`. *(Alasan: langsung membayar cliffhanger Ep 4 tanpa mengulang adegan.)*
  2. *Score Reveal Hook:* Tight shot stempel merah `KEPUTUSAN: DITOLAK` di `TenderScoreCard`.
  3. *Line Hook:* Mas Dimas menutup map pelan: *"Terima kasih kejujurannya, Mas Raka."*

#### Scene 1 — Keputusan Objektif (`MeetingRoomSet`, `modern_bright`, `season3Quality` | `~900 frames`)
* *Visual:* Ruang meeting hening sesaat. Mas Dimas menutup map pelan, menampilkan `TenderScoreCard` (tahan **`3.5–4 detik`**: `INTEGRITAS DATA: GAGAL | VERIFIKASI SLA: TIDAK TERPENUHI | CATATAN KOMUNIKASI: PELANGGARAN | KEPUTUSAN: DITOLAK`).
* **MAS DIMAS *(profesional, tegas tanpa menghina)*:** *"Terima kasih kejujurannya, Mas Raka. Berdasarkan fakta teknis dan verifikasi tadi, PT Nusantara belum bisa melanjutkan kerja sama dengan perusahaan Bapak periode ini."*
* **PAK HENDRA *(terpaku, mencoba bicara)*:** *"Mas Dimas, ini cuma kesalahpahaman internal..."*
* **MAS DIMAS *(tenang, memotong halus)*:** *"Keputusan tim pengadaan sudah final, Pak. Catatan ketidaksesuaian data ini juga kami kirim resmi ke manajemen perusahaan Bapak."* *(Kunci logika Twist 2 di Post-Credit!)*
* *Visual:* Pak Hendra berdiri kaku, menunduk mengambil tasnya, keluar lebih dulu. Raka menghela napas panjang, menatap Ijal sebentar sebelum melangkah keluar.
* **RAKA *(pelan saat melewati Ijal)*:** *"Gua akhirnya ngerti rasanya berdiri di posisi lu dulu, Jal. Sori buat semuanya."*
* **IJAL *(tersenyum tipis tulus)*:** *"Tenang, Rak. Yang penting hari ini lu udah berhenti bohong buat orang lain."*

#### Scene 2 — PT Nusantara, Pagi Hari (`OfficeDeskSet`, `officeVariant="nusantara"`, `morning_bright` | `~550 frames`)
* *Transisi:* `TimeSkipCard` **`1 MINGGU KEMUDIAN`**.
* *Visual:* Cahaya pagi cerah masuk lewat jendela panoramik. Ijal bekerja santai, Mas Dimas meletakkan cangkir kopi kecil di meja oak.
* **MAS DIMAS:** *"Mantap penutupan proyek kemarin, Jal. Makasih udah jaga standar dari awal."*
* **IJAL:** *"Makasih juga udah percaya sama cara kerja saya, Mas."*
* **MAS DIMAS:** *"Santai aja. Jam lima nanti jangan lupa pulang."* *(Keduanya tertawa ringan).*

#### Scene 3 — Sore Bersama Lole (`OfficeExteriorStreetSet`, `sunset_orange` | `~1.350 frames`)
* *Visual:* Ijal dan Lole duduk di bangku luar gedung (`sunset_orange`) memegang minuman sore (gelas Lole ber-sleeve **`BELUM DI-SPONSOR`**). Lole tersenyum memegang HP berisi draft CV.
* **LOLE:** *"Gila ya, Jal. Ternyata Pak Hendra beneran kalah tender."*
* **IJAL:** *"Bukan karena gua, Le. Memang caranya dari awal udah nggak sehat."*
* **LOLE *(memandang ke depan, lega)*:** *"Gua akhirnya udah mulai kirim lamaran ke tiga tempat minggu ini. Rasanya lega banget ternyata."*
* **IJAL *(tersenyum bangga)*:** *"Nah, gitu dong. Pelan-pelan aja."*
* *Visual:* Kamera menjauh (*WideShot*) saat Ijal & Lole mengobrol santai diterangi senja hangat.
* **NARATOR (V.O. — hangat, reflektif, tanpa menggurui):** *"Ijal nggak pernah niat membalas apa pun. Tenaga yang tadinya habis buat bertahan, akhirnya balik ke tempat yang bener."*
* *Quote Card (tahan singkat bersih):* `"Nggak usah buang tenaga buat ngebales. Pindah aja ke tempat yang kerjamu dianggap."` -> **`CERITA IJAL — SEASON 3 • THE END.`**

#### Scene 4 — End Credits (`60–90 frames` / `2–3 detik` + `30 frames` gelap)
* *Visual:* `EndCreditsCard` statis padat (**`2–3 detik`** agar penonton Reels/TikTok tidak keburu *swipe*), lalu layar gelap `1 detik`.

#### Scene 5 — Post-Credit: Twist 2 — Panggilan Direksi Pusat (`MeetingRoomSet`, `boss_office`, `season3Quality`, `nightMode` | `~750–850 frames`)
* *Transisi:* `TimeSkipCard` **`1 MINGGU KEMUDIAN • MALAM HARI`**. *(Selaras dengan timeline Scene 2 + waktu Audit Internal mengumpulkan 3 laporan resign & catatan resmi PT Nusantara!)*
* *Visual:* Ruangan `boss_office` dingin temaram, hanya lampu meja hangat yang menyala. Pak Hendra duduk sendiri menatap laptop. Notifikasi email resmi masuk (`sfx_phone_vibrate` + `sfx_wa_ting` nada tegas).
* *UI Overlay (`EmailOverlay` — tahan **`4 detik`**, `SlowPushIn` halus, tanpa easter egg):*
  * **Pengirim:** `Direksi Pusat — Audit Internal`
  * **Subjek:** `Panggilan Evaluasi Kinerja & Turnover Divisi`
  * **Isi:** *"Pak Hendra, menyusul gagalnya tender PT Nusantara, laporan pengunduran diri tiga staf berturut-turut, serta temuan manipulasi data proposal. Anda diminta hadir di rapat evaluasi direksi besok jam delapan pagi."*
* *Reaction Shot:* *Close-up* wajah Pak Hendra memucat, menelan ludah, tangannya gemetar pelan di samping laptop.
* *Eksekusi Hard Cut:* Musik mati total -> **instant hard cut** ke layar hitam berbarengan `sfx_bass_drop` -> tampilkan teks: **`SEASON 4 — COMING SOON`**.

* **SFX Cue Sheet Ep 5:** `sfx_room_tension` mereda -> `sfx_ui_pop` (`TenderScoreCard`) -> `sfx_footsteps_calm` -> `sfx_ui_pop` (`1 MINGGU KEMUDIAN`) -> `bgm_outro_warm` -> `sfx_outdoor_breeze_evening` -> fade ke `EndCreditsCard` -> `sfx_ui_pop` (`1 MINGGU KEMUDIAN • MALAM HARI`) -> `sfx_email_alert` / `sfx_wa_ting` (`EmailOverlay`) -> **instant hard cut** + `sfx_bass_drop` -> **`SEASON 4 — COMING SOON`**.

---

## 6. Paket Metadata Upload (Draft Awal `kokbisa-platform-algorithm`)
*(Jangan tampilkan label internal roadmap. Pastikan MP4 di-export bersih dari `out/` tanpa watermark.)*

| Ep | YT Shorts Title (`<=40` karakter) | IG/TT Hook Caption (`<=100` karakter) | Pin Comment Spesifik |
| :--- | :--- | :--- | :--- |
| **Ep 1** | `Mantan Bos Jadi Vendor di Kantor Baru?` | `Baru 2 minggu pindah kerja, yang datang meeting malah mantan bos sendiri...` | `Kalau kalian jadi Ijal, langsung jujur di awal atau diem aja lihat reaksinya?` |
| **Ep 2** | `Jam 17:00 di Kantor Sehat Malah Bingung` | `Pulang tepat waktu nggak dimarahin... tapi malamnya mantan bos WA minta bocoran.` | `Hal paling bikin culture shock pas kalian pindah dari kantor lama ke tempat baru?` |
| **Ep 3** | `Ditinggal Anak Rajin, Kantor Lama Panik` | `"Dulu katanya keluarga, pas lembur baru kerasa bagian cuci piring doang."` | `Pernah ngalamin satu orang keluar terus kerjaan satu tim langsung ambruk?` |
| **Ep 4** | `3 Pertanyaan Penentu Tender Ini!` | `Disalahin di depan klien, akhirnya Raka nggak bisa diem lagi...` | `Menurut kalian Raka berani jujur ini telat atau udah pas momennya?` |
| **Ep 5** | `Posisi Berbalik: Tonton Sampai Akhir!` | `Nggak usah buang tenaga buat ngebales. (Tunggu sampai habis, ada post-credit)` | `Habis email audit masuk, kira-kira alasan apa lagi yang bakal dipakai Pak Hendra di S4?` |

---

## 7. Checklist Verifikasi Sebelum Masuk Produksi Kode (`script.json` & Remotion)
* [ ] Ep 1 langsung tersambung 0 detik dari `"Ja... Jall?"` di `s2-ep05-hari-terakhir/script.json`, dan pergantian peran Ijal ke pendamping teknis terjadi **di Scene 2** (bukan lompat di Scene 1).
* [ ] Seluruh 3 benih *foreshadowing* Twist 2 + pengantar resmi Mas Dimas di Ep 5 Scene 1 terpasang sebelum `EmailOverlay` di Post-Credit Ep 5 (`1 MINGGU KEMUDIAN • MALAM HARI`).
* [ ] Semua karakter memakai **`season3Quality={true}`** (`IjalCharacter3D` + `OfficeCharacters3D`).
* [ ] Kontras 2 kantor aktif: `MeetingRoomSet` (`modern_bright` `season3Quality` vs `boss_office` `season3Quality` `nightMode`) dan `OfficeDeskSet` (`officeVariant="nusantara"` vs `"legacy"`).
* [ ] Easter egg **`BELUM DI-SPONSOR`** terpasang hanya di gelas kopi Lole (Ep 3 Sc 1–2, Ep 5 Sc 3), tidak mengganggu Ep 4 & Post-Credit Ep 5.
* [ ] `phoneGlowScale` diturunkan di adegan `BedroomSet` malam (`cozy_evening_dim`).
* [ ] Seluruh hook frame `0` terbaca saat *mute*, `ProposalSlideOverlay` footer di-zoom **`≥28–32px`**, dan pesan kritis ditahan **`3.5–4 detik`**.
* [ ] Ejaan fonetik TTS ditulis langsung di dalam **`line["text"]`** (`"gua/lu"`, `"kiu tiga"`, `"es el a"`, `"tiga puluh delapan persen"`, tanpa em-dash `—`); `style` berbahasa Inggris.
* [ ] `EndCreditsCard` Ep 5 berdurasi **`2–3 detik`** (`60–90 frames`), diikuti Post-Credit *instant hard cut* menuju **`SEASON 4 — COMING SOON`**.
