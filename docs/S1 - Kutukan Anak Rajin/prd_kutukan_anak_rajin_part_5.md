# PRD: Mini-Series 3D Video — "Kutukan Anak Rajin" (Part 5 — Finale)

**Target Channel:** `@kokbisa.gini`  
**Episode:** Part 5 — *Ijal Bersuara* (Finale Arc 1)  
**File Data:** `src/data/part5.ts`  
**Tujuan Dokumen:** Panduan eksekusi teknis untuk Agent produksi (Remotion + Three.js + Gemini TTS). Menyambung detik-per-detik dari *cliffhanger* Part 4 hingga penutup elegan Ijal menolak *counter-offer*, mengundurkan diri, dan melangkah keluar gedung kantor.

---

## 1. Spesifikasi Teknis & Reuse Aset (Wajib Patuh)
* **Resolusi & FPS:** `1080 x 1920` (Vertikal 9:16), `30 FPS`
* **Estimasi Durasi:** ±94 detik (`2825 frames` — fleksibel menyesuaikan durasi aktual audio TTS)
* **3D Environments:**
  * `MeetingRoomSet` (`tense_dim`) → Scene 1–4 *(Strict Reuse)*.
  * `OfficeDeskSet` (`morning_bright` / cahaya siang hangat) → Scene 5 *(Strict Reuse)*.
  * `OfficeExteriorStreetSet` (`outdoor_daylight`) → *Post-Credit Scene* (juga akan di-reuse untuk Reels Q&A berikutnya). Bangun dengan material *clay/matte* sederhana (`roughness: 0.8–0.9`) dan pencahayaan matahari siang cerah + bayangan lembut:
    * **Latar Belakang:** Fasad depan lobi gedung kantor (pintu kaca ganda + kanopi minimalis) dengan sedikit *depth-of-field* blur.
    * **Area Tengah:** Trotoar paving bersih, pembatas jalan (*curb*), **1 kursi panjang kayu/besi pinggir jalan (*street bench*)**, 1 pohon kota/pot tanaman, dan tiang lampu jalan.
    * **Latar Jalan:** Aspal jalan raya sederhana di sisi samping.
* **3D Characters (Strict Reuse):**
  * `Ijal`, `PakHendra`, `Raka`, `Lole` (persis Part 1–4).
  * **`Direktur`:** **WAJIB tetap siluet / *angle* dari belakang** (konsisten dengan Part 3 & 4).
* **Properti 3D Ringan Baru:**
  * `ResignationLetterProp`: Mesh amplop/kertas putih tipis (`0.22m x 0.30m x 0.004m`) dengan tekstur kanvas tebal terbaca **`SURAT PENGUNDURAN DIRI`**.
* **UI Overlay (Reuse + Ringan):**
  * Reuse `PhoneChatOverlay` (kontak `Mas Dimas`) dan sistem *Kinetic Captions*.
  * Komponen 2D baru: `EvidenceToastOverlay`, `QuoteEndCard`, dan teks credit *post-credit*.

---

## 2. Pipeline Audio & Naskah Dialog (Gemini TTS)

### Profil Suara & Aturan Karakter
* **Ijal:** Tenang, tegas, terstruktur, berwibawa—**tidak berteriak atau emosional** (menjaga *character arc* dari Part 3).
* **Direktur:** Tegas → terdiam kena tampar fakta → pragmatis/melunak karena takut kehilangan kontrak.
* **Pak Hendra:** Defensif menyela → terpojok → panik merayu dengan janji manis dadakan.
* **Lole:** Hangat, bangga, ceria.

### Daftar Dialog Verbatim (Berurutan)
1. **`[S1_DIREKTUR_01]` (Direktur):** `"Bicara, Jal."`
2. **`[S1_HENDRA_01]` (Pak Hendra):** `"Pak, jangan didengerin, dia cuma cari alasan—"`
3. **`[S1_DIREKTUR_02]` (Direktur):** `"Diam, Pak Hendra! Biar dia ngomong."`
4. **`[S2_IJAL_01]` (Ijal):** `"Dari awal kuartal kemarin, semua data teknis PT Nusantara itu saya yang kerjain sambil lembur tiap malam, Pak."`
5. **`[S2_IJAL_02]` (Ijal):** `"Di ruang ini juga kemarin saya udah tunjukin bukti Raka yang ngubah datanya—tapi Bapak sendiri yang nutup mata atas nama 'satu keluarga'."`
6. **`[S2_IJAL_03]` (Ijal):** `"Di perusahaan yang sistemnya dinasti, anak rajin cuma dihukum pakai beban kerja, sementara jabatan dikasih berdasarkan hubungan keluarga. Sekarang Bapak rasain sendiri kan efeknya pas klien terbesar kita mau kabur?"`
7. **`[S2_DIREKTUR_03]` (Direktur):** `"Pak Hendra... kemarin saya masih bela kalian karena klien belum kena dampaknya. Kalau kontrak Nusantara ini beneran batal, siapa yang mau tanggung jawab?!"`
8. **`[S3_DIREKTUR_04]` (Direktur):** `"Oke, Jal. Saya akui manajemen salah ambil sikap kemarin. Tolong bantu selamatkan kontrak Nusantara ini dulu..."`
9. **`[S3_HENDRA_02]` (Pak Hendra):** `"...dan mulai bulan depan gaji kamu langsung kita naikin 25%, Jal! Posisi kamu juga kita evaluasi sekarang!"`
10. **`[S4_IJAL_04]` (Ijal):** `"Terima kasih tawarannya, Pak. Tapi perusahaan yang baru menghargai karyawannya pas lagi kebakaran... gak akan pernah berubah."`
11. **`[S5_LOLE_01]` (Lole):** `"Gokil lo, Jal! Sukses di tempat baru!"`

### SFX & BGM Rules (Termasuk Music Swell → Hard Ambience Cut)
* `sfx_room_tension.mp3`: Low drone tipis (`0–1560f`), *fade out* halus saat Ijal menolak *counter-offer*.
* `sfx_ui_pop.mp3`: Kartu bukti muncul (`frame 360`, `frame 585`).
* `sfx_ding_ironic.mp3`: SFX *ding!* pelan (callback Part 1) tepat saat Pak Hendra menyebut kata **"evaluasi"** di `[S3_HENDRA_02]`.
* `sfx_paper_slide.mp3`: Suara surat digeser di atas meja (`frame 1920`).
* `sfx_footsteps_calm.mp3`: Langkah kaki tenang keluar ruang meeting (`frame 2190`).
* **`bgm_outro_elegant.mp3` (`2280 – 2645f`):** Instrumen piano minimalis + *warm ambient pad/strings* yang elegan (tempo lambat, emosional tapi melegakan).
  * Mengalun lembut di Scene 5 (`-18 dB`), lalu naik perlahan (*crescendo/swell* ke `-10 dB`) saat masuk layar hitam `QuoteEndCard` (`2540 – 2645f`).
  * **HARD CUT AT `2645f`:** Tepat pada frame pergantian ke `PostCreditExitScene`, potong BGM secara instan (sisakan *reverb tail* tipis `0.2s` saja agar tidak kasar/klik, lalu 0% musik).
* **Diegetic Outdoor Foley (`2645 – 2825f` — Tanpa Musik):**
  * `sfx_glass_door_push.mp3` (`2645f`): Suara pintu kaca lobi didorong terbuka.
  * `sfx_outdoor_breeze_city.mp3` (`2645 – 2825f`): Suara angin siang lembut dan atmosfer jalanan kota yang tenang (`-16 dB`).
  * `sfx_footsteps_paving.mp3` (`2655 – 2810f`): Langkah kaki santai Ijal di atas trotoar paving.
  * `sfx_sigh_relief.mp3` (`2715f`): Helaan napas panjang penuh kelegaan dari Ijal.

---

## 3. UI Overlay & Properti Spesifik
* **`HookBanner` (`0–105f`):** **`AKHIRNYA ANAK RAJIN ANGKAT BICARA`** (teks putih tebal di badge gelap/emas, muncul instan di frame 1).
* **`EvidenceToastOverlay` (Scene 2, sisi kiri-atas dalam *safe zone*):**
  * Card 1 (`360–560f`): 📄 `Draft PT_Nusantara.xlsx` • `Author: Ijal • Lembur 23:14 WIB`
  * Card 2 (`585–810f`): 📉 `Presentasi Final: Raka` • `Revisi Data: 0 • Status: Kontrak Terancam Batal`
* **`ResignationLetterProp` (`1900–2100f`):** Ijal meletakkan amplop/kertas di meja lalu menggesernya mulus ke tengah (`15-frame` ease-out). Sisipkan *top-down insert shot* (`25 frames`) agar teks **`SURAT PENGUNDURAN DIRI`** terbaca jelas di HP.
* **`PhoneChatOverlay` (Scene 5, `2430–2540f`):**
  * Kontak: `Mas Dimas`
  * Bubble terkirim Ijal: `"Mas, signed offering letter sudah saya kirim ke email HR ya. Sampai ketemu Senin!"`
* **`QuoteEndCard` (`2540–2645f` — 3.5 detik):**
  * Layar hitam pekat (`#090D16`) dengan tipografi elegan di tengah layar (*safe zone*):
    * **Quote (`fade-in` halus 15f):** *"Tahu kapan harus pergi juga bagian dari menghargai diri sendiri."* (font bersih warna putih gading `#F8FAFC`, ukuran `40px`, *line-height* `1.45`).
    * **Penutup (`muncul di 2580f`):** **`TAMAT.`** di bawah quote (font tebal ukuran `26px`, warna aksen emas lembut `#FACC15`, *letter-spacing* `0.25em`).
* **`PostCreditExitScene` (`2645–2825f` — 6 detik):**
  * Menggunakan `OfficeExteriorStreetSet` (`outdoor_daylight`). Kamera *tracking* pelan dari samping-belakang saat **Ijal** mendorong pintu kaca lobi keluar gedung sambil menggendong tas ransel.
  * Ijal berhenti sejenak di trotoar (`2715f`), menengadah sedikit menghirup udara bebas sambil tersenyum lega, lalu berjalan santai menuju kursi pinggir jalan.
  * Teks *credit* minimalis di sisi kiri-bawah (*safe zone*):
    * `KUTUKAN ANAK RAJIN — ARC 1`
    * `Created by @kokbisa.gini`
    * Subteks halus muncul di `2755f`: **`Sampai ketemu di babak baru...`**

---

## 4. Timeline & Breakdown Scene

| Scene | Waktu & Frame | Set & Lighting | Kamera & Aksi |
| :--- | :--- | :--- | :--- |
| **S1: Izin Bicara** | `00:00–00:11`<br>*(0 – 330f)* | `MeetingRoomSet` (`tense_dim`) | **0–105f:** Buka instan (tanpa *fade* hitam) menyambung persis *lighting* akhir Part 4. `HookBanner` muncul. Siluet Direktur mengangguk singkat (`[S1_DIREKTUR_01]`).<br>**105–240f:** Pak Hendra panik menyela (`[S1_HENDRA_01]`), langsung dipotong gestur tangan siluet Direktur (`[S1_DIREKTUR_02]`).<br>**240–330f:** Cut ke Ijal menarik napas tenang, duduk tegak. |
| **S2: Membongkar Sistem** | `00:11–00:41`<br>*(330 – 1230f)* | `MeetingRoomSet` (`tense_dim`) | **330–870f:** Medium Close-Up **Ijal** bicara tenang & mantap (`[S2_IJAL_01]`, `[S2_IJAL_02]`). `EvidenceToastOverlay` muncul berurutan (`360f`, `585f`).<br>**870–1050f:** Slow dolly-in (2%) saat Ijal melontarkan `[S2_IJAL_03]`.<br>**1050–1230f:** Reaction shot: Raka menunduk menghindari tatapan; Pak Hendra berkeringat pucat; siluet Direktur berbalik menghadap Pak Hendra (`[S2_DIREKTUR_03]`). |
| **S3: Panik Counter-Offer** | `00:41–00:57`<br>*(1230 – 1710f)* | `MeetingRoomSet` (`tense_dim`) | **1230–1470f:** Siluet Direktur menghela napas berat, menoleh balik ke Ijal dengan nada melunak (`[S3_DIREKTUR_04]`).<br>**1470–1710f:** Pak Hendra condong ke depan dengan senyum panik memohon (`[S3_HENDRA_02]`). Highlight kuning + SFX *ding!* di kata **`evaluasi`**. |
| **S4: Mic Drop & Resign** | `00:57–01:16`<br>*(1710 – 2280f)* | `MeetingRoomSet` (`tense_dim`) | **1710–1890f:** Close-Up **Ijal** tersenyum tipis penuh kelegaan—tanpa amarah (`[S4_IJAL_04]`).<br>**1890–2100f:** Ijal menaruh & menggeser `ResignationLetterProp` (`1920f`, *top-down insert* tulisan **`SURAT PENGUNDURAN DIRI`**).<br>**2100–2280f:** Ijal berdiri, mengangguk sopan, berbalik berjalan keluar ruang meeting meninggalkan mereka bertiga membeku. |
| **S5: Melangkah Keluar** | `01:16–01:24.5`<br>*(2280 – 2540f)* | `OfficeDeskSet` (`morning_bright`) | **2280–2430f:** Cahaya siang hangat masuk + `bgm_outro_elegant` mengalun lembut. Ijal jalan santai membawa tas melewati kubikel. **Lole** berdiri nyengir mengacungkan jempol (`[S5_LOLE_01]`). Ijal senyum mengangguk.<br>**2430–2540f:** Pop-up `PhoneChatOverlay` pesan terkirim ke `Mas Dimas`. |
| **Quote & Tamat** | `01:24.5–01:28`<br>*(2540 – 2645f)* | Layar Hitam (`#090D16`) | `bgm_outro_elegant` naik elegan (*swell* ke `-10 dB`). `QuoteEndCard` menampilkan quote & **`TAMAT.`** di tengah layar. |
| **Post-Credit Exit** | `01:28–01:34`<br>*(2645 – 2825f)* | `OfficeExteriorStreetSet` (`outdoor_daylight`) | **Hard cut musik di `2645f`** → diganti suara pintu kaca terbuka, angin kota, & langkah kaki di paving. Ijal mendorong pintu lobi keluar gedung, berhenti menghirup udara segar (`2715f`), lalu berjalan menuju kursi trotoar. Teks credit + **`Sampai ketemu di babak baru...`** muncul di kiri-bawah. |

---

## 5. Checklist Verifikasi Agent AGY
* [ ] Penamaan file & data mengikuti pola `src/data/part5.ts` dan reuse `MeetingRoomSet` + `OfficeDeskSet`, plus membangun `OfficeExteriorStreetSet` yang modular untuk video Q&A berikutnya.
* [ ] **Direktur** konsisten menggunakan *angle* belakang/siluet (tidak muncul wajah 3D baru).
* [ ] Callback kata **`evaluasi`** (Part 1–2) dan **`satu keluarga`** (Part 3) ter-highlight jelas di subtitle.
* [ ] Insert *top-down* `SURAT PENGUNDURAN DIRI` terbaca tajam di layar HP dan seluruh elemen berada di *safe zone* 9:16.
* [ ] Transisi audio `bgm_outro_elegant.mp3` *swell* di `QuoteEndCard` lalu *hard cut* bersih tepat di `frame 2645` saat pintu lobi dibuka.