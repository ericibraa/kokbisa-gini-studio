# MASTER PRD — `@kokbisa.gini` | Spesial Weekend #02: Curhat Anonim

## 1. Metadata & Spesifikasi Produksi

| Parameter | Nilai |
| :--- | :--- |
| **Kode Produksi** | `SW-02` (*Edisi Spesial Weekend #02 • Curhat Anonim*) |
| **Judul Internal** | *Jebakan Kontrak ODP Rp 150 Juta, Tahan Ijazah & Streisand Effect* |
| **Format Rilis** | 2-Part Vertical 3D Animated Series (**Part 1: Sabtu**, **Part 2: Minggu**) |
| **Resolusi & Frame Rate** | `1080 × 1920` (9:16), **30 fps**, H.264 (`.mp4`), `yuv420p` |
| **Durasi Target** | **60 detik (1.800 frame)** per part (toleransi ±2 detik saat final audio lock) |
| **Platform Distribusi** | Instagram Reels (utama), YouTube Shorts, TikTok (+ IG Story pendukung) |
| **Pipeline Produksi** | Blender 5.3.1 (export `.glb`) → Remotion + `@remotion/three` (Three.js) → Gemini TTS → Linux Workstation (24 GB RAM) |
| **Badge Rubrik Permanen** | `★ SPESIAL WEEKEND • #02 \| CURHAT ANONIM` (aksen Teal `#14B8A6`) |
| **Versi Dokumen** | `v1.0 — Production Lock` |

---

## 2. Tujuan Produk, Positioning & Scope

### Objective
1. **Retention & Completion (AWT):** Memecah kisah menjadi dua video padat 60 detik agar tempo cepat, *hook* angka di detik 0:00 tajam, dan penonton terdorong *follow* demi menunggu *plot twist* Part 2.
2. **Shareability & Save:** Menjadikan **Math/HUD Satire** sebagai aset grafis utama yang layak di-*screenshot* atau di-*share* ke grup kantor/teman kuliah.
3. **Konversi UGC (Intake Cerita):** Menjadikan *outro* dan *pinned comment* sebagai corong DM anonim untuk bahan *Spesial Weekend #03*.

### Pembeda dari Main Series (`Kutukan Anak Rajin`)
* **Host-Frame Narrative:** Ijal tidak menjadi korban cerita; ia tampil sebagai narator/pengamat memegang HP bertema *DM Anonim* di intro/outro.
* **Color Grading:** Dominasi **Teal `#14B8A6`** + **Slate Dark `#0F172A`** (kontras dari warna kantor main series Ijal).
* **Karakter Baru Modular:** Seluruh tokoh cerita (Fajar, Pak Anton) bukan rig Ijal/Bayu/Lole/Pak Hendra/Raka.

### Batasan Scope
* **In-Scope:** 2 video final `.mp4` (Part 1 & Part 2), 2 thumbnail cover `.png`, komponen HUD Remotion reusable, manifest audio Gemini TTS terpisah per pembicara, dan copy distribusi multi-platform.
* **Out-of-Scope:** Dokumen/nasihat hukum formal, penyebutan merek/bank spesifik, pembuatan sistem backend upload otomatis, atau modifikasi aset karakter main series Ijal.

---

## 3. SOP Privasi, Anonimitas & Guardrail Hukum (**P0 Blocker**)

> **Aturan Mutlak:** Render final **dilarang rilis** sebelum seluruh item tabel ini berstatus `CLEAN`.

| Elemen Asli (Sensitif) | Aturan Sanitasi Final di Script, Audio & Visual |
| :--- | :--- |
| Identitas pengirim DM | Hapus total username/foto/avatar. Ganti menjadi **Fajar** *(label `FAJAR • SAMARAN` saat intro)*. |
| Nama & jenis institusi | Jangan menyebut status kepemilikan, tipe patungan, atau segmen layanan khusus. Gunakan **"sebuah bank besar"** / **"PT [DISAMARKAN]"**. |
| Identitas HRD/atasan | Gunakan tokoh generik **Pak Anton (HRD)** tanpa ciri fisik unik yang mengarah ke orang nyata. |
| Lokasi & negara tujuan | Gunakan **"luar negeri"** tanpa nama negara, bendera, mata uang asing spesifik, atau siluet landmark ikonik. |
| Tanggal presisi | Cukup **"Awal 2021"**, **"Pertengahan 2024"**, dan **"Oktober"** (tanpa tanggal pasti/bulan lulus detail). |
| Properti dokumen & rekening | 100% aset 3D/SVG fiktif: blok sensor hitam `[DISAMARKAN]`, stempel generik, nomor rekening **`000-XXX-XXXX`**. |
| Bahasa tudingan motif | Gunakan qualifier (*"diduga"*, *"kemungkinan besar"*, *"dugaannya"*) saat menjelaskan alasan perusahaan diam atau takut viral. |
| Disclaimer wajib caption | Cantumkan baris: *"Seluruh nama, instansi, dan dokumen disamarkan untuk melindungi privasi. Konten bersifat edukasi & hiburan, bukan nasihat hukum."* |

---

## 4. Single Source of Truth — Data "Math/HUD Satire"

Seluruh komponen HUD Remotion wajib membaca angka dari konstanta terpusat (`src/episodes/sw02/data/sw02-metrics.ts`) agar tidak terjadi salah hitung antar-scene.

| Metrik | Nilai Produksi | Rumus / Catatan Asumsi |
| :--- | :--- | :--- |
| **Gaji Masa Pendidikan (ODP)** | `Rp 5,4 jt/bln` | Kontrak awal rencana 6 bln, molor jadi **7 bln** |
| **Denda Masa Pendidikan** | `Rp 100 jt` | $\approx \mathbf{18,5\text{ bulan gaji}}$ (`100 / 5,4 = 18,52`) |
| **Gaji Probation** | `Rp 5,9 jt/bln` | Kenaikan **`+Rp 500 rb` (`+9,3%`)** dari gaji pendidikan |
| **Denda Resign Baru (Ikatan Dinas)** | `Rp 150 jt flat` | Kenaikan **`+Rp 50 jt` (`+50%`)** — **100×** kenaikan gaji bulanan |
| **Beban Denda Aktual** | `25,4 bulan gaji` | `150 / 5,9 = 25,42` (gaji kotor utuh tanpa biaya hidup) |
| **Total Masa Terkunci** | `50–55 bln (~4,2–4,6 thn)` | `7 bln ODP` + `7–12 bln Probation` + `36 bln Ikatan Dinas` *(dihitung setelah lolos probation)* |
| **Jam Pulang Normal vs Realitas** | `16:30` vs `18:00–19:00` | Selisih 1,5–2,5 jam/hari tidak tercatat sebagai lembur berbayar |
| **Tarif Lembur Resmi** | `Rp 25 rb/jam` | Maks **3 jam/hari** = **maks `Rp 75 rb/hari`** (selebihnya tidak dibayar) |
| **Ekuivalen Tebusan via Lembur** | `6.000 jam lembur` | `150.000.000 / 25.000 = 6.000 jam`. *Asumsi maks 3 jam/hari, ~250 hari kerja/thn* → **2.000 hari kerja (~8 tahun)** |

---

## 5. Spesifikasi Visual, Palet Warna & Aset 3D

### Design System (Rubrik Spesial Weekend)
* **Primary Accent (Rubrik / Fajar / DM):** Teal `#14B8A6`
* **Danger / Denda / Tagihan:** Coral Red `#EF4444` & Amber `#F59E0B`
* **Safe / Comeback / Ijazah Aman:** Emerald `#22C55E`
* **HUD Surface:** Slate Dark `#0F172A` (`rgba(15, 23, 42, 0.88)` + border tipis `1.5px solid #14B8A6`)
* **Text Primary:** Off-White `#F8FAFC` | **Text Muted:** `#94A3B8`
* **Typography (Bundle lokal di `public/fonts/`):** Display angka/hook `Plus Jakarta Sans ExtraBold` atau `Inter Black` (`tabular-nums` aktif agar animasi counter tidak goyang).

### Safe Zone Layout (`1080 × 1920`)
* **Top Exclusion:** `0–180 px` (notch & header Reels/TikTok). **Badge Permanen ditaruh tepat di `top: 190 px`**, tinggi `56 px`.
* **Bottom Exclusion:** `1620–1920 px` (`300 px` bawah untuk caption/audio bar).
* **Right Exclusion:** `940–1080 px` (`140 px` kanan untuk tombol like/comment/share).
* **Active HUD Box:** `left: 48 px`, `right: 150 px`, `top: 265 px`, `bottom: 330 px`.

### Karakter 3D (Budget Ringan untuk Linux 24 GB RAM)
> Target per file `.glb`: **kurang dari 25K triangles**, tekstur PBR matte/clay **maks 1024×1024** (kompresi WebP/PNG), tanpa *heavy subsurface scattering*, agar render Remotion headless tetap stabil.

| Karakter | File / Sumber | Visual & Wardrobe | Morph Targets / Blendshapes Wajib |
| :--- | :--- | :--- | :--- |
| **Ijal (Host)** | Reuse rig main series | Tambah prop `phone_dm.glb` berlayar glow teal `#14B8A6` | `neutral`, `smirk`, `eyebrow_raise`, `talking_a/e/o` |
| **Fajar (Utama)** | `fajar_office.glb` (Blender 5.3.1 baru) | Pria Indonesia pertengahan 20-an, rambut pendek rapi, kemeja putih polos, lanyard teal polos. **Part 2:** toggle mesh/material jaket hoodie navy + lanyard emerald | `neutral`, `shocked_jaw`, `tired_eyes`, `deadpan_smirk`, `relieved_smile` |
| **Pak Anton (HRD)** | `anton_hrd.glb` (Blender 5.3.1 baru) | Pria akhir 30-an, rambut klimis, kacamata kotak tipis, kemeja abu muda + dasi kalem | `polite_smile`, `smug_brow`, `sweating_panic` |

### Set Lingkungan 3D (3 Modular Scenes)
1. **`StudioIjalSet`:** Meja kayu minimalis + backdrop `#0F172A` + `PointLight`/`RimLight` teal `#14B8A6`.
2. **`CorporateHRDSet`:** Meja kaca/kayu abu, kursi putar, jendela kaca polos di belakang dengan animasi warna `DirectionalLight` (siang `#FFF3D6` → sore `#FB923C` → malam `#1E3A8A` saat *time-lapse* jam 16:30–19:00). Nol logo.
3. **`AbroadModernSet`:** Siluet *skyline* kotak low-poly abstrak bokeh di luar jendela kaca, cangkir kopi 3D, cahaya pagi hangat `#FDE68A`. Tanpa landmark ikonik.

### Props 3D Wajib
* `penalty_block.glb` — Batu besi/kubus hitam dengan tekstur logam + label `150 JT` (`CanvasTexture`).
* `hrd_vault.glb` — Brankas abu dengan pintu berengsel & gembok animasi rotasi.
* `diploma_folder.glb` — Map biru polos berlabel `IJAZAH ASLI`.
* `invoice_envelope.glb` — Amplop putih + lembaran tagihan blok sensor + rekening fiktif `000-XXX-XXXX`.
* `wall_clock.glb` — Jarum jam & menit diputar via `useCurrentFrame()`.
* `streisand_button.glb` — Tombol merah `TAGIH AGRESIF` + kabel melengkung + bola api/ikon bom ringan.
* `plane_generic.glb` & `suitcase.glb` — Pesawat low-poly polos (tanpa livery) + koper hitam.

---

## 6. Arsitektur Remotion & Struktur Repo (Handoff AGY IDE)

```text
src/
├── episodes/
│   └── sw02/
│       ├── Sw02Part1.tsx            # Composition: 1080x1920, 30fps, 1800 frames
│       ├── Sw02Part2.tsx            # Composition: 1080x1920, 30fps, 1800 frames
│       ├── Sw02Thumbnail.tsx        # Still composition untuk cover Part 1 & 2
│       ├── data/
│       │   ├── sw02-metrics.ts      # Single Source of Truth angka Math HUD
│       │   └── sw02-audio.ts        # Manifest timing frame audio TTS & SFX
│       ├── scenes/
│       │   ├── p1/                  # Scene1Hook..Scene8Outro
│       │   └── p2/                  # Scene1Hook..Scene8Outro
│       └── components/
│           ├── WeekendBadge.tsx     # Pill permanen atas
│           ├── HookPill.tsx         # Text pill detik 0:00
│           ├── ContractTimeline.tsx # Segmen 7 + 7–12 + 36 bln
│           ├── MathBarCompare.tsx   # Bar +500rb vs +50jt & 6.000 jam
│           ├── StreisandDiagram.tsx # SVG strokeDashoffset cause-effect
│           └── SubtitleTrack.tsx    # Auto-caption pendek 2–4 kata/baris
public/
├── models/sw02/                     # .glb karakter & props (less than 25K tris)
├── audio/sw02/
│   ├── vo_p1/                       # s1_ijal.wav .. s8_ijal.wav
│   ├── vo_p2/                       # s1_ijal.wav, s4_anton.wav, ...
│   └── sfx/                         # metal_slam, whoosh, stamp_thump, etc.
└── fonts/
```

### Kontrak Interface Komponen Kunci
```ts
// src/episodes/sw02/data/sw02-metrics.ts
export const SW02_METRICS = {
  odpMonthsPlanned: 6,
  odpMonthsActual: 7,
  probationMonthsMin: 7,
  probationMonthsMax: 12,
  bondMonths: 36,
  totalMonthsMin: 50,
  totalMonthsMax: 55,
  salaryOdp: 5_400_000,
  penaltyOdp: 100_000_000,
  salaryProbation: 5_900_000,
  salaryDelta: 500_000,
  salaryDeltaPct: 9.3,
  penaltyFinal: 150_000_000,
  penaltyDelta: 50_000_000,
  penaltyDeltaPct: 50.0,
  penaltyInSalaryMonths: 25.4,
  overtimeRatePerHour: 25_000,
  overtimeMaxHoursPerDay: 3,
  overtimeHoursEquivalent: 6_000,
  overtimeYearsEquivalent: 8,
  fakeAccountNo: "000-XXX-XXXX",
} as const;

export interface WeekendBadgeProps {
  episodeNo: number;      // 2
  partLabel?: "PART 1" | "PART 2";
}

export interface MathBarCompareProps {
  leftLabel: string;      // "GAJI +500 RB"
  leftSub: string;        // "+9,3%"
  leftRatio: number;      // 0..1 visual normalized height
  rightLabel: string;     // "DENDA +50 JT"
  rightSub: string;       // "+50% (100x kenaikan)"
  rightRatio: number;     // 0..1 overflow spring effect
  accentRight: string;    // "#EF4444"
}
```

### Rekomendasi Flag Render Linux (24 GB RAM)
* Gunakan `--concurrency=2` atau `--concurrency=3` dan `--gl=angle` (sesuai driver GPU/Mesa Linux) saat render `@remotion/three` agar VRAM/RAM tidak *OOM spike*.
* Cache hasil *still frame* thumbnail (`npx remotion still`) dari komposisi `Sw02Thumbnail` tanpa me-render ulang video penuh.
* **Optimasi kuota TTS:** Simpan file `.wav` hasil generate Gemini TTS ke `public/audio/sw02/` dan *jangan* regenerasi saat revisi visual/camera.

---

## 7. Frame-by-Frame Shot List & Timing Spec (30 fps)

### Part 1 — Sabtu: *"Jebakan Kontrak Berlapis"* (`0–1.800 frame` / `60,0 detik`)

| Shot | Frame Range | Dur. | Kamera & Blocking 3D | HUD / Overlay 2D | SFX & Audio Cue |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P1-S1** Hook | `0 – 150` | 5,0s | Split vertikal: atas amplop `5,9 JT` melayang; bawah `penalty_block` `150 JT` jatuh menghantam meja Fajar (*camera shake* 6 frame). | `WeekendBadge` permanen + `HookPill` kuning: `GAJI 5,9 JT • DENDA 150 JT` | `metal_slam` di f8 + bass vine boom + BGM satir masuk (`118 BPM`) |
| **P1-S2** Intro | `150 – 300` | 5,0s | Whip-pan ke `StudioIjalSet`. Ijal duduk memegang `phone_dm` berlayar teal. | Lower-third kecil: `FAJAR (SAMARAN)` + ikon gembok privasi | `dm_pop` di f165 + `whoosh` transisi |
| **P1-S3** ODP | `300 – 570` | 9,0s | `CorporateHRDSet` sudut meja kelas. Fajar duduk tegak, ekspresi berubah ke `shocked_jaw` saat bar molor. | `ContractTimeline`: `AWAL 2021` → `6 BLN` retak jadi `7 BLN!`. Kartu `5,4 JT` vs `DENDA 100 JT` | `clock_tick` cepat + `rubber_boing` (f410) + `cash_ding_offkey` (f515) |
| **P1-S4** Probation | `570 – 870` | 10,0s | Pak Anton dorong map kontrak tebal ke Fajar (`polite_smile` → `smug_brow`). | `MathBarCompare`: hijau `+500 RB (+9,3%)` vs merah `+50 JT (+50%)` melampaui batas ke `150 JT FLAT` | `pen_scribble` + `coin_up` kecil + `siren_mini`/`bass_drop` (f760) |
| **P1-S5** Calc HUD | `870 – 1140` | 9,0s | Dolly-out lembut, kamera sedikit meredup (*backdrop blur*), siluet Fajar di belakang kalkulator. | Kalkulator fullscreen semi-transparan: `7` + `7–12` + `36` = **`50–55 BLN (~4,5 THN)`** + stempel **`= 25,4 BLN GAJI`** | Rentetan `calc_beep` + `stamp_thump` (f1070) |
| **P1-S6** Lembur & Ijazah | `1140 – 1410` | 9,0s | `wall_clock` putar cepat `16:30 → 19:00`, pencahayaan jendela sore ke malam; lalu *cut* ke `hrd_vault` mengunci `diploma_folder`. | HUD Lembur: `MAKS 3 JAM × 25 RB = 75 RB` + **`150 JT ÷ 25 RB = 6.000 JAM (~8 THN)`** | `clock_ffwd` + `vault_clang` + `key_turn` (f1350) |
| **P1-S7** Resign | `1410 – 1680` | 9,0s | Pertengahan 2024: Fajar lihat laptop (ikon toga), Pak Anton acung kalender `SISA 1 THN`, Fajar jalan bawa `suitcase` keluar ke cahaya terang. | Label kecil `PERTENGAHAN 2024 • LUAR NEGERI` | `record_scratch` (BGM stop 0,3s f1590) + `footsteps_firm` + `plane_takeoff_far` |
| **P1-S8** Outro | `1680 – 1800` | 4,0s | Close-up Ijal di `StudioIjalSet`, angkat alis, tunjuk pojok kanan. | Banner: `PART 2 BESOK • PLOT TWIST 150 JT!` + ikon `DM ANONIM` | `pop_sharp` + Weekend stinger 1s |

### Part 2 — Minggu: *"Tagihan 150 Juta & Streisand Effect"* (`0–1.800 frame` / `60,0 detik`)

| Shot | Frame Range | Dur. | Kamera & Blocking 3D | HUD / Overlay 2D | SFX & Audio Cue |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P2-S1** Hook | `0 – 150` | 5,0s | Close-up tangan Fajar buka `diploma_folder`; `invoice_envelope` merah menyala meluncur keluar ke lensa. | `WeekendBadge` (`PART 2`) + `HookPill` merah: `IJAZAH AMAN • TAGIHAN 150 JT` | `paper_rip` + `brass_sting` dramatis + BGM investigative (`120 BPM`) |
| **P2-S2** Recap | `150 – 330` | 6,0s | 3 *quick-cut* (60 frame each) reuse frame dari Part 1 (`timeline`, `hrd_vault`, `suitcase`). | Label sudut: `RECAP KILAT` | 3× `camera_swipe` di f150, f210, f270 |
| **P2-S3** Comeback | `330 – 570` | 8,0s | `AbroadModernSet`: Fajar pakai hoodie navy + lanyard emerald; `plane_generic` mendarat mulus ke siluet bandara generik. | Kalender: `OKTOBER • PULANG KE ID` + pill `KARIR BARU` | `level_up_chime` + `boarding_ping` + `plane_land_soft` |
| **P2-S4** Plot Twist | `570 – 840` | 9,0s | `CorporateHRDSet`: Pak Anton senyum sopan geser dua dokumen (`diploma_folder` & `invoice_envelope`). Zoom ke blok rekening `000-XXX-XXXX`. | Sticker label tipis: `PT [DISAMARKAN]` di amplop | `paper_slide` + *dead-drop* BGM 0,4s (f775) + `vine_boom_soft` saat zoom rekening |
| **P2-S5** Deadpan | `840 – 1050` | 7,0s | Fajar angkat ijazah (`relieved_smile`), lirik amplop (`deadpan_smirk`), masukkan tas santai. | Dual sticker: `IJAZAH: AMAN ✓` vs `TAGIHAN: DI-READ AJA` | `ding_safe` + `notif_read_tick` + `cricket_chirp` 0,5s (f980) |
| **P2-S6** Streisand | `1050 – 1380` | 11,0s | Meja HRD menampilkan `streisand_button` (`TAGIH AGRESIF`). Jari Pak Anton mendekat, berubah ke `sweating_panic`, lalu mundur. | `StreisandDiagram` (SVG animasi): garis kabel menuju bola api berisi pill `KONTRAK BERLAPIS`, `LEMBUR 25RB`, `TAHAN IJAZAH`. | `alarm_soft_beep` + 3× `bubble_pop` + `sweat_drop` |
| **P2-S7** Ending | `1380 – 1680` | 10,0s | Transisi ke `AbroadModernSet`: Fajar menyeruput kopi santai melihat skyline senja abstrak. | Split top-card: `DIAM = AMAN` vs `RIBUT = RUGI REPUTASI` + teks lewat `BEBAS 6.000 JAM LEMBUR` | BGM naik ke *chill triumphant*, `coffee_sip_soft` + `clean_chime` |
| **P2-S8** Outro | `1680 – 1800` | 4,0s | Close-up Ijal di `StudioIjalSet`, angkat bahu senyum miring sambil pegang `phone_dm`. | Banner bawah: `KOMEN & KIRIM DM ANONIMMU!` | `pop_final` + Weekend stinger 1s |

---

## 8. Audio & Gemini TTS Manifest

### Mixing & Mastering Target
* **Voiceover (Ijal & Pak Anton):** `-14 LUFS` target terintegrasi, Peak maks `-1 dBTP` (EQ high-pass `80 Hz`).
* **BGM Satir:** `-24 dB` saat ada VO (ducking otomatis di Remotion via `volume` callback), naik ke `-16 dB` saat *drop*/outro tanpa VO.
* **SFX Komedi:** `-10 dB` hingga `-14 dB`; sisakan buffer `0,2–0,3 detik` sebelum efek keras agar tidak menabrak konsonan akhir VO.

### Daftar Klip VO (Generate Terpisah & Cache `.wav`)

| File Audio | Speaker | Max Dur. | Teks TTS Final (Siap Generate) |
| :--- | :--- | :--- | :--- |
| `vo_p1/s1_ijal.wav` | Ijal (enerjik, heran) | 4,4s | `"Gaji lima koma sembilan juta, denda seratus lima puluh juta. Kontrak kerja apa uang tebusan?"` |
| `vo_p1/s2_ijal.wav` | Ijal (santai) | 4,4s | `"Spesial Weekend dua! Curhat anonim dari Fajar. Sini kita bedah."` |
| `vo_p1/s3_ijal.wav` | Ijal (cepat, satir) | 8,3s | `"Awal 2021, Fajar masuk ODP bank besar. Pendidikan janji enam bulan, molor tujuh bulan. Gaji lima koma empat juta, denda? Seratus juta!"` |
| `vo_p1/s4_ijal.wav` | Ijal (ekspresif) | 9,2s | `"Masuk probation tujuh sampai dua belas bulan, gaji naik lima ratus ribu. Tapi tanda tangan kontrak baru? Denda loncat seratus lima puluh juta flat!"` |
| `vo_p1/s5_ijal.wav` | Ijal (menekan angka) | 8,2s | `"Parahnya, ikatan tiga tahun baru dihitung setelah lolos probation. Total dikunci lebih dari empat tahun — setara dua puluh lima bulan gaji!"` |
| `vo_p1/s6_ijal.wav` | Ijal (lelah-lucu) | 8,2s | `"Pulang setengah lima, cabut jam tujuh dianggap wajib. Lembur dibatasi dua puluh lima ribu per jam — sisanya sedekah! Plus, ijazah asli ditahan."` |
| `vo_p1/s7_ijal.wav` | Ijal (dramatis) | 8,2s | `"Pertengahan 2024, sisa setahun, Fajar nekat resign buat kuliah ke luar negeri! Ijazah nyangkut, denda disuruh nego... dia cabut dulu!"` |
| `vo_p1/s8_ijal.wav` | Ijal (menggoda) | 3,5s | `"Balik-balik, kejutan gila nunggu. Cek Part dua besok, atau DM ceritamu!"` |
| `vo_p2/s1_ijal.wav` | Ijal (kaget satir) | 4,4s | `"Niat ambil ijazah asli, malah dikasih tagihan seratus lima puluh juta... lengkap nomor rekening!"` |
| `vo_p2/s2_ijal.wav` | Ijal (kilat) | 5,3s | `"Recap! Fajar nekat resign ke luar negeri, padahal ijazah ditahan dan denda mengancam."` |
| `vo_p2/s3_ijal.wav` | Ijal (optimis) | 7,3s | `"Lulus kuliah, dia dapet kerja bagus di luar negeri. Oktober pulang buat beresin paklaring dan ambil ijazah."` |
| `vo_p2/s4_ijal.wav` | Ijal (setup pendek) | 1,4s | `"Di ruang HRD—"` |
| `vo_p2/s4_anton.wav` | Pak Anton (halus kaku) | 6,0s | `"Ijazah kami balikin, Mas... plus tagihan seratus lima puluh juta. Rekeningnya di bawah."` |
| `vo_p2/s5_ijal.wav` | Ijal (deadpan) | 6,3s | `"Ijazah aman, kantor jelas takut viral! Surat tagihannya? Fajar cuma baca... lalu diemin!"` |
| `vo_p2/s6_ijal.wav` | Ijal (analitis ringan) | 10,1s | `"Sampai sekarang nggak ada tagihan aktif! Dugaannya: Streisand Effect. Kalau dikejar agresif, borok kontrak berlapis dan tahan ijazah mereka malah ikut meledak viral!"` |
| `vo_p2/s7_ijal.wav` | Ijal (puas, hangat) | 9,1s | `"Kalkulasi kantor simpel: diam aman, ribut rugi reputasi. Hasilnya? Fajar tenang berkarir di luar negeri, bebas dari drama enam ribu jam lembur!"` |
| `vo_p2/s8_ijal.wav` | Ijal (closing cepat) | 3,5s | `"Siapa yang menang mental? Tulis di komen, DM kisah anonimmu!"` |

> **Catatan Kuota TTS:** Total hanya **17 klip pendek (~220 kata total)**; generate dalam **1 batch script** dengan retry/skip jika file `.wav` sudah ada di disk.

---

## 9. Paket Distribusi, Jadwal & Tracking KPI

### Jadwal Tayang & Spacing
* **Sabtu (P1):** Teaser IG Story **siang** (Poll) → Upload **Part 1 malam** → Reshare IG Story dengan stiker tebak *plot twist*.
* **Minggu (P2):** Warm-up IG Story **sore** (kartu `150 JT ÷ 25 RB = 6.000 JAM`) → Upload **Part 2 malam** → IG Story Question Box anonim untuk *Spesial Weekend #03*.
* *(Catatan YouTube Shorts: beri jarak minimal beberapa jam / di hari berbeda agar tidak bertabrakan dalam batch distribusi.)*

### Cover / Thumbnail Copy
* **Part 1:** Tag `SPESIAL WEEKEND #02 • PART 1` | **`GAJI 5,9 JUTA`** / **`DENDA RESIGN 150 JT?!`**
* **Part 2:** Tag `SPESIAL WEEKEND #02 • PART 2` | **`IJAZAH DIBALIKIN...`** / **`TAPI DITAGIH 150 JT!`**

### Caption & Pinned Comment (Ringkas)
* **IG Reels Part 1:** Fokus kontras kenaikan gaji `Rp 500 rb` vs denda `+Rp 50 jt`, disclaimer anonim, ajakan tunggu Part 2. **Pinned:** *"Kalau di posisi Fajar (sisa kontrak 1 thn, denda 150 jt, ijazah ditahan) — tetap cabut atau tahan banting dulu?"*
* **IG Reels Part 2:** Fokus *plot twist* amplop tagihan + konsep *Streisand Effect*, disclaimer anonim, ajakan DM anonim. **Pinned:** *"Denda resign paling gede yang pernah kalian denger di kontrak kerja berapa? Punya kisah absurd? DM anonim ke @kokbisa.gini."*
* **YT Shorts Title:**
  * P1: `Gaji 5,9 Juta Tapi Denda Resign 150 Juta?! | Curhat Anonim #02 (Part 1)`
  * P2: `Ijazah Dibalikin, Malah Dikasih Tagihan 150 Juta! | Streisand Effect (Part 2)`
* **TikTok Hook Copy:** Ringkas 2 baris dengan hashtag `#curhatkerja #duniakerja #ikatandinas #streisandeffect #animasi3d #kokbisagini`.

### KPI Evaluasi (Checkpoint 24 Jam & 72 Jam)
| Metrik | Indikator Sehat (Target Evaluasi) | Tindakan Jika di Bawah Target |
| :--- | :--- | :--- |
| **3-Second Hold Rate** | Mempertahankan mayoritas penonton melewati *hook* `5,9 JT vs 150 JT` | Uji ulang teks cover & naikan volume `metal_slam` di upload berikutnya |
| **Average Watch Time (AWT)** | Mendekati atau melampaui **40–45 detik** dari durasi 60s | Pangkas jeda transisi di `S3–S5` (math section) pada episode `#03` |
| **Share-to-View & Save** | Tinggi di Part 1 (`MathBarCompare`) & Part 2 (`StreisandDiagram`) | Jadikan slide statis kalkulator sebagai *carousel* atau IG Story ulang |
| **DM Masuk (Curhat #03)** | Minimal 3–5 bahan curhatan mentah per minggu | Pin ulang Story Question Box di highlight *Curhat Anonim* |

---

## 10. Checklist QA, Pre-Render Gate & Definition of Done

### Gate 1 — Privasi & Legal (**Blocker Mutlak**)
- [ ] Nol kemunculan username pengirim asli, nama perusahaan, jenis bank spesifik, atau nama negara tujuan di audio, subtitle, teks HUD, dan caption.
- [ ] Semua properti surat/ijazah/amplop memakai teks blok sensor & nomor rekening `000-XXX-XXXX`.
- [ ] Kalimat motif perusahaan memakai kata *dugaan / kemungkinan besar*, bukan klaim pasti.
- [ ] Disclaimer *"edukasi & hiburan, bukan nasihat hukum"* tercantum di caption.

### Gate 2 — Akurasi Visual & Math HUD
- [ ] `WeekendBadge` tampil konsisten di `top: 190 px` di sepanjang Part 1 & Part 2.
- [ ] Seluruh angka denda (`100 JT`, `150 JT`), durasi (`50–55 BLN`), rasio (`25,4 BLN`, `100×`), dan lembur (`6.000 JAM / ~8 THN`) berasal dari `sw02-metrics.ts`.
- [ ] Tidak ada teks/HUD terpotong oleh safe zone atas (`180 px`), bawah (`300 px`), maupun kanan (`140 px`).
- [ ] Model `.glb` lolos batas beban (~25K tris/karakter) & render selesai bersih tanpa *OOM crash* di Linux 24 GB RAM.

### Gate 3 — Audio & Pacing
- [ ] Seluruh 17 file `.wav` sudah sinkron dengan frame range di `sw02-audio.ts`, tidak ada potongan suku kata di batas *cut*.
- [ ] Jeda *dead-drop* `0,4s` di ruang HRD Part 2 dan *outro* `4,0s` di kedua part terasa tegas tanpa *dead air*.
- [ ] Subtitle tidak menumpuk di atas `MathBarCompare` maupun di area caption IG/TikTok.

### Definition of Done (DoD)
`SW02_Part1.mp4`, `SW02_Part2.mp4`, `SW02_P1_Cover.png`, `SW02_P2_Cover.png` berhasil dirender, lolos Gate 1–3 secara menyeluruh, terjadwal/terunggah di Reels, Shorts, dan TikTok lengkap dengan *pinned comment*, serta 1 set IG Story *warm-up & question box* siap tayang.