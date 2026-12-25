# PRD: IG Story — Ijal Selfie POV Open Q&A

**Target Channel:** `@kokbisa.gini` (Instagram Story)  
**File Data:** `src/data/storyQna.ts`  
**Tujuan Dokumen:** Membuat video vertikal 15 detik sudut pandang *selfie vlog* Ijal sambil menunggu proses produksi Part 4 selesai. Komponen kamera *selfie* harus modular agar dapat dipakai ulang untuk Reels Q&A berikutnya.

---

## 1. Spesifikasi Teknis & Strict Reuse Aset
* **Resolusi & FPS:** `1080 x 1920` (Vertikal 9:16), `30 FPS`
* **Durasi:** `15 detik` (`450 frames` — disesuaikan dengan durasi aktual audio TTS + `30 frames` *hold* senyum/anggukan di akhir agar *loop* Story mulus).
* **3D Set & Lighting (Strict Reuse):**
  * Gunakan `OfficeDeskSet` (`overtimeLevel: 1`) dari Part 1–2[cite: 4, 5].
  * Gunakan preset lighting `night_overtime` dari Part 2 (ruangan kantor gelap dengan *ambient* biru dingin redup, diterangi **lampu meja kuning hangat** di dekat Ijal agar cocok dengan suasana malam hari)[cite: 5]. **Jangan buat ruangan 3D baru.**
* **3D Character (Strict Reuse):**
  * Gunakan rig karakter `Ijal` (sweater ungu, kacamata bulat emas, jambul `"?"`, *auto lip-sync* aktif)[cite: 4].

---

## 2. Selfie POV Camera & Sticker-Safe Framing
* **Sudut Kamera (`SelfiePovCamera`):**
  * *Close-up* dari dada ke atas (*chest-up*), lensa lebar *front-camera smartphone* (`FOV 55`), posisi kamera sedikit lebih tinggi dari mata (`12°` *downward pitch*).
* **Komposisi Ruang Kosong untuk Stiker IG (Wajib):**
  * Posisikan **Ijal di sisi kiri-bawah layar** (`x` digeser ke kiri, wajah menatap lurus ke lensa kamera).
  * Biarkan area **tengah-kanan hingga kanan-atas (`x: 500–1020px`, `y: 400–1050px`) kosong terbuka** sebagai ruang menempel stiker *Question Box* asli Instagram tanpa menutupi wajah Ijal.
* **Gerakan Handheld Alami:**
  * Tambahkan *procedural micro-sway* halus berbasis *multi-sine wave* (`±0.012 rad` rotasi, `±0.015` pergeseran posisi) untuk mensimulasikan tangan yang sedang memegang HP.

---

## 3. Pose, Ekspresi & Audio (Gemini TTS)
* **Pose & Akting Ijal:**
  * Lengan kanan terulur ke arah sudut kiri-bawah kamera (seolah memegang HP), bahu rileks.
  * Kedipan mata natural tiap `90–120 frames`, anggukan ringan dan gerakan alis saat penekanan kalimat, serta senyum santai di `30 frames` terakhir.
* **Voiceover (Gemini TTS — Profil Suara Ijal Santai/Akrab):**
  > `"Woi ges, belum pada tidur kan? Sambil nungguin Part 4 kelar digarap malem ini, mumpung gue lagi santai nih... coba tanya apa aja soal gue, Lole, atau Raka di bawah deh. Ntar yang paling seru gue jawabin langsung di Reels!"`
* **Audio Mixing:**
  * Suara vokal Ijal jernih di depan + BGM lo-fi malam sangat pelan (`-24 dB`, opsional) atau biarkan bersih tanpa musik agar bisa ditambah lagu langsung di Instagram Story.

---

## 4. Subtitles (Safe Zone IG Story)
* **Posisi:** Tengah-bawah di koordinat `y: 1380px` (aman di atas kolom *Send Message* / bar balasan IG Story).
* **Gaya:** Font tebal putih bersih dengan *drop-shadow* gelap, maksimal 2 baris, *word-by-word highlight* warna kuning `#FACC15`.
* **Tanpa UI Palsu:** Jangan render stiker Q&A di dalam video; stiker akan dipasang langsung lewat fitur native Instagram Story.