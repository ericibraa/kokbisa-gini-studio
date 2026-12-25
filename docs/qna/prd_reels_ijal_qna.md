# PRD: Reels Selingan — "Ijal Menjawab" (Outdoor Tripod Q&A — 1 Menit)

**Target Channel:** `@kokbisa.gini` (Instagram Reels, YouTube Shorts, TikTok)  
**Jadwal Tayang:** Minggu (After-Credit Arc 1 / Pancingan Ide Babak Baru)  
**File Data:** `src/data/reelsQna.ts`  
**Tujuan Dokumen:** Panduan eksekusi teknis untuk Agent produksi (Remotion + Three.js + Gemini TTS). Video Q&A santai berdurasi ±60 detik menggunakan ulang `OfficeExteriorStreetSet` dari *post-credit* Part 5 dengan gaya *vlog* HP di atas tripod (lengkap dengan adegan pencet rekam di awal dan matiin rekaman di akhir).

---

## 1. Spesifikasi Teknis & Strict Reuse Aset
* **Resolusi & FPS:** `1080 x 1920` (Vertikal 9:16), `30 FPS`
* **Estimasi Durasi:** ±60 detik (`1800 frames` — fleksibel menyesuaikan durasi aktual audio TTS).
* **3D Environment & Karakter (Strict Reuse — Nol Model 3D Baru):**
  * Reuse 100% `OfficeExteriorStreetSet` (`outdoor_daylight`) dari *post-credit* Part 5 (fasad lobi gedung kantor di latar belakang, trotoar paving, kursi panjang pinggir jalan, pohon kota, dan tiang lampu).
  * Reuse rig karakter `Ijal` (sweater ungu, kacamata bulat emas, jambul `"?"`, *auto lip-sync* aktif).
  * Tas ransel Ijal sudah diletakkan di sisi kanan/kiri kursi trotoar sejak frame 1.

---

## 2. Tripod Camera, Opening Action & Sticker-Safe Framing
* **Kamera Statis (`TripodVlogCamera`):**
  * Posisi kamera **diam di satu titik** (ketinggian mata orang duduk / *seated eye-level*, `FOV 46`, berjarak ~`1.8m` dari kursi trotoar) seperti HP yang dipasang di atas tripod.
  * **Micro-Shake Realistis:** Berikan getaran kamera tipis (`2–3px` selama `8 frames`) pada saat jari Ijal menyentuh layar untuk memulai rekaman (`frame 20`) dan saat hendak mematikan rekaman di akhir (`frame 1785`).
* **Blocking Adegan Pembuka (`0 – 135f` | Tanpa Dialog):**
  * `0 – 40f`: Ijal berdiri dekat sekali di depan lensa (wajah mengisi bagian tengah-bawah layar), sedikit membungkuk mengecek *framing*, lalu tangan kanannya mengulur menyentuh "layar kamera" di `frame 20` (memicu `sfx_record_start.mp3` + getaran tripod tipis).
  * `40 – 115f`: Ijal berbalik/mundur santai berjalan ke arah kursi trotoar di belakangnya, lalu duduk rileks di sebelah tas ranselnya.
  * `115 – 135f`: Ijal merapikan posisi duduk (satu tangan bertumpu di lutut/sandaran kursi), menghela napas lega sambil tersenyum ke arah kamera, lalu mulai berbicara di `frame 135`.
* **Layout Ruang Kosong untuk Stiker Pertanyaan IG (Wajib):**
  * Saat Ijal duduk di kursi trotoar, posisikan kepalanya berada di bawah garis `y: 820px`.
  * Biarkan area **atas-tengah layar (`y: 260px – 760px`) kosong terbuka** untuk menampilkan *overlay* stiker pertanyaan IG tanpa menutupi kepala Ijal.
* **Komponen Overlay Stiker (`QnaStickerOverlay`):**
  * Mendukung gambar *crop* tangkapan layar stiker IG (`public/assets/qna/q1.png` s.d. `q5.png`) dengan animasi *pop-in* ringan (`spring` scale `0.9 -> 1.0`) dan *drop shadow* halus. *(Jika aset PNG belum diisi, render kartu placeholder transparan bersih dengan teks pertanyaan asli agar mudah ditempel ulang di editor jika diperlukan).*

---

## 3. Pipeline Audio & Naskah Dialog (Gemini TTS)

### Audio Mixing Rules
* **Voiceover Ijal (Gemini TTS):** Santai, lega, akrab, sedikit jenaka seperti ngobrol dengan teman nongkrong.
* **Diegetic Outdoor Ambience:** Suara angin siang lembut dan atmosfer jalanan kota yang tenang (`-26 dB`, menyambung akhir Part 5).
* **BGM (`bgm_lofi_chill.mp3`):** Lo-fi akustik santai/hangat mulai masuk lembut (`fade-in`) di `frame 135` saat Ijal mulai bicara (`-20 dB`, *auto-ducking*).
* **SFX Spesifik:**
  * `sfx_record_start.mp3` (`frame 20`): Bunyi *bip/tap* halus mulai rekam HP.
  * `sfx_footsteps_paving.mp3` (`45 – 105f`): Langkah kaki Ijal mundur ke bangku + bunyi duduk ringan.
  * `sfx_ui_pop.mp3`: Setiap kali stiker pertanyaan muncul di layar.
  * `sfx_ding_ironic.mp3`: Bunyi *ding!* tipis (callback Part 1 & Part 5) saat Ijal menyebut kata **"evaluasi"** di `[QNA_04]`.
  * `sfx_record_stop.mp3` (`frame 1785`): Bunyi *bip* berhenti rekam tepat sebelum video potong hitam.

### Breakdown Segmen & Dialog Verbatim (Berurutan)

1. **Opening Visual — Setup Tripod (`00:00 – 00:04.5` | `0 – 135f`):**
   * *Dialog:* *(Tidak ada dialog — hanya SFX tap rekam, langkah kaki ke bangku, dan duduk santai).*

2. **Hook Pembuka (`00:04.5 – 00:10` | `135 – 300f`):**
   * *Akting:* Ijal duduk rileks, senyum lebar, melambaikan tangan kecil ke kamera.
   * *Dialog (`[QNA_01]`):* `"Woi ges, akhirnya menghirup udara bebas juga nih! Mumpung lagi santai di luar setelah drama kantor kemarin tamat, gue jawabin lima pertanyaan paling seru dari Story ya."`

3. **Pertanyaan 1 — Roasting Makan Pujian (`00:10 – 00:18` | `300 – 540f`):**
   * *Visual Overlay (`305f`):* Stiker `@herlambangadikus...` (*"lu sehari harinya makan pujian yah makanya betah di kantor toxic wkwkwkw"*).
   * *Dialog (`[QNA_02]`):* `"Dulu iya bang, kenyang banget sama kalimat 'kamu andalan tim'. Pas gue coba bayar kosan pakai pujian... ternyata ibu kosnya tetep minta transferan."`

4. **Pertanyaan 2 — Toyor Raka & Pak Hendra (`00:18 – 00:26` | `540 – 780f`):**
   * *Visual Overlay (`545f`):* Stiker `@ditasoegiri` (*"Km gk mau noyor siraka sm pak hendra tah jal?"*).
   * *Dialog (`[QNA_03]`):* `"Pengen banget sih... tapi kalau gue toyor, yang ada gue kena SP, mereka tetep aman. Ngeliat mereka panik sendiri depan klien kemarin udah jauh lebih sakit dari toyoran."`

5. **Pertanyaan 3 — Gaji Ijal (`00:26 – 00:34` | `780 – 1020f`):**
   * *Visual Overlay (`785f`):* Stiker `@ifan_nor_setyawan` (*"Jal lu digaji berapa ?"*).
   * *Dialog (`[QNA_04]`):* `"Gajinya standar staf satu divisi... tapi kerjaannya paket komplit tiga divisi. Bonusnya? Ucapan 'nanti akhir kuartal kita evaluasi'."` *(Trigger `sfx_ding_ironic.mp3` + highlight kuning di kata **`evaluasi`**).*

6. **Pertanyaan 4 — Lore Mas Dimas (`00:34 – 00:41.5` | `1020 – 1245f`):**
   * *Visual Overlay (`1025f`):* Stiker `@egiramadani_` (*"Mas dimas sengaja dibuat resign ya?"*).
   * *Dialog (`[QNA_05]`):* `"Bukan dipecat sih, tapi dibikin gak betah sampai cabut sendiri—biar kursinya kosong dan gampang diisi 'keluarga' baru."`

7. **Pertanyaan 5 — Kepastian Resign & Dilema Pindah (`00:41.5 – 00:52.5` | `1245 – 1575f`):**
   * *Visual Overlay (`1250f`):* Stiker `@sekarayukir` (*"endingnya mas ijal resign nggaaa"*) berdampingan dengan `@nurulkartika30` (*"AQ skrg ada diposisi seperti itu, kalo mau pindah kerja belum tentu dapat gaji seperti sekarang."*).
   * *Dialog (`[QNA_06]`):* `"Buat yang nanya resign apa nggak, udah terjawab di Part 5 kemarin ya. Tapi gue paham banget sama posisi Kak Nurul. Makanya gue juga gak asal cabut sebelum punya pegangan baru. Pelan-pelan aja siapin sekoci dulu sebelum lompat, jangan nekat."`

8. **Closing & Matiin Kamera (`00:52.5 – 01:00` | `1575 – 1800f`):**
   * *Visual Overlay (`1580f`):* Stiker hilang bersih; muncul teks CTA elegan di area atas-tengah: **`NEXT STORY? KOMEN DI BAWAH 👇`**.
   * *Dialog (`[QNA_07]`):* `"Oke, QnA kita segini dulu yaa... menurut kalian, di cerita selanjutnya enaknya kita bahas masalah apa lagi nih? Tulis curhatan atau ide kalian di komen ya!"`
   * *Ending Action (`1725 – 1800f`):* Ijal melambaikan tangan sambil tersenyum, lalu berdiri dari kursi dan berjalan maju mendekati lensa kamera, mengulurkan tangan menyentuh layar di `frame 1785` (`sfx_record_stop.mp3` + micro-shake → *hard cut* ke layar hitam).

---

## 4. Subtitles & Safe Zone (9:16)
* **Subtitel Bawah:** Mulai tampil sejak `frame 135` di posisi `y: 1450px` (aman di atas UI Reels/TikTok), font tebal putih bersih dengan *outline* gelap dan *word-by-word highlight* kuning `#FACC15`.
* **Margin Kanan:** Seluruh stiker Q&A dan subtitel wajib memiliki jarak aman minimal `140px` dari tepi kanan layar.

---

## 5. Checklist Verifikasi Agent AGY
* [ ] Reuse 100% `OfficeExteriorStreetSet` (`outdoor_daylight`) tanpa aset 3D tambahan.
* [ ] Adegan pembuka (`0–135f`) berjalan mulus: Ijal *close-up* menekan rekam (ada micro-shake tripod + SFX bip) → berjalan ke bangku → duduk rileks → baru mulai berbicara.
* [ ] Adegan penutup (`1725–1800f`) menyambung konsep *vlog* tripod: Ijal melambai → bangun mendekati kamera → menekan tombol stop rekaman.
* [ ] Area atas layar (`y: 260–760px`) bersih untuk stiker Q&A tanpa menutupi wajah Ijal saat duduk.