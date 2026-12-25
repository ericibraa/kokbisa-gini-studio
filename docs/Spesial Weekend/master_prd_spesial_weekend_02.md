# MASTER PRD — `@kokbisa.gini` | Spesial Weekend #02: Curhat Anonim

> **Revisi `v2.0` (25 Des 2026):** Diubah dari 2-Part (`60s + 60s`) + Blender `.glb` menjadi **1 Video Utuh (`~95–100 detik`) berbasis 100% Three.js `season3Quality` + overlay 2D Remotion** agar konflik lebih utuh tanpa drop penonton di Part 2, ringan dirender tanpa Blender, dan tidak mengganggu jadwal maraton **Season 4 (`Tutup Buku`)**.

---

## 1. Metadata & Spesifikasi Produksi

| Parameter | Nilai |
| :--- | :--- |
| **Kode Produksi** | `SW-02` (*Edisi Spesial Weekend #02 • Curhat Anonim*) |
| **Episode Slug** | `sw02-jebakan-odp-150jt` |
| **Judul Internal** | *Jebakan Kontrak ODP Rp 150 Juta, Tahan Ijazah & Streisand Effect* |
| **Format Rilis** | **1 Video Utuh** Vertical 3D Animated Story (**Sabtu, 26 Des 2026**) |
| **Resolusi & Frame Rate** | `1080 × 1920` (9:16), **`30 fps`**, H.264 (`.mp4`), `yuv420p` |
| **Durasi Target** | **`~95–100 detik` (`2.850–3.000 frame`)** — fleksibel mengikuti audio TTS aktual |
| **Platform Distribusi** | Instagram Reels (utama), YouTube Shorts, TikTok, FB Reels (+ IG Story pendukung) |
| **Pipeline Produksi** | **100% Remotion + `@remotion/three` (`season3Quality={true}`) + Overlay 2D SVG/CSS** + Gemini TTS (`scripts/generate_audio.py`) — **tanpa Blender / `.glb` baru** |
| **Badge Rubrik Permanen** | `SPESIAL WEEKEND • #02 \| CURHAT ANONIM` (aksen Teal `#14B8A6`, tipis & tidak menutupi hook) |
| **Versi Dokumen** | `v2.0 — Production Lock (Single Video, Zero Blender)` |

---

## 2. Tujuan Produk, Positioning & Guardrail Retensi

### Objective
1. **Satu Tarikan Napas (Setup → Plot Twist → Payoff):** Penonton merasakan kesalnya jebakan `Rp 150 jt` di awal, tegangnya saat ambil ijazah, sampai puasnya momen amplop tagihan cuma *di-read* dalam **1 video utuh** tanpa kehilangan penonton Part 2 dan tanpa `RECAP KILAT` 6 detik.
2. **DM Share & Save Engine:** Mengandalkan **Math/HUD Satire** yang tajam (aturan **`1 layar = 1 angka besar`**, tahan `3.5–4 detik` untuk penonton *sound-off*) agar layak di-*screenshot* dan diteruskan ke grup kantor/kuliah.
3. **Corong UGC (Intake `SW #04+`):** Outro & pinned comment mengarahkan penonton mengirim cerita kantor absurd via DM anonim ke `@kokbisa.gini`.

### Pembeda dari Main Series (`Cerita Ijal`)
* **Host-Frame Narrative:** Ijal (`IjalCharacter3D`) tidak menjadi korban cerita; ia berperan sebagai host/pengamat yang membedah curhat anonim.
* **Color Grading:** Dominasi **Teal `#14B8A6`** + **Slate Dark `#0F172A`** (kontras dari tone hangat kantor utama).
* **Cast Samaran (Pola `SW-01`):** Reuse rig karakter Three.js existing tanpa model baru.

### Pelajaran Insights IG Reels S3 Ep 5
* **`vo_delay_frames` pembuka ketat (`6–10f`):** Frame `0` langsung menampilkan konflik + `HookPill` besar **`GAJI 5,9 JT • DENDA 150 JT`** (ramah non-follower dalam 1 detik).
* **Uji Jam Upload Libur:** Pada akhir pekan libur panjang, uji slot **`19:30–20:30 WIB`** atau siang **`12:00–13:00 WIB`**.

---

## 3. SOP Privasi, Anonimitas & Guardrail Hukum (**P0 Blocker**)

> **Aturan Mutlak:** Render final **dilarang rilis** sebelum seluruh item tabel ini berstatus `CLEAN`.

| Elemen Asli (Sensitif) | Aturan Sanitasi Final di Script, Audio & Visual |
| :--- | :--- |
| Identitas pengirim DM | Hapus total username/foto/avatar. Ganti menjadi **Fajar** *(label `FAJAR • SAMARAN` saat intro)*. |
| Nama & jenis institusi | Jangan menyebut status kepemilikan, tipe patungan, atau segmen layanan khusus. Gunakan **"sebuah bank besar"** / **`PT [DISAMARKAN]`**. |
| Identitas HRD/atasan | Gunakan tokoh generik **Pak Anton (HRD)** tanpa ciri fisik unik yang mengarah ke orang nyata. |
| Lokasi & negara tujuan | Gunakan **"luar negeri"** tanpa nama negara, bendera, mata uang asing spesifik, atau landmark ikonik. |
| Tanggal presisi | Cukup **"Awal 2021"**, **"Pertengahan 2024"**, dan **"Oktober"** (tanpa tanggal pasti/bulan lulus detail). |
| Properti dokumen & rekening | 100% aset SVG/Canvas fiktif: blok sensor hitam `[DISAMARKAN]`, stempel generik, nomor rekening **`000-XXX-XXXX`**. |
| Bahasa tudingan motif | **Wajib** pakai *qualifier* (**"dugaannya"**, **"kemungkinan besar"**, **"kayaknya"**) saat menjelaskan alasan perusahaan diam atau ogah viral. **Dilarang** memakai klaim pasti seperti *"jelas takut viral"*! |
| Disclaimer wajib caption | Cantumkan baris: *"Seluruh nama, instansi, dan dokumen disamarkan untuk melindungi privasi. Konten bersifat edukasi & hiburan, bukan nasihat hukum."* |

---

## 4. Single Source of Truth — Data "Math/HUD Satire"

Seluruh komponen HUD Remotion wajib membaca angka dari konstanta terpusat (`src/episodes/sw02-jebakan-odp-150jt/data.ts`) agar tidak terjadi salah hitung antar-scene.

| Metrik | Nilai Produksi | Rumus / Catatan Kejelasan Komentar |
| :--- | :--- | :--- |
| **Gaji Masa Pendidikan (ODP)** | `Rp 5,4 jt/bln` | Kontrak awal rencana 6 bln, molor jadi **7 bln** |
| **Denda Masa Pendidikan** | `Rp 100 jt` | `~18,5 bulan gaji` (`100 / 5,4 = 18,52`) |
| **Gaji Probation** | `Rp 5,9 jt/bln` | Kenaikan **`+Rp 500 rb` (`+9,3%`)** dari gaji pendidikan |
| **Denda Resign Baru (Ikatan Dinas)** | `Rp 150 jt flat` | Kenaikan **`+Rp 50 jt` (`+50%`)** — **`100×` kenaikan gaji sebulan** *(wajib tulis "gaji sebulan" agar tidak didebat sebagai gaji tahunan!)* |
| **Beban Denda Aktual** | `25,4 bulan gaji` | `150 / 5,9 = 25,42` (gaji kotor utuh tanpa biaya hidup) |
| **Total Masa Terkunci** | `50–55 bln (~4,2–4,6 thn)` | `7 bln ODP` + `7–12 bln Probation` + `36 bln Ikatan Dinas` *(dihitung setelah lolos probation)* |
| **Jam Pulang Normal vs Realitas** | `16:30` vs `18:00–19:00` | Selisih `1,5–2,5 jam/hari` tidak tercatat sebagai lembur berbayar |
| **Tarif Lembur Resmi** | `Rp 25 rb/jam` | **Maks `3 jam/hari`** = maks `Rp 75 rb/hari` (selebihnya tidak dibayar) |
| **Ekuivalen Tebusan via Lembur** | `6.000 jam lembur` | `150.000.000 / 25.000 = 6.000 jam`. *Asumsi maks 3 jam/hari, ~250 hari kerja/thn* → **`2.000 hari kerja (~8 tahun)`** |

---

## 5. Aset 3D (*100% Reuse Three.js — Zero Blender*) & Overlay 2D

### A. Design System (Rubrik Spesial Weekend)
* **Primary Accent (Rubrik / Fajar / DM):** Teal `#14B8A6`
* **Danger / Denda / Tagihan:** Coral Red `#EF4444` & Amber `#F59E0B`
* **Safe / Comeback / Ijazah Aman:** Emerald `#22C55E`
* **HUD Surface:** Slate Dark `#0F172A` (`rgba(15, 23, 42, 0.90)` + border tipis `1.5px solid #14B8A6`)
* **Text Primary:** Off-White `#F8FAFC` | **Text Muted:** `#94A3B8`
* **Typography (`src/shared/lib/fonts.ts`):** `displayFont` (`Fredoka`), `bodyFont` (`Plus Jakarta Sans` + `tabular-nums`), `monoFont` (`JetBrains Mono`). **Hindari emoji warna OS** di dalam video/thumbnail (pakai SVG vektor atau simbol bersih).

### B. Safe Zone Layout (`1080 × 1920`)
* **Top Exclusion:** `0–180 px`. Badge ramping `WeekendSeriesBadge` di `top: 185 px` (tinggi maks `48 px`).
* **Bottom Exclusion:** `1620–1920 px`. Subtitle kata-per-kata di atas `y: 1480 px`.
* **Right Exclusion:** `940–1080 px` (`140 px` kanan untuk tombol UI platform).
* **Aturan Keterbacaan:** **`1 layar = 1 angka besar`**. Jangan menumpuk tabel 4 baris sekaligus di layar HP.

### C. Karakter 3D (*Strict Reuse `season3Quality={true}`*)
| Karakter SW-02 | Komponen Existing | Voice ID (`kar-voices.json`) | Catatan Akting & Props |
| :--- | :--- | :--- | :--- |
| **Ijal (Host/Narator)** | `IjalCharacter3D` | `voice_8mhh7inxn16e` | Santai, tajam, satir; muncul di intro & outro (tanpa easter egg sponsor agar rubrik tetap bersih). |
| **Fajar *(samaran)*** | `RakaCharacter3D` | *(Tanpa dialog, akting reaksi)* | Ekspresi `shocked` saat lihat denda → tenang/senyum tipis saat ijazah di tangan (`headset={false}`). |
| **Pak Anton (HRD)** | `PakHendraCharacter3D` | `voice_r2coi3z0snvd` | `carryingPapers` saat geser map/amplop; **`sweating`** saat adegan *Streisand Effect* (`TAGIH AGRESIF`!). |

### D. 3D Environment Sets (*Sudah Ada di `src/shared/three/sets/`*)
1. **`OfficeDeskSet3D`** (`officeVariant="legacy"`, tint cahaya `cool`/teal halus) → Intro Ijal, masa pendidikan/lembur Fajar (`overtimeLevel={1|2}`), & jam pulang `16:30 → 19:00`.
2. **`MeetingRoomSet3D`** (`preset="hrd_formal"`, `season3Quality={true}`, `showResignationLetter={false}`) → Negosiasi kontrak Pak Anton, penahanan ijazah, & *plot twist* penyerahan map `IJAZAH ASLI` + amplop `150 JT`.
3. **`OfficeExteriorStreetSet3D`** (`morning_bright` / `sunset_orange`) → Adegan cabut kuliah ke luar negeri & ending lega Fajar.

### E. Komponen 2D Remotion Ringan (Pengganti Seluruh Props Blender `.glb`)
Semua properti berat sebelumnya (`penalty_block`, `hrd_vault`, `streisand_button`, `plane_generic`, `wall_clock`) diganti komponen **2D SVG/CSS Remotion** yang lebih tajam & 10× lebih cepat dibuat:
* `WeekendBadge` (reuse pola `WeekendEp01Overlays.tsx`: `SPESIAL WEEKEND • #02`)
* `HookPill` (`GAJI 5,9 JT • DENDA 150 JT`)
* `ContractTimelineCard` (`7 BLN ODP` + `7–12 BLN PROBATION` + `36 BLN IKATAN` = `50–55 BLN`)
* `MathBarCompareCard` (`+500 RB` vs `+50 JT` — label **`100× kenaikan gaji sebulan`**)
* `OvertimeVaultCard` (`25 RB/JAM × MAKS 3 JAM` → `6.000 JAM (~8 THN)` + ikon brankas SVG `IJAZAH ASLI`)
* `InvoiceEnvelopeOverlay` (amplop fiktif `PT [DISAMARKAN]`, tagihan `Rp 150.000.000`, rekening `000-XXX-XXXX`, tahan `3.5–4 detik`)
* `StreisandDiagramCard` (SVG animasi *strokeDashoffset*: `TAGIH AGRESIF` → ledakan 3 pill `KONTRAK BERLAPIS`, `LEMBUR 25RB`, `TAHAN IJAZAH`)
* `ClockHUD` (reuse `Season2Overlays.tsx`: `16:30 → 19:00`)

---

## 6. Breakdown Scene & Naskah Lengkap (1 Video Utuh, `~95–100 Detik`)

*(Semua dialog/VO di bawah **sudah memakai ejaan fonetik TTS**, **0 em-dash (`—`)**, dan lolos guardrail legal qualifier. Gunakan `scripts/generate_audio.py` dengan membaca `line["text"]` langsung.)*

### Pukulan 1 — Jebakan Berlapis (`00:00 – 00:36` | `~1.080f`)

* **`s1_hook_intro` (`00:00 – 00:10`, `vo_delay_frames: 6`)**
  * *Set & Visual:* Frame 0 langsung tight shot `MeetingRoomSet3D` (`hrd_formal`, tint slate gelap) + stempel merah 2D **`GAJI 5,9 JT • DENDA 150 JT`** menghantam layar (*camera shake* 6f) → cut cepat ke `Ijal` di `OfficeDeskSet3D` memegang HP bertema DM anonim + lower-third **`FAJAR • SAMARAN`**.
  * **IJAL (`flash-tts`, enerjik heran):** `"Gaji lima koma sembilan juta, denda resign seratus lima puluh juta. Kontrak kerja apa uang tebusan?"`
  * **IJAL (`flash-lite-tts`, santai tajam):** `"Spesial Weekend dua! Curhat anonim dari Fajar. Sini kita bedah."`

* **`s2_odp_probation` (`00:10 – 00:26`)**
  * *Set & Visual:* `OfficeDeskSet3D` (`legacy`) → `MeetingRoomSet3D` (`hrd_formal`). `Fajar` duduk tegak lalu kaget saat `Pak Anton` mendorong map kontrak.
  * *Overlay (1 layar = 1 angka besar):*
    1. `ContractTimelineCard`: **`AWAL 2021 • 6 BLN → 7 BLN!`** + `Gaji 5,4 JT | Denda 100 JT`
    2. `MathBarCompareCard`: **`GAJI +500 RB (+9,3%)`** vs **`DENDA +50 JT (+50% / 100× kenaikan gaji sebulan)`** → **`50–55 BLN (~4,5 THN)`**
  * **IJAL (`flash-lite-tts`, cepat satir):** `"Awal dua ribu dua satu, Fajar masuk o de pe bank besar. Janji pendidikan enam bulan, molor tujuh bulan. Gaji lima koma empat juta, tapi denda seratus juta."`
  * **IJAL (`flash-tts`, menekan kontras angka):** `"Masuk probation tujuh sampai dua belas bulan, gaji naik lima ratus ribu. Tapi tanda tangan kontrak baru? Denda loncat seratus lima puluh juta flat. Parahnya, ikatan tiga tahun baru dihitung setelah lolos probation. Total terkunci lebih dari empat tahun, setara dua puluh lima bulan gaji!"`

* **`s3_lembur_ijazah` (`00:26 – 00:36`)**
  * *Set & Visual:* `OfficeDeskSet3D` (`legacy`, `overtimeLevel={2}`) + `ClockHUD` putar cepat **`16:30 → 19:00`** → cut ke `OvertimeVaultCard` (ikon brankas mengunci `IJAZAH ASLI` + angka **`6.000 JAM (~8 THN)`**).
  * **IJAL (`flash-tts`, lelah-lucu):** `"Pulang setengah lima, cabut jam tujuh dianggap wajib. Lembur tarif dua puluh lima ribu per jam, maksimal tiga jam sehari. Sisanya? Ya sedekah. Ditambah, ijazah asli ditahan."`

---

### Pukulan 2 — Kabur & Plot Twist Ruang HRD (`00:36 – 01:02` | `~780f`)

* **`s4_resign_pulang` (`00:36 – 00:46`)**
  * *Set & Visual:* `OfficeExteriorStreetSet3D` (`morning_bright`). `Fajar` melangkah keluar dengan lega (`TimeSkipCard`: **`PERTENGAHAN 2024 • LUAR NEGERI`** → **`OKTOBER • PULANG`**).
  * **IJAL (`flash-lite-tts`, ritme naik):** `"Pertengahan dua ribu dua empat, sisa setahun, Fajar nekat resign buat kuliah ke luar negeri. Ijazah masih nyangkut, dia tetap cabut. Lulus dan dapet kerja di sana, bulan Oktober dia pulang buat beresin paklaring dan ambil ijazah."`

* **`s5_plot_twist_hrd` (`00:46 – 01:02`)**
  * *Set & Visual:* `MeetingRoomSet3D` (`hrd_formal`). `Pak Anton` (`carryingPapers`) tersenyum kaku menggeser 2 dokumen sekaligus (`sfx_paper_slide`). **BGM drop total `0.5 detik`!** Muncul **`InvoiceEnvelopeOverlay`** (`PT [DISAMARKAN]`, tagihan **`Rp 150.000.000`**, rekening **`000-XXX-XXXX`**, **tahan `3.5–4 detik`** dengan `SlowPushIn`).
  * **IJAL (`flash-lite-tts`, setup pendek):** `"Di ruang ha er de..."`
  * **PAK ANTON (`flash-tts`, halus kaku tanpa rasa bersalah):** `"Ijazah kami balikin, Mas... plus tagihan seratus lima puluh juta. Rekeningnya ada di bawah."`

---

### Pukulan 3 — Balasan Kalem & *Streisand Effect* (`01:02 – 01:38` | `~1.080f`)

* **`s6_deadpan_streisand` (`01:02 – 01:25`)**
  * *Set & Visual:* `CloseUp` `Fajar` tersenyum tipis dingin (`sfx_ding_ironic`), lalu cut ke `Pak Anton` (`sweating={true}`) menatap **`StreisandDiagramCard`** (SVG garis animasi tombol merah `TAGIH AGRESIF` → ledakan 3 pill: **`KONTRAK BERLAPIS`**, **`LEMBUR 25RB`**, **`TAHAN IJAZAH`**).
  * **IJAL (`flash-tts`, *DM Share Trigger* deadpan):** `"Ijazah udah di tangan. Amplop seratus lima puluh jutanya? Di-read doang."`
  * *(Jeda singkat `450ms` + `sfx_ui_pop`)*
  * **IJAL (`flash-tts`, analitis ringan, **wajib qualifier!**):** `"Sampai sekarang nggak ada tagihan aktif. Dugaannya simpel, kantor kayaknya ogah viral. Istilahnya straisand efek. Kalau dikejar agresif, aturan kontrak berlapis dan tahan ijazah mereka malah ikut meledak di internet."`

* **`s7_ending_cta` (`01:25 – 01:38`)**
  * *Set & Visual:* `OfficeExteriorStreetSet3D` (`sunset_orange`) — `Fajar` santai bebas + kartu **`DIAM = AMAN`** vs **`RIBUT = RUGI REPUTASI`** → cut cepat ke `Ijal` di `OfficeDeskSet3D` menutup santai.
  * **IJAL (`flash-lite-tts`, hangat puas):** `"Diam aman, ribut rugi reputasi. Hasilnya, Fajar tenang berkarir di luar negeri, bebas dari enam ribu jam lembur."`
  * **IJAL (`flash-lite-tts`, CTA spesifik cepat):** `"Denda resign paling gede yang pernah lu denger berapa? Tulis di bawah, atau de em anonim ceritamu!"`
  * *Closing Card (`2.5s / 75f`):* **`CERITA KANTOR LAIN? DM ANONIM @kokbisa.gini`**

---

### SFX & BGM Cue Sheet (Semua Sudah Ada di Studio)
* `s1`: `sfx_bass_drop` (frame 6 stempel `150 JT`) → `sfx_wa_incoming` (DM anonim) → `bgm_morning_optimistic` (versi rendah satir) atau `sfx_room_tension`
* `s2`: `sfx_ui_pop` (tiap ganti kartu angka) → `sfx_hook_tension_sting` (saat loncat ke `150 JT FLAT`)
* `s3`: `sfx_clock_tick` (`16:30 → 19:00`) → `sfx_door_shut` (brankas ijazah)
* `s4`: `sfx_ui_pop` (`TimeSkipCard`) → `sfx_outdoor_breeze_city`
* `s5`: `sfx_paper_slide` → **BGM hard cut `0.5s`** → `sfx_bass_drop` (zoom rekening `000-XXX-XXXX`)
* `s6`: `sfx_ding_ironic` (`Di-read doang`) → `sfx_ui_pop` (3 pill `StreisandDiagramCard`)
* `s7`: `bgm_outro_warm` → fade halus di Closing Card

---

## 7. Struktur Folder & Konvensi Kode (Ringan, Pola `SW-01`)

```text
src/episodes/sw02-jebakan-odp-150jt/
├── data.ts                 # Single Source of Truth SW02_METRICS + scene timing
├── script.json             # Manifest multi-speaker untuk scripts/generate_audio.py
├── timing.json             # Output transkripsi & lip-sync otomatis
├── Sw02Overlays.tsx        # WeekendBadge, HookPill, ContractTimelineCard,
│                           # MathBarCompareCard, OvertimeVaultCard,
│                           # InvoiceEnvelopeOverlay, StreisandDiagramCard
├── Video.tsx               # Composition 1080x1920, 30fps (~2850-3000f)
├── Thumbnail.tsx           # Still cover 1080x1920 (safe zone 4:5)
└── scenes/
    ├── Scene01HookIntro.tsx
    ├── Scene02OdpProbation.tsx
    ├── Scene03LemburIjazah.tsx
    ├── Scene04ResignPulang.tsx
    ├── Scene05PlotTwistHrd.tsx
    ├── Scene06DeadpanStreisand.tsx
    └── Scene07EndingCta.tsx
```

---

## 8. Paket Distribusi 4 Platform (`kokbisa-platform-algorithm`)

* **Cover / Thumbnail (1 Composisi Kontras Tajam):**
  * Tag kecil: `SPESIAL WEEKEND • #02`
  * Headline besar safe-zone `4:5`: **`GAJI 5,9 JUTA`** / **`DENDA 150 JT?!`** (latar gelap slate + glow teal/merah, wajah `Fajar` kaget di foreground + amplop tagihan merah).
* **IG & TT Caption:**
  > Gaji naik Rp 500 ribu, tapi denda resign loncat Rp 50 juta. Pas ijazah mau diambil, malah dikasih nomor rekening...
  >
  > *Seluruh nama, instansi, dan dokumen disamarkan untuk melindungi privasi. Konten bersifat edukasi & hiburan, bukan nasihat hukum.*
  >
  > `#SpesialWeekend #CurhatAnonim #DuniaKerja #IkatanDinas #StreisandEffect #Animasi3D`
* **YT Shorts Title (`34 chars`, aman `<=40`!):**
  > `Gaji 5,9 Jt, Denda Resign 150 Jt?!`
* **YT Shorts Description:**
  > Edisi Spesial Weekend #02 Curhat Anonim! Fajar (nama samaran) masuk program ODP bank besar dengan gaji Rp 5,4 jt dan denda Rp 100 jt. Saat masuk probation, gaji naik Rp 500 rb tapi denda ikatan dinas loncat jadi Rp 150 jt flat (setara 6.000 jam lembur!). Pas balik ambil ijazah asli, kejutan gila menunggu di ruang HRD.
  >
  > Seluruh nama, instansi, dan dokumen disamarkan. Konten hiburan & edukasi, bukan nasihat hukum.
  > `#Shorts #CurhatAnonim #DuniaKerja #IkatanDinas #KokBisaGini`
* **Pinned Comment (Spesifik, Low-Friction):**
  > `Denda resign paling gede yang pernah kalian denger di kontrak kerja berapa? Tulis di bawah! (Punya cerita kantor absurd? DM anonim ke @kokbisa.gini)`
* **IG Story Pendukung (Sabtu 26 Des):**
  * Siang: Poll *"Pernah liat kontrak ikatan dinas >100 jt? [Pernah banget / Baru denger]"*
  * Malam: Share Reels + kartu statis **`150 JT ÷ 25 RB = 6.000 JAM (~8 THN)`** + Question Box anonim untuk bahan SW berikutnya.

---

## 9. Checklist QA & Pre-Render Gate

### Gate 1 — Privasi & Legal (**Blocker Mutlak**)
- [ ] Nol kemunculan username pengirim asli, nama perusahaan, jenis bank spesifik, atau nama negara tujuan di audio, subtitle, teks HUD, dan caption.
- [ ] Semua dokumen/amplop memakai blok sensor `[DISAMARKAN]` & nomor rekening `000-XXX-XXXX`.
- [ ] Kalimat alasan perusahaan diam memakai *qualifier* (`"dugaannya"`, `"kayaknya ogah viral"`), **bukan** klaim pasti.
- [ ] Disclaimer *"edukasi & hiburan, bukan nasihat hukum"* tercantum di caption semua platform.

### Gate 2 — Visual, Math & Safe Zone
- [ ] **`1 layar = 1 angka besar`**, semua hitungan (`18,5 bln`, `+9,3%`, `+50%`, **`100× kenaikan gaji sebulan`**, `25,4 bln`, `50–55 bln`, `6.000 jam / ~8 thn`) ditarik dari `SW02_METRICS`.
- [ ] `InvoiceEnvelopeOverlay` ditahan minimal **`3.5–4 detik`**.
- [ ] 100% menggunakan Three.js `season3Quality={true}` & overlay 2D Remotion (**0 file Blender `.glb`**).
- [ ] Tidak ada teks/HUD terpotong oleh safe zone atas (`180 px`), bawah (`300 px`), maupun kanan (`140 px`).

### Gate 3 — Audio & TTS
- [ ] `script.json` bebas em-dash (`—`), memakai ejaan fonetik (`"o de pe"`, `"ha er de"`, `"de em"`, `"dua ribu dua satu"`, `"dua ribu dua empat"`, `"straisand efek"`), dan di-audit per telinga setelah `scripts/generate_audio.py` berjalan (khusus pelafalan *"straisand efek"* dan *"di-read"*).
- [ ] Jeda *dead-drop* `0.5s` di ruang HRD dan `sfx_ding_ironic` di *"Di-read doang"* terasa pas tanpa *dead air*.
- [ ] Jangan render final MP4 sebelum preview disetujui user; jangan commit `.env`, video, audio, atau thumbnail ke Git.