# PRD: Mini-Series 3D Video — "Kutukan Anak Rajin" (Part 2 - Extended)

**Target Channel:** `@kokbisa.gini`

**Episode:** Part 2 — *Lembur Demi Janji*

**Tujuan Dokumen:** Panduan eksekusi teknis untuk Agent produksi (Remotion + Three.js + Gemini TTS). Memaksimalkan *reuse* aset dari Part 1 (`OfficeDeskSet`, Ijal, Pak Hendra, Lole) dengan tambahan variasi *lighting*, properti lembur, dan karakter baru (**Raka**).

## 1. Spesifikasi Teknis & Output

* **Resolusi:** `1080 x 1920` (Vertikal 9:16)

* **Frame Rate:** `30 FPS`

* **Estimasi Durasi:** ±100–115 detik (`3000 – 3450 frames` — fleksibel menyesuaikan durasi aktual hasil generate audio TTS)

* **Tech Stack:** Remotion, `@remotion/three` (Three.js / React Three Fiber), Gemini TTS (Multi-voice).

* **Prinsip Arsitektur (Wajib):**

  * **Data-Driven:** Simpan seluruh konfigurasi timeline, dialog, kamera, dan lighting di `src/data/part2.ts`.

  * **Reuse Components:** Gunakan kembali `OfficeDeskSet` dari Part 1, cukup tambahkan *props* `overtimeLevel` (`0 | 1 | 2`) untuk menumpuk properti kopi/kertas, serta *preset lighting* baru (`office_day`, `sunset_orange`, `night_overtime`, `morning_bright`).

  * **Standar Visual:** Tetap terapkan *soft shadows*, *3-point lighting*, material *clay/matte* (`roughness: 0.78–0.9`), sambungan bahu rapi (*sphere joint*), variasi 4 bentuk mulut, dan *idle animation* halus.

## 2. Kebutuhan Aset 3D & Karakter

### A. Karakter (Clay/Matte Style + Auto Lip-Sync)

| Karakter | Deskripsi Visual | Role & State di Part 2 | 
| ----- | ----- | ----- | 
| **Ijal** *(Reuse)* | Maskot utama dari Part 1. **Tambahan State:** Prop `tiredEyes` (kantung mata tipis / kelopak agak sayu untuk adegan lembur) dan `shockFreeze` (mulut sedikit terbuka, alis turun, tatapan kosong/kaget di ending). | Tokoh utama (polos optimis → lembur habis-habisan → semangat penuh harap → syok membeku). | 
| **Lole** *(Reuse)* | Rekan kerja Ijal dari Part 1 (santai, realistis). | Muncul di Scene 1 (menjawab *cliffhanger* Part 1), lalu via notifikasi WA di Scene 3. | 
| **Pak Hendra** *(Reuse)* | Bos dari Part 1 (kemeja putih + blazer gelap, rambut klimis). | Muncul sebentar di Scene 3 (manipulasi halus saat lembur), lalu di Scene 5 mengenalkan Raka. | 
| **Raka** *(Karakter Baru)* | Tinggi sedikit di atas Ijal, rambut rapi bergaya modern/fresh, kemeja lengan panjang rapi (biru muda/krem) + ID card, celana chino. **Vibe:** Ramah, sopan, antusias (bukan antagonis terang-terangan). | Anak baru yang dikenalkan Pak Hendra di Scene 5, lalu menitipkan laptopnya sebentar di Scene 6. | 

### B. 3D Environment & Properti Tambahan

* **Set Utama:** `OfficeDeskSet` *(Reuse dari Part 1)*

* **Properti Tambahan Scene 6:** Laptop kedua (milik Raka) diletakkan terbuka di sebelah meja Ijal.

* **Properti Dinamis (`overtimeLevel`):**

  * `level 0` (Normal / Pagi Akhir Kuartal): Meja rapi, 1 gelas kopi baru, laptop bersih.

  * `level 1` (Sore Lembur): 1 gelas kopi kertas, tumpukan map sedang, sticky notes mulai bertambah.

  * `level 2` (Malam Lembur): 3 gelas kopi kertas berserakan, bungkus roti/snack, *sticky notes* penuh di pinggir monitor, HP Ijal tergeletak di meja (menyala saat ada notif).

* **Lighting States:**

  * `office_day`: Cahaya kantor siang standar (nyambung dari akhir Part 1).

  * `sunset_orange`: Cahaya sore hangat/oranye masuk dari jendela (awal montase).

  * `night_overtime`: Ruangan gelap dengan *ambient* biru dingin sangat rendah (`0.15`), hanya **lampu meja kuning hangat** dan **cahaya emissive biru dari monitor laptop** yang menerangi wajah Ijal.

  * `morning_bright`: Cahaya pagi sangat terang, kontras putih/kuning bersih (untuk membedakan drastis suasana malam lembur vs harapan pagi hari).

## 3. UI Overlay & Sistem Kamera

* **Badge Episode (Pojok Kiri Atas):** `PART 2` (kecil, bersih, konsisten agar penonton baru tahu ini bersambung).

* **Kinetic Captions (Subtitel):**

  * Posisi: Bawah-tengah (*safe zone*), gaya kata-per-kata sama seperti Part 1.

  * *Special Highlight (Kuning/Amber):* **"cuma diperas"**, **"kabar baik"**, **"Senior Lead baru"**, **"ajarin Raka dari nol"**, dan **"detik itu juga..."**.

* **HUD Minimal:**

  * **Jam Digital (Pojok Kanan Atas):** Muncul mulai Scene 2 (`17:30` → `20:45` → `23:14`), lalu berubah di Scene 4 menjadi `08:30 • AKHIR KUARTAL`.

  * **Pop-up Notifikasi Chat (Scene 3):** Kartu notif clean muncul di atas HP/layar: **`Lole: Balik woii, udah jam 10 malem`**.

  * **Pop-up Chat Laptop Raka (Scene 6 - Wajib Jelas & Besar di Layar HP):** UI overlay bergaya notifikasi chat desktop yang muncul 2 kali beruntun di tengah-bawah/pojok layar saat kamera *zoom* ke laptop Raka:
    * **Pengirim:** `Om Hendra`
    * **Bubble 1:** *"Aman hari pertama, Ka? Santai aja, teknis lempar ke Ijal semua."*
    * **Bubble 2:** *"Dia gak bakal naik kok. Rugi kita kalau anak paling rajinnya pindah posisi."*

* **End Card:**

  * Layar hitam seketika setelah VO narator terpotong, menampilkan teks putih tebal di tengah: **`BERSAMBUNG...`** + badge/subteks kecil di bawahnya: **`Part 3 besok.`**

## 4. Pipeline Audio (Gemini TTS, BGM & SFX)

### Voice Profiles

* **Lole:** Santai, serius tapi peduli, sedikit sinis soal kantor.

* **Ijal:** Polos, semangat, optimis (Scene 1) → lelah tapi penuh harap (Scene 3) → syok/membeku (Scene 5–6).

* **Pak Hendra:** Ramah, hangat, *corporate smooth*, antusias tanpa rasa bersalah.

* **Raka:** Cerah, sopan, enerjik, ramah (*friendly newbie*).

* **Narator:** Empatik, hangat tapi agak getir/relate, lalu berubah jadi pelan, dingin, dan menggantung di kalimat penutup.

### Mixing Rules

* **BGM 1 (Scene 1):** Lo-fi kantor ringan dengan sedikit nada tegang/serius saat Lole bicara.

* **BGM 2 (Scene 2–3):** Lo-fi melankolis/tenang bertempo lambat (vibe malam lembur yang sepi).

* **BGM 3 (Scene 4 – Scene 5 awal):** Musik pagi yang cerah, ringan, dan optimis (membangun harapan palsu Ijal).

* **Audio Drop 1 (Scene 5 akhir):** BGM **langsung berhenti (*hard cut*)** tepat saat Pak Hendra menyebut *"Senior Lead baru kita"*.

* **Scene 6 SFX & Ending Drop:** Suasana kantor sepi, bunyi klik *mouse*, lalu ***TING! TING!*** (SFX notifikasi chat masuk 2x beruntun). Saat *cut* ke wajah Ijal, masuk ***DUG!*** (*deep bass hit*) + dengung halus (*tinnitus*). **Tepat di akhir kata *"juga..."*** dari narator, semua audio langsung *cut* ke hening + *impact* singkat saat teks **`BERSAMBUNG...`** muncul.

## 5. Breakdown Scene-by-Scene (±105 Detik)

### Scene 1: Seamless Recap — Jawaban Lole (00:00 – 00:20)

* **Set & Lighting:** `OfficeDeskSet` (`level 0`), `office_day`.

* **Kamera:**

  * `00:00–00:10`: *Close-Up* Lole (nyambung langsung dari *cliffhanger* Part 1), lalu *cut* ke *Medium 2-Shot* Lole & Ijal.

  * `00:10–00:20`: *Close-Up* Ijal yang tersenyum polos/optimis sambil mengetik.

* **Dialog & Aksi:**

  * **Lole (serius, pelan):** *"Mas Dimas dulu persis kayak lo, Jal. Dipuji andalan tim, pegang kerjaan dua orang, dijanjin 'evaluasi'. Pas hari-H? Cuma dibilang belum waktunya. Dia cabut bukan karena gak kuat... tapi karena sadar tenaganya cuma diperas."*

  * **Ijal (nyengir santai, geleng kepala):** *"Ah, lo suudzon aja, Le. Mungkin Mas Dimas kemarin kurang maksimal. Kalau gue kasih seratus persen, Pak Hendra pasti liat kok."*

* **Transisi:** *Quick cut* + SFX *whoosh* masuk ke montase lembur.

### Scene 2: Montase Lembur "Sementara" (00:20 – 00:36)

* **Set & Lighting:** `OfficeDeskSet` berubah bertahap (`level 1` → `level 2`), lighting transisi `sunset_orange` → `night_overtime`.

* **HUD:** Jam digital berputar cepat: `17:30` → `20:45` → `23:14`.

* **Kamera:**

  * `00:20–00:28`: *Medium Wide* meja Ijal (kursi sekitar mulai kosong, lampu kantor lain padam).

  * `00:28–00:36`: *Over-the-Shoulder* ke layar laptop penuh grafik/tabel, lalu *Close-Up* wajah Ijal (`tiredEyes: true`) diterangi cahaya biru monitor.

* **Narasi & Aksi:**

  * **Narator:** *"Ijal beneran nepatin omongannya. Dari minggu pertama... sampai masuk bulan kedua. Kantor udah sepi, temen-temen udah pulang, cuma suara keyboard Ijal yang masih kedengeran."*

### Scene 3: Manipulasi Halus Pak Hendra (00:36 – 00:54)

* **Set & Lighting:** `OfficeDeskSet` (`level 2`), `night_overtime`.

* **UI Overlay:** Pop-up notif WA muncul di dekat HP Ijal: `Lole: Balik woii, udah jam 10 malem`. Ijal melirik HP sebentar, lalu mengabaikannya.

* **Kamera:**

  * `00:36–00:43`: *Close-Up* HP menyala (SFX *ding*), kamera geser ke Ijal yang menghela napas.

  * `00:43–00:54`: *Medium 2-Shot* — Pak Hendra berjalan lewat belakang meja Ijal, berhenti sebentar, menepuk bahu Ijal dengan hangat, lalu pergi. Ijal tersenyum tipis penuh semangat lagi.

* **Dialog:**

  * **Pak Hendra (hangat, lembut):** *"Lho, masih di sini, Jal? Keren banget dedikasi kamu. Tahan sebentar ya... akhir kuartal ini pasti ada kabar baik buat kamu."*

  * **Narator (pelan):** *"Satu kalimat itu cukup buat bikin rasa capek Ijal langsung ilang."*

### Scene 4: Pagi Penuh Harapan (00:54 – 01:06)

* **Set & Lighting:** `OfficeDeskSet` (`level 0` — meja bersih rapi), `morning_bright`.

* **HUD:** Jam digital berubah: `08:30 • AKHIR KUARTAL`.

* **Kamera:** *Medium Shot* Ijal duduk tegak dengan ekspresi cerah (`tiredEyes: false`), merapikan kerah sweater-nya, memegang gelas kopi baru dengan antusias.

* **Narasi:**

  * **Narator:** *"Akhir kuartal akhirnya tiba. Ijal datang paling pagi, rapi, siap dipanggil buat kabar baik yang selama ini dia tunggu."*

### Scene 5: Pengkhianatan — Masuknya Raka (01:06 – 01:25)

* **Set & Lighting:** `OfficeDeskSet`, `morning_bright`.

* **Kamera:**

  * `01:06–01:15`: *Medium Wide* — Pak Hendra masuk sambil tepuk tangan kecil (SFX *clap*), berdiri di samping **Raka** yang tersenyum ramah.

  * `01:15–01:25`: *Cut cepat* ke *Close-Up* Ijal — senyumnya langsung hilang, mata melebar (`shock_o`), gelas kopi di tangannya berhenti di udara. *(BGM mati mendadak di kata "Senior Lead baru kita"!)*

* **Dialog:**

  * **Pak Hendra (ceria, lantang):** *"Pagi semuanya! Kenalin, ini Raka—Senior Lead baru kita yang bakal ngisi posisi Mas Dimas!"*

  * **Pak Hendra (noleh ke Ijal sambil senyum lebar):** *"Nah, Jal, kamu bantu ajarin Raka dari nol ya. Kamu kan yang paling paham sistemnya!"*

### Scene 6: Layar yang Gak Sengaja Kebuka — Cliffhanger (01:25 – 01:45)

* **Set & Lighting:** `OfficeDeskSet` (dengan laptop Raka terbuka di sebelah Ijal), `morning_bright` → meredup dengan *vignette* gelap di Beat 4.

* **Beat 1 — Setup Natural (`01:25 – 01:30`):**
  * *Kamera:* *Medium 2-Shot* di meja Ijal. Raka meletakkan laptopnya yang masih menyala, lalu berdiri sambil tersenyum sopan dan berjalan keluar *frame*.
  * **Raka (ramah, polos):** *"Mas Ijal, aku izin ke toilet sebentar ya. Itu file yang mau aku pelajari udah kubuka, sekalian Mas cek dulu."*

* **Beat 2 — Ijal Noleh ke Laptop (`01:30 – 01:33`):**
  * *Kamera:* *Over-The-Shoulder* (OTS) dari belakang bahu Ijal. Ijal menghela napas pelan, lalu sedikit condong ke samping melihat layar laptop Raka (SFX klik *mouse*).

* **Beat 3 — The Bomb di Layar Laptop (`01:33 – 01:40`):**
  * *Kamera:* *Zoom in* tajam ke layar laptop Raka + tampilkan **UI Overlay Pop-up Chat** berukuran besar agar 100% terbaca di layar HP penonton.
  * *SFX:* ***TING!*** (Bubble 1 muncul) → jeda 1.5 detik → ***TING!*** (Bubble 2 muncul).
  * *Isi Pop-up Chat (`Om Hendra`):*
    * **Bubble 1:** *"Aman hari pertama, Ka? Santai aja, teknis lempar ke Ijal semua."*
    * **Bubble 2:** *"Dia gak bakal naik kok. Rugi kita kalau anak paling rajinnya pindah posisi."*

* **Beat 4 — Freeze & Hard Cut (`01:40 – 01:45`):**
  * *Kamera:* *Hard cut* ke **Extreme Close-Up wajah Ijal** (`shockFreeze` — mulut sedikit terbuka, alis turun, senyum mati total). *Background* meredup gelap, menyisakan pantulan cahaya putih layar laptop di kacamata emas Ijal.
  * *SFX:* BGM mati total → ***DUG!*** (*low bass hit*) + bunyi dengung halus (*tinnitus*).
  * **Narator (pelan, dingin, berhenti menggantung):** *"Dan di detik itu juga..."* *(VO langsung berhenti tepat di kata "juga...", tanpa melanjutkan kalimat).*
  * **Ending:** *Hard Cut to Black* seketika → Tampilkan **`BERSAMBUNG...`** + **`Part 3 besok.`**

## 6. Checklist Verifikasi Agent Sebelum Render Final

* [ ] Sambungan bahu Ijal, Lole, Pak Hendra, dan Raka sudah rapi (*sphere joint*, tidak terpisah saat pose).

* [ ] Perubahan *lighting* (`office_day` → `sunset_orange` → `night_overtime` → `morning_bright`) terasa kontras dan *soft shadows* aktif.

* [ ] *Audio drop* di Scene 5 (*"Senior Lead baru kita"*) dan Scene 6 (*"Dan di detik itu juga..."*) tersinkronisasi presisi tanpa suara bocor setelah *cut to black*.

* [ ] Pop-up chat `Om Hendra` di Scene 6 cukup besar, kontras, dan punya durasi baca yang cukup (±6–7 detik total) di layar HP.

* [ ] Semua teks UI, HUD jam, notif WA, dan *kinetic captions* berada di dalam *safe zone* Reels/Shorts.