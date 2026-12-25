# MASTER PRD: Mini-Series 3D Video — "Cerita Ijal • Season 2"

**Target Channel:** `@kokbisa.gini`  
**Judul Payung:** *Susahnya Jadi Mantan Anak Rajin*  
**Cakupan:** Episode 1 s.d. Episode 5 (Finale + Post-Credit Teaser Season 3)  
**Tujuan Dokumen:** Panduan eksekusi teknis *end-to-end* untuk Agent produksi (Remotion + `@remotion/three` + Gemini TTS) agar seluruh episode Season 2 konsisten secara visual, audio, dan kontinuitas cerita dengan Season 1.

---

## 1. Spesifikasi Teknis Global & Arsitektur
* **Resolusi & Aspect Ratio:** `1080 x 1920` (Vertikal 9:16)
* **Frame Rate:** `30 FPS`
* **Target Durasi:** `±2 menit` per episode (`3.300 – 3.900 frames`, fleksibel mengikuti durasi aktual file audio TTS + jeda ekspresi/komedi).
* **Tech Stack:** Remotion, `@remotion/three` (Three.js / React Three Fiber), Gemini TTS (Multi-voice).
* **Arsitektur Data-Driven (Wajib):**
  * Pisahkan data per episode ke `src/data/s2_ep1.ts` s.d. `src/data/s2_ep5.ts`.
  * Gunakan sistem *preset* kamera (`CloseUp`, `Medium2Shot`, `OverTheShoulder`, `WideShot`, `SlowPushIn`) dan *preset* lighting lintas episode.
* **Safe Zone 9:16:**
  * Top Badge (`CERITA IJAL • S2`): `y: 150–210px`
  * Kinetic Captions (Subtitel kata-per-kata): di atas `y: 1480px`, margin kanan minimal `140px`.

---

## 2. Kebutuhan Aset 3D & Strategi Reuse

### A. Karakter 3D (Clay/Matte Style + Auto Lip-Sync)
| Karakter | Status Aset | Catatan Teknis & Penampilan |
| :--- | :--- | :--- |
| **Ijal** | *Strict Reuse (S1)* | Gestur lebih tenang dan dewasa, tetap manusiawi (ekspresi sedikit ragu/deg-degan saat bicara dengan Lole). Di **Ep 1 Cold Open**: duduk santai di bangku trotoar sambil menengadah ke langit menghela napas lega (tas ransel `carryBackpack`), lalu menunduk menatap HP dengan senyum langsung mati/datar saat baca WA HRD. Mendukung state `wearingHelmet: boolean` (termasuk pose visor terbuka di Ep 3 *cliffhanger*) untuk Ep 3 & Ep 5, serta pose/state `onBed: boolean` untuk Ep 2 Scene 3 (posisi setengah duduk/rebahan santai bersandar di bantal atas kasur sambil memegang HP, opsional tanpa lanyard / kaus rumahan warna polos agar nuansa cuti terasa jelas). |
| **Lole** | *Strict Reuse (S1)* | Tetap santai, suportif, punya momen reflektif di Ep 3 & Ep 5. Mendukung state `wearingHelmet: boolean` di Ep 3. |
| **Pak Hendra** | *Strict Reuse (S1)* | Manipulatif pasif-agresif, senyum tipis penuh ancaman halus di Ep 1 *ending*, kesal tertahan di Ep 3, terkejut di Post-Credit Ep 5. |
| **Raka** | *Strict Reuse (S1)* | Kebingungan dengan teknis Excel (Ep 1–2), panik lihat `#REF!` (Ep 2), pucat serius saat jujur ke Ijal (Ep 4 *cliffhanger*), tulus berterima kasih di Ep 5, terpaku kaget `"J... Jal?"` di Post-Credit Ep 5. |
| **HRD (Bu Sinta)** | *Low-Cost New / Reuse* | Model karakter kantor sederhana (blazer gelap, rambut rapi) atau *framing* bahu/medium shot di Ep 4. |
| **Mas Dimas** | *Chat → Simple 3D* | Ep 1 & Ep 4: via `PhoneChatOverlay`. Post-Credit Ep 5: tampil *medium shot* / *over-the-shoulder* dengan kemeja rapi modern. |

### B. 3D Environment Sets & Properti Baru
1. **`OfficeDeskSet` *(Reuse S1)*:** Digunakan untuk mayoritas adegan kubikel Ijal, Lole, dan Raka (Ep 1–5). Tambahkan variasi *angle* koridor samping untuk **Koridor Kantor** (Ep 2 & Ep 4).
2. **`MeetingRoomSet` *(Reuse S1)*:**
   * Preset `boss_office` (sudut meja + laptop + tumpukan berkas): Untuk **Ruangan Pak Hendra** (Ep 1 & Ep 3).
   * Preset `hrd_formal` (lighting dingin/netral): Untuk **Ruangan HRD** (Ep 4).
   * Preset `modern_bright` (lighting cerah modern + layar presentasi bertuliskan `"PT NUSANTARA — PROJECT PROPOSAL"` + logo): Untuk **Ruang Meeting Perusahaan Baru** (Post-Credit Ep 5).
3. **`OfficeExteriorStreetSet` *(Reuse S1 Part 5 + Upgrade Parkiran)*:**
   * Area trotoar & depan pintu kaca lobi kantor untuk **Cold Open Ep 1 (Scene 0)** dan **Area Parkir Motor** (Ep 3 & Ep 5).
   * **Properti Baru Wajib (`MotorProp` & `HelmProp`):**
     * `MotorProp`: Model motor matic bergaya *clay/matte* minimalis (2 unit: milik Ijal dan Lole) terparkir di area parkir kantor.
     * `HelmProp`: Helm *half-face* bergaya *clay/matte* yang muat di kepala *squircle* Ijal dan Lole (catatan teknis: *hide* jambul `?` Ijal secara otomatis saat `wearingHelmet: true` agar tidak *clipping* menembus helm).
4. **`BedroomSet` *(Low-Cost New — Clay/Matte Style)*:** Kamar minimalis sederhana khusus adegan cuti Ijal di Ep 2 Scene 3. Terdiri dari kasur + bantal + selimut menutupi bagian bawah badan (agar tidak perlu animasi kaki kompleks), dinding hangat polos, nakas kecil, dan jendela dengan 3 preset lighting (`cozy_morning`, `cozy_afternoon`, `cozy_evening_dim`) untuk memvisualisasikan perubahan waktu seharian selama diteror chat.

### C. Komponen UI Overlay Reusable
* `SeriesBadge`: Pojok kiri atas — `CERITA IJAL • S2`
* `PhoneChatOverlay`: WhatsApp Dark Mode (kontak `HRD` di Ep 1 Cold Open & Ep 3 *cliffhanger*, `Pak Hendra` di Ep 1 *opsional* & Ep 2 *cliffhanger*, `Mas Dimas` di Ep 1 & Ep 4)
* `TimeSkipCard`: Layar transisi singkat bertuliskan indeks waktu/hari (misal: `DAY 1 / 30` setelah Cold Open Ep 1 menuju Scene 1)
* `DayCounterCard` / `CliffhangerEndCard`: Layar hitam penutup tiap episode dengan **hard cut + `sfx_bass_drop`** bertuliskan `BERSAMBUNG...` (serta indikator hari bila diperlukan di awal transisi)
* `ExcelErrorOverlay`: Insert layar laptop Raka menampilkan error `#REF!` / rumus `VLOOKUP` + *version history* (Ep 2 & pembuka Ep 3)
* `ClockHUD`: Jam kantor `17:55` (Ep 3)
* `EndCreditsCard`: Layar kredit statis padat (`2–3 detik` khusus versi Reels/TikTok agar penonton tidak *swipe* sebelum Post-Credit).

---

## 3. Panduan Audio & Pengarahan Narator (85% Dialog / 15% VO)
* **Karakter Suara Narator:** Tenang, hangat, sedikit jenaka, tidak seperti pembawa berita, tidak menggurui. Narator tidak menjelaskan gambar, melainkan menyampaikan makna/refleksi.
* **Pola Penempatan VO:**
  * **Ep 1:** VO Cold Open (`Scene 0`, 2-bagian dengan jeda plot twist notifikasi WA HRD di tengah kalimat; tidak diulang di Scene 1)
  * **Ep 2:** Tanpa VO (100% dialog & komedi)
  * **Ep 3:** VO Pembuka (reflektif)
  * **Ep 4:** Tanpa VO (fokus ketegangan dialog)
  * **Ep 5:** VO Penutup (emosional hangat)
  * **Post-Credit:** Tanpa VO (fokus kejutan & ekspresi)

---

## 4. Breakdown Produksi Per Episode

### EPISODE 1 — JEBAKAN ONE MONTH NOTICE (`DAY 1/30`)
* **File Data:** `src/data/s2_ep1.ts` | **Estimasi Durasi:** `~108 detik` (`~3.240 frames` @ `30 FPS`, mencakup Cold Open `360–450 frames`, Scene 1–3, & Cliffhanger `240–300 frames`) | **VO:** Cold Open Scene 0 (2-bagian)
* **Reuse Aset Ep 1:**
  * Set 3D: `OfficeExteriorStreetSet` (`outdoor_daylight`, bangku trotoar reuse S1 Part 5 untuk Scene 0 Cold Open), `OfficeDeskSet` (`morning_bright` & `office_day`), `MeetingRoomSet` (`boss_office`).
  * UI Overlay: `PhoneChatOverlay` (WA masuk `HRD` di Scene 0 & `Mas Dimas` di Scene 3; opsional `Pak Hendra`), `TimeSkipCard` (`DAY 1 / 30`), `SeriesBadge`, `CliffhangerEndCard` (`BERSAMBUNG...`).
  * Karakter: `Ijal` (di Scene 0 duduk santai di bangku trotoar menatap langit dengan tas ransel → senyum langsung mati/datar menatap HP), `Lole`, `Pak Hendra`, `Raka`.
* **Scene 0 — Cold Open: Bangku Trotoar Depan Lobi Kantor (`OfficeExteriorStreetSet`, `outdoor_daylight` | ±12–15 detik / `360–450 frames`):**
  * *Visual:* Mulai *seamless* dari ending Post-Credit Season 1 Part 5. Ijal **duduk santai di bangku trotoar (`street bench`) depan lobi kantor sambil menengadah menatap ke langit** dengan tas ransel, menarik napas panjang penuh kelegaan sambil tersenyum.
  * **NARATOR (V.O. — santai):** *"Setelah sekian lama bertahan, akhirnya Ijal memutuskan untuk pergi..."*
  * *Beat Twist:* Tiba-tiba HP Ijal bergetar (`sfx_phone_vibrate`) + SFX notifikasi WA (*TING!* — `sfx_wa_ting`), BGM langsung berhenti seketika (*audio drop*). Ijal menunduk melihat HP-nya.
  * *UI Overlay (`PhoneChatOverlay` — WA masuk):*
    * **Pengirim:** `HRD`
    * **Pesan:** *"Siang Jal, surat resign kamu sudah diterima ya. Sesuai perjanjian kerja, jangan lupa kewajiban One Month Notice selama 30 hari mulai besok pagi."*
  * *Reaction Shot:* *Close-up* wajah Ijal. Senyum leganya langsung mati/datar menatap layar HP.
  * **NARATOR (V.O. — satir, pelan):** *"...sayangnya, di kantor lama, bahkan untuk pergi pun ada prosesnya."*
  * *Transisi:* *Hard cut* ke `TimeSkipCard` / Title Card bertuliskan **`DAY 1 / 30`**, lalu langsung masuk ke Scene 1 — Kantor, Pagi.
* **Scene 1 — Kantor, Pagi (`OfficeDeskSet`, `morning_bright` | `~450 frames`):**
  * *Visual:* Pembuka langsung masuk ke meja kerja Ijal di kantor pagi hari (VO Narator pembuka sudah dipindah ke Scene 0 Cold Open agar tidak duplikat). Lole menghampiri meja Ijal membawa kopi.
  * **LOLE:** *"Jadi beneran, Jal? Bulan depan udah cabut?"*
  * **IJAL:** *"Bener, Le. Akhirnya ada juga kehidupan setelah kantor ini."*
  * **LOLE:** *"Enak banget. Gw kapan ya?"*
  * **IJAL:** *"Ya resign, Le."*
  * **LOLE:** *"Kalau bisa mah dari kemarin."* *(Ijal tertawa kecil).*
* **Scene 2 — Ruangan Pak Hendra (`MeetingRoomSet`, `boss_office` | `~865 frames`):**
  * *Visual:* Pak Hendra memegang salinan surat pengunduran diri Ijal dari pertemuan kemarin.
  * **PAK HENDRA:** *"Surat resign kamu kemarin sudah masuk ke HRD. Kamu tahu kan, di kontrak ada one month notice?"*
  * **IJAL:** *"Iya, Pak. Saya siap menyelesaikan masa transisi selama 30 hari."*
  * **PAK HENDRA:** *"Bagus. Berarti selama sebulan ini semua pekerjaan tetap berjalan seperti biasa."*
  * **IJAL:** *"Baik, Pak. Tapi saya juga akan fokus menyelesaikan handover pekerjaan."*
  * **PAK HENDRA:** *"Ya, itu nanti. Yang penting pekerjaan jangan sampai terbengkalai."* *(Ijal terdiam, ekspresi sedikit berubah).*
* **Scene 3 — Kantor, Siang & Ending Cliffhanger (`OfficeDeskSet`, `office_day` | `~1.440 frames` inkl. Cliffhanger):**
  * *Visual:* HP Ijal bergetar. `PhoneChatOverlay` — **Mas Dimas:** *"Jal, gimana proses resign-nya? Aman?"* → **Ijal:** *"Masih ada notice 30 hari, Mas."* → **Mas Dimas:** *"Oke, santai aja. Selesaikan baik-baik. Kami tunggu."* *(Ijal tersenyum lega).*
  * *Visual:* Raka datang membawa laptop.
  * **RAKA:** *"Jal, ini ada revisi dari Pak Hendra. Bisa bantu beresin?"*
  * **IJAL:** *"Ini pekerjaan siapa, Rak?"*
  * **RAKA:** *"Ya... sebenarnya punya gw. Tapi lu kan lebih paham."*
  * **IJAL:** *"Gw bantu jelasin ya. Tapi untuk pengerjaannya, lu yang lanjut."*
  * **RAKA:** *"Lah, kok gitu?"*
  * **IJAL:** *"Gw masih punya tanggung jawab sampai hari terakhir. Makanya gw mau pastiin semua bisa lu kerjain sendiri."* *(Raka terlihat kurang puas, membuka laptop dengan canggung).*
  * **Ending Cliffhanger Ep 1 (`±8–10 detik` terakhir / `~240–300 frames`):**
    * *Visual:* Setelah urusan di meja selesai, Pak Hendra berhenti sejenak melewati meja Ijal (atau kirim pesan via `PhoneChatOverlay`) dengan senyum tipis manipulatif:
    * **PAK HENDRA:** *"Oh iya Jal, satu lagi. Paklaring kamu baru bisa saya tanda tanganin kalau Raka udah 100% bisa pegang semua kerjaan kamu ya."*
    * *Eksekusi Cut:* BGM *hard cut* → `sfx_bass_drop` → *close-up* wajah Ijal menegang → *cut* ke layar hitam **`BERSAMBUNG...`** *(tag kecil `DAY 1/30`)*.
* **Daftar VO/Dialog & SFX Cue Sheet Ep 1:**
  * **Urutan VO/Dialog (`18` segmen dialog/VO):** `[S0]` Narator Bag. 1 → *(Pause WA HRD)* → Narator Bag. 2 *(cut `DAY 1 / 30`)* → `[S1]` Lole, Ijal, Lole, Ijal, Lole → `[S2]` Pak Hendra, Ijal, Pak Hendra, Ijal, Pak Hendra → `[S3]` *(Chat Mas Dimas)* → Raka, Ijal, Raka, Ijal, Raka, Ijal → `[Cliffhanger]` Pak Hendra.
  * **SFX Cue Sheet Ep 1:** `sfx_outdoor_breeze_city`, `bgm_morning_optimistic` + `sfx_sigh_relief` → `sfx_phone_vibrate` + `sfx_wa_ting` + **audio drop** → `sfx_ui_pop` (`DAY 1 / 30`) → `sfx_footsteps_calm` (`S1`) → `sfx_room_tension` + `sfx_paper_slide` (`S2`) → `sfx_phone_vibrate` + `sfx_wa_ting` / `sfx_wa_outgoing` (`S3`) → `sfx_bass_drop` pada *hard cut* **`BERSAMBUNG...`**.

---

### EPISODE 2 — ORDAL MINTA DIAJARIN & CUTI RASA KERJA (`DAY 4–5/30`)
* **File Data:** `src/data/s2_ep2.ts` | **Estimasi Durasi:** `~125–140 detik` (`~3.750–4.200 frames` @ `30 FPS`) | **VO:** Tidak ada
* **Reuse & Aset Ep 2:**
  * Set 3D: `OfficeDeskSet` (`office_day`), `BedroomSet` (`cozy_morning` → `cozy_afternoon` → `cozy_evening_dim`).
  * UI Overlay: `SeriesBadge`, `ExcelErrorOverlay` (`VLOOKUP` & `#REF!`), `TimeSkipCard` (`DAY 5 / 30 — HARI CUTI`), `PhoneChatOverlay` (rentetan WA Pak Hendra), `CliffhangerEndCard` (`BERSAMBUNG...`).
* **Scene 1 — Meja Kerja Ijal (`OfficeDeskSet`, `office_day` | `~900 frames`):** *(TETAP UTUH — jangan ubah dialog)*
  * *Visual:* Raka berdiri di samping meja Ijal menunjukkan laptop (`ExcelErrorOverlay` menampilkan error).
  * **RAKA:** *"Jal, ini file Excel kenapa hasilnya error?"*
  * **IJAL:** *"Rumusnya pakai apa?"*
  * **RAKA:** *"Ya... rumus yang biasa lu pakai."*
  * **IJAL:** *"Lu tahu rumusnya?"*
  * **RAKA:** *"Makanya gw nanya."*
  * **IJAL:** *"Rak, ini sebenarnya tinggal pakai VLOOKUP. Nih, gw ajarin."* *(Ijal menjelaskan, Raka bingung).*
  * **RAKA:** *"Oh... jadi selama ini tinggal begitu?"*
  * **IJAL:** *"Iya. Lu selama ini ngapain?"*
  * **RAKA:** *"Ya... biasanya gw tinggal terusin file yang udah jadi."*
  * **IJAL:** *"Jadi selama ini yang ngerjain gw, yang presentasi lu?"*
  * **RAKA:** *"Ya jangan dibahas lah, Jal."*
* **Scene 2 — Meja Kerja Ijal: Drama Minta Cuti (`OfficeDeskSet`, `office_day` | `~900 frames`):**
  * *Visual:* Pak Hendra berjalan melewati meja Ijal membawa dokumen. Ijal memanggil dengan sopan.
  * **IJAL:** *"Pak, maaf. Besok saya izin ambil satu hari sisa cuti tahunan ya, Pak."*
  * **PAK HENDRA:** *"Cuti? Kamu kan lagi one month notice, Jal. Masa masih sempat-sempatnya cuti?"*
  * **IJAL:** *"Sisa cuti saya masih ada lima hari, Pak. Semua pekerjaan hari ini dan bahan handover buat besok juga sudah saya bereskan."*
  * **PAK HENDRA *(mendesah, pasif-agresif)*:** *"Ya tapi Raka kan belum seratus persen pegang kerjaan kamu. Kalau ada apa-apa gimana?"*
  * **IJAL:** *"Justru biar Raka sekalian latihan pegang sendiri sehari, Pak. Kan syarat dari Bapak dia harus bisa."*
  * **PAK HENDRA *(terdiam sejenak, terpaksa)*:** *"Ya sudah, sehari aja. Tapi HP kamu tetap aktif ya, siapa tahu ada hal mendesak."* *(Pak Hendra pergi dengan wajah kurang suka).*
  * **LOLE *(nyeletuk dari kubikel sebelah)*:** *"Cuti tapi disuruh standby, itu mah bukan cuti, Jal. Kerja tanpa uang transport."*
  * **IJAL *(senyum tipis pasrah)*:** *"Yang penting besok gw nggak usah lihat Excel seharian, Le."*
* **Scene 3 — Hari Cuti di Atas Kasur, Teror WA, & Ending Cliffhanger (`TimeSkipCard` → `BedroomSet` → Insert Laptop Raka → `BedroomSet` Malam | `~1.950–2.200 frames` inkl. Cliffhanger):**
  * *Transisi:* `TimeSkipCard` bertuliskan **`DAY 5 / 30 — HARI CUTI`**.
  * *Visual (`BedroomSet`, `cozy_morning`):* Ijal setengah duduk/rebahan nyaman di atas kasur bersandar di bantal dengan selimut (`onBed: true`), menarik napas panjang penuh kelegaan (`sfx_sigh_relief`).
  * *Montase Teror WA (Pacing cepat & eskalasi komedi via `PhoneChatOverlay`, disertai perubahan lighting jendela kamar):*
    * **Beat 1 (`cozy_morning`, jam `09:12`):** HP bergetar (`sfx_phone_vibrate` + `sfx_wa_ting`). **PAK HENDRA (WA):** *"Jal, maaf ganggu cutinya. File laporan Q3 kemarin kamu taruh di folder mana ya?"* *(Ijal menghela napas kecil, mengetik balasan singkat, lalu meletakkan HP).*
    * **Beat 2 (`cozy_afternoon`, jam `11:40`):** HP bergetar lagi (`sfx_phone_vibrate` + `sfx_wa_ting`). **PAK HENDRA (WA):** *"Jal, Raka bingung nih rumusnya kok nggak jalan. Tolong cek bentar dong, 5 menit aja."* *(Senyum Ijal langsung hilang, ekspresi mulai jengah).*
    * **Beat 3 (`cozy_afternoon` makin sore, jam `14:25`):** HP bergetar beruntun (`sfx_phone_vibrate` + `sfx_wa_ting` x2). **PAK HENDRA (WA):** *"Jal, angkat telpon bentar. Urgent buat meeting besok."*
    * *Reaction Shot Ijal di kasur (menatap layar HP dengan wajah datar & pasrah):*
    * **IJAL:** *"Katanya cuti... tapi rasanya kayak kerja dari kasur."*
  * *Insert Kantor (`OfficeDeskSet`, `office_day` + `ExcelErrorOverlay`):* Potong singkat ke Raka yang panik sendirian di meja kantor (`sfx_keyboard_panic`) — salah klik rumus, lalu seluruh kolom Excel mendadak berubah menjadi error merah **`#REF!`** (`sfx_error_beep`). Wajah Raka pucat.
  * **Ending Cliffhanger Ep 2 (`±8–10 detik` terakhir / `~240–300 frames`, `BedroomSet`, `cozy_evening_dim`):**
    * *Visual:* Suasana kamar sudah redup sore/malam. Ijal baru bersiap merebahkan badan sepenuhnya, tiba-tiba HP-nya bergetar keras (`sfx_phone_vibrate` + `sfx_wa_ting`). `PhoneChatOverlay` muncul:
    * **PAK HENDRA (CHAT WA → IJAL):** *"Jal, file master buat meeting besok kok error #REF! semua? Kamu sengaja sabotase sebelum cabut ya?"*
    * *Eksekusi Cut:* BGM *hard cut* → `sfx_bass_drop` → *close-up* ekspresi Ijal kaget dan dingin menatap layar HP di atas kasur → *cut* ke layar hitam **`BERSAMBUNG...`** *(tag kecil `DAY 5/30`)*.
* **Daftar Dialog & SFX Cue Sheet Ep 2:**
  * **Urutan Dialog (`20` baris dialog + `4` chat WA):** `[S1]` 11 baris (Raka ↔ Ijal) → `[S2]` 8 baris (Ijal, Pak Hendra, Lole) → `[S3]` 3 chat WA teror Pak Hendra + 1 baris celetukan Ijal di kasur → `[Cliffhanger]` Chat WA tuduhan sabotase Pak Hendra.
  * **SFX Cue Sheet Ep 2:** `sfx_office_ambience` + `sfx_error_beep` (Excel error S1) → `sfx_ui_pop` (`DAY 5 / 30 — HARI CUTI`) → `sfx_sigh_relief` + `bgm_morning_optimistic` (Ijal di kasur) → `sfx_phone_vibrate` + `sfx_wa_ting` (montase 3x teror WA) → `sfx_keyboard_panic` + `sfx_error_beep` (Raka panik `#REF!`) → `sfx_phone_vibrate` + `sfx_wa_ting` (WA tuduhan Pak Hendra) → `sfx_bass_drop` pada *hard cut* **`BERSAMBUNG...`**.

---

### EPISODE 3 — SENI PULANG TENG-GO (`DAY 15/30`)
* **File Data:** `src/data/s2_ep3.ts` | **Estimasi Durasi:** `~125–135 detik` (`~3.750–4.050 frames` @ `30 FPS`, pacing parkiran dipadatkan agar retensi kuat) | **VO:** Pembuka Scene 1
* **Reuse & Aset Ep 3:**
  * Set 3D: `OfficeDeskSet` (`office_day` & `sunset_orange`), `MeetingRoomSet` (`boss_office`), `OfficeExteriorStreetSet` (`sunset_orange`) + `MotorProp` & `HelmProp`.
  * UI Overlay: `SeriesBadge`, `ExcelErrorOverlay` (*Version History* `#REF!`), `TimeSkipCard` (`DAY 15 / 30`), `ClockHUD` (`17:55` → `17:58` → `18:00`), `PhoneChatOverlay` (WA Pak Hendra → HRD & WA HRD → Ijal), `CliffhangerEndCard` (`BERSAMBUNG...`).
* **Pembuka Singkat — Skakmat Tuduhan Sabotase (`OfficeDeskSet`, `office_day`, `DAY 6/30` | `~330–390 frames` / `~11–13 detik`):**
  * *Visual (Hook Visual 0–3 detik):* Mulai langsung *tight shot* ke layar laptop (`ExcelErrorOverlay`) menampilkan error **`#REF!`** lalu kursor klik menu **`Version History — Last Edited by: Raka`**, sebelum memotong ke Ijal yang tenang di depan Pak Hendra dan Raka.
  * **IJAL:** *"Ini version history file-nya, Pak. Terakhir saya simpan sebelum saya cuti, semua rumusnya masih utuh sebelum Raka edit ulang."*
  * **PAK HENDRA *(terdiam, salah tingkah, melirik Raka yang menunduk malu)*:** *"Oh... ya sudah. Lain kali koordinasi lagi."* *(Ijal menutup laptop dengan tenang).*
  * *Transisi:* *Cut* singkat (`45 frames` / `1.5 detik`) ke `TimeSkipCard`: **`DAY 15 / 30`**.
* **Scene 1 — Kantor, Sore: Jebakan 17:55 & Seni Pulang Teng-Go (`OfficeDeskSet`, `sunset_orange`, `ClockHUD`: `17:55` → `18:00` | `~1.150–1.250 frames`):**
  * *Visual:* `ClockHUD` menampilkan **`17:55`**. Ijal mematikan laptop dan merapikan meja dengan tenang; Lole melirik dari kubikel sebelah.
  * **NARATOR (V.O. — hangat, reflektif):** *"Dulu, jam pulang buat Ijal cuma angka di dinding. Sekarang, dia mulai sadar: pulang tepat waktu itu bukan males... tapi tahu batas."*
  * *Visual:* `ClockHUD` bergeser ke **`17:58`**. Pak Hendra tiba-tiba muncul di samping meja Ijal membawa tumpukan dokumen.
  * **PAK HENDRA:** *"Jal, sebelum pulang, tolong beresin rekap ini dulu ya. Besok pagi mau saya pakai."*
  * **IJAL:** *"Kerjaan hari ini sudah beres semua, Pak. Untuk rekap baru ini, saya kerjakan besok pagi jam sembilan."*
  * **PAK HENDRA *(nada menekan/gaslighting)*:** *"Ini harus selesai malam ini. Dulu kamu nggak pernah hitung-hitungan begini. Baru mau resign aja udah berubah, nggak loyal."*
  * **IJAL *(sedikit deg-degan, namun tenang & sopan)*:** *"Bukan nggak loyal, Pak. Saya tetap kerja penuh sesuai jam kontrak. Kalau memang harus lembur malam ini, boleh diinformasikan mekanisme dan form lemburnya? Kalau nggak ada, saya izin pulang dulu ya, Pak."*
  * *Visual:* `ClockHUD` menyentuh **`18:00`**. Pak Hendra terdiam kesal menahan amarah saat Ijal menyandang tas ransel dan melangkah pergi tepat waktu.
* **Scene 2 — Ruangan Pak Hendra (`MeetingRoomSet`, `boss_office` | `~360–420 frames`):**
  * *Visual:* Pak Hendra duduk kesal sendirian di ruangannya, mengetik pesan ke HRD via `PhoneChatOverlay`:
  * **PAK HENDRA (CHAT → HRD / Bu Sinta):** *"Bu Sinta, tolong tahan dulu pencairan gaji terakhir Ijal. Sisa cuti 4 harinya juga jangan diuangkan dulu. Dia mulai nggak kooperatif dan nolak tugas penting."* *(SFX pesan terkirim).*
* **Scene 3 — Area Parkir Motor & Ending Cliffhanger (`OfficeExteriorStreetSet` + `MotorProp` & `HelmProp`, `sunset_orange` | `~1.400–1.550 frames` inkl. Cliffhanger):**
  * *Catatan Kamera (Jaga Retensi):* Potong kamera dinamis (*Medium2Shot* berjalan ke motor → *CloseUp* Lole → *OverTheShoulder* Ijal → *action* kunci/helm di sela dialog, hindari shot statis terlalu lama).
  * **LOLE:** *"Gila lu, Jal. Berani banget pulang teng-go di depan Pak Hendra!"*
  * **IJAL:** *"Aslinya masih deg-degan banget, Le."*
  * **LOLE:** *"Lah, kok tetap nekat?"*
  * **IJAL:** *"Dulu gw takut dibilang nggak loyal, akhirnya lembur gratis terus. Ternyata pas kita berani pulang teng-go, dunia nggak kiamat kok, Le."*
  * **LOLE *(melambat, reflektif)*:** *"Gw malah masih takut buat resign, Jal. Takut nggak dapat kerjaan lagi, takut salah langkah."*
  * **IJAL:** *"Gw juga takut, Le. Tapi gw lebih takut lima tahun lagi masih lembur gratis di tempat yang sama, sambil berharap keadaan berubah sendiri."*
  * *Visual:* Lole terdiam meresapi. Keduanya memakai helm (`HelmProp`, `wearingHelmet: true`, visor Ijal terbuka, SFX klik tali helm `sfx_helmet_buckle`).
  * **Ending Cliffhanger Ep 3 (`±8–10 detik` terakhir / `~240–300 frames`):**
    * *Visual:* Tangan Ijal baru bersiap menyalakan motor (`MotorProp`), tiba-tiba HP-nya bergetar (`sfx_phone_vibrate` + `sfx_wa_ting`). `PhoneChatOverlay` muncul (tahan layar baca minimal `3.5–4 detik` dengan *slow push-in* halus agar teks terbaca tuntas):
    * **HRD (CHAT WA → IJAL):** *"Jal, besok jam 09.00 ke ruang HRD ya. Pak Hendra ajukan penahanan gaji terakhir & uang sisa cuti kamu."*
    * *Eksekusi Cut:* BGM *hard cut* → `sfx_bass_drop` → *close-up* wajah & mata Ijal menegang di balik helm (`wearingHelmet: true`, visor terbuka) → *cut* ke layar hitam **`BERSAMBUNG...`** *(tag kecil `DAY 15/30`)*.
* **Daftar VO/Dialog & SFX Cue Sheet Ep 3:**
  * **Urutan VO/Dialog (`2` baris pembuka + `1` VO + `4` baris Scene 1 + `1` chat Scene 2 + `6` baris Scene 3 + `1` chat WA Cliffhanger):** Klarifikasi Excel (`DAY 6/30`) → `TimeSkipCard` (`DAY 15/30`) → VO Narator → Debat pulang teng-go `17:55–18:00` → Chat Pak Hendra tahan gaji & sisa cuti → Obrolan parkiran motor Ijal & Lole → Chat panggilan HRD.
  * **SFX Cue Sheet Ep 3:** `sfx_mouse_click` (*version history*) → `sfx_ui_pop` (`DAY 15 / 30`) → `sfx_clock_tick` (`17:55` → `18:00`) + BGM reflektif → `sfx_ui_sent` (chat Pak Hendra ke HRD) → `sfx_outdoor_breeze_evening` + `sfx_helmet_buckle` (klik tali helm) → `sfx_phone_vibrate` + `sfx_wa_ting` (WA panggilan HRD) → `sfx_bass_drop` pada *hard cut* **`BERSAMBUNG...`**.

---

### EPISODE 4 — DRAMA GAJI TERAKHIR & EXIT INTERVIEW (`DAY 28/30`)
* **File Data:** `src/data/s2_ep4.ts` | **Estimasi Durasi:** `~115–125 detik` (`~3.450–3.750 frames` @ `30 FPS`) | **VO:** Tidak ada
* **Scene 1 — Ruangan HRD (`MeetingRoomSet`, `hrd_formal` | `~1.800 frames`):**
  * *Visual:* Ijal duduk berhadapan dengan HRD (Bu Sinta) dan Pak Hendra. Suasana formal dan dingin.
  * **HRD:** *"Jal, ada sedikit pembahasan terkait pencairan gaji terakhir dan penggantian sisa cuti kamu."*
  * **IJAL:** *"Baik, Bu. Ada apa ya?"*
  * **PAK HENDRA:** *"Begini. Gaji terakhir dan uang sisa cuti kamu tetap kita proses penuh, tapi setelah kamu resign, kami butuh kamu standby sekitar tiga bulan. Kalau ada masalah pekerjaan, kamu harus siap membantu."*
  * **IJAL:** *"Maaf, Pak. Maksudnya setelah tanggal terakhir bekerja, hak gaji saya ditahan kalau saya tidak standby?"*
  * **PAK HENDRA:** *"Bukan ditahan, cuma jaminan transisi. Kan kamu yang paling paham sistemnya."*
  * **IJAL:** *"Kalau memang ada aturan bahwa pencairan gaji terakhir dan hak sisa cuti disyaratkan standby pasca-resign, boleh saya minta dasar kebijakan atau ketentuannya secara tertulis?"* *(HRD dan Pak Hendra saling pandang).*
  * **HRD:** *"Ini sebenarnya lebih ke kebutuhan operasional tim, Jal."*
  * **IJAL:** *"Saya paham, Bu. Makanya selama masa notice saya sudah menyiapkan dokumentasi, daftar akses, alur pekerjaan, dan sesi handover lengkap dengan tim."* *(Ijal meletakkan map dokumen rapi di meja).*
  * **IJAL:** *"Semua sudah saya catat supaya pekerjaan bisa dilanjutkan tanpa bergantung pada satu orang."*
  * **PAK HENDRA:** *"Tapi kan tetap saja, belum tentu mereka bisa."*
  * **IJAL:** *"Saya sudah menjalankan kewajiban kerja dan transisi sesuai kontrak, Pak. Untuk keberlanjutan operasional setelah saya tidak bekerja di sini, tentu menjadi tanggung jawab tim dan perusahaan—bukan dengan menahan hak karyawan."*
  * **HRD *(mengangguk mantap melihat map dokumen)*:** *"Baik, Jal. Dokumen handover-nya sudah lengkap. Pencairan gaji terakhir, uang sisa cuti, dan seluruh administrasi exit kamu langsung kami proses sesuai jadwal."*
  * **IJAL:** *"Terima kasih, Bu."*
* **Scene 2 — Koridor Kantor (`OfficeDeskSet` angle koridor | `~900 frames`):**
  * *Visual:* Ijal keluar ruangan, Lole menunggu.
  * **LOLE:** *"Gimana, Jal?"*
  * **IJAL:** *"Aman. Tinggal dua hari lagi."*
  * **LOLE:** *"Buset, udah mau bebas."*
  * **IJAL:** *"Jangan senang dulu. Masih ada dua hari."*
  * *Visual:* `PhoneChatOverlay` — **Mas Dimas:** *"Jal, minggu depan kita ada meeting dengan PT Nusantara. Kamu sudah siap join?"* → **Ijal:** *"Siap, Mas. Terima kasih."* *(Ijal tersenyum).*
  * **LOLE:** *"Kenapa senyum-senyum?"*
  * **IJAL:** *"Kayaknya babak baru mau dimulai, Le."* *(Lole ikut tersenyum).*
* **Scene 3 — Meja Kerja Ijal (`H-1` Last Day) & Ending Cliffhanger (`OfficeDeskSet`, `office_day` | `~650–800 frames`):**
  * *Visual:* Ijal kembali ke meja kerjanya dengan lega (sisa hari-hari terakhir kerja / menjelang `H-1`). Tiba-tiba Raka datang berdiri di depan meja Ijal. Ekspresi Raka berubah total — tidak ada senyum tengil, wajah pucat dan sangat serius.
  * **Ending Cliffhanger Ep 4 (`±8–10 detik` terakhir / `~240–300 frames`):**
    * **RAKA *(pelan, kaku)*:** *"Jal... sebelum besok hari terakhir lu. Gue boleh jujur satu hal gak?"*
    * *Eksekusi Cut:* BGM *hard cut* → `sfx_bass_drop` → *close-up* wajah Ijal terdiam curiga/heran menatap Raka → *cut* ke layar hitam **`BERSAMBUNG...`** *(tag kecil `DAY 29/30` / H-1 Last Day)*.
* **Daftar Dialog & SFX Cue Sheet Ep 4:**
  * **Urutan Dialog (`13` baris Scene 1 + `6` baris Scene 2 + `1` chat Mas Dimas + `1` baris Cliffhanger):** Exit interview HRD → Obrolan lega bersama Lole & chat Mas Dimas → Pengakuan mengejutkan Raka di depan meja.
  * **SFX Cue Sheet Ep 4:** `sfx_room_tension` (ruangan HRD) + `sfx_paper_slide` (map dokumentasi handover) → `sfx_phone_vibrate` + `sfx_wa_ting` / `sfx_wa_outgoing` (chat Mas Dimas) + BGM hangat ringan → `sfx_footsteps_calm` (Raka mendekat) → `sfx_bass_drop` pada *hard cut* **`BERSAMBUNG...`**.

---

### EPISODE 5 — HARI TERAKHIR & AWAL BABAK BARU (`DAY 30/30` + POST-CREDIT)
* **File Data:** `src/data/s2_ep5.ts` | **Estimasi Durasi:** `~115 detik` Ep Utama + `~25–30 detik` Post-Credit (`Total ~4.200–4.350 frames` @ `30 FPS`, mencakup EndCredits `60–90 frames` + Post-Credit terpotong tepat di `"J... Jal?"`) | **VO:** Penutup
* **Scene 1 — Kantor, Pagi (`OfficeDeskSet`, `morning_bright` | `~660 frames`):**
  * *Visual:* Ijal merapikan meja, mematikan akses, menyerahkan dokumen handover. Raka menghampiri (melanjutkan momen jujurnya dari Ep 4).
  * **RAKA:** *"Jal."*
  * **IJAL:** *"Kenapa, Rak?"*
  * **RAKA:** *"Ini... makasih ya selama ini udah bantuin gw."* *(Ijal sedikit terkejut).*
  * **IJAL:** *"Sama-sama, Rak. Yang penting sekarang lu udah mulai bisa ngerjain sendiri."*
  * **RAKA:** *"Masih banyak yang harus gw pelajari sih."*
  * **IJAL:** *"Ya belajar. Jangan nunggu ada orang yang ngerjain semuanya buat lu."* *(Raka tersenyum kecil).*
* **Scene 2 — Meja Kerja Lole (`OfficeDeskSet`, `morning_bright` | `~600 frames`):**
  * **LOLE:** *"Jadi ini beneran hari terakhir lu?"*
  * **IJAL:** *"Iya, Le."*
  * **LOLE:** *"Jangan lupa sama orang-orang kecil di sini ya."*
  * **IJAL:** *"Lu mah nggak kecil. Cuma belum berani keluar."*
  * **LOLE *(tertawa lepas)*:** *"Doain gw ya, Jal."*
  * **IJAL:** *"Pastilah. Lu juga jangan kelamaan nunggu keadaan berubah."* *(Berjabat tangan & tertawa).*
* **Scene 3 — Pintu Kantor & Area Parkir (`OfficeExteriorStreetSet` + `MotorProp` & `HelmProp` | `~1.800 frames`):**
  * *Visual:* Ijal berdiri di depan pintu kantor, menoleh sekali lagi. *Close-up* wajah Ijal, musik menghangat.
  * **NARATOR (V.O.):** *"Dulu, Ijal berpikir bahwa menjadi karyawan yang baik berarti selalu siap membantu, selalu bisa diandalkan, dan tidak pernah menolak."*
  * *Visual:* Ijal melangkah keluar pintu kantor.
  * **NARATOR (V.O.):** *"Tapi ternyata, menjadi orang yang bertanggung jawab bukan berarti harus mengorbankan diri sendiri."*
  * *Visual:* Kamera mengikuti Ijal berjalan menuju `MotorProp`. Ia berhenti sejenak, menarik napas lega, lalu tersenyum.
  * **NARATOR (V.O.):** *"Karena pada akhirnya, setiap orang punya batas. Dan menghargai batas itu bukan berarti kita berhenti menjadi orang baik."*
  * *Visual & SFX:* Ijal mengenakan `HelmProp` (`wearingHelmet: true`), menyalakan motor (`sfx_motor_start`), lalu kamera *wide shot* mengikuti Ijal meninggalkan area kantor. Musik perlahan menghilang.
  * *Quote Card:* `"Jangan terlalu sibuk membuktikan diri di tempat yang salah, sampai lupa menghargai diri sendiri."` — **`CERITA IJAL — SEASON 2 • THE END.`**
* **Scene 4 — End Credits (`60–90 frames` / `2–3 detik` + `30 frames` gelap):**
  * *Visual:* `EndCreditsCard` (Created by, Written by, 3D Animation, Character Design, Voice Actors, Production). Durasi statis padat `2–3 detik` untuk Reels/TikTok agar penonton tidak *swipe*, lalu layar gelap 1 detik.
* **Scene 5 — Post-Credit: Dua Minggu Kemudian (`MeetingRoomSet`, `modern_bright` | `~650–780 frames`):**
  * *Visual:* Ijal duduk bersama Mas Dimas & rekan baru. Layar presentasi menampilkan `"PT NUSANTARA — PROJECT PROPOSAL"`.
  * **MAS DIMAS:** *"Oke, Jal. Sebentar lagi pihak vendor satunya datang. Kamu yang handle presentasinya ya."*
  * **IJAL:** *"Siap, Mas."*
  * *SFX:* Pintu terbuka (`sfx_door_open`).
  * **PAK HENDRA:** *"Selamat pagi, semuanya."*
  * *Visual:* Pak Hendra & Raka masuk, langsung terpaku melihat Ijal duduk di sisi tim vendor pesaing. *Close-up* ekspresi kaget/tertegun Raka.
  * **RAKA:** *"J... Jal?"*
  * *Eksekusi Hard Cut:* Selesai & potong **tepat** setelah dialog `"J... Jal?"` (tanpa dialog lanjutan setelahnya). BGM langsung berhenti + **instant hard cut** ke layar hitam berbarengan `sfx_bass_drop` → tampilkan teks: **`SEASON 3 — COMING SOON`**.
* **Daftar VO/Dialog & SFX Cue Sheet Ep 5:**
  * **Urutan VO/Dialog (`6` baris Scene 1 + `6` baris Scene 2 + `3` blok VO Narator Scene 3 + `4` baris Post-Credit berhenti tepat di Raka `"J... Jal?"`):** Momen jujur Raka → Pamit Lole → Keluar kantor + motor + Quote Card → End Credits → Post-Credit Meeting PT Nusantara.
  * **SFX Cue Sheet Ep 5:** `bgm_outro_warm` → `sfx_footsteps_paving` + `sfx_sigh_relief` → `sfx_helmet_buckle` + `sfx_motor_start` → fade ke `EndCreditsCard` → `sfx_door_open` (pintu ruang meeting PT Nusantara) → **instant hard cut** musik berhenti total + `sfx_bass_drop` tepat setelah `"J... Jal?"` → **`SEASON 3 — COMING SOON`**.

---

## 5. Checklist Verifikasi Agent AGY
* [ ] Semua file data dipisah modular (`s2_ep1.ts` s.d. `s2_ep5.ts`) dan me-reuse aset karakter & set 3D Season 1 tanpa aset 3D tambahan di luar spesifikasi dokumen ini.
* [ ] Ep 1 Cold Open (`Scene 0`) tersambung *seamless* dari Post-Credit Part 5 di `OfficeExteriorStreetSet` (`Ijal` duduk santai di bangku trotoar menengadah ke langit lalu menunduk lihat HP saat notif WA `HRD` + audio drop), dilanjut `TimeSkipCard` (`DAY 1 / 30`) masuk Scene 1 meja kerja tanpa pengulangan VO Narator.
* [ ] Seluruh episode 1–4 ditutup *hard-cut cliffhanger* (`BGM hard cut + sfx_bass_drop + close-up ekspresi`) menuju **`BERSAMBUNG...`** (Ep 1 ancaman paklaring Pak Hendra, Ep 2 WA tuduhan sabotase `#REF!` + klarifikasi awal Ep 3, Ep 3 WA panggilan HRD di parkiran motor soal penahanan gaji terakhir & uang sisa cuti 4 hari dengan layar baca minimal `3.5–4 detik`, Ep 4 pengakuan serius Raka).
* [ ] Properti `MotorProp` dan `HelmProp` berjalan mulus di Ep 3 (termasuk visor terbuka di *cliffhanger* parkiran) & Ep 5 tanpa *clipping* pada jambul `?` dan kacamata Ijal.
* [ ] Set minimalis `BedroomSet` (`cozy_morning` → `cozy_afternoon` → `cozy_evening_dim`) dan pose Ijal `onBed: true` berjalan mulus di Ep 2 Scene 3 tanpa *clipping* bantal/selimut.
* [ ] Kontinuitas Ep 3 & Ep 4 sinkron tanpa mengulang konflik *paklaring* Ep 1: Ep 3 mencakup klarifikasi singkat *Version History* `#REF!` (`DAY 6/30`) → `TimeSkipCard` (`DAY 15 / 30`) → konflik pulang teng-go (`ClockHUD` `17:55`–`18:00`) → WA Pak Hendra & WA panggilan HRD soal **penahanan gaji terakhir & uang sisa cuti 4 hari**; Ep 4 Scene 1 membahas **pencairan gaji terakhir & penggantian sisa cuti** (Scene 2 & Cliffhanger Raka tetap utuh).
* [ ] Pola VO Narator 100% patuh pada tabel (hanya aktif di Ep 1 Cold Open, Ep 3, dan Ep 5).
* [ ] `EndCreditsCard` di Ep 5 versi vertikal cukup `2–3 detik` lalu Post-Credit berhenti dengan *instant hard cut* + `sfx_bass_drop` tepat pada dialog Raka `"J... Jal?"` menuju **`SEASON 3 — COMING SOON`**.
* [ ] Seluruh UI overlay (`PhoneChatOverlay`, `TimeSkipCard`, `ExcelErrorOverlay`, `ClockHUD`, `CliffhangerEndCard`, dan *Kinetic Captions*) berada di dalam *safe zone* 9:16.