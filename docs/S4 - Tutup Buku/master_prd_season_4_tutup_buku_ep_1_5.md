# MASTER PRD: Mini-Series 3D Video — "Cerita Ijal • Season 4 (Finale Saga)"

**Target Channel:** `@kokbisa.gini`  
**Judul Payung:** *Tutup Buku*  
**Cakupan:** Episode 1 s.d. Episode 5 (Grand Finale Saga Kantor Lama + Jembatan Tahun Baru 2027 & Era `Curhat Anonim`)  
**Jadwal Rilis Maraton:** `28 Desember 2026` – `1 Januari 2027` *(1 hari 1 episode)*  
**Tujuan Dokumen:** Panduan produksi *end-to-end* untuk eksekusi maraton berbasis **100% reuse aset 3D Season 1–3** (zero rig karakter baru, zero set 3D baru), lengkap dengan **naskah dialog penuh**, perbaikan berbasis data Insights S3 Ep 5, *DM Share Trigger* di tiap episode, SFX cue sheet, dan paket upload lintas platform (`IG Reels`, `TikTok`, `YT Shorts`, `FB Reels`).

---

## 1. Spesifikasi Teknis Global & Evaluasi Data S3 Ep 5

* **Resolusi & Aspect Ratio:** `1080 x 1920` (Vertikal 9:16), **`30 FPS`**
* **Target Durasi (Sweet Spot Maraton & Watch-Through):**
  * **Ep 1–3:** `~65–90 detik` (`~1.950–2.700 frames`)
  * **Ep 4 (Klimaks):** `~85–100 detik` (`~2.550–3.000 frames`)
  * **Ep 5 (Grand Finale + Tahun Baru 2027):** `~90–110 detik` (`~2.700–3.300 frames`)
* **Tech Stack:** Remotion, `@remotion/three`, Gemini TTS (`scripts/generate_audio.py`, voice ID di `src/episodes/kar-voices.json`).
* **Arsitektur Data-Driven:**
  * Pisahkan data episode ke `src/data/s4_ep1.ts` s.d. `src/data/s4_ep5.ts` dan folder `src/episodes/s4-ep01-...` s.d. `s4-ep05-...`.
  * Gunakan *preset* kamera dinamis (`CloseUp`, `Medium2Shot`, `OverTheShoulder`, `WideShot`, `SlowPushIn`) dengan **pattern interrupt tiap 2–4 detik**.

### 4 Aturan Baru dari Evaluasi Insights IG Reels S3 Ep 5
*(Data S3 Ep 5 ~2,5 jam pasca-upload: Tayangan `3.981`, Pemirsa `1.996`, AVD `44 dtk` dari `93 dtk`, Suka `9,0%`, Simpan `0,8%`, Komentar `0,6%`, **Lewati/Skip `40,9%`**, **Bagikan/DM Sends `0,0%` (`1` share)**.)*
1. **Frame 0–3 Wajib Ramah Non-Follower:** Jangan mulai episode dengan kalimat formal panjang atau `vo_delay_frames` tinggi (`18–36f` tanpa aksi). Set `vo_delay_frames` awal **`6–12 frames`** saja dan langsung lempar *stakes* universal + `S3HookHeadline` sejak frame `0` (bisa dipahami penonton asing tanpa nonton S1–S3).
2. **Minimal 1 *DM Send Trigger* Tajam di Tiap Episode:** Setiap episode wajib memuat 1 kalimat/momen *"ini bos/kantor gua banget"* (via celetukan Lole, jurus manipulatif Pak Hendra, atau tamparan fakta Audit/Raka) untuk mendorong `Bagikan` keluar dari `0,0%`.
3. **Rapatkan Transisi Akhir Ep 5:** Hindari jeda mati `>3 detik` sebelum adegan penutup (seperti `vo_delay_frames: 280` di `s5_post_credit` S3 Ep 5 yang mematahkan kurva akhir sekitar `1:10–1:15`).
4. **Uji Jam Upload Libur Akhir Tahun:** Pada *long weekend* / libur Natal–Tahun Baru, hindari menempel jam makan malam `18:30 WIB`. Uji slot santai **`19:30–21:00 WIB`** atau siang **`12:00–13:00 WIB`**.

### Aturan Safe Zone & TTS (`scripts/generate_audio.py`)
* **Safe Zone 9:16:** Tanpa `Season3Badge` statis di pojok kiri atas; subtitle kata-per-kata di atas `y: 1480px`, margin kanan minimal `140px`.
* **Hold UI Kritis:** Overlay bukti (`LogTambahanOverlay`, `SuratKlarifikasiOverlay`, `PhoneChatOverlay` instruksi Pak Hendra, `AuditDecisionCard`) wajib font besar kontras tinggi dan ditahan **`3.5–4 detik`** (`105–120 frames`).
* **Register Dialog & Fonetik TTS:**
  * `"gua/lu"` (bukan `"gw"`) untuk obrolan sesama rekan (`Ijal ↔ Lole`, `Lole ↔ Raka`).
  * `"saya/Pak/Bu/Mas"` untuk situasi formal & atasan.
  * `scripts/generate_audio.py` membaca **`line["text"]` langsung** → tulis ejaan fonetik langsung di `text` (`"pe te"`, `"tiga puluh delapan persen"`, `"jam delapan pagi"`, `"we a"`, `"job desk"`).
  * **Hindari em-dash (`—`)** di dalam teks dialog `script.json`; pecah dengan koma, titik, atau `...`.
  * `style` ditulis deskriptif dalam Bahasa Inggris; gunakan `"gemini-3.8-flash-tts"` untuk beat emosional/klimaks/cliffhanger dan `"gemini-3.8-flash-lite-tts"` untuk baseline.
* **Grafis:** Tanpa emoji warna OS di komponen Remotion (gunakan SVG vektor atau teks bersih).

---

## 2. Benang Merah Cerita, Payoff S1–S3 & Jembatan 2027

### Kontinuitas & Payoff *Chekhov's Gun*
| Setup Lama | Payoff di Season 4 (`Tutup Buku`) |
| :--- | :--- |
| **S3 Ep 5 Post-Credit:** Email panggilan Audit Internal jam `08:00 pagi` (`"Tiga staf resign... catatan dari Nusantara... besok jam delapan pagi?!"`) | **S4 Ep 1 Frame 0:** Langsung dibuka jam `07:58` di depan pintu ruang rapat evaluasi. |
| **S3 Ep 3 (`script.json` L111):** Ijal menyuruh Lole *"catat semua kerjaan tambahan lu"* | **S4 Ep 2 & Ep 4:** Lole benar-benar punya buku/spreadsheet **`LOG KERJAAN TAMBAHAN`** lengkap dengan tanggal & jam WA, menjadi bukti kunci di sidang evaluasi. |
| **S3 Ep 5 (`script.json` L112):** Lole *"udah mulai kirim lamaran ke tiga tempat minggu ini"* | **S4 Ep 2:** 1 dari 3 lamaran tembus *interview final*. **S4 Ep 5:** Lole resmi diterima & pindah Senin depan. |
| **S1 Part 2–5 & S3 Ep 4:** Status **Raka** sebagai keponakan Pak Hendra & *ordal* | **S4 Ep 3:** Pak Hendra memaksa Raka tanda tangan surat bahwa angka `+38%` kelalaian staf; Raka berhenti memanggil `"Om"`, beralih ke `"Pak"`, dan menyimpan bukti chat instruksi. **S4 Ep 5:** Raka resign secara dewasa untuk mulai dari nol tanpa fasilitas *ordal*. |
| **S1 Part 3:** **Direktur** (siluet) nutup mata pakai alasan *"kita kan satu keluarga"* | **S4 Ep 4:** Di depan Audit Pusat, Direktur cuci tangan secara dingin saat Pak Hendra mencoba berlindung di balik kalimat *"satu keluarga"*. |
| **S2 Ep 4:** Pak Hendra mencoba menahan hak & paklaring Ijal di ruang HRD (`Bu Sinta`) | **S4 Ep 5 (*Mirror Scene*):** `Bu Sinta` secara objektif mencabut akses & wewenang Pak Hendra di ruangannya sendiri. |
| **S3 Ep 5:** Ijal berkata *"Nggak usah buang tenaga buat ngebales"* | **S4 Ep 1–5:** Ijal **tidak pernah** masuk ke ruang sidang kantor lama; karma diselesaikan internal oleh Bu Sinta, Lole, Raka, dan Direktur. |

### Positioning Pasca-S4 (Jembatan ke 2027)
* **Jangan spill "S4 season terakhir" di balasan komentar sebelum Ep 1 tayang.** Simpan pengumuman penutup saga di framing rilis Ep 4–5 / `CERITA IJAL — TAMAT.` pada Ep 5.
* **Tidak ada teaser `Season 5 — Coming Soon`.** Penutup Ep 5 mengalir organik ke era baru **`Curhat Anonim` (Spesial Weekend naik jadi seri reguler dari 7–8 DM drama kantor yang sudah antri)** dengan Ijal & Lole sebagai pengamat/host.
* **Backlog Bonus Non-Canon (dari komentar `@anggi_suheri`):** *Ijal terbangun di Isekai tapi masih disuruh revisi Excel oleh Raja Iblis bersuara mirip Pak Hendra* — simpan untuk 1 video parodi santai setelah maraton S4 selesai.

---

## 3. Inventaris Aset 3D (*100% Strict Reuse — Zero New Rig & Set*)

### A. Karakter (`season3Quality={true}` Wajib)
Semua karakter sudah tersedia di `src/shared/three/IjalCharacter3D.tsx` & `src/shared/three/OfficeCharacters3D.tsx`:

| Karakter | Voice ID (`kar-voices.json`) | Peran di Season 4 | Catatan Visual / Akting |
| :--- | :--- | :--- | :--- |
| **Pak Hendra** | `voice_r2coi3z0snvd` | Defensif → manipulatif panik → ditinggal sendiri | Pupil bulat `1:1:1`, ekspresi tegang/keringat dingin di Ep 1–5. |
| **Bu Sinta (HRD)** | `voice_hrda1aespbf7` | Gatekeeper objektif & fasilitator Audit Pusat | Pegang map merah evaluasi; rapi, tenang, tegas di Ep 1, 4, 5. |
| **Direktur** (`DirekturBackCharacter3D`) | `voice_blku18o959lr` | Pimpinan yang ikut ditekan Audit & cuci tangan | **Tetap 100% angle belakang/siluet** (konsisten S1–S3). |
| **Audit Pusat** *(Off-screen / Speakerphone)* | `voice_qgihk780suux` (`Klien` dengan bandpass EQ telepon/speakerphone `300Hz–3400Hz`) | Suara tegas Direksi Pusat / Audit Internal | Tanpa model 3D baru; tampil sebagai UI indikator suara `DIREKSI PUSAT • AUDIT` di laptop ruang meeting. |
| **Lole** | `id-id-assistant-1` | Saksi faktual & humor kering (*DM share engine*) | Mata seger (jangan pasang `tiredEyes` karena tidak ada adegan lembur berat!). |
| **Raka** | `voice_e48gckywmef2` | Memutus rantai nepotisme & mulai dari nol | Tenang, dewasa, berhenti canggung/panik mulai Ep 3. |
| **Ijal** | `voice_8mhh7inxn16e` | Sehat di PT Nusantara (Ep 1, telepon Ep 2) & penutup Ep 5 | Otomatis hide hem baju putih saat `season3Quality && isSitting`. |
| **Mas Dimas** | `voice_n7za1a7s4hqu` | Rekan kerja sehat Ijal (Ep 1 Sc 2) | Pasang `leftArmOverride` / `rightArmOverride` bila di meja rapat agar tidak *clipping*. |

### B. 3D Environment Sets (*Sudah Ada di `src/shared/three/sets/`*)
1. **`MeetingRoomSet3D`** (`season3Quality={true}`):
   * `preset="hrd_formal"` → Ruang sidang evaluasi (Ep 1 Sc 1 & 3, Ep 4).
   * `preset="boss_office"`, `nightMode={true}` → Ruang Pak Hendra malam saat menekan Raka (Ep 3).
   * `preset="boss_office"`, `nightMode={false}` (siang dingin) → Pencabutan wewenang Pak Hendra (Ep 5 Sc 1).
2. **`OfficeDeskSet3D`**:
   * `officeVariant="nusantara"` (`morning_bright`) → Beat sehat Ijal & Mas Dimas (Ep 1 Sc 2).
   * `officeVariant="legacy"` (`office_day` / `sunset_orange`) → Meja Lole & percakapan sore (Ep 2 Sc 1 & 3, lorong pamit Raka Ep 5 Sc 1).
3. **`OfficeExteriorStreetSet3D`**:
   * `sunset_orange` → Telepon sore Lole ↔ Ijal (Ep 2 Sc 2).
   * `morning_bright` → Hangout santai Tahun Baru 1 Januari 2027 Ijal & Lole (Ep 5 Sc 2–3).

### C. UI Overlay (*Reuse* + 2 Komponen Ringan Clone Gaya S3)
* **Reuse (`Season2Overlays.tsx` & `Season3Overlays.tsx`):** `S3HookHeadline`, `ClockHUD`, `TimeSkipCard`, `PhoneChatOverlay`, `CliffhangerEndCard` (`~1.5–1.6s`), `QuoteCard`, `TenderScoreCard` (adaptasi menjadi status evaluasi audit di Ep 4).
* **Baru Ringan (Low-Cost 2D Clone `ProposalSlideOverlay`):**
  1. `LogTambahanOverlay` (Ep 2 & Ep 4): Tabel ringkas **`LOG KERJAAN TAMBAHAN — LOLE`** berisi tanggal, jam WA malam, dan tugas di luar jobdesk.
  2. `SuratKlarifikasiOverlay` (Ep 3): Lembar **`SURAT KLARIFIKASI STAF`** yang memaksa pengakuan *"angka 38% murni salah ketik staf"*.
* **Easter Egg `BELUM DI-SPONSOR`:**
  * Dipasang **khusus** pada gelas kopi **Lole** di Ep 2 Sc 1 dan gelas kopi **Ijal & Lole** di Ep 5 Sc 2–3 (adegan santai awal tahun).
  * **Tidak dipasang** di Ep 1, Ep 3, Ep 4, dan Ep 5 Sc 1 agar tensi drama tetap utuh.

---

## 4. Jadwal Maraton & Peta Produksi (1 Hari 1 Episode)

| Tanggal | Target Produksi | Target Tayang (Rekomendasi Jam Libur) | Episode |
| :--- | :--- | :--- | :--- |
| **Jum, 25 Des 2026** *(Malam)* | Finalisasi Master PRD + push Git + batch `script.json` Ep 1–5 | — | Pre-Prod |
| **Sab, 26 Des 2026** | Generate TTS + audit + scene + thumbnail **Ep 1** | **Sen, 28 Des** (`19:30–20:30 WIB`) | **Ep 1: `08:00 Pagi`** |
| **Min, 27 Des 2026** | Generate TTS + audit + scene + thumbnail **Ep 2** | **Sel, 29 Des** (`19:30–20:30 WIB`) | **Ep 2: `Catatan Tambahan`** |
| **Sen, 28 Des 2026** | Generate TTS + audit + scene + thumbnail **Ep 3** | **Rab, 30 Des** (`19:30–20:30 WIB`) | **Ep 3: `Bukan Keponakan Lagi`** |
| **Sel, 29 Des 2026** | Generate TTS + audit + scene + thumbnail **Ep 4** | **Kam, 31 Des** (`12:30` atau `19:30 WIB` — sebelum malam puncak tahun baru) | **Ep 4: `Satu Keluarga?`** |
| **Rab, 30 Des 2026** | Generate TTS + audit + scene + thumbnail **Ep 5** | **Jum, 1 Jan 2027** (`12:00–13:30` atau `19:30 WIB`) | **Ep 5: `Tutup Buku`** |

*(1 hari buffer tersedia di 31 Des untuk QA audio/render ulang bila ada koreksi.)*

---

## 5. Breakdown Produksi & Naskah Dialog Penuh (Ep 1 – Ep 5)

---

### EPISODE 1 — `08:00 Pagi`
* **Slug / Data:** `s4-ep01-delapan-pagi` / `src/data/s4_ep1.ts` | **Estimasi Durasi:** `~70–85 detik` (`~2.100–2.550f`) | **VO:** Tidak ada
* **On-Screen Hook Frame 0 (Mute-First):** `3 STAF RESIGN, BOS DIPANGGIL AUDIT` + `ClockHUD` **`07:58`**
* **3 Varian Hook (`hook-writer`):**
  1. **Stakes + Panic Action *(Rekomendasi — Dipakai)*:** Tight shot tangan Pak Hendra meremas map di depan pintu ruang evaluasi + `ClockHUD` `07:58` + teks `3 STAF RESIGN, BOS DIPANGGIL AUDIT`.
  2. *Line Cold Open:* Langsung suara Audit Pusat `"Tiga orang cabut dalam dua bulan..."` lalu *rewind* 20 detik ke pintu.
  3. *Contrast Hook:* Layar email audit merah di sebelah wajah Pak Hendra yang pucat berkeringat.
* **DM Share Trigger:** `"Tiga orang cabut dari satu divisi dalam dua bulan, dan Bapak masih bilang itu masalah adaptasi?"`

#### Scene 1 — Ruang Sidang Evaluasi (`MeetingRoomSet3D`, `hrd_formal`, `season3Quality`, `vo_delay_frames: 8`)
* *Visual:* Frame 0 langsung menunjukkan `ClockHUD` `07:58` dan Pak Hendra berdiri kaku di depan pintu ruang rapat meremas map. Potong cepat ke dalam ruangan: Bu Sinta duduk rapi pegang map merah, siluet `DirekturBackCharacter3D` di ujung meja, laptop menyala bertuliskan **`DIREKSI PUSAT • AUDIT`**.
* **PAK HENDRA *(gumam panik di luar pintu, `flash-tts`)*:** "Pasti bisa diatur... gua cuma perlu bilang ini murni salah Raka."
* **PAK HENDRA *(masuk ruangan, senyum kaku, `flash-lite-tts`)*:** "Pagi, Pak Direktur, Bu Sinta. Maaf soal tender Nusantara kemarin, itu cuma miskomunikasi internal."
* **BU SINTA *(datar, buka map merah, `flash-lite-tts`)*:** "Kita nggak cuma bahas tender, Pak. Minggu ini ada tiga surat resign dari divisi Bapak, ditambah catatan resmi dari pe te Nusantara soal manipulasi data."
* **PAK HENDRA *(coba ngeles santai, `flash-lite-tts`)*:** "Ya... anak-anak sekarang kan gampang burnout, Bu. Masalah adaptasi aja."
* **AUDIT PUSAT *(via speakerphone, dingin & tajam, EQ VoIP, `flash-tts`)*:** "Tiga orang cabut dari satu divisi dalam dua bulan, dan Bapak masih bilang itu masalah adaptasi?"
* *Reaction Shot:* `CloseUp` Pak Hendra menelan ludah, melirik siluet Direktur berharap dibela. `DirekturBackCharacter3D` tetap diam kaku menatap meja.

#### Scene 2 — PT Nusantara Pagi (`OfficeDeskSet3D`, `officeVariant="nusantara"`, `morning_bright` | `~10–12 detik`)
* *Transisi:* `TimeSkipCard` singkat **`SEMENTARA DI PT NUSANTARA`**.
* *Visual:* Cahaya pagi cerah hangat. Mas Dimas meletakkan mug kecil di samping Ijal yang sedang bekerja tenang.
* **MAS DIMAS *(santai, `flash-lite-tts`)*:** "Catatan kita ke manajemen mereka udah masuk proses audit ternyata, Jal."
* **IJAL *(tenang, fokus, `flash-lite-tts`)*:** "Ya udah, Mas. Biar aturan sana yang jalan. Fokus kita ke proyek baru aja."

#### Scene 3 — Cliffhanger (`MeetingRoomSet3D`, `hrd_formal`, `season3Quality`)
* **AUDIT PUSAT *(speakerphone, tegas, `flash-tts`)*:** "Untuk verifikasi besok, kami nggak mau dengar laporan sepihak dari Bapak lagi."
* **BU SINTA *(menatap lurus Pak Hendra, `flash-tts`)*:** "Kami panggil staf aktif yang tersisa di divisi Bapak sebagai saksi. Atas nama Lole... dan Raka."
* *Eksekusi Cut:* BGM *hard cut* → `sfx_bass_drop` → `CloseUp` Pak Hendra pucat kaku → layar hitam **`BERSAMBUNG...`** (`~1.5s / 45f`).

* **SFX Cue Sheet Ep 1:** `sfx_clock_tick` (`07:58`) → `sfx_room_tension` → `sfx_door_open` → `sfx_paper_slide` → `sfx_ui_pop` (`SEMENTARA DI PT NUSANTARA`) + `bgm_morning_optimistic` (pelan) → `sfx_room_tension` → `sfx_bass_drop` pada **`BERSAMBUNG...`**.

---

### EPISODE 2 — `Catatan Tambahan`
* **Slug / Data:** `s4-ep02-catatan-tambahan` / `src/data/s4_ep2.ts` | **Estimasi Durasi:** `~75–90 detik` (`~2.250–2.700f`) | **VO:** Tidak ada
* **On-Screen Hook Frame 0 (Mute-First):** `BOS MINTA "KOMPAK" SAAT AUDIT` + `LogTambahanOverlay`
* **Easter Egg:** Gelas kopi Lole ber-sleeve **`BELUM DI-SPONSOR`** (Sc 1).
* **3 Varian Hook (`hook-writer`):**
  1. **Visual Proof + Conflict *(Rekomendasi — Dipakai)*:** Frame 0 langsung tight shot **`LOG KERJAAN TAMBAHAN`** penuh tanggal & jam WA + teks `BOS MINTA "KOMPAK" SAAT AUDIT`.
  2. *Quote Hook:* Celetukan kering Lole *"Nulis log lembur ternyata lebih kepake daripada resolusi tahun baru."*
  3. *Good News Tease:* Notif email *Interview Final* di HP Lole lalu langsung dipotong bayangan Pak Hendra mendekat.
* **DM Share Trigger:** `"Untung dulu lu nyuruh gua catat semua kerjaan tambahan. Ternyata nulis log lembur lebih kepake daripada nulis resolusi tahun baru."`

#### Scene 1 — Kubikel Lole, Pagi (`OfficeDeskSet3D`, `officeVariant="legacy"`, `office_day`, `vo_delay_frames: 8`)
* *Visual:* `LogTambahanOverlay` muncul singkat (`3.5 detik` terbaca jelas, `SlowPushIn`): **`14 Okt • 21:40 — Rekap Divisi B`**, **`21 Okt • 22:15 — Revisi Slide Tender`**, **`03 Nov • 20:50 — Laporan Bulanan`**. HP Lole bergetar (`sfx_wa_incoming`): notif **`Undangan Interview Final (Lamaran #2 dari 3)`**.
* **LOLE *(senyum tipis puas, `flash-lite-tts`)*:** "Satu nyangkut juga akhirnya."
* *Visual:* Pak Hendra berjalan cepat ke meja Lole, langsung tersenyum sok akrab.
* **PAK HENDRA *(merendahkan suara, manipulatif, `flash-lite-tts`)*:** "Le... udah dipanggil Bu Sinta buat besok? Kita udah lama kerja bareng loh. Nanti pas ditanya, bilang aja lembur kemarin itu inisiatif tim buat ngejar target ya."
* **LOLE *(diam setengah detik, senyum kering, `flash-tts`)*:** "Inisiatif tim? Pak, revisi tender kemarin jam sepuluh malam itu Bapak yang we a langsung."
* **PAK HENDRA *(muka mulai kaku, `flash-lite-tts`)*:** "Maksud saya jangan diperpanjang, Le. Kalau divisi ini kena evaluasi, kamu juga rugi."

#### Scene 2 — Sore Telepon Ijal (`OfficeExteriorStreetSet3D`, `sunset_orange`)
* *Transisi:* `TimeSkipCard` **`SORE HARINYA`**.
* *Visual:* Split cut ringan Lole berdiri di luar gedung menelepon Ijal.
* **LOLE *(santai tapi lega, `flash-lite-tts`)*:** "Jal, beneran kejadian. Pak Hendra minta gua kompak ngomong bagus besok."
* **IJAL *(penasaran santai, `flash-lite-tts`)*:** "Terus lu jawab apa?"
* **LOLE *(mengangkat buku catatan kecilnya, `flash-tts`)*:** "Untung dulu lu nyuruh gua catat semua kerjaan tambahan. Ternyata nulis log lembur lebih kepake daripada nulis resolusi tahun baru."
* **IJAL *(tertawa kecil tulus, `flash-lite-tts`)*:** "Mantap, Le. Lu nggak perlu ngejelekin siapa-siapa. Cukup kasih lihat tanggal sama faktanya."

#### Scene 3 — Cliffhanger (`OfficeDeskSet3D`, `legacy`, sore agak redup)
* *Visual:* Pak Hendra lewat lagi di dekat meja Lole, menatap tajam.
* **PAK HENDRA *(menekan pelan, `flash-lite-tts`)*:** "Gimana, Le? Besok kita satu suara ya?"
* **LOLE *(menutup buku catatan pelan, tatapan tenang, `flash-tts`)*:** "Tenang, Pak. Besok saya bakal cerita persis sesuai catatan yang saya punya... termasuk yang nggak tertulis di job desk."
* *Eksekusi Cut:* BGM *hard cut* → `sfx_bass_drop` → `CloseUp` rahang Pak Hendra mengeras → layar hitam **`BERSAMBUNG...`** (`~1.5s / 45f`).

* **SFX Cue Sheet Ep 2:** `sfx_ui_pop` (`LogTambahanOverlay`) → `sfx_phone_vibrate` + `sfx_wa_incoming` → `sfx_footsteps_calm` → `sfx_ui_pop` (`SORE HARINYA`) + `sfx_outdoor_breeze_city` + `sfx_phone_ring` → `sfx_paper_slide` (tutup buku) → `sfx_bass_drop` pada **`BERSAMBUNG...`**.

---

### EPISODE 3 — `Bukan Keponakan Lagi`
* **Slug / Data:** `s4-ep03-bukan-keponakan-lagi` / `src/data/s4_ep3.ts` | **Estimasi Durasi:** `~65–80 detik` (`~1.950–2.400f`) | **VO:** Tidak ada
* **On-Screen Hook Frame 0 (Mute-First):** `DIPAKSA JADI KAMBING HITAM OM SENDIRI` + `SuratKlarifikasiOverlay`
* **Easter Egg:** *Tidak dipasang* (tensi drama penuh).
* **3 Varian Hook (`hook-writer`):**
  1. **Conflict Action Hook *(Rekomendasi — Dipakai)*:** Close-up selembar **`SURAT KLARIFIKASI STAF`** + pulpen didorong melintasi meja walnut gelap + teks `DIPAKSA JADI KAMBING HITAM OM SENDIRI`.
  2. *Quote Hook:* Mulai langsung dari kalimat Raka *"Pas untung disebut keluarga, pas ketahuan disebut kelalaian staf."*
  3. *Phone Evidence Hook:* Kilat chat instruksi Pak Hendra `"Pasang aja 38%"` lalu cut ke tatapan dingin Pak Hendra.
* **DM Share Trigger:** `"Enak banget ya. Pas untung disebut keluarga, pas ketahuan disebut kelalaian staf."`

#### Scene 1 — Ruangan Pak Hendra, Malam (`MeetingRoomSet3D`, `boss_office`, `nightMode`, `season3Quality`, `vo_delay_frames: 8`)
* *Visual:* Lampu meja hangat menyorot `SuratKlarifikasiOverlay` (`3.5 detik` terbaca: *"Saya mengakui angka efisiensi +38% murni kelalaian ketik pribadi"*). Pulpen digeser ke arah Raka.
* **PAK HENDRA *(persuasif dingin, `flash-lite-tts`)*:** "Kamu tinggal tanda tangan, Rak. Bilang aja angka efisiensi tiga puluh delapan persen itu salah ketik kamu pas buru-buru."
* **RAKA *(menatap kertas, pelan, `flash-lite-tts`)*:** "Tapi Pak... saya udah jujur di depan klien. Orang Nusantara juga udah pegang catatannya."
* **PAK HENDRA *(merendahkan suara, manipulatif, `flash-tts`)*:** "Di sini yang mutusin itu Direksi, Rak. Kalau saya jatuh, posisi kamu ikut habis. Ingat, siapa dulu yang masukin kamu ke sini pas kamu belum punya pengalaman?"
* *Visual:* `CloseUp` Raka terdiam 1 detik, lalu mengangkat kepala tenang.
* **RAKA *(jernih, datar, `flash-tts`)*:** "Justru karena itu saya capek, Pak."
* **RAKA *(tegas tanpa teriak, `flash-tts`)*:** "Enak banget ya. Pas untung disebut keluarga, pas ketahuan disebut kelalaian staf."

#### Scene 2 — Cliffhanger (`MeetingRoomSet3D`, `boss_office`, `nightMode`)
* **PAK HENDRA *(suara mulai pecah meninggi, `flash-tts`)*:** "Kamu berani ngelawan Om sendiri, Rak?!"
* **RAKA *(tarik napas, berhenti memanggil "Om", `flash-tts`)*:** "Besok di depan Audit, saya nggak bakal pakai alasan keluarga lagi, Pak."
* *Visual:* Raka mendorong pulpen kembali ke arah Pak Hendra (`sfx_paper_slide`), lalu menyalakan layar HP (`PhoneChatOverlay`, tahan **`3.5–4 detik`**, `SlowPushIn`):
  * **Pak Hendra:** *"Pasang aja 38%, besok urusan gampang."*
* **RAKA *(dingin, `flash-tts`)*:** "Bukti chat Bapak masih saya simpan."
* *Eksekusi Cut:* BGM *hard cut* → `sfx_bass_drop` → `CloseUp` wajah Pak Hendra membeku total → layar hitam **`BERSAMBUNG...`** (`~1.5s / 45f`).

* **SFX Cue Sheet Ep 3:** `sfx_room_tension` + `sfx_paper_slide` → `sfx_ui_pop` (`SuratKlarifikasiOverlay`) → `sfx_heartbeat` halus di jeda Raka → `sfx_paper_slide` (dorong pulpen balik) → `sfx_phone_vibrate` (`PhoneChatOverlay`) → `sfx_bass_drop` pada **`BERSAMBUNG...`**.

---

### EPISODE 4 — `Satu Keluarga?` *(Klimaks Konfrontasi)*
* **Slug / Data:** `s4-ep04-satu-keluarga` / `src/data/s4_ep4.ts` | **Estimasi Durasi:** `~85–100 detik` (`~2.550–3.000f`) | **VO:** Tidak ada
* **On-Screen Hook Frame 0 (Mute-First):** `SIDANG EVALUASI AKHIR TAHUN` + `WideShot` meja sidang penuh
* **Easter Egg:** *Tidak dipasang* (klimaks drama penuh).
* **3 Varian Hook (`hook-writer`):**
  1. **Stakes Ensemble Hook *(Rekomendasi — Dipakai)*:** Sudut lebar `hrd_formal` menampilkan Pak Hendra, Bu Sinta, Lole, Raka, siluet Direktur, dan laptop `AUDIT PUSAT` + teks `SIDANG EVALUASI AKHIR TAHUN`.
  2. *Callback Tease Hook:* Teks besar `"KITA KAN SATU KELUARGA?"` di atas wajah Pak Hendra menoleh panik ke siluet Direktur.
  3. *Evidence Stack Hook:* 3 kartu bukti (`EXIT INTERVIEW`, `LOG LEMBUR`, `CHAT 38%`) berurutan cepat di layar.
* **DM Share Trigger:** `"Target itu urusan kerja. Tapi yang nyuruh manipulasi data... bukan saya, Hendra."`

#### Scene 1 — Paparan Fakta di Meja Evaluasi (`MeetingRoomSet3D`, `hrd_formal`, `season3Quality`, `vo_delay_frames: 8`)
* *Visual:* Potong cepat bergantian (`WideShot` → `CloseUp` Bu Sinta → `CloseUp` Lole → `CloseUp` Raka → `OverTheShoulder` siluet Direktur) tiap 2–4 detik.
* **AUDIT PUSAT *(speakerphone, tegas dingin, `flash-tts`)*:** "Kita mulai. Satu klien besar hilang tahun lalu, satu tender gagal bulan ini, dan tiga staf resign beruntun."
* **BU SINTA *(menggeser map merah, `flash-lite-tts`)*:** "Di laporan exit interview tiga staf tersebut, keluhannya seragam. Beban kerja lembur di luar deskripsi, dan pembatalan hak tanpa dasar tertulis."
* **LOLE *(menggeser buku catatan, `flash-lite-tts`)*:** "Ini catatan kerjaan tambahan yang saya terima di luar tugas saya, Bu. Lengkap dengan tanggal dan jam we a nya."
* *Visual:* Tangan Pak Hendra gemetar tipis mencoba memotong, tapi terhenti begitu Raka meletakkan HP di meja.
* **RAKA *(tenang, `flash-tts`)*:** "Dan ini instruksi langsung dari Pak Hendra untuk memasang angka tiga puluh delapan persen di proposal kemarin."

#### Scene 2 — Payoff S1 Part 3 (`Satu Keluarga`)
* *Visual:* Ruang rapat hening sebentar. Pak Hendra menoleh penuh harap ke ujung meja tempat siluet `DirekturBackCharacter3D` duduk.
* **PAK HENDRA *(suara tertahan mulai pecah, `flash-tts`)*:** "Pak Direktur... Bapak tahu sendiri saya cuma ngejar target tahunan biar perusahaan aman. Kan selama ini... kita satu keluarga, Pak."
* *SFX:* `sfx_ding_ironic` super halus (callback ke `"satu keluarga"` S1!) → hening `1 detik`.
* **AUDIT PUSAT *(speakerphone, tajam, `flash-tts`)*:** "Pak Direktur, apa Bapak juga ikut menyetujui metode kerja dan penempatan keluarga tanpa seleksi di divisi ini?"
* *Reaction Shot:* Bahu siluet `DirekturBackCharacter3D` menegang sebentar, lalu kepalanya menoleh dingin ke arah Pak Hendra.

#### Scene 3 — Cliffhanger (`MeetingRoomSet3D`, `hrd_formal`)
* **DIREKTUR *(datar, dingin tanpa empati, `flash-tts`)*:** "Target itu urusan kerja. Tapi yang nyuruh manipulasi data... bukan saya, Hendra."
* *Visual:* Insert cepat overlay **`STATUS AUDIT: TINDAK LANJUT MANAJEMEN`** (adaptasi `TenderScoreCard`, tahan `2.5–3s`).
* *Eksekusi Cut:* BGM *hard cut* → `sfx_bass_drop` → `CloseUp` wajah Pak Hendra hancur ditinggal satu-satunya pelindungnya → layar hitam **`BERSAMBUNG...`** (`~1.5s / 45f`).

* **SFX Cue Sheet Ep 4:** `sfx_room_tension` → `sfx_paper_slide` (3x saat bukti digeser) → `sfx_ding_ironic` (callback `"satu keluarga"`) → `sfx_heartbeat` (`1s` hening) → `sfx_ui_pop` (`TINDAK LANJUT MANAJEMEN`) → `sfx_bass_drop` pada **`BERSAMBUNG...`**.

---

### EPISODE 5 — `Tutup Buku` *(Grand Finale + Selamat Tahun Baru 2027)*
* **Slug / Data:** `s4-ep05-tutup-buku` / `src/data/s4_ep5.ts` | **Estimasi Durasi:** `~90–110 detik` (`~2.700–3.300f`) | **VO:** Tidak perlu (tutup langsung oleh Ijal & Lole!)
* **On-Screen Hook Frame 0 (Mute-First):** `HARI TERAKHIR SANG BOS` + kartu akses/ID diletakkan di meja (*mirror* visual S2 Ep 4!)
* **Easter Egg:** Gelas kopi **`BELUM DI-SPONSOR`** **hanya** di Scene 2–3 (adegan santai Tahun Baru Ijal & Lole).
* **3 Varian Hook (`hook-writer`):**
  1. **Mirror Karma Hook *(Rekomendasi — Dipakai)*:** Close-up kartu akses/ID Pak Hendra diletakkan di meja di depan Bu Sinta + teks `HARI TERAKHIR SANG BOS`.
  2. *New Year Contrast Hook:* Flash cepat ruangan kosong Pak Hendra → cut ke Ijal & Lole pegang kopi `1 JANUARI`.
  3. *Line Hook:* Bu Sinta datar: *"Akses sistem dan wewenang divisi Bapak efektif dicabut hari ini."*
* **DM Share Trigger:** `"Gila ya, akhirnya ganti tahun nggak sambil benerin Excel orang."` + ucapan Tahun Baru Lole.

#### Scene 1 — Konsekuensi (`MeetingRoomSet3D`, `boss_office`, siang dingin → lorong `OfficeDeskSet3D` `legacy`, `vo_delay_frames: 8`)
* *Visual:* Kontras dingin dengan S2 Ep 4. Tidak ada yang berteriak. Pak Hendra duduk kaku sendiri menghadapi Bu Sinta yang berdiri rapi.
* **BU SINTA *(tegas, profesional, `flash-lite-tts`)*:** "Akses sistem dan wewenang divisi Bapak efektif dicabut hari ini. Untuk Direktur juga masuk catatan evaluasi manajemen pusat terkait pengawasan."
* *Visual:* Pak Hendra menunduk meletakkan kartu akses dan kunci ruangan di meja (`sfx_paper_slide`). Kamera menjauh perlahan meninggalkannya sendiri.
* *Cut cepat ke lorong `OfficeDeskSet3D` (`legacy`):* Raka berdiri membawa kardus kecil & map **`SURAT PENGUNDURAN DIRI`**.
* **RAKA *(pelan, lega, `flash-lite-tts`)*:** "Gua mulai dari bawah lagi di tempat lain, Le. Lebih tenang."
* **LOLE *(mengangguk respek, `flash-lite-tts`)*:** "Pelan-pelan, Rak. Masih keburu kok."

#### Scene 2 — `TimeSkipCard`: `1 JANUARI 2027 • AWAL TAHUN` (`OfficeExteriorStreetSet3D`, `morning_bright`)
* *Visual:* Transisi singkat (`36–45 frames`, **rapat tanpa jeda mati**!). Cahaya pagi awal tahun hangat cerah. **Ijal & Lole** duduk santai memegang kopi **`BELUM DI-SPONSOR`**. Tanpa terompet berlebihan.
* **LOLE *(senyum lebar, `flash-lite-tts`)*:** "Resmi keterima, Jal. Mulai Senin gua pindah."
* **LOLE *(nyeruput kopi, `flash-tts`)*:** "Gila ya, akhirnya ganti tahun nggak sambil benerin Excel orang."
* **IJAL *(tertawa lepas, `flash-lite-tts`)*:** "Selamat, Le. Berarti misi tahun lalu tuntas semua."

#### Scene 3 — Jembatan ke `Curhat Anonim` & Closing Tahun Baru *(Langsung Nyambung, Tanpa Jeda 9 Detik!)*
* *Visual:* HP Ijal bergetar 3 kali beruntun (`sfx_phone_vibrate` + `sfx_wa_incoming`). Muncul **`PhoneChatOverlay`** (tahan **`3.5 detik`**, font besar jelas):
  * `Anonim #1:` *"Min, gaji gua ditahan gara-gara..."*
  * `Anonim #2:` *"Min, bos gua nyuruh lembur pas..."*
  * `Anonim #3:` *"Min, gua disuruh gantiin kerjaan..."*
* **LOLE *(melirik HP Ijal, penasaran, `flash-lite-tts`)*:** "Apaan tuh, rame banget?"
* **IJAL *(senyum tipis, menoleh ke Lole lalu ke kamera, `flash-tts`)*:** "Urusan gua udah kelar, Le. Tapi kayaknya... cerita orang di luar sana di tahun baru ini lebih gila lagi."
* *Beat Closing Resmi (Pilihan User — Opsi 1):* Ijal & Lole mengangkat gelas kopi bareng ke arah kamera.
* **IJAL *(hangat, santai, `flash-tts`)*:** "Selamat Tahun Baru ya."
* **LOLE *(nyengir kering, `flash-tts`)*:** "Tahun baru, batas jelas... minimal nggak lembur gratisan lagi."
* *Closing Card (bersih, **`3 detik / 90 frames`**, `bgm_outro_warm` fade halus):*
  * **`CERITA IJAL — TAMAT.`**
  * **`SELAMAT TAHUN BARU 2027`**
  * `Ijal, Lole & @kokbisa.gini`
  * *(Subteks halus)* `Punya cerita kantor yang nggak masuk akal? DM aja.`

* **SFX Cue Sheet Ep 5:** `sfx_room_tension` mereda → `sfx_paper_slide` (kartu akses) → `sfx_footsteps_calm` → `sfx_ui_pop` (`1 JANUARI 2027 • AWAL TAHUN`) → `bgm_outro_warm` + `sfx_outdoor_breeze_city` → `sfx_phone_vibrate` + `sfx_wa_incoming` (x3) → fade out hangat di Closing Card.

---

## 6. Paket Metadata Upload & Brief Thumbnail (*Distinct Composition*)

*(Aturan: export MP4 bersih dari `out/` tanpa watermark; jangan tampilkan label internal `"What-If"`; hindari jam `18:30` saat long weekend — uji `19:30–20:30 WIB` atau `12:00–13:00 WIB`.)*

| Ep | YT Shorts Title (`<=40` chars) | IG / TT Hook Caption (`<=100` chars) | Pin Comment Spesifik | Konsep Thumbnail (Beda Angle Tiap Ep!) |
| :--- | :--- | :--- | :--- | :--- |
| **Ep 1** | `3 Staf Resign, Bos Dipanggil Audit!` | `Kalah tender, 3 orang cabut, besok jam 8 pagi bos akhirnya duduk di kursi evaluasi.` | `Kalau satu tim 3 orang resign beruntun, menurut kalian salah anaknya atau salah manajemennya?` | **Extreme Close-Up / Over-the-Shoulder:** punggung Pak Hendra di depan pintu kaca ruang rapat + `ClockHUD 07:58` merah besar. |
| **Ep 2** | `Bos Minta "Kompak" Saat Audit!` | `Untung saran Ijal dulu diturutin Lole: semua kerjaan tambahan dicatat lengkap.` | `Kalian tim nyatet semua lembur & tugas dadakan, atau tim pasrah aja dulu?` | **Flat-lay / Top-Down Angle:** tangan Lole menyorot buku `LOG KERJAAN TAMBAHAN` + gelas kopi di pinggir meja. |
| **Ep 3** | `Dipaksa Jadi Kambing Hitam Omnya` | `Pas untung disebut keluarga, pas ketahuan disebut kelalaian staf.` | `Kalau kalian di posisi Raka, berani nolak perintah Om sendiri atau milih aman dulu?` | **Low-Angle Dramatic:** pulpen & `SURAT KLARIFIKASI` di foreground gelap, wajah Raka tegas di atas cahaya lampu meja. |
| **Ep 4** | `Saat Bos Minta Bela ke Direktur` | `Giliran kena audit, baru ketahuan siapa yang masih mau bilang "satu keluarga".` | `Tebakan kalian bener nggak? Direktur bakal bela Pak Hendra atau cuci tangan duluan?` | **Wide Symmetrical Courtroom Shot:** siluet punggung Direktur mendominasi tengah-depan menghadap Pak Hendra pucat. |
| **Ep 5** | `Tutup Buku: Hari Terakhir Sang Bos` | `Selamat Tahun Baru 2027! Tahun baru, batas jelas, nggak lembur gratisan lagi.` | `Tulis 1 resolusi kerja kalian buat 2027! (Yang punya cerita kantor ajaib, boleh banget DM buat edisi berikutnya)` *(tambahkan candaan caption: "...termasuk buat Raka. Pak Hendra nyusul pas audit kelar.")* | **Warm Split Lighting / Foreground Coffee:** Ijal & Lole bersulang gelas kopi di bawah sinar pagi 1 Januari (ceria kontras dari Ep 1–4 gelap!). |

---

## 7. Checklist Eksekusi Produksi & Verifikasi

* [ ] Batch `src/episodes/s4-ep01..05/script.json` seluruhnya sebelum hari produksi Ep 1 agar maraton 1 hari 1 ep tidak macet di penulisan naskah.
* [ ] Semua `line["text"]` sudah memakai ejaan fonetik bersih (`"gua/lu"`, `"pe te"`, `"we a"`, `"job desk"`, `"tiga puluh delapan persen"`), **0 em-dash (`—`)**, dan `style` Bahasa Inggris.
* [ ] Seluruh karakter memakai **`season3Quality={true}`** (`DirekturBackCharacter3D` tetap 100% belakang/siluet; `LoleCharacter3D` tanpa `tiredEyes`; `MasDimasCharacter3D` memakai override lengan di meja bila duduk).
* [ ] `vo_delay_frames` pembuka tiap episode ketat (`6–12 frames`), frame `0` langsung ada konflik + `S3HookHeadline` terbaca tanpa suara.
* [ ] Seluruh overlay bukti (`LogTambahanOverlay`, `SuratKlarifikasiOverlay`, `PhoneChatOverlay`) ditahan **`3.5–4 detik`**.
* [ ] Easter egg **`BELUM DI-SPONSOR`** hanya aktif di Ep 2 Sc 1 dan Ep 5 Sc 2–3.
* [ ] Penutup Ep 5 rapat tanpa jeda 9 detik, memakai closing **Ijal & Lole** + **`SELAMAT TAHUN BARU 2027`** + jembatan **DM `Curhat Anonim`** (tanpa `Season 5 — Coming Soon`).
* [ ] Audit audio TTS per telinga + cek salah dengar `timing.json` + jangan render final MP4 sebelum preview tiap episode disetujui.
* [ ] Jangan commit `.env`, video `out/`, audio `public/episodes/`, atau thumbnail ke Git.
