# PRD: Mini-Series 3D Video — "Kutukan Anak Rajin" (Part 1)

**Target Channel:** `@kokbisa.gini`  
**Episode:** Part 1 — *Pujian yang Mahal Harganya*  
**Tujuan Dokumen:** Panduan eksekusi teknis untuk Agent produksi (Remotion + Three.js + Gemini TTS) agar pembuatan video efisien, modular, dan *reusable* untuk Part 2–4.

---

## 1. Spesifikasi Teknis & Output
* **Resolusi:** `1080 x 1920` (Vertikal 9:16)
* **Frame Rate:** `30 FPS`
* **Estimasi Durasi:** ±58 detik (`1740 frames` — fleksibel menyesuaikan durasi aktual hasil generate audio TTS)
* **Tech Stack:** Remotion, `@remotion/three` (Three.js / React Three Fiber), Gemini TTS (Multi-voice).
* **Prinsip Arsitektur (Wajib):**
  * **Data-Driven:** Pisahkan seluruh teks dialog, timing, konfigurasi kamera, dan lighting ke file data (misal `src/data/part1.ts`) agar Part 2–4 cukup mengganti data tanpa merombak komponen 3D.
  * **Reusable 3D Sets:** Lingkungan 3D harus dibangun sebagai komponen terpisah yang bisa dipanggil ulang lintas episode dengan *props* lighting/properti yang dinamis.

---

## 2. Kebutuhan Aset 3D & Karakter

### A. Karakter (Clay/Matte Style + Auto Lip-Sync)
Semua karakter harus mendukung *idle animation* ringan (napas/anggukan) dan sinkronisasi gerakan mulut otomatis berdasarkan track audio/amplitude saat karakter tersebut berbicara.

| Karakter | Deskripsi Visual | Role di Part 1 |
| :--- | :--- | :--- |
| **Ijal** | Maskot utama: kepala *squircle*, jambul "?", kacamata bulat emas tipis, sweater rajut ungu, celana gelap, sepatu putih-amber. | Tokoh utama (duduk, jalan, ekspresi bangga → kaget). |
| **Pak Hendra** | Lebih tinggi dari Ijal, rambut klimis, kemeja putih rapi + blazer gelap/navy. | Bos (berdiri, tepuk bahu Ijal, bicara persuasif). |
| **Lole** | Tinggi sejajar Ijal, rambut agak berantakan, kemeja flanel/hoodie kantor santai, memegang gelas kopi kertas. | Rekan kerja (geser kursi, nyeruput kopi, ekspresi santai → serius). |
| **Tim Latar (2–3 org)** | Siluet/karakter kantor sederhana (opsional di *depth of field* blur). | Pelengkap ruang meeting (tepuk tangan ringan). |

### B. 3D Environment Sets (*Lived-in Style*)
1. **Set 1: Ruang Meeting (`MeetingRoomSet`)**
   * **Properti:** Meja panjang, kursi kantor, laptop, gelas air, papan tulis/layar presentasi di latar, jendela besar.
   * **Lighting State:** `warm_bright` (cahaya matahari hangat keemasan dari jendela, atmosfer optimis, kabut tipis).
2. **Set 2: Area Meja Kantor (`OfficeDeskSet`)**
   * **Properti:** Partisi kantor, meja Ijal (monitor, keyboard, 2–3 tumpukan map dokumen, *sticky notes*, tanaman kecil), kursi beroda, meja Lole di sebelahnya.
   * **Lighting States:**
     * `day_neutral`: Terang natural siang hari (Scene 4 & 5).
     * `tense_dim`: Transisi pencahayaan meredup, tone dingin/biru gelap + *vignette* halus untuk membangun ketegangan (Scene 6).

---

## 3. UI Overlay & Sistem Kamera

* **Kinetic Captions (Subtitel):**
  * Posisi: Bawah-tengah (*safe zone* Reels/TikTok, hindari ketutup UI bawah).
  * Gaya: Kata-per-kata (*word-by-word highlight*), font tebal & bersih, warna putih dengan *outline/shadow* lembut.
  * *Special Highlight:* Kata **"evaluasi"** di Scene 3 diberi warna aksen kuning/amber.
* **HUD Minimal (Opsional):**
  * Pojok kiri/kanan atas menampilkan jam kantor (`10:15 AM`) saat masuk Scene 4 (Area Meja Kantor).
* **End Card:**
  * Layar hitam setelah *cut to black* menampilkan teks bersih di tengah: *"Lanjut Part 2?"*.
* **Camera Presets:** Mendukung *cut* dan transisi halus untuk: `CloseUp`, `MediumWide`, `OverTheShoulder`, `Tracking`, `Medium2Shot`, dan `SlowPushIn`.

---

## 4. Pipeline Audio (Gemini TTS, BGM & SFX)

### Voice Profiles (Bahasa Indonesia Natural)
* **Narator:** Santai, sedikit nyindir, tempo natural agak cepat di *hook*.
* **Ijal:** Cowok muda, nada cerah, antusias, sedikit canggung saat dipuji.
* **Pak Hendra:** Cowok dewasa, suara berat, ramah tapi manipulatif (*corporate smooth*).
* **Lole:** Cowok santai, nada datar/malas di awal, berubah pelan & berbisik serius di akhir.

### Mixing Rules
* **BGM:** Lo-fi upbeat ceria (volume rendah/ducking saat ada dialog). Mulai *fade out* di akhir Scene 5, **berhenti total** sebelum Lole berbisik di Scene 6.
* **Audio Tension:** Masuk *low drone* tipis saat lighting meredup di Scene 6, ditutup SFX *boom/heartbeat* tepat saat *cut to black*.

---

## 5. Timeline & Scene Breakdown (Part 1)

*Catatan: Estimasi frame di bawah menggunakan patokan 30 FPS. Agent boleh menyesuaikan `durationInFrames` masing-masing `<Sequence>` secara dinamis mengikuti durasi file audio TTS yang dihasilkan.*

| Scene | Estimasi Waktu & Frame | Set & Lighting | Kamera & Aksi | Dialog Verbatim & Voice Style | Audio (BGM / SFX) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **S1: Hook** | `00:00 – 00:04`<br>*(0 – 120f)* | `MeetingRoomSet`<br>(`warm_bright`) | **Close-up (front-3/4):** Wajah Ijal senyum bangga, mata berbinar, jambul "?" goyang kecil. | **Narator (santai, nyindir):** *"Pernah gak sih kamu dipuji habis-habisan sama bos... padahal itu awal dari musibah?"* | BGM lo-fi upbeat masuk pelan. SFX *sparkle* halus. |
| **S2: Pujian** | `00:04 – 00:16`<br>*(120 – 480f)* | `MeetingRoomSet`<br>(`warm_bright`) | **Medium-Wide:** Pak Hendra berdiri di samping Ijal, menepuk bahu Ijal 2x. Tim latar tepuk tangan. Ijal nyengir malu. | **Pak Hendra (ramah, bangga):** *"Tim, kasih apresiasi buat Ijal ya. Sejak Mas Dimas resign, jujur... cuma Ijal yang paling bisa diandelin di sini."*<br>**Ijal (malu-malu):** *"Hehe, makasih Pak. Kebetulan aja kok..."* | SFX tepuk tangan ringan (3–4 org). BGM jalan. |
| **S3: Janji** | `00:16 – 00:29`<br>*(480 – 870f)* | `MeetingRoomSet`<br>(`warm_bright`) | **Over-the-Shoulder** (dari belakang Ijal ke Pak Hendra) → **Cut ke Medium Close-up Ijal** mengangguk semangat. | **Pak Hendra (halus, meyakinkan):** *"Jal, sementara pegang dulu ya kerjaan Mas Dimas. Anggap aja pemanasan. Akhir kuartal nanti... kita evaluasi."*<br>**Ijal (semangat):** *"Siap, Pak! Aman, serahin ke saya!"* | SFX *ding!* pelan di kata "evaluasi". |
| **S4: Meja** | `00:29 – 00:38`<br>*(870 – 1140f)* | `OfficeDeskSet`<br>(`day_neutral`)<br>*HUD: 10:15 AM* | **Tracking Shot:** Ijal jalan ringan ke meja, duduk, buka laptop semangat. Tumpukan map terlihat di meja. | **Narator (santai):** *"Ijal pulang ke mejanya dengan dada membusung. Di kepalanya, jabatan baru udah di depan mata."* | Transisi SFX *whoosh*, suara kursi beroda, ketikan keyboard cepat. |
| **S5: Lole** | `00:38 – 00:48`<br>*(1140 – 1440f)* | `OfficeDeskSet`<br>(`day_neutral`) | **Medium 2-Shot:** Lole geser kursi mendekat sambil nyeruput kopi. Ijal menoleh sambil ketawa kecil. | **Lole (santai, datar):** *"Jal... lo seneng banget kayaknya."*<br>**Ijal (ketawa kecil, pede):** *"Ya iyalah Le, tanda-tanda naik level nih. Akhir kuartal evaluasi!"* | SFX seruput kopi halus. BGM mulai *fade out* di akhir kalimat Ijal. |
| **S6: Cliffhanger** | `00:48 – 00:56`<br>*(1440 – 1680f)* | `OfficeDeskSet`<br>(`day_neutral` → `tense_dim`) | **Slow Push-in** ke wajah Lole (ekspresi serius, condong ke Ijal) → **Cut cepat ke Close-up mata Ijal** kaget → **Cut to Black**. | **Lole (pelan, bisik serius):** *"Jal... lo beneran gak tau ya, kenapa Mas Dimas kemarin cabut?"* | BGM stop total. Masuk *low drone* tegang + SFX *boom/heartbeat* saat cut to black. |
| **End Card** | `00:56 – 00:58`<br>*(1680 – 1740f)* | Layar Hitam | Teks muncul *fade-in* di tengah layar: *"Lanjut Part 2?"* | *(Hening / sisa reverb boom)* | Reverb tail dari SFX sebelumnya. |

---

## 6. Acceptance Criteria (Definition of Done)
- [ ] Seluruh audio dialog ter-generate dengan suara & emosi sesuai karakter, tanpa tumpang tindih (*overlapping* yang tidak disengaja).
- [ ] Gerakan mulut karakter 3D sinkron dengan audio masing-masing karakter.
- [ ] Subtitel kata-per-kata sinkron dengan audio, berada di *safe zone*, dan kata *"evaluasi"* ter-highlight.
- [ ] Transisi lighting dari `day_neutral` ke `tense_dim` di Scene 6 berjalan mulus (interpolasi warna & intensitas cahaya).
- [ ] Struktur kode modular: `MeetingRoomSet`, `OfficeDeskSet`, dan komponen karakter siap dipakai ulang untuk Part 2.