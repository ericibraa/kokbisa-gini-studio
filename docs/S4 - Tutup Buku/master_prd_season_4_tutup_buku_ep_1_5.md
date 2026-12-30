# MASTER PRD: Mini-Series 3D Video — "Cerita Ijal • Season 4 (Finale Saga)"

**Target Channel:** `@kokbisa.gini`  
**Judul Payung:** *Tutup Buku*  
**Cakupan:** Episode 1 s.d. Episode 5 (Grand Finale Saga Kantor Lama + Penutup Tahun Baru 2027)  
**Jadwal Rilis Maraton:** `28 Desember 2026` – `1 Januari 2027` *(1 hari 1 episode)*  
**Versi:** Final Produksi
**Tujuan Dokumen:** Panduan produksi *end-to-end* untuk eksekusi maraton berbasis **reuse aset 3D Season 1–3 dan fondasi Studio V2 yang sudah tersedia** (tanpa rig karakter atau set 3D baru), lengkap dengan **naskah dialog penuh**, perbaikan berbasis data Insights S3 Ep 5, *DM Share Trigger* di tiap episode, SFX cue sheet, dan paket upload lintas platform (`IG Reels`, `TikTok`, `YT Shorts`, `FB Reels`).

---

## 1. Spesifikasi Teknis Global & Evaluasi Data S3 Ep 5

* **Resolusi & Aspect Ratio:** `1080 x 1920` (Vertikal 9:16), **`30 FPS`**
* **Target Durasi (Sweet Spot Maraton & Watch-Through):**
  * **Ep 1:** `~65–90 detik` (`~1.950–2.700 frames`)
  * **Ep 2–3:** durasi mengikuti VO dan kesaksian lengkap (perkiraan `~90–120 detik`, bukan batas maksimum). Jangan memotong payoff untuk mengejar durasi.
  * **Ep 4 (Klimaks):** `~105–115 detik` (`~3.150–3.450 frames`, mengikuti VO aktual; ruang 90–120s)
  * **Ep 5 (Grand Finale + Tahun Baru 2027):** `~100–115 detik` (ideal 105–115s; mengikuti VO aktual)
* **Tech Stack:** Remotion, `@remotion/three`, Gemini TTS (`scripts/generate_audio.py`, voice ID di `src/episodes/kar-voices.json`).
* **Arsitektur Data-Driven:**
  * Pisahkan data episode ke `src/data/s4_ep1.ts` s.d. `src/data/s4_ep5.ts` dan folder `src/episodes/s4-ep01-...` s.d. `s4-ep05-...`.
  * Gunakan *preset* kamera dinamis (`CloseUp`, `Medium2Shot`, `OverTheShoulder`, `WideShot`, `SlowPushIn`) dengan **pattern interrupt tiap 2–4 detik**.

### 4 Aturan Produksi dari Evaluasi Insights IG Reels S3 Ep 5
*(Snapshot awal Insights S3 Ep 5, usia ~2,5 jam menurut catatan produksi: Tayangan `3.981`, Pemirsa `1.996`, AVD `44 dtk` dari `93 dtk`, Suka `9,0%`, Simpan `0,8%`, Komentar `0,6%`, **Lewati/Skip `40,9%`**, **Bagikan/DM Sends `0,0%` (`1` share)**.)*
1. **0–3 detik (frame 0–90) wajib ramah non-follower:** Jangan mulai episode dengan kalimat formal panjang atau `vo_delay_frames` tinggi (`18–36f` tanpa aksi). Set `vo_delay_frames` awal **`6–12 frames`** saja dan langsung lempar *stakes* universal + `S3HookHeadline` sejak frame `0` (bisa dipahami penonton asing tanpa nonton S1–S3).
2. **Minimal 1 *DM Send Trigger* Tajam di Tiap Episode:** Setiap episode wajib memuat 1 kalimat/momen *"ini bos/kantor gua banget"* (via celetukan Lole, jurus manipulatif Pak Hendra, atau tamparan fakta Audit/Raka) untuk mendorong `Bagikan` keluar dari `0,0%`.
3. **Rapatkan Transisi Akhir Ep 5:** Hindari jeda mati `>3 detik` sebelum adegan penutup (seperti `vo_delay_frames: 280` di `s5_post_credit` S3 Ep 5 yang mematahkan kurva akhir sekitar `1:10–1:15`).
4. **Jadwal sebagai eksperimen, bukan kepastian:** usulan Senin 28 Desember **18:30 WIB** serentak, berdasarkan slot aktivitas Metricool IG/TikTok dan ritme rilis yang sudah familier. Tanggal 31 Desember dan 1 Januari dapat diuji berbeda hanya setelah disetujui. Jangan mengklaim jam terbaik secara kausal. Snapshot Metricool 26 Des 18:36 WIB mencatat 5.779 views, AVD 56,323 detik, skip 40,1%, dan 3 shares; usia publikasi mendekati 24 jam masih perkiraan dan waktu penyegaran data tidak terverifikasi. Ini mendukung hipotesis perlunya hook manusiawi, bukan bukti bahwa durasi atau jam tayang menyebabkan hasil tersebut.

### Busur Emosi & Aturan Editorial
* **Timeline cerita:** Ep 1 rapat awal pukul 08:00; Ep 2 kembali ke hari rapat awal (pagi menuju sore), lalu kembali ke ruang verifikasi keesokan paginya untuk kesaksian Lole; Ep 3 memberi jawaban awal Raka di ruang audit, menelusuri tekanan pada malam sebelum verifikasi dengan penanda waktu jelas, kemudian kembali untuk kesaksian lengkap dan respons Audit; Ep 4 melanjutkan verifikasi, pengawasan Direktur dan keputusan sementara; Ep 5 pelaksanaan keputusan dan lompatan waktu 1 Januari. Tanggal rilis tidak harus sama dengan tanggal kejadian fiktif.
* **Pertanyaan utama per episode:** Ep 1 siapa yang akan dipanggil untuk bersaksi; Ep 2 Lole memilih jujur dan menyampaikan kesaksiannya secara lengkap, lalu giliran Raka; Ep 3 Raka menolak perlindungan nepotisme dan memberi kesaksian serta menerima tanggung jawab; Ep 4 apakah pihak yang punya kuasa benar-benar dimintai pertanggungjawaban; Ep 5 apakah Ijal dan orang-orang yang pernah terjebak bisa hidup dengan batas yang sehat.
* Ijal tidak boleh menjadi penyelamat atau ikut sidang kantor lama. Ia membantu Lole berpikir, tetapi Lole memilih sendiri. Raka telah jujur di S3 Ep 4; di S4 ia menerima tanggung jawab atas pilihannya sendiri.
* Jadikan fakta dan tindakan sebagai payoff. Hindari dua ending identik berupa ancaman, atau hasil audit yang ditunda tanpa perkembangan. Ep 4 memberi keputusan sementara yang konkret; Ep 5 memperlihatkan pelaksanaan dan pemulihan.
* Ini bukan panduan hukum atau simulasi prosedur audit universal. Jangan menyamakan pencabutan akses/wewenang dengan PHK. Direktur juga diperiksa atas pengawasan; HRD menjalankan perbaikan, bukan sekadar menghukum bos.
* Penutup emosional didahulukan. `Curhat Anonim` tetap lane weekend; Dunia Ijal melanjutkan kehidupan karakter setelah S4 sebagai semesta episodik; penutup ini bukan teaser season baru.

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
| **S3 Ep 3 (`script.json` L111):** Ijal menyuruh Lole *"catat semua kerjaan tambahan lu"* | **S4 Ep 2:** Lole benar-benar punya buku/spreadsheet **`LOG KERJAAN TAMBAHAN`** lengkap dengan tanggal & jam WA, disampaikan dalam kesaksian Ep 2 dan dicocokkan dengan temuan audit di Ep 4. |
| **S3 Ep 5 (`script.json` L112):** Lole *"udah mulai kirim lamaran ke tiga tempat minggu ini"* | **S4 Ep 2:** 1 dari 3 lamaran tembus *interview final*. **S4 Ep 5:** Lole resmi diterima & pindah Senin depan. |
| **S1 Part 2–5 & S3 Ep 4:** Status **Raka** sebagai keponakan Pak Hendra & *ordal* | **S4 Ep 3:** Pak Hendra memaksa Raka tanda tangan surat bahwa angka `+38%` kelalaian staf; Raka yang sudah pernah mengaku jujur di S3 kini menolak perlindungan nepotisme, beralih dari `"Om"` ke `"Pak"`, dan siap menanggung konsekuensi bagi dirinya. **S4 Ep 5:** Raka mengajukan pengunduran diri untuk mulai dari nol tanpa fasilitas *ordal*. |
| **S1 Part 3:** **Direktur** (siluet) nutup mata pakai alasan *"kita kan satu keluarga"* | **S4 Ep 4:** Di depan Audit Pusat, Direktur cuci tangan saat Pak Hendra mengulang *"satu keluarga"*; Audit juga meminta pertanggungjawaban Direktur atas pengawasannya. |
| **S2 Ep 4:** Pak Hendra mencoba menahan hak & paklaring Ijal di ruang HRD (`Bu Sinta`) | **S4 Ep 4–5 (*Mirror Scene*):** Audit memutuskan penonaktifan wewenang sementara; Bu Sinta melaksanakan pencabutan akses & wewenang di ruang Pak Hendra dan meninjau pembagian kerja serta hak staf. |
| **S3 Ep 5:** Ijal berkata *"Nggak usah buang tenaga buat ngebales"* | **S4 Ep 1–5:** Ijal **tidak pernah** masuk ke ruang sidang kantor lama; karma diselesaikan internal oleh Bu Sinta, Lole, Raka, dan Direktur. |

### Positioning Pasca-S4 (Penutup ke 2027)
* **Jangan spill "S4 season terakhir" di balasan komentar sebelum Ep 1 tayang.** Simpan pengumuman penutup saga di framing rilis Ep 4–5 / `SAGA KANTOR LAMA — TAMAT.` pada Ep 5.
* **Tidak ada teaser `Season 5 — Coming Soon`.** Tutup saga Ijal secara utuh. `Curhat Anonim` tetap Spesial Weekend; arah utama pasca-S4 adalah Dunia Ijal, cerita episodik yang melanjutkan kehidupan para karakter. Jangan menjanjikan tanggal mulai, mempromosikan format baru, atau menambahkan teaser pada kartu penutup.
* **Backlog Bonus Non-Canon (dari komentar `@anggi_suheri`):** *Ijal terbangun di Isekai tapi masih disuruh revisi Excel oleh Raja Iblis bersuara mirip Pak Hendra* — simpan untuk 1 video parodi santai setelah maraton S4 selesai.

---

## 3. Inventaris Aset 3D (*Reuse — Zero New Rig & Set*)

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
   * `preset="hrd_formal"` → Ruang sidang evaluasi (Ep 1 Sc 1, 3 & 4; Ep 2 Sc 4; Ep 3 pembuka & kesaksian; Ep 4).
   * `preset="boss_office"`, `nightMode={true}` → Ruang Pak Hendra malam saat menekan Raka (Ep 3).
   * `preset="boss_office"`, `nightMode={false}` (siang dingin) → Pencabutan wewenang Pak Hendra (Ep 5 Sc 1).
2. **`OfficeDeskSet3D`**:
   * `officeVariant="nusantara"` (`morning_bright`) → Beat sehat Ijal & Mas Dimas (Ep 1 Sc 2).
   * `officeVariant="legacy"` (`office_day` / `sunset_orange`) → Meja Lole & percakapan sore (Ep 2 Sc 1 & 3, lorong pamit Raka Ep 5 Sc 1).
3. **`OfficeExteriorStreetSet3D`**:
   * `sunset_orange` → Sisi Lole saat telepon sore (Ep 2 Sc 2).
4. **`Neighborhood` / teras rumah Ijal (Studio V2):** sisi Ijal saat telepon sore Ep 2 Sc 2. Ijal sendirian, busana kasual, satu mug kopi, cahaya sore; bukan setup tiga kursi dan tiga mug pada kisah Januari Dunia Ijal.
   * Ep 5 Sc 2–3 memakai `Patio` Dunia Ijal P1 di halaman teras dengan cahaya pagi Neighborhood.

### C. UI Overlay (*Reuse* + 2 Komponen Ringan Clone Gaya S3)
* **Reuse (`Season2Overlays.tsx` & `Season3Overlays.tsx`):** `S3HookHeadline`, `ClockHUD`, `TimeSkipCard`, `PhoneChatOverlay`, `CliffhangerEndCard` (`~1.5–1.6s`), `QuoteCard`, `TenderScoreCard` (adaptasi menjadi status evaluasi audit di Ep 4).
* **Baru Ringan (Low-Cost 2D Clone `ProposalSlideOverlay`):**
  1. `LogTambahanOverlay` (Ep 2; callback visual singkat Ep 4): Tabel ringkas **`LOG KERJAAN TAMBAHAN — LOLE`** berisi tanggal, jam WA malam, dan tugas di luar jobdesk.
  2. `SuratKlarifikasiOverlay` (Ep 3): Lembar **`SURAT KLARIFIKASI STAF`** yang memaksa pengakuan *"angka 38% murni salah ketik staf"*.
* **Easter Egg `BELUM DI-SPONSOR`:**
  * Dipasang **khusus** pada gelas kopi **Lole** di Ep 2 Sc 1.
  * **Tidak dipasang** di Ep 1, Ep 3, Ep 4, dan Ep 5 Sc 1 agar tensi drama tetap utuh.

---

## 4. Jadwal Maraton & Peta Produksi (1 Hari 1 Episode)

| Tanggal | Target Produksi | Target Tayang (Usulan, belum dijadwalkan) | Episode |
| :--- | :--- | :--- | :--- |
| **Jum, 25 Des 2026** *(Malam)* | Finalisasi Master PRD + push Git + batch `script.json` Ep 1–5 | — | Pre-Prod |
| **Sab, 26 Des 2026** | Generate TTS + audit + scene + thumbnail **Ep 1** | **Sen, 28 Des** `18:30 WIB` (usulan serentak) | **Ep 1: `08:00 Pagi`** |
| **Min, 27 Des 2026** | Generate TTS + audit + scene + thumbnail **Ep 2** | **Sel, 29 Des** `18:30 WIB` (usulan serentak) | **Ep 2: `Catatan Tambahan`** |
| **Sen, 28 Des 2026** | Generate TTS + audit + scene + thumbnail **Ep 3** | **Rab, 30 Des** `18:30 WIB` (usulan serentak) | **Ep 3: `Bukan Keponakan Lagi`** |
| **Sel, 29 Des 2026** | Generate TTS + audit + scene + thumbnail **Ep 4** | **Kam, 31 Des** `18:30 WIB` (default; opsi siang jika disetujui) | **Ep 4: `Satu Keluarga?`** |
| **Rab, 30 Des 2026** | Generate TTS + audit + scene + thumbnail **Ep 5** | **Jum, 1 Jan 2027** `18:30 WIB` (default; opsi siang jika disetujui) | **Ep 5: `Tutup Buku`** |

*(Jadwal produksi awal adalah target, bukan status selesai. Per 26 Des malam belum ada render. Prioritas: batch naskah lalu Ep 1 siap sebelum Senin 28 Des; tetap gunakan 31 Des sebagai buffer untuk QA audio/render ulang bila memungkinkan.)*

---

## 5. Breakdown Produksi & Naskah Dialog Penuh (Ep 1 – Ep 5)

---

### EPISODE 1 — `08:00 Pagi`
* **Slug / Data:** `s4-ep01-delapan-pagi` / `src/data/s4_ep1.ts` | **Estimasi Durasi:** `~65–80 detik` (`~1.950–2.400f`) | **Narator:** Tidak ada
* **On-Screen Hook Frame 0:** `3 STAF RESIGN, BOS DIPANGGIL AUDIT` + `ClockHUD` **`07:58`**
* **3 Varian Hook:** (1) **Dipakai:** close-up tangan Hendra meremas map, jam 07:58, suara pertanyaan Audit masuk pada 6–8f sebagai J-cut singkat; (2) email audit merah dan wajah pucat; (3) map tiga resign bergeser di meja. 
* **DM Share Trigger:** `"Tiga orang resign dari divisi Bapak. Semua salah mereka?"`
* **Beat:** hook 0–3s → fakta audit 3–38s → Ijal kontras 38–50s → saksi 50–akhir. Durasi final mengikuti TTS dan hold UI.

#### Scene 1 — Ruang Sidang Evaluasi (`MeetingRoomSet3D`, `hrd_formal`, `season3Quality`, `vo_delay_frames: 8`)
* *Visual:* Frame 0 jam 07:58, tangan Pak Hendra meremas map di depan pintu; pertanyaan Audit masuk sebagai **J-cut**, langsung potong ke wajah Hendra di dalam ruangan saat kalimat selesai. Bu Sinta dengan map merah, Direktur siluet, laptop **`DIREKSI PUSAT • AUDIT`**. Hindari mengulang pertanyaan.
* **AUDIT PUSAT *(dingin, tegas, flash-tts, EQ speakerphone)*:** "Tiga orang resign dari divisi Bapak. Semua salah mereka?"
* **PAK HENDRA *(senyum kaku, flash-lite-tts)*:** "Anak-anak sekarang gampang burnout, Pak. Masalah adaptasi aja."
* **BU SINTA *(datar, buka map merah, flash-lite-tts)*:** "Dalam dua bulan, tiga staf mengundurkan diri. Kami juga menerima catatan resmi dari pe te Nusantara soal data proposal yang tidak sesuai."
* **PAK HENDRA *(defensif, flash-lite-tts)*:** "Soal tender itu cuma miskomunikasi internal, Bu. Angkanya Raka yang pegang."
* **AUDIT PUSAT *(tegas, flash-tts)*:** "Kalau masalahnya cuma satu staf, kenapa tiga orang di divisi yang sama memilih pergi?"
* *Reaction:* Close-up mata Hendra melirik Direktur; Direktur tidak menjawab. Bukan monolog tambahan.

#### Scene 2 — PT Nusantara Pagi (`OfficeDeskSet3D`, `officeVariant="nusantara"`, `morning_bright`, ~10–12s)
* *Transisi:* `TimeSkipCard` **`SEMENTARA DI PT NUSANTARA`**. Mas Dimas meletakkan mug di samping Ijal.
* **MAS DIMAS *(santai, flash-lite-tts)*:** "Catatan kita ke manajemen mereka udah masuk proses audit ternyata, Jal."
* **IJAL *(tenang, flash-lite-tts)*:** "Ya udah, Mas. Biar proses di sana yang jalan. Kita fokus ke proyek baru aja."

#### Scene 3 — Cliffhanger (`MeetingRoomSet3D`, `hrd_formal`)
* **AUDIT PUSAT *(tegas, flash-tts)*:** "Besok kami verifikasi langsung ke staf. Kami perlu dengar dari mereka, bukan cuma dari Bapak."
* **BU SINTA *(menatap Hendra, flash-tts)*:** "Kami panggil dua staf aktif sebagai saksi. Lole... dan Raka."
* *Cut:* CloseUp Hendra kaku → lanjut ke verifikasi keesokan pagi.

#### Scene 4 — Verifikasi keesokan pagi (cut EP1 yang sudah tayang)
* *Visual:* Lole dan Raka masuk dan duduk di hadapan Hendra serta Bu Sinta; laptop Audit Pusat aktif.
* **BU SINTA:** "Silakan duduk. Kami ingin dengar keterangan kalian langsung."
* **AUDIT PUSAT:** "Apa benar semua pekerjaan tambahan itu inisiatif kalian sendiri?"
* *Cut:* Lole melirik Raka dan menarik napas sebelum menjawab → **`BERSAMBUNG...`**. EP2 membayar jawaban Lole pada akhir episode.
* **SFX:** `sfx_clock_tick` → `sfx_room_tension` → `sfx_paper_slide` → `sfx_ui_pop` + `bgm_morning_optimistic` pelan → `sfx_room_tension` → `sfx_bass_drop`. Jangan menambah jeda pintu sebelum dialog pertama.

---

### EPISODE 2 — `Catatan Tambahan`
* **Slug / Data:** `s4-ep02-catatan-tambahan` / `src/data/s4_ep2.ts` | **Estimasi Durasi:** `~90–120 detik` (mengikuti VO; tidak ada batas maksimum yang memotong kesaksian) | **Narator:** Tidak ada
* **Hook Frame 0:** `BOS NYURUH LOLE BOHONG SAAT AUDIT` + `LogTambahanOverlay`
* **3 Varian Hook:** (1) **Dipakai:** wajah Lole + log lembur dan suara Hendra "Bilang aja lemburnya inisiatif tim" langsung; (2) Lole melihat email interview; (3) celetukan resolusi tahun baru.
* **Easter Egg:** gelas Lole `BELUM DI-SPONSOR` hanya Sc 1.
* **DM Share Trigger:** `"Ternyata nulis log lembur lebih kepake daripada nulis resolusi tahun baru."`
* **Beat:** tekanan → risiko nyata + telepon Ijal → keputusan Lole → keesokan pagi, kesaksian Lole lengkap → giliran Raka. Pertahankan semua adegan dan VO Scene 1–3 yang telah dibuat; hanya revisi visual telepon dan tambahkan Scene 4.

#### Scene 1 — Kubikel Lole, pagi setelah rapat awal Ep 1 (`OfficeDeskSet3D`, legacy, `office_day`, `vo_delay_frames: 8`)
* *Visual:* Hook wajah Lole dengan label waktu **`SEHARI SEBELUM KESAKSIAN`**. Hendra sudah di sisi meja; `LogTambahanOverlay` ditahan 3,5–4s: **`14 Okt • 21:40 — Rekap Divisi B`**, **`21 Okt • 22:15 — Revisi Slide Tender`**, **`03 Nov • 20:50 — Laporan Bulanan`**. Log ditampilkan sebagai catatan Lole, bukan bukti tunggal tanpa verifikasi. Gelas kopi di meja.
* **PAK HENDRA *(sok akrab, flash-lite-tts)*:** "Le, pas ditanya Audit besok, bilang aja lemburnya inisiatif tim buat ngejar target."
* **LOLE *(senyum kering, flash-tts)*:** "Inisiatif tim? Pak, revisi tender jam sepuluh malam itu Bapak yang chat langsung."
* **PAK HENDRA *(merendahkan suara, flash-tts)*:** "Kalau divisi ini kena evaluasi, kamu juga ikut dinilai, Le. Pikirin baik-baik."
* *Visual:* Hendra pergi. HP Lole bergetar: **`Undangan Interview Final • Lamaran #2 dari 3`**. Senyum lega sesaat lalu wajah berpikir. Interview belum menjamin pekerjaan.

#### Scene 2 — Sore telepon Ijal (luar kantor Lole ↔ teras rumah Ijal)
* *Transisi:* `TimeSkipCard` **`SORE HARINYA`**. Lole di area luar kantor (`OfficeExteriorStreetSet3D`, `sunset_orange`), Ijal sedang ngopi sendiri di depan rumah (`Neighborhood` Studio V2), mengenakan busana kasual. Pertahankan VO yang sudah dibuat dan wajah Ijal; gunakan reverse cut telepon dengan kedua lokasi jelas berbeda. Callback visual Dunia Ijal tanpa teaser teks atau setup tiga kursi Januari.
* **LOLE *(gelisah, flash-lite-tts)*:** "Jal, Pak Hendra minta gua kompak besok. Katanya posisi gua juga bisa kena."
* **IJAL *(tenang, flash-lite-tts)*:** "Lu punya catatan, kan?"
* **LOLE *(mengangkat buku, humor kering, flash-tts)*:** "Untung dulu lu nyuruh gua catat semua kerjaan tambahan. Ternyata nulis log lembur lebih kepake daripada nulis resolusi tahun baru."
* **IJAL *(hangat, flash-lite-tts)*:** "Lu nggak perlu ngejelekin siapa-siapa. Cukup kasih lihat tanggal sama faktanya. Tapi keputusan ada di lu, Le."
* **LOLE *(menghela napas, flash-lite-tts)*:** "Iya. Gua nggak mau bohong cuma biar dianggap kompak."

#### Scene 3 — Keputusan Lole (`OfficeDeskSet3D`, legacy, `sunset_orange`)
* *Visual:* Lole kembali ke meja, buku dan HP terbuka. Chat dari Pak Hendra: **`Ingat ya, Le. Besok kita satu suara.`** Tahan 3,5s (tidak ada konfrontasi ulang). Lole mengetik balasan; tampilkan kata-kata jelas.
* **LOLE *(membaca balasannya pelan, tenang tetapi tegas, flash-tts)*:** "Saya nggak mau nyalahin siapa-siapa, Pak. Tapi saya juga nggak mau bohong."
* *Visual:* `sfx_wa_outgoing`, tanda pesan terkirim. Lole memasukkan buku ke tas. Pilihan sudah ia ambil; transisi langsung ke keesokan pagi. Jangan pasang end card di sini.

#### Scene 4 — Kesaksian Lole, keesokan pagi (`MeetingRoomSet3D`, `hrd_formal`)
* *Transisi:* **`KEESOKAN PAGINYA — VERIFIKASI AUDIT • 08:00`**. Sambung komposisi akhir Ep 1: Lole dan Raka sudah duduk, Lole melirik Raka lalu menatap laptop. Audit Pusat sebelumnya bertanya "Apa benar semua pekerjaan tambahan itu inisiatif kalian sendiri?"; tidak perlu mengulang pertanyaan atau adegan masuk.
* **LOLE *(tenang, berani, flash-tts)*:** "Bukan semua, Pak. Sebagian pekerjaan tambahan itu instruksi langsung Pak Hendra."
* **LOLE *(buka buku, faktual, flash-tts)*:** "Ini catatan tugas tambahan yang saya terima, Bu. Tanggal sama jam chat-nya lengkap."
* *Visual:* Lole membuka buku, menggeser ke meja dan memperlihatkan `LogTambahanOverlay` 3,5–4s: 14 Okt 21:40, 21 Okt 22:15, 03 Nov 20:50 beserta tugasnya. Pertahankan kesaksian dan bukti utuh. Hendra hendak menyela, tegang; Bu Sinta menatap catatan, lalu mengalihkan pandangannya ke Raka.
* **BU SINTA *(tegas, mengajak bicara tanpa menghakimi, flash-tts)*:** "Kalau kamu, Raka? Apa yang sebenarnya terjadi?"
* **RAKA *(tarik napas, bersiap jujur, flash-tts)*:** "Sebenernya, Bu..."
* *Cut:* close-up Raka sebelum ia menyampaikan kesaksian; Hendra melihatnya gelisah. BGM hard cut → **`BERSAMBUNG...`** (45f). Tidak menyingkat jawaban Lole demi durasi; jawaban substantif Raka menjadi payoff Ep 3.
* *Produksi tambahan:* Gemini hanya menghasilkan VO Scene 4 dengan identitas suara konsisten; jangan regenerate Scene 1–3 yang disetujui. Codex menambahkan scene dengan timing aktual, menjaga sinkron caption/lip-sync dan menggunakan satu jalur audio (MP3 dengan delay sekali, atau premix dari frame 0). Cek di Remotion Studio sebelum render final.
* **SFX:** `sfx_ui_pop` (log) → `sfx_phone_vibrate` + `sfx_wa_incoming` (interview) → `sfx_footsteps_calm` → ambience luar kantor / teras rumah + `sfx_phone_ring` → `sfx_wa_incoming` / `sfx_wa_outgoing` → `sfx_paper_slide` (tas) → ambience ruang audit + foley buku di meja → `sfx_bass_drop` (giliran Raka).

---

### EPISODE 3 — `Bukan Keponakan Lagi`
* **Slug / Data:** `s4-ep03-bukan-keponakan-lagi` / `src/data/s4_ep3.ts` | **Estimasi Durasi:** `~90–110 detik` (mengikuti VO dan kesaksian penuh) | **Narator:** Tidak ada
* **Hook Frame 0:** `DIPAKSA JADI KAMBING HITAM OM SENDIRI` di wajah Raka dalam ruang audit. Raka langsung memberi jawaban pertama. Surat dan pulpen muncul sesudah penonton memahami bahwa adegan berikutnya adalah flashback.
* **3 Varian Hook:** (1) **Dipakai:** Raka mengawali kesaksian di ruang audit, lalu flashback; (2) quote keluarga; (3) insert chat 38%.
* **DM Share Trigger:** `"Pas untung disebut keluarga, pas ketahuan disebut kelalaian staf."`
* **Beat:** jawaban awal Raka di ruang audit → flashback tekanan Hendra semalam → Raka menolak dan mengakui tanggung jawabnya, Om menjadi Pak → kembali ke ruang audit untuk kesaksian lengkap, bukti, respons Audit, dan pertanyaan baru mengenai tanggung jawab pimpinan. Easter egg tidak dipasang.
* **Estimasi revisi setelah preview:** pembuka 5–8s, pertahankan flashback sekitar 50s, kesaksian akhir 25–35s serta reaksi/end card; total kira-kira 85–100s, mengikuti VO aktual dan boleh lebih panjang jika perlu. Jangan pendekkan isi cerita.

#### Scene 0 — Sambungan langsung akhir EP2 (ruang audit, pagi)
* *Visual:* gunakan komposisi akhir EP2 yang sudah tayang: posisi duduk Raka/Lole/Hendra/Bu Sinta, cahaya dan buku Lole sudah di meja, laptop Audit aktif. Hook dari frame 0. Mulut Raka dan tatapannya kepada Bu Sinta/Audit terlihat. Tidak perlu mengulang pertanyaan Bu Sinta atau kalimat “Sebenernya, Bu...” dari EP2.
* **RAKA *(menjawab gugup tetapi mulai tegas, flash-tts, masuk 6–12f)*:** "Angka tender itu bukan salah ketik, Bu. Semalam saya disuruh ngaku salah."
* *Reaction:* Bu Sinta memandang Raka, Hendra terpukul; beri jeda singkat 0,5–0,8s. Cut ke wide/two-shot ruang Hendra yang jelas berbeda, dengan label besar kontras **`SEMALAM — SEBELUM VERIFIKASI`** terbaca sekitar 2–3s di atas aksi. Suara Hendra **baru** masuk sesudah perpindahan tempat/waktu terlihat; jangan J-cut dialog Hendra di atas wajah Raka dalam audit.

#### Scene 1 — Ruang Pak Hendra, malam sebelum verifikasi (`MeetingRoomSet3D`, `boss_office`, `nightMode`, `season3Quality`, `vo_delay_frames: 8`)
* *Visual:* `SuratKlarifikasiOverlay` dibaca 3,5–4s: **`Saya mengakui angka efisiensi +38% murni kelalaian ketik pribadi`**. Pulpen bergeser ke Raka.
* **PAK HENDRA *(persuasif dingin, flash-lite-tts)*:** "Kamu tinggal tanda tangan, Rak. Bilang angka efisiensi tiga puluh delapan persen itu salah ketik kamu."
* **RAKA *(refleks akrab, ragu, flash-lite-tts)*:** "Tapi Om... saya udah jujur di depan klien. Catatannya juga udah ada."
* **PAK HENDRA *(menekan, flash-tts)*:** "Kalau saya jatuh, posisi kamu ikut habis. Ingat, siapa dulu yang masukin kamu ke sini pas belum punya pengalaman?"
* *Visual:* CloseUp Raka menatap pulpen, jeda 0,7–1s, tangan berhenti gemetar.
* **RAKA *(tenang, flash-tts)*:** "Justru karena itu saya capek."
* **RAKA *(tegas, flash-tts)*:** "Pas untung disebut keluarga, pas ketahuan disebut kelalaian staf."

#### Scene 2 — Pilihan Raka (`MeetingRoomSet3D`, `boss_office`, `nightMode`)
* **PAK HENDRA *(suara pecah, flash-tts)*:** "Kamu berani ngelawan Om sendiri?!"
* **RAKA *(kontrol emosi, flash-tts)*:** "Saya juga salah karena nurut waktu itu. Besok saya siap tanggung konsekuensinya... Pak."
* *Visual:* Ia mendorong pulpen kembali tanpa tanda tangan. Tampilkan `PhoneChatOverlay` selama 3,5–4s: **Pak Hendra: `Pasang aja 38%, besok urusan gampang.`**
* **RAKA *(tenang, flash-tts)*:** "Bukti chat Bapak masih saya simpan. Besok saya kasih ke Audit."
* *Cut:* Hendra membeku → kembali ke ruang audit dengan label **`KEMBALI KE RUANG AUDIT — PAGI INI`**. Jangan pasang end card di sini.

#### Scene 3 — Kesaksian Raka (`MeetingRoomSet3D`, `hrd_formal`)
* *Visual:* kembali ke sudut audit yang sama; label **`KEMBALI KE RUANG AUDIT — PAGI INI`** terlihat jelas. Raka mengambil HP dan menaruhnya di meja audit dekat buku Lole yang tetap di tempat. Tampilkan `PhoneChatOverlay` 3,5–4s: Pak Hendra `Pasang aja 38%, besok urusan gampang.` Arahkan layar secara fisik ke Bu Sinta/laptop Audit; bukan HP melayang atau insert yang terputus dari aksi. Hendra berusaha menahan reaksi; Lole menyimak.
* **RAKA *(tenang, flash-tts; pertahankan VO yang sudah ada)*:** "Ini instruksi langsung Pak Hendra soal angka tiga puluh delapan persen. Saya ikut memasangnya. Saya siap dimintai keterangan."
* **RAKA *(jujur, tidak menyalahkan diri berlebihan, flash-tts)*:** "Semalam saya juga diminta tanda tangan surat yang menyatakan angka itu salah ketik saya. Saya menolak, Bu."
* **AUDIT PUSAT *(tegas namun objektif, flash-tts, EQ speakerphone)*:** "Waktu memasukkan angka itu, kamu sudah tahu datanya tidak sesuai?"
* **RAKA *(mengakui tanggung jawab pribadi, flash-tts)*:** "Iya, Pak. Waktu itu saya tetap nurut. Itu kesalahan saya, dan saya nggak mau menutupinya lagi."
* **AUDIT PUSAT *(profesional, flash-tts, EQ speakerphone)*:** "Baik. Bu Sinta, kita cocokkan bukti ini dengan dokumen tender."
* *Cut:* Bu Sinta menggeser HP untuk memeriksa bukti. Lole menatap Raka; Hendra mencari dukungan Direktur; siluet Direktur menghindari tatapan. Tahan reaksi sekitar 1–2s, lalu **`BERSAMBUNG...`**. Kesaksian Raka sudah tuntas; EP4 menjawab bagaimana bukti diverifikasi dan pimpinan dimintai pertanggungjawaban. Tidak perlu mengulang kesaksian utuh di EP4, tidak memindahkan keputusan sementara audit dari EP4. Jangan menyiratkan Raka bebas tanggung jawab atau kriminal.
* **SFX:** `sfx_room_tension` + `sfx_paper_slide` → `sfx_ui_pop` → `sfx_heartbeat` halus → `sfx_paper_slide` → `sfx_phone_vibrate` → `sfx_bass_drop`.

---

### EPISODE 4 — `Satu Keluarga?` *(Klimaks Konfrontasi)*
* **Slug / Data:** `s4-ep04-satu-keluarga` / `src/data/s4_ep4.ts` | **Estimasi Durasi:** `105–115 detik` (target ~110s / 3.300f @30fps; sesuaikan VO aktual, ruang 90–120s) | **Narator:** Tidak ada; dialog dan reaksi langsung sudah cukup.
* **Hook Frame 0:** `GILIRAN BOS MINTA DIBELA` + wajah Hendra yang mencari tatapan Direktur. Lanjut persis dari EP3 final, bukan flashback baru. Suara Hendra masuk 6–12f. Jangan tampilkan keputusan audit di hook.
* **DM Share Trigger:** "Instruksi itu tanggung jawab Pak Hendra. Tapi pengawasan divisi ini tanggung jawab Bapak, Pak Direktur."
* **Beat:** Hendra mencari dukungan → bukti diverifikasi, dalih target dipatahkan → "satu keluarga" berbalik pada dirinya → Direktur tidak dapat lepas tanggung jawab → keputusan sementara dan reaksi saksi. Ini klimaks/payoff, bukan kesaksian Lole/Raka jilid kedua.
* **Kontinuitas:** Rapat yang sama dengan akhir EP3 final (master 101,547s); posisi duduk, pencahayaan natural, laptop Audit, buku Lole merah, buku Raka biru dan HP Raka di meja. Ijal tidak hadir. Audit Pusat tetap suara laptop; Direktur benar-benar berada di ruangan dengan sudut belakang/siluet. Gunakan aset/rig Studio V2 yang sudah tersedia. Tanpa easter egg gelas.
* **Estimasi timeline:** Sc 1 00:00–00:35; Sc 2 00:35–01:06; Sc 3 01:06–01:34; Sc 4 01:34–01:50. Naskah 181 kata; tempo efektif 115–125 kata/menit memberi sekitar 87–94s dialog, ditambah 17–21s jeda, aksi dan hold non-overlap (sekitar 104–115s). Angka perkiraan editorial, bukan timing paksa. Gemini mengukur durasi VO sesungguhnya, Codex menyesuaikan sequence, aksi, reaksi, dan hold UI tanpa mempercepat dialog atau menambah filler.

#### Scene 1 — Verifikasi silang, lanjutan rapat EP3 (00:00–00:35)
* *Visual:* buka pada wajah Hendra menghadap Direktur, dengan eyeline dan posisi yang menyambung shot akhir EP3. Bu Sinta sudah memeriksa HP dan membuka map. Tampilkan bukti secara fisik, cut dari wajah Hendra ke reaksi Direktur lalu ke meja dan Bu Sinta. Satu callback visual singkat: buku Lole dengan tanggal/jam yang sama seperti EP2; HP Raka dengan chat `Pasang aja 38%, besok urusan gampang.`; dokumen tender dan ringkasan wawancara keluar staf. Tidak perlu memutar ulang VO kesaksian. Hold bukti penting 3,5–4s di atas dialog, bukan insert tanpa isi.
* **PAK HENDRA *(terdesak, mencari dukungan, flash-tts)*:** "Pak Direktur, Bapak tahu sendiri kondisi divisi saya, kan?"
* **AUDIT PUSAT *(tegas, profesional, flash-tts, EQ speakerphone)*:** "Tiga staf resign, satu tender gagal. Keterangan kedua saksi sudah kami dengar. Bu Sinta, bagaimana hasil pencocokannya?"
* **BU SINTA *(faktual, tenang, teliti, flash-lite-tts)*:** "Catatan tugas Lole, instruksi angka tender di chat Raka, dan dokumen yang kami periksa saling mendukung. Laporan exit interview juga mencatat lembur di luar tugas dan hak staf yang dipersulit tanpa dasar tertulis."
* **PAK HENDRA *(defensif, flash-tts)*:** "Pak, semuanya juga demi target perusahaan!"
* **AUDIT PUSAT *(menahan emosi, flash-tts, EQ speakerphone)*:** "Target perusahaan bukan alasan untuk mengubah data, Pak Hendra."
* *Reaction:* Hendra kehilangan alasan, melirik Direktur. Lole menahan reaksi; Raka tetap serius, bukan tersenyum puas.

#### Scene 2 — Payoff S1 Part 3: "Satu Keluarga" (00:35–01:06)
* *Visual:* kamera two-shot Hendra/Direktur dengan jarak yang terasa semakin jauh (blocking dan eyeline, bukan pergerakan kursi ajaib). Hendra mencondongkan badan; tangan terbuka memohon. Direktur tidak membalas tatapan. Beri jeda bermakna setelah kalimat keluarga (sekitar 0,7–1s).
* **PAK HENDRA *(memohon, suara mulai pecah, flash-tts)*:** "Pak Direktur... Bapak tahu saya cuma ngejar target. Kan selama ini... kita satu keluarga, Pak."
* **DIREKTUR *(datar, dingin, flash-tts)*:** "Target itu urusan kerja. Tapi yang nyuruh manipulasi data... bukan saya, Hendra."
* **PAK HENDRA *(terpukul, refleks menyela, flash-tts)*:** "Tapi selama ini Bapak juga tahu cara divisi saya jalan, Pak!"
* **DIREKTUR *(pendek, menjaga jarak, flash-tts)*:** "Jangan lempar tanggung jawab kamu ke saya."
* *Reaction:* Hendra berhenti bicara. Callback emosional: dulu ia mengorbankan staf dengan dalih keluarga; kini ia sendiri ditinggalkan. Lole memandang Raka, bukan bersorak. Tidak ada kilas balik/quote card berlebihan; percakapan menyampaikan ironi.

#### Scene 3 — Pimpinan juga dimintai tanggung jawab (01:06–01:34)
* *Visual:* laptop Audit menyala, Direktur dalam OTS belakang. Bu Sinta menyiapkan catatan, Hendra kaku. Bedakan suara Direktur (di ruangan) dengan Audit (speakerphone); jangan memotong untuk memperlihatkan wajah Direktur.
* **AUDIT PUSAT *(tajam, flash-tts, EQ speakerphone)*:** "Pak Direktur, bagaimana pengawasan dan proses penempatan keluarga tanpa seleksi di divisi ini?"
* **DIREKTUR *(mengelak, lebih defensif, flash-tts)*:** "Untuk penempatan staf, selama ini saya percayakan ke kepala divisi."
* **AUDIT PUSAT *(tegas, tidak menghakimi di luar bukti, flash-tts, EQ speakerphone)*:** "Instruksi itu tanggung jawab Pak Hendra. Tapi pengawasan divisi ini tanggung jawab Bapak, Pak Direktur. Keduanya kami tindak lanjuti."
* *Reaction:* Direktur terdiam. Hendra melihat bahwa perlindungan yang ia harapkan tak ada; Bu Sinta mengangguk kecil. Jeda singkat untuk memberi ruang pada kalimat utama, tanpa mengulur cliffhanger.

#### Scene 4 — Keputusan sementara (01:34–01:50)
* **AUDIT PUSAT *(tenang, final, flash-tts, EQ speakerphone)*:** "Mulai hari ini, wewenang divisi Pak Hendra dinonaktifkan sementara. Bu Sinta, mohon tindak lanjuti."
* **BU SINTA *(profesional, flash-lite-tts)*:** "Baik, Pak. Kami akan koordinasikan pelaksanaannya."
* *Visual:* sesudah keputusan terdengar, tampilkan kartu keputusan lokal EP4 bergaya `TenderScoreCard`, jangan gunakan komponen S3 yang masih mengandung nama PT Nusantara atau label DITOLAK, dan jangan mengubah komponen legacy global. Teks `AUDIT INTERNAL • KEPUTUSAN SEMENTARA`, `WEWENANG HENDRA / DINONAKTIFKAN SEMENTARA`, `PENGAWASAN DIREKTUR / DIEVALUASI`. Hold terbaca 3,5–4s. Hendra menunduk dan tangannya berhenti meremas map; Lole mengembuskan napas, Raka tenang dan tetap sadar tanggung jawabnya. Akhiri pada wide/two-shot dengan rasa lega tertahan. Kartu **`BERSAMBUNG...`** maksimal 45f hanya sesudah payoff; tidak ada ancaman baru. Akses dicabut dan pelaksanaan HRD baru di EP5. Tidak ada klaim bahwa Hendra dipecat atau Direktur telah dihukum.
* **SFX:** ambience ruang audit konsisten → foley kertas/HP di meja → tensi tipis saat dalih Hendra → ruang lebih hening saat Direktur menolak → cue keputusan lembut dan release emosional, tanpa SFX komedi berlebihan. Pertahankan kejelasan VO.

#### Brief produksi EP4
* **Gemini VO:** gunakan script.json khusus EP4 berdasarkan dialog di atas, identitas suara kanonik dan delivery natural: Hendra dari terdesak, memohon sampai terpukul; Direktur dingin, lalu defensif; Sinta profesional; Audit tegas tanpa berteriak, bandpass speakerphone diterapkan sekali. Jangan meregenerasi episode terdahulu. Simpan MP3, timing aktual per line/scene, manifest/voice map sesuai pipeline repository, ukur durasi dan periksa konsistensi suara serta pengucapan. Beri waktu reaksi dalam manifest, bukan menambahkan dialog/narator untuk mengejar angka.
* **Codex visual:** baca actual cut EP3, reuse set/pose/props dan V2 camera/acting; kebebasan memilih blocking, shot, lighting, reaction beats serta timing natural selama menjaga kontinuitas dan dialog locked. Jangan memotong semua 2–4s secara mekanis; motivated cuts lebih penting. Gunakan subtitle dengan identitas seri S1–S4 dan safe zone. Seluruh shot mesti memperlihatkan siapa bicara kepada siapa, kontak prop masuk akal, hindari clipping dan pengulangan close-up. Satu jalur audio tanpa delay ganda. Tambahkan komposisi EP4 tanpa regresi legacy; lint/TypeScript sesuai repo dan periksa preview Remotion Studio. **Jangan render MP4 final sebelum disetujui Eric.**

---

### EPISODE 5 — `Tutup Buku` *(Grand Finale + Selamat Tahun Baru 2027)*
* **Slug / Data:** `s4-ep05-tutup-buku` / `src/data/s4_ep5.ts` | **Estimasi Durasi:** `~100–115 detik` (ideal 105–115s / 3.150–3.450f @30fps, mengikuti VO aktual; ruang 90–120s) | **Narator:** Tidak ada; Ijal & Lole menutup saga.
* **Hook Frame 0:** `DULU IJAL YANG PERGI. SEKARANG BOSNYA KEHILANGAN KUASA.` + wajah Hendra bereaksi ketika kartu akses diletakkan di meja. Bukan hook tangan/objek tanpa wajah. Dua baris besar, terbaca saat mute, bukan klaim PHK.
* **3 Varian Hook:** (1) **Dipakai:** wajah Hendra + kartu akses mirror S2; (2) kontras ruangan Hendra ↔ kopi tahun baru; (3) Bu Sinta "Akses sistem Bapak kami nonaktifkan hari ini."
* **Kontinuitas properti** mengikuti meja bundar, tiga kursi, termos dan tiga mug dari Dunia Ijal P1.
* **DM Share Trigger:** `"Akhirnya tahun baru nggak sambil benerin Excel orang."`
* **Beat:** konsekuensi serta pemulihan ~0–27s → pilihan Raka ~27–47s → Ijal & Lole ~47–akhir. Porsi hangat minimal 40% durasi; jangan dikejar CTA. Naskah 163 kata: tempo efektif 115–125 kata/menit memberi ~78–85s dialog. Tambahkan ~20–29s aksi, jeda, reaksi dan transisi non-overlap untuk kisaran ~98–114s, tanpa filler. Timing tersebut hanya perkiraan editorial, sesuaikan dengan hasil TTS dan ekspresi natural. Ep 5 menutup saga kantor lama, bukan hidup Ijal. Dunia Ijal berlangsung setelahnya.

#### Scene 1 — Pelaksanaan keputusan (`MeetingRoomSet3D`, `boss_office`, siang dingin → lorong `OfficeDeskSet3D`, legacy, `vo_delay_frames: 8`)
* *Visual:* Pak Hendra sendiri menghadapi Bu Sinta. Mirror S2 Ep4, kartu akses dan kunci ruangan diletakkan di meja; tidak ada sorakan, tidak ada Ijal.
* **BU SINTA *(tegas, profesional, flash-lite-tts)*:** "Sesuai keputusan Audit, akses sistem dan wewenang Bapak kami nonaktifkan. Evaluasi pengawasan Pak Direktur juga masih berjalan."
* **PAK HENDRA *(pelan, mulai menyadari konsekuensi, flash-tts)*:** "Jadi, untuk sementara saya nggak bisa kasih instruksi ke staf lagi, Bu?"
* **BU SINTA *(tenang, flash-lite-tts)*:** "Untuk sementara, iya, Pak."
* **BU SINTA *(tenang, flash-lite-tts)*:** "Sementara itu, HRD akan meninjau pembagian tugas dan hak staf yang dipersulit, supaya hal seperti ini nggak terulang."
* *Visual:* Hendra menunduk. Kamera menjauh; cut dalam 1–2s, tidak menyiratkan PHK. 
* *Cut lorong (beat terpisah, bukan efek keputusan Hendra):* wajah Raka dan map **`SURAT PENGUNDURAN DIRI`** terlihat terlebih dahulu; kardus kecil opsional jika staging tidak menyiratkan ia dipecat/sudah keluar. Pengunduran diri baru diajukan sukarela, bukan pemecatan, belum ada penerimaan pekerjaan baru. Jangan tampilkan kartu akses Raka atau surat yang sudah distempel disetujui.
* **RAKA *(lega, rendah hati, flash-lite-tts)*:** "Gua udah ajukan resign, Le. Gua mau mulai dari bawah lagi, tanpa minta bantuan keluarga."
* **RAKA *(masih ada rasa takut, tapi mantap, flash-tts)*:** "Gua masih harus beresin serah terima. Tapi kali ini, keputusan gua sendiri."
* **LOLE *(respek, flash-lite-tts)*:** "Pelan-pelan, Rak. Masih keburu kok."

#### Scene 2 — Awal tahun (teras rumah Ijal, Neighborhood V2, cahaya pagi)
* *Transisi:* `TimeSkipCard` **`1 JANUARI 2027 • AWAL TAHUN`** (42 frame). Buka dengan wide teras rumah Ijal dan halaman kampung. Ijal dan Lole memakai busana kasual. Ijal duduk di sisi rumah menghadap gang dengan mug toska. Lole duduk di kanan meja bundar dengan mug merah. Kursi kiri kosong dan mug kuning tetap di meja. Dekati mereka dengan two-shot dan reverse shot saat obrolan menjadi lebih pribadi. Pakai cahaya pagi Neighborhood V2. Jaga kontak tangan dengan gelas dan ponsel.
* **LOLE *(senyum lebar, flash-lite-tts)*:** "Resmi keterima, Jal. Mulai Senin gua di tempat baru."
* **IJAL *(tulus, flash-lite-tts)*:** "Akhirnya, Le."
* **LOLE *(reflektif, flash-tts)*:** "Dulu gua takut banget keluar. Sekarang malah nyesel kenapa gua terlalu lama nunggu."
* **IJAL *(hangat, flash-tts)*:** "Nggak apa-apa. Yang penting sekarang lu punya pilihan."
* *Reaction:* beri Lole satu beat kecil untuk menerima ucapan itu, mengingat S2 EP5 ketika Ijal menyuruhnya jangan kelamaan menunggu keadaan berubah; tanpa flashback atau mengulang dialog lama.
* **LOLE *(penasaran, santai, flash-lite-tts)*:** "Lu sendiri gimana, Jal? Udah nggak kepikiran kerjaan mulu?"
* **IJAL *(lega, bercanda ringan, flash-tts)*:** "Sekarang gua bisa libur tanpa ngerasa bersalah, Le. Enak juga ternyata."

#### Scene 3 — Payoff terakhir (teras rumah Ijal)
* *Visual:* HP Lole berbunyi. Ia refleks melirik dengan ekspresi tegang 0,5s (callback teror chat di S2–S3). `PhoneChatOverlay` **`SELAMAT TAHUN BARU!`** (ucapan biasa tanpa identitas pengirim, tahan 3,5s). Lole tersenyum lalu menurunkan HP ke pangkuan. Reuse pose tangan dan HP existing.
* **LOLE *(tertawa lega, flash-tts)*:** "Gila ya. Akhirnya tahun baru nggak sambil benerin Excel orang."
* *Visual:* Mereka bersulang, senyum hangat ke kamera; tidak perlu menjelaskan moral.
* **IJAL *(santai, hangat, flash-tts)*:** "Selamat tahun baru ya."
* **LOLE *(hangat lalu nyengir kering, flash-tts)*:** "Selamat tahun baru juga, Jal. Tahun baru, batas jelas. Minimal nggak lembur gratisan lagi."
* *Tawa Gemini:* tawa Ijal menyusul “Enak juga ternyata”. Lole tertawa lega saat membaca pesan. Setelah “Minimal nggak lembur gratisan lagi”, pertahankan mereka dalam satu frame saat keduanya tertawa, saling menatap, lalu mengangkat mug kopi. Kamera mundur pelan ke teras sebelum kartu tamat. Gunakan timing audio dan gerak mulut per frame. Subtitle tetap mengikuti dialog.
* *Closing card, 3 detik / 90 frame:*
  * **`SAGA KANTOR LAMA — TAMAT.`**
  * **`SELAMAT TAHUN BARU 2027`**
  * `Ijal, Lole & @kokbisa.gini`
  * Tidak perlu CTA DM pada akhir emosional; judul menutup saga, bukan karakter Ijal.
* **SFX:** `sfx_room_tension` mereda → `sfx_paper_slide` (kartu akses) → `sfx_footsteps_calm` → `sfx_ui_pop` (1 Januari) → `bgm_outro_warm` + `sfx_outdoor_breeze_city` → `sfx_phone_vibrate` + `sfx_wa_incoming` (sekali, bukan tiga) → tawa Gemini di sela dialog → fade hangat.
* **QA:** estimasi timing dari naskah dan jeda/aksi sungguhan; final mengikuti VO aktual. Pastikan hook menampilkan wajah Hendra, kartu akses dan Bu Sinta; cut ke Raka terbaca sebagai pilihan sukarela saat mute. Saat penutup, kedua karakter benar-benar mengucapkan selamat tahun baru, akting hangat dan tawa natural; jaga kontak mug, jangan ada objek melayang atau kamera masuk mesh. Subtitle senada S1–S4 dan cek shot di Studio, tanpa render final sebelum Eric setuju.
* **Larangan:** tidak ada montase DM anonim atau promosi format baru sebelum closing; tidak ada cliffhanger, post-credit, `SEASON 5`, atau adegan Ijal membalas Hendra.

---

## 6. Paket Metadata Upload & Brief Thumbnail (*Distinct Composition*)

*(Aturan: export MP4 bersih dari `out/` tanpa watermark; jangan tampilkan label internal `What-If`. Jam rilis hanya usulan; caption, target platform, dan jadwal harus disetujui pemilik sebelum publikasi. Pin komentar ringkas, satu pertanyaan.)*

| Ep | YT Shorts Title (`<=40` chars) | IG / TT Hook Caption (`<=100` chars) | Pin Comment Spesifik | Konsep Thumbnail (Beda Angle Tiap Ep!) |
| :--- | :--- | :--- | :--- | :--- |
| **Ep 1** | `3 Staf Resign, Bos Dipanggil Audit!` | `Tender gagal. Tiga staf mengundurkan diri. Sekarang Pak Hendra harus jawab ke audit.` | `Kalau 3 orang satu tim resign beruntun, apa yang perlu dicek dulu?` | **Extreme Close-Up / OTS:** punggung Hendra, pintu rapat, ClockHUD 07:58 merah besar. |
| **Ep 2** | `Bos Nyuruh Bohong Saat Audit!` | `Disuruh kompak, tapi faktanya ada di buku Lole. Berani jujur kalau posisi lo terancam?` | `Lo bakal bawa catatan jujur atau ikut aja demi aman?` | **Flat-lay / Top-Down:** tangan Lole dan log kerjaan tambahan, gelas kopi. |
| **Ep 3** | `Dipaksa Jadi Kambing Hitam Omnya` | `Pas untung disebut keluarga, pas ketahuan disebut kelalaian staf.` | `Kalau lo jadi Raka, berani kehilangan privilese demi jujur?` | **Low-Angle Dramatic:** pulpen, surat klarifikasi, wajah Raka. |
| **Ep 4** | `Saat Bos Minta Bela ke Direktur` | `Giliran kena audit, siapa yang masih mau bilang "satu keluarga"?` | `Menurut lo, siapa yang harus bertanggung jawab atas tim ini?` | **Wide Symmetrical:** siluet Direktur, Hendra terdesak, bukti di meja. Jangan bocorkan hasil. |
| **Ep 5** | `Tutup Buku: Akses Sang Bos Dicabut` | `Bab kantor lama selesai. Tahun baru, batas jelas. Terima kasih sudah menemani perjalanan mereka.` | `Apa satu batas kerja yang mau lo jaga di 2027?` | **Warm Split Lighting:** Ijal & Lole bersulang kopi, cahaya pagi 1 Januari. |

**Paket analitik setelah tayang (read-only):** catat waktu publikasi aktual per platform, ID post, views/reach, watch time & skip (jika tersedia), shares/1.000 views, komentar dan saves. Bandingkan usia 24 jam / 72 jam / 7 hari **hanya** jika data dan timestamp cukup terverifikasi; label snapshot provider yang terlambat dan metrik null. Jangan memakai perubahan slot sebagai kesimpulan sebab-akibat tanpa kontrol.

---

## 7. Checklist Eksekusi Produksi & Verifikasi

* [ ] Batch `src/episodes/s4-ep01..05/script.json` seluruhnya sebelum hari produksi Ep 1 agar maraton 1 hari 1 ep tidak macet di penulisan naskah.
* [ ] Semua `line["text"]` sudah memakai ejaan fonetik bersih (`"gua/lu"`, `"pe te"`, `"we a"`, `"job desk"`, `"tiga puluh delapan persen"`), **0 em-dash (`—`)**, dan `style` Bahasa Inggris.
* [ ] Seluruh karakter memakai **`season3Quality={true}`** (`DirekturBackCharacter3D` tetap 100% belakang/siluet; `LoleCharacter3D` tanpa `tiredEyes`; `MasDimasCharacter3D` memakai override lengan di meja bila duduk).
* [ ] `vo_delay_frames` pembuka tiap episode ketat (`6–12 frames`), frame `0` langsung ada konflik + `S3HookHeadline` terbaca tanpa suara.
* [ ] Seluruh overlay bukti (`LogTambahanOverlay`, `SuratKlarifikasiOverlay`, `PhoneChatOverlay`) ditahan **`3.5–4 detik`**.
* [ ] Easter egg **`BELUM DI-SPONSOR`** hanya aktif di Ep 2 Sc 1.
* [ ] Ep 1: tiga resign dalam dua bulan (termasuk Ijal); Ep 2: keputusan dan kesaksian Lole lengkap, cliffhanger pada giliran Raka; Ep 3: peralihan Om ke Pak dan kesaksian lengkap Raka; Ep 4: keputusan sementara serta evaluasi Direktur; Ep 5: implementasi keputusan, bukan klaim PHK.
* [ ] Penutup Ep 5 rapat tanpa jeda 9 detik, HP Lole menampilkan ucapan tahun baru (bukan DM cerita), closing **Ijal & Lole** saling mengucapkan selamat tahun baru + **`SAGA KANTOR LAMA — TAMAT.` / `SELAMAT TAHUN BARU 2027`**; tanpa trailer atau janji `Curhat Anonim` reguler / `Season 5 — Coming Soon`.
* [ ] Pastikan hook, thumbnail, caption dan judul sesuai cut final; pin comment ringkas, tidak memancing tebakan identitas. Jam tayang dan publikasi hanya setelah persetujuan pemilik.
* [ ] Audit audio TTS per telinga + cek salah dengar `timing.json` + jangan render final MP4 sebelum preview tiap episode disetujui.
* [ ] Jangan commit `.env`, video `out/`, audio `public/episodes/`, atau thumbnail ke Git.
