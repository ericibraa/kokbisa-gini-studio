# Brand & Style Guide — `@kokbisa.gini`

Panduan identitas visual, audio, cerita, dan distribusi lintas platform agar seluruh episode di **`kokbisa-gini-studio`** tetap konsisten.

---

## 1. Identitas Channel
- **Nama / Handle:** `@kokbisa.gini` (YouTube / IG / TikTok / FB)
- **Bio Standar:**
  > Animasi 3D cara bikin & rahasia hal seru di sekitar kamu ✨  
  > Jajanan, trik simpel, dan hal yang bikin mikir "Kok bisa?" 🎥👇
- **Avatar Resmi:** `branding/pp-kokbisa-gini.png` *(ikon 3D clay "?" kuning emas dipegang tangan sweater ungu di atas latar teal)* | Alternatif amber: `branding/pp-ijal-amber.jpeg`
- **Cover Highlight IG:** `branding/highlights/highlight_bloopers.jpg`, `branding/highlights/highlight_spesial_weekend.jpg`
- **Official Cast Lineup & Cards Season 3 (Upgraded `season3Quality`):**
  - Full lineup `16:9`: `branding/cast-s3/00-cast-s3-lineup.png`
  - Individual cards `1:1`: `branding/cast-s3/01-ijal-s3.png` … `06-bu-sinta-s3.png`
- **Maskot Resmi (`Ijal` — Opsi A):** `branding/ijal-official-sheet.jpg` (`src/shared/three/IjalCharacter3D.tsx`)
  - **Ciri Khas:** Kepala *squircle* empuk, **jambul rambut bentuk `?`**, **kacamata bulat frame kuning emas (`#fbbf24`)**, **sweater rajut ungu (`#6d4aff` / `#8b5cf6`)** berkerah krem `#faf3e0`, celana slate gelap, dan sneakers putih-amber.
  - **Kontinuitas Ep 01 → Ep 02+:** Lengan sweater ungu di adegan POV merupakan tangan Ijal sendiri, sehingga adegan karakter utuh dan adegan *close-up* meja tetap menyatu.

---

## 2. Palet Warna, Mood & Tipografi Dinamis

> **Aturan Fleksibilitas Tema & Warna:** Latar ruangan dan *tone color* **wajib menyesuaikan cerita masing-masing episode** (jangan terpaku pada meja dapur teal Ep 1). Episode malam/horor pakai palet gelap dingin, episode kantor pakai palet modern terang, episode pagi pakai sinar hangat keemasan.
> **Aturan Istilah Internal:** Jangan pernah menampilkan label pilar internal seperti `"What-If"` di dalam judul video, teks kartu, subtitle VO, maupun thumbnail.

| Elemen Brand Tetap | Kode Warna | Pemakaian |
| :--- | :--- | :--- |
| Cream Card Surface | `#faf3e0` | Background kartu penjelasan 2D (`CreamExplainerCard` / banner compact) |
| Pill Badge & Active Word | `#fbbf24` / `#fde047` | Header pill miring `-1.5deg` + kata aktif di subtitle |
| Pill 3D Lip Shadow | `#b45309` / `#d97706` | Bayangan solid bergaya komik (`0 6px 0 #b45309`) |
| Ink Border & Stroke | `#1c1917` / `#292524` | Border kartu `4–5px` dan stroke teks subtitle `8px` |
| Signature Character Sweater | `#6d4aff` / `#8b5cf6` | Sweater rajut ungu ciri khas Ijal (baik POV maupun karakter utuh) |

- **Staging & Kamera (`@jadi.gini.yaa`-inspired):** Prioritaskan adegan 3D yang hidup dengan variasi sudut kamera (*over-the-shoulder*, *close-up reaksi*, *wide sudut ruangan*), pencahayaan ber-mood + `<fog>`, dan **minimalkan penutup layar penuh** agar akting karakter dan lingkungan tetap terlihat jelas (pakai kartu blur penuh cukup di momen penjelasan kunci seperti `KOK BISA?`).

- **Font (`src/shared/lib/fonts.ts`):**
  - Display & Subtitle: `Fredoka` (`600`, `700`)
  - Body & Deskripsi Kartu: `Plus Jakarta Sans` (`500`–`800`)
  - Nomor / Badge Step: `JetBrains Mono` (`700`)
- **Aturan Grafis Penting:** Hindari emoji warna bawaan OS (`🎉`, `👇`) di dalam komponen video/thumbnail karena render Linux headless membuatnya tipis/buram. Selalu pakai SVG vektor custom atau simbol bersih (`↓`, `⚠`).

---

## 3. Formula 6 Scene (~50–65 Detik, `1080×1920`, `30` fps)
1. **Scene 1 — Hook (8–10 dtk):** Bunyi/fenomena/pertanyaan langsung + *"Simpel banget!"*
2. **Scene 2 — Komponen / Bahan (8–10 dtk):** Kartu krem **`X BAHAN / BAGIAN UTAMA`**
3. **Scene 3 — Trik / Langkah Inti (10–12 dtk):** Diagram cutaway + kotak peringatan merah (*"Jangan ...!"*)
4. **Scene 4 — Sains / `KOK BISA?` (10–12 dtk):** Penjelasan mekanisme rahasia di baliknya
5. **Scene 5 — Aksi 3D Close-Up (8–10 dtk):** Hasil akhir / efek nyata dari dekat
6. **Scene 6 — Selebrasi & CTA (10–12 dtk):** Kalimat apresiasi personal (*"Selamat, kamu berhasil..."* atau kesimpulan *"Sekarang kamu tahu..."*) → *"Gampang kan?"* → Kartu polling **`NEXT BAHAS APA?`** (2 pilihan angka `1` & `2` untuk memancing komentar).

---

## 4. Standar Audio & Voiceover
- **Model TTS:** `gemini-3.8-flash-tts`, voice **`id-id-podcaster-1`**, sapaan santai `"kamu"`.
- **Transkripsi Kata:** `gemini-3.5-transcribe` (`verbatim`, `word`, wajib pass `up.mime_type`) + FFmpeg `highpass=f=80,loudnorm=I=-16:TP=-1.5:LRA=11`.
- **BGM & SFX:** Seluruh BGM (`bgm-cozy-marimba.wav`) dan SFX (`public/shared/sfx/`) diproduksi prosedural sehingga **100% bebas klaim hak cipta** di YouTube, Meta (FB/IG), dan TikTok.

---

## 5. Strategi Distribusi & Monetisasi 4 Platform
- **Aturan Emas:** Selalu upload file **MP4 mentah bersih** dari `out/` ke masing-masing platform (JANGAN re-upload file hasil download yang ada watermark platform lain).
- **YouTube Shorts:** Fokus kejar YPP (`500` subs / `3 jt` views Tier 1; `1.000` subs / `10 jt` views Tier 2 sebelum aturan baru Feb 2027) + rencana kompilasi video panjang `16:9` untuk `4.000` jam tayang.
- **Facebook Reels (FB Pro / Fanpage):** Manfaatkan orisinalitas 100% animasi + audio bebas copyright untuk *Facebook Content Monetization*.
- **TikTok Indonesia:** Fokus traffic cepat + **TikTok Affiliate** (tautkan produk relevan seperti alat dapur/bahan saat bahas kuliner) + Brand Deal.
- **Instagram Reels:** Gunakan **Add Topics** (3 topik), **Upload at highest quality**, serta cover safe-zone `4:5` (`src/shared/components/ThumbnailFrame.tsx`) untuk membangun portfolio Endorsement & **Instagram Gifts**.
