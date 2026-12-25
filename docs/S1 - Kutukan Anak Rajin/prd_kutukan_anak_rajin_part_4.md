# PRD: Mini-Series 3D Video — "Kutukan Anak Rajin" (Part 4)

**Target Channel:** `@kokbisa.gini`  
**Episode:** Part 4 — *Bom Waktu*  
**File Data:** `src/data/part4.ts`  
**Tujuan Dokumen:** Panduan eksekusi teknis untuk Agent produksi (Remotion + Three.js + Gemini TTS). Melanjutkan langsung *ending* Part 3 (chat Ijal ke Mas Dimas) sambil mempertahankan 100% konsistensi *lore*, karakter, dan aset 3D Part 1–3.

---

## 1. Spesifikasi Teknis & Reuse Aset (Wajib Patuh)
* **Resolusi & FPS:** `1080 x 1920` (Vertikal 9:16), `30 FPS`
* **Estimasi Durasi:** ±84 detik (`2520 frames` — fleksibel menyesuaikan durasi aktual audio TTS)
* **3D Environments (Strict Reuse — Jangan Buat Ruangan Baru):**
  * `OfficeDeskSet` (dari Part 1–3) → untuk Scene 1, 2, dan 4.
  * `MeetingRoomSet` (dari Part 1 & 3) → untuk Scene 3 (Zoom meeting di laptop, *lighting* agak dingin) dan Scene 5 (rapat darurat, *lighting* kontras gelap/dramatis).
* **3D Characters (Strict Reuse):**
  * `Ijal`, `Lole`, `PakHendra`, `Raka` (desain, *clay/matte style*, & *auto lip-sync* persis Part 1–3).
  * **`Direktur`:** **WAJIB tetap siluet / *angle* dari belakang** sesuai Part 3. Jangan buat *close-up* wajah atau *face rig* baru; ekspresikan kemarahan lewat gestur gebrak meja, siluet condong ke depan, dan intonasi suara.
* **Karakter Off-Screen (Tanpa Model 3D Baru):**
  * **Mas Dimas:** Hanya via `PhoneChatOverlay` (WhatsApp Dark Mode dari Part 3).
  * **Klien (PT Nusantara):** Hanya via komponen 2D baru `ZoomMeetingOverlay` (avatar inisial `"PN"` + bingkai hijau aktif saat bicara + suara filter VoIP/Zoom).

---

## 2. Pipeline Audio & Naskah Dialog (Gemini TTS)

### Profil Suara & Gaya Bahasa (Konsisten Part 1–3)
* **Ijal:** Tenang, dingin, datar, tetap sopan (`saya`/`Pak` ke atasan, `gue`/`lo` ke Lole). Tidak pemarah.
* **Lole:** Santai, tengil, suportif (`gue`/`lo`).
* **Pak Hendra:** Panik & memohon → defensif & licik (*corporate manipulative*).
* **Raka:** Tetap polos/sok ramah (`aku`, memanggil `Mas Ijal`), tidak merasa bersalah, lupa etika formal di depan Om-nya.
* **Direktur:** Tegas, berat, berwibawa, marah besar karena uang/kontrak perusahaan terancam.
* **Klien (PT Nusantara):** Tajam, marah, diproses dengan bandpass EQ VoIP (`300Hz–3400Hz`) + reverb speaker laptop tipis.

### Daftar Dialog Verbatim (Berurutan)
1. **`[S2_LOLE_01]` (Lole):** `"Jal, beneran lo lepas tuh proyek PT Nusantara ke Raka? Minggu ini kan presentasi final."`
2. **`[S2_IJAL_01]` (Ijal):** `"Kan kemarin udah disuruh belajar sama Om-nya, Le. Masa gue ikut campur kerjaan Senior Lead?"`
3. **`[S2_LOLE_02]` (Lole):** `"Waduh... siap-siap nonton kembang api nih."`
4. **`[S3_KLIEN_01]` (Klien):** `"Pak Hendra! Slide apa ini yang tim Bapak presentasiin?! Datanya salah semua, strateginya gak nyambung! Kalau sampai besok gak beres, PT Nusantara BATALIN kontrak sekarang juga!"`
5. **`[S3_RAKA_01]` (Raka):** `"Lho, kemarin kan aku udah rapihin warna slide-nya, Om..."`
6. **`[S4_HENDRA_01]` (Pak Hendra):** `"Jal! Tolongin saya, Jal! Klien Nusantara ngamuk, mau batalin kontrak! Kamu lembur malam ini ya, beresin semua datanya Raka! Cuma kamu yang paham sistemnya!"`
7. **`[S4_IJAL_01]` (Ijal):** `"Maaf, Pak. Kerjaan saya hari ini udah beres semua. Untuk presentasi klien, kan memang wewenang Senior Lead."`
8. **`[S5_DIREKTUR_01]` (Direktur):** `"Pak Hendra! Ini kontrak terbesar kita tahun ini! Kenapa bisa sampai meledak di depan klien?!"`
9. **`[S5_HENDRA_01]` (Pak Hendra):** `"Maaf, Pak... ini gara-gara Ijal. Belakangan dia kerja hitung-hitungan, gak mau backup Raka..."`
10. **`[S5_RAKA_01]` (Raka):** `"Iya, Om—eh, Pak Hendra. Kemarin aku udah minta tolong, tapi Mas Ijalnya langsung pulang jam lima."`
11. **`[S5_DIREKTUR_02]` (Direktur):** `"Ijal! Kemarin kan sudah saya bilang kita ini satu keluarga! Kenapa dibiarkan kacau begini?!"`
12. **`[S5_IJAL_01]` (Ijal):** `"Bapak masih mau nutup mata pakai alasan 'satu keluarga' lagi... atau mau dengar kenapa kontrak Bapak barusan hancur?"`

### SFX Cue Sheet
* `sfx_wa_ting.mp3`: Notif WA masuk (`frame 30`, `frame 195`).
* `sfx_whoosh_cut.mp3`: Transisi *time-skip* (`frame 150`, `frame 900`).
* `sfx_zoom_leave.mp3`: Bunyi khas peserta *leave meeting* Zoom (`frame 1245`).
* `sfx_table_slam.mp3`: Gebrak meja kayu keras (`frame 1965`).
* `sfx_bass_drop.mp3`: Deep sub-bass boom + *hard silence* (`frame 2490`).

---

## 3. UI Overlay & Safe Zone (9:16)
* **Safe Zone:** Top banner `y: 160–340px`, subtitle di atas `y: 1480px`, margin kanan minimal `140px`.
* **`HookBanner` (`0–105f`):** Teks tebal **`KETIKA "ORANG DALAM" DISURUH KERJA BENERAN`** (langsung muncul di frame 1 tanpa *fade* hitam).
* **`PhoneChatOverlay` (Reuse Part 3):**
  * Kontak: `Mas Dimas` (`Online`).
  * State awal (`frame 0`): Bubble terkirim dari akhir Part 3 (`"Mas, di tempat sekarang ada lowongan gak?"`).
  * Balasan 1 (`frame 30`): `"Ada banget, Jal. Langsung kirim CV, minggu depan user interview."`
  * Balasan 2 (`frame 195`, setelah *TimeSkipCard* `3 MINGGU KEMUDIAN`): `"Lolos Jal! Offering udah masuk email, tinggal tanda tangan."`
* **`ZoomMeetingOverlay` (Komponen 2D Baru, `945–1300f`):**
  * Header: `Zoom Meeting • Presentasi Final PT Nusantara` + indikator `REC`.
  * Area *Screen Share*: Slide berantakan warna kontras norak, grafik berantakan, teks placeholder `[ISI DATA DI SINI]`.
  * Strip Peserta: Kotak `Klien - PT Nusantara` (avatar `"PN"`, border hijau `#22C55E` berkedip sinkron amplitudo suara `[S3_KLIEN_01]`).
  * State Keluar (`frame 1245`): Kotak klien hilang → muncul toast: **`Klien - PT Nusantara telah meninggalkan rapat`**.

---

## 4. Timeline & Breakdown Scene

| Scene | Waktu & Frame | Set & Lighting | Kamera & Aksi |
| :--- | :--- | :--- | :--- |
| **S1: Hook & Pegangan** | `00:00–00:14`<br>*(0 – 420f)* | `PhoneChatOverlay` → `OfficeDeskSet` (`office_day`) | **0–150f:** Buka langsung terang di chat `Mas Dimas` + `HookBanner`. Balasan 1 masuk (`30f`).<br>**150–190f:** Whip cut ke `TimeSkipCard`: **`3 MINGGU KEMUDIAN`**.<br>**190–300f:** Balasan 2 masuk (`195f`, kabar *offering letter*).<br>**300–420f:** Medium Close-Up **Ijal** di mejanya, ekspresi santai dan senyum tipis lega. |
| **S2: Bom Berjalan** | `00:14–00:30`<br>*(420 – 900f)* | `OfficeDeskSet` (`office_day`) | **420–660f:** Medium 2-Shot **Lole** (pegang kopi) & **Ijal**. Dialog `[S2_LOLE_01]` & `[S2_IJAL_01]`.<br>**660–780f:** Cutaway ke meja **Raka** — duduk santai pakai headset main HP, monitor nampilin slide berantakan.<br>**780–900f:** Cut ke Lole nyengir (`[S2_LOLE_02]`). |
| **S3: Zoom Meledak** | `00:30–00:48`<br>*(900 – 1440f)* | `MeetingRoomSet` (`cool_monitor`) | **900–945f:** Hard cut ke `TimeSkipCard`: **`HARI H — PRESENTASI KLIEN`**.<br>**945–1260f:** OTS belakang **Pak Hendra** & **Raka** di depan laptop terbuka + `ZoomMeetingOverlay`. `[S3_KLIEN_01]` marah via VoIP lalu *leave meeting* (`1245f`).<br>**1260–1440f:** Push-in ke Pak Hendra pucat panik & Raka garuk kepala santai (`[S3_RAKA_01]`). Pak Hendra melotot, langsung lari keluar. |
| **S4: Panik Lembur** | `00:48–01:05`<br>*(1440 – 1950f)* | `OfficeDeskSet` (`office_day`, HUD jam **`16:55`**) | **1440–1710f:** Pak Hendra jalan cepat panik ke meja Ijal (`[S4_HENDRA_01]`).<br>**1710–1900f:** Slow push-in Close-Up **Ijal**. Tangan berhenti mengetik, menoleh tenang & datar (`[S4_IJAL_01]`).<br>**1900–1950f:** Reaction shot cepat Pak Hendra melongo kaget. |
| **S5: Jebakan Meeting** | `01:05–01:24`<br>*(1950 – 2520f)* | `MeetingRoomSet` (`tense_dim`) | **1950–2040f:** Hard cut ke rapat darurat. Framing **siluet/belakang bahu Direktur** di ujung meja. `1965f`: `sfx_table_slam` + *camera shake* 12 frame (`[S5_DIREKTUR_01]`).<br>**2040–2310f:** Shot-reverse-shot cepat: Pak Hendra menunjuk Ijal (`[S5_HENDRA_01]`) → Raka menyambar (`[S5_RAKA_01]`) → Siluet Direktur menoleh tajam ke Ijal (`[S5_DIREKTUR_02]`).<br>**2310–2490f:** Slow dramatic push-in ke wajah **Ijal**. Kepala tegak, tatapan tenang lurus ke depan (`[S5_IJAL_01]`).<br>**2490–2520f:** `sfx_bass_drop` → **Instant Hard Cut ke layar hitam polos `#000000`** (`30 frames`, tanpa teks *end card*). |

---

## 5. Checklist Verifikasi Agent AGY
* [ ] Menggunakan `OfficeDeskSet` & `MeetingRoomSet` eksisting (tidak membuat set ruangan baru).
* [ ] **Direktur** tampil sebagai siluet / *angle* dari belakang sesuai Part 3.
* [ ] Audio `[S3_KLIEN_01]` memakai filter VoIP/Zoom dan sinkron dengan border hijau `ZoomMeetingOverlay`.
* [ ] Semua subtitle kata-per-kata (highlight kuning `#FACC15`, merah `#EF4444` untuk Klien/Direktur marah) berada di *safe zone*.
* [ ] *Hard cut* ke `#000000` di `frame 2490` bersih tanpa audio bocor.