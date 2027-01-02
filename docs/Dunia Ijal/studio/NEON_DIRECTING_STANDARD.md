# Standar Directing & Self-Review Neon (Acuan Benchmark P2 Astra)

Panduan ini disusun dari perbandingan langsung produksi **Dunia Ijal — Mulai dari Nol • Part 2: Jabatan Apa?** antara benchmark **Astra (`ab63fbf`)** dan implementasi **Neon (`938b4c7`)**. Tujuannya adalah menjaga kualitas produksi berikutnya setara standar Astra **tanpa menyalin daftar shot atau membatasi kreativitas sutradara**. Terapkan prinsip, kontrak rig, dan gate verifikasi numeriknya; tetap bebaskan ide blocking, sudut pandang, dan ritme sesuai cerita baru.

> [!NOTE]
> Referensi kode Astra berada pada commit `ab63fbf` (branch `compare/p2-astra`): `src/episodes/dunia-ijal-mulai-dari-nol-p2/{shots.ts,blocking.ts,Cast.tsx,Laptop.tsx,Video.tsx,REVIEW.md}` dan `scripts/p2_astra.mjs`. Referensi kesalahan Neon berada pada commit `938b4c7` (branch `compare/p2-neon`): `direction.ts`, `Cast.tsx`, `Props.tsx`, `Video.tsx`, dan `scripts/p2_foley.mjs`.

---

## 1. Perbandingan 8 Aspek & Prinsip Reusable

### 1.1 Kamera & Kontrol Sumbu (180° Rule)
- **Referensi Astra (`ab63fbf`):** `shots.ts` — helper `face(start, raka, size, reverse)`, `pair(start)`, `screen(start, f)`, dan `shots(f)` (43 shot untuk 3.324 frame, rata-rata ~2,6 detik/shot); `Video.tsx` — `profile="production"` konsisten di seluruh episode.
- **Alasan Directing:**
  - Kamera bertahan di sisi terbuka meja agar arah pandang kiri–kanan (*screen direction*) tetap terbaca di layar HP 9:16. Saat butuh berpindah sisi (*reverse* di `r(589, 1.19, true)`), perpindahan dijembatani insert lurus (`ui(440)`) agar penonton tidak disorientasi.
  - Close-up lebih intim (`from: [1.53 * size, ...]`, `fov: 44`) dengan push-in halus (`from * 0.91`) dan `drift: 0.001` agar bingkai terasa hidup (tidak beku seperti tripod statis).
  - Menjaga satu `profile` (`production`) lintas cut menghindari lompatan kontras AO/bayangan antar-shot.
- **Contoh Kesalahan Neon (`938b4c7`):**
  - Hanya 27 shot (`direction.ts`) sehingga beberapa pertukaran dialog terlalu lama diam di satu angle tanpa potongan reaksi pendengar.
  - Memindahkan `profile` antara `"cinematic"` dan `"production"` di tengah cut (`Video.tsx`), serta lupa memberi `drift` halus.
  - Awalnya menaruh kamera OTS terlalu dekat di belakang Raka (`from: [-0.34, 0.13, 0.42]`) sehingga kepala Raka *clip* dan tepi layar laptop terpotong.
- **Prinsip Reusable:** Bangun helper semantik per set (`face`, `pair`, `insert`) yang patuh garis aksi; potong saat fokus/emosi berpindah atau pendengar bereaksi; jaga `profile` konsisten; gunakan `drift` tipis (`~0.001`) pada close-up.

---

### 1.2 Acting & Reaksi Pendengar
- **Referensi Astra (`ab63fbf`):** `Cast.tsx` — komponen `Raka` (`shock`, `sting`, `friend`, `focus`, `type`, `close`, `release`, `lift`, `cup`) dan `Ijal` (`reading`, `nod`, `laugh` + `elevate(laugh, f)`, `coffee`, `lean`, `gesture`) memakai `beat()` berlapis + `useClayIdleMotion`.
- **Alasan Directing:**
  - Penonton membaca emosi lewat lapisan mikro, bukan sekadar label `expression`. Astra menggabungkan `headRoll` (termasuk osilasi napas `0.027 * Math.sin(f * 0.05)` + reaksi `shock`/`sting`/`friend`), `browLift` (`0.024 * shock - 0.015 * sting + 0.006 * hit`), `headPitch` yang ikut modulasi suara (`0.042 * Math.sin(0.13 * f) * voice`), serta anggukan pendengar (`nod` di `1304`, `2760`, `2889`) saat lawan bicara menyelesaikan poin penting.
  - Menjaga Raka tetap duduk sambil menoleh (`dining={{}}`, `sitProgress={1}`) saat mengangkat termos di akhir adegan membuat aksi bersih tanpa transisi berdiri yang berisiko melayang.
- **Contoh Kesalahan Neon (`938b4c7`):**
  - Tidak mengisi `headRoll` dan `browLift` pada Raka maupun `acting.headRoll` pada Ijal → ekspresi kepala terasa kaku (hanya yaw/pitch).
  - Reaksi pendengar minim saat lawan bicara mengakui kesalahan atau mengirim lamaran.
  - Membuat Raka berdiri di S7 (`standT = p(f, 3120, 3154)`) tanpa `motionFeet`/`footLock`, berisiko kaki bergeser.
- **Prinsip Reusable:** Susun kurva `beat()` berdasarkan **niat adegan**, bukan emosi generik; selalu isi `headRoll`, `browLift`, dan `headPitch` terkait bicara; jadwalkan reaksi pendengar eksplisit; hindari transisi berdiri jika tidak disokong `footLock`/`motionFeet`.

---

### 1.3 Eyeline & Kontrak Skala Rig (Kritis!)
- **Referensi Astra (`ab63fbf`):** `Cast.tsx` —
  - `RakaCharacter3D`: `gaze={[0.008 * friend - 0.006 * lift, -0.009 * (1 - friend)]}`
  - `IjalCharacter3D`: `eyeGaze={[-0.64 + 0.43 * reading + coffee, -0.6 * (reading + coffee)]}`
- **Alasan Directing & Teknis:**
  - **Beda satuan prop antar-rig!** Di `src/shared/three/OfficeCharacters3D.tsx`, `RakaCharacter3D` memakai `gaze` sebagai **offset meter langsung** (rentang aman `±0.008` s.d. `±0.012`), sedangkan `IjalCharacter3D` (dan `LoleCharacter3D` `acting.eyeGaze`) memakai **nilai ternormalisasi `-1..1`** yang di dalam rig dikalikan `~0.011–0.013`.
  - Mata selalu memimpin perubahan perhatian (layar → teman → objek) lalu disusul `headYaw`/`headPitch` dan `torsoPitch` lewat beat yang sama (`friend`, `reading`, `coffee`).
- **Contoh Kesalahan Neon (`938b4c7`):**
  - Memberi Raka `gaze={[0.38 * lookAtIjal, -0.24 * focus ...]}` — sekitar **30×–40× terlalu besar** untuk offset meter sehingga pupil berisiko keluar/mentok dari bola mata.
- **Prinsip Reusable:** Sebelum menulis eyeline, **selalu cek satuan prop rig aktual** (`RakaCharacter3D.gaze` = meter `±0.01`; `IjalCharacter3D.eyeGaze` = normalized `-1..1`). Ikat mata, kepala, dan badan pada satu kurva perhatian.

---

### 1.4 Gestures & IK Tanpa Snap
- **Referensi Astra (`ab63fbf`):** `blocking.ts` (`taps`, `laptopX`, `lid`, `staging`) & `Cast.tsx` (`arm()`, `hit`, `point`, `rim`, `mix()`).
- **Alasan Directing:**
  - Ketukan tombol (`hit = Math.max(...taps.map(t => Math.max(0, 1 - Math.abs(t - f) / 3)))`) menurunkan tangan kanan `0.025m` tepat di frame klik/ketik yang sama dengan animasi layar dan bunyi Foley.
  - Saat menutup laptop, target tangan kanan `rim` dihitung secara trigonometri dari sudut tutup (`0.735 + 0.32 * Math.cos(angle)`) sehingga jari menempel di tepi bezel sepanjang penutupan.
  - Saat Ijal meraih/melepas mug, tangan diberi lengkungan vertikal (`hand[1] += 0.071 * Math.sin(hold * Math.PI)`) agar tidak menembus tepi meja atau badan mug.
  - Kedua tangan (`rightArmOverride`, `leftArmOverride`) **selalu aktif kontinu** lewat `mix(rest, target, hold)` — tidak pernah diputus mendadak ke `undefined`.
- **Contoh Kesalahan Neon (`938b4c7`):**
  - **Lengan pop/snap!** Di `IjalP2`, `leftArmOverride={f < 146 || ... ? arm(...) : undefined}` dan `rightArmOverride={f < 146 ? arm(...) : undefined}` membuat lengan meloncat ke pose default pada frame 146.
  - Ketikan hanya sinus generik (`Math.sin(f * 0.65)`) yang tidak sinkron dengan isi layar maupun klik Foley.
- **Prinsip Reusable:** Jangan pernah memutus `leftArmOverride`/`rightArmOverride` ke `undefined` di tengah adegan — selalu `mix()` ke pose `rest`. Gunakan array event tunggal (`taps`) untuk menyatukan gerak jari, layar, dan Foley. Tambahkan arc `Math.sin(u * Math.PI)` saat meraih atau melepas properti.

---

### 1.5 Foot Lock & Transisi Duduk/Scoot
- **Referensi Astra (`ab63fbf`):** `blocking.ts` (`route = planSteps(...)`, `footLock(route, f, true)`, `diningStance(sit, walk.step)`, scoot kursi `148..174f`), `Cast.tsx` (`motionFeet={feet}`, `walkVelocityOverride`, `walkPhaseOverride`), dan `scripts/p2_astra.mjs` (`landings(staging, 1, 174)` + cek geser `< 0.0001m`).
- **Alasan Directing:**
  - Kaki yang meluncur (*foot sliding*) langsung merusak ilusi berat karakter clay. Dengan `planSteps` + `footLock` + `diningStance`, setiap telapak menempel di lantai saat menapak (`lift < 1e-6`), termasuk saat Ijal merapatkan kursi (`scoot` dengan `lift: 0.028 * Math.sin(Math.PI * u)`).
  - Karena kontak kaki deterministik, `landings(staging, ...)` otomatis menghasilkan daftar frame langkah persis untuk Foley tanpa tebak manual.
- **Contoh Kesalahan Neon (`938b4c7`):**
  - Memakai `walkToStop` tanpa `planSteps`/`footLock`/`motionFeet`, lalu menebak frame langkah secara manual di `p2_foley.mjs` (`22, 44, 66, 88, 108`).
- **Prinsip Reusable:** Untuk setiap jalan menuju berhenti/duduk, wajib pakai `planSteps` + `footLock` + `diningStance` (`motionFeet`) dan verifikasi pergeseran sol menapak `< 0.0001m` di skrip QA. Ambil frame langkah Foley langsung dari `landings()`.

---

### 1.6 Interaksi Properti & Reuse Aset
- **Referensi Astra (`ab63fbf`):** `blocking.ts` (`staging(f)` membagi koordinat `red`, `teal`, `jug`, `chair`, `laptopX`, `lid`); `Cast.tsx` me-reuse `Chair`, `RoundTable`, `Thermos`, `Mug` dari `dunia-ijal-mulai-dari-nol-p1/Props.tsx` dan `reach` dari `p1/direction.ts`; `Laptop.tsx` me-reuse `ClayLaptop3D` dari `MeetingRoomSet3D.tsx`.
- **Alasan Directing & Engineering:**
  - Me-reuse aset kanon P1 dan `ClayLaptop3D` menjaga kontinuitas visual antar-episode sekaligus memangkas ratusan baris duplikasi kode.
  - Satu fungsi `staging(f)` menjadi *single source of truth* untuk posisi prop 3D maupun target IK tangan (dikonversi ke ruang lokal karakter lewat transform rotasi yaw). Tidak mungkin tangan dan properti meleset sendiri-sendiri.
  - `scripts/p2_astra.mjs` menguji semua frame (`f >= 106`) bahwa jarak badan mug/termos ke footprint laptop `> 0.079m` dan tinggi prop `>= 0.785` (tidak tembus meja).
- **Contoh Kesalahan Neon (`938b4c7`):**
  - Membangun ulang furnitur patio dan laptop sepanjang 489 baris di `Props.tsx` alih-alih me-reuse komponen P1 dan `ClayLaptop3D`.
  - Target tangan saat menutup laptop dan memegang termos di-hardcode terpisah di `Cast.tsx` sehingga tidak terikat otomatis ke koordinat prop.
- **Prinsip Reusable:** Audit dan reuse komponen episode/shared terlebih dahulu; pusatkan koordinat prop dinamis di satu modul `blocking.ts` yang dibaca bersama oleh prop, IK karakter, kamera, dan skrip QA; tambahkan assert clearance dan tinggi permukaan di semua frame.

---

### 1.7 Insert Laptop Ramah Layar HP
- **Referensi Astra (`ab63fbf`):** `Laptop.tsx` (`page(f)`, `useCanvasTexture` 4 baris besar, highlight kolom progresif, ketikan per `taps`, `screenCursor` aktif), `shots.ts` (`screen()` dengan `fov: 108` tepat di atas keyboard), `Video.tsx` (`<Lens insert={shot.framing === "ots"} />` yang mengatur `camera.near = 0.052`).
- **Alasan Directing:**
  - Di layar ponsel 9:16, antarmuka bergaya situs web padat tidak terbaca dalam 2–3 detik. Astra membatasi layar ke **4 baris tipografi besar dan kontras tinggi** (`47–94px bold` di kanvas `1032×648`, latar `#fff5dc`, header `#102e40`, status `#086451`/`#a33d26`).
  - Kamera insert berada tepat di atas keyboard (`near = 0.052` mencegah clipping bezel) sehingga layar mengisi frame secara intim sekaligus tetap menampilkan konteks tombol keyboard di bawah.
  - Sorotan kuning bergerak kolom demi kolom mengikuti ucapan (`12` → `+5` → `-4` → `12` merah → `13` hijau), kursor bergerak & berkedip pada frame klik, dan teks CV terketik huruf demi huruf mengikuti `taps`.
- **Contoh Kesalahan Neon (`938b4c7`):**
  - Desain layar menyerupai dashboard padat sehingga kamera harus ditarik jauh (`0.93m`) agar tidak terpotong, membuat teks kecil di HP.
  - Transisi layar statis per blok frame tanpa kursor bergerak, sorotan progresif, maupun efek ketik tersinkron dengan tangan.
- **Prinsip Reusable:** Rancang UI layar khusus mobile-first (maks. 4–5 baris informasi inti, kontras tinggi, font besar). Gunakan kamera insert dekat dengan penyesuaian `camera.near` bila di atas keyboard. Sinkronkan kursor, sorotan, dan ketikan ke array event `taps`.

---

### 1.8 Foley Berbasis Kontak & Gate QA Deterministik (`--check`)
- **Referensi Astra (`ab63fbf`):** `scripts/p2_astra.mjs` — satu skrip Node yang menjalankan:
  1. Verifikasi SHA-256 `script.json`, `timing.json`, dan seluruh MP3 terhadap `vo_manifest.json`, `silent_voice_fallback_used === false`, rentang `captions`, `speakerTurns`, dan `mouthEnvelopeBySpeaker`.
  2. Verifikasi seluruh frame (urutan `shots`, `landings`, zero foot-sliding `< 0.0001m`, `lid`, tinggi prop & clearance laptop).
  3. Sintesis stem Foley deterministik: ambience berganti dinamis antara `morning` (terbuka) dan `home` (intim/fokus), langkah dari `landings()`, ketikan dari `taps` dengan variasi level (`-21 - (f % 3)` dB, `end: f + 3`), derit kursi saat scoot, gesekan kain (`cloth`) pada perpindahan postur, kontak gelas & tutup laptop tepat di frame kontak.
  4. Flag `--check` untuk memastikan file WAV lokal byte-identical dengan skrip.
- **Contoh Kesalahan Neon (`938b4c7`):**
  - `scripts/p2_foley.mjs` hanya merender WAV tanpa validasi manifest, foot-slide, maupun kolisi prop.
  - Ambience satu blok datar `morning` sepanjang episode tanpa kontras ruang/intimasi; frame langkah dan klik di-hardcode manual terpisah dari blocking.
- **Prinsip Reusable:** Gabungkan generator Foley + seluruh assert numerik episode ke satu skrip `scripts/<slug>_foley.mjs` (dengan mode `--check`). Impor `staging`, `taps`, dan `shots` langsung dari kode episode agar Foley tidak pernah meleset dari visual. Variasikan ambience mengikuti jarak/intimasi adegan.

---

## 2. Checklist Self-Review Neon Sebelum Commit

Jalankan seluruh item berikut sebelum commit branch visual episode baru:

- [ ] **Reuse & Kontrak Aset:** Aset shared/episode sebelumnya (`Chair`, `RoundTable`, `Mug`, `Thermos`, `ClayLaptop3D`, `productionCast("premium")`, `reach`) dipakai ulang sebelum membuat geometri baru.
- [ ] **Single Source of Truth:** Koordinat prop bergerak, `taps`/event interaksi, dan `staging(f)` berasal dari satu modul `blocking.ts` yang diimpor bersama oleh prop, `Cast.tsx`, kamera, dan skrip Foley.
- [ ] **Kamera & Axis:** Helper kamera patuh aturan 180° (pindah sisi lewat insert lurus), `profile` konsisten lintas cut, close-up memakai `drift` halus, dan ritme cut memberi ruang reaksi pendengar.
- [ ] **Acting & Eyeline:** `headRoll`, `browLift`, modulasi `headPitch` saat bicara, dan anggukan pendengar terisi. Satuan eyeline terverifikasi sesuai rig (`RakaCharacter3D.gaze` = meter `±0.01`; `IjalCharacter3D.eyeGaze` = normalized `-1..1`).
- [ ] **IK Tanpa Snap:** `leftArmOverride` dan `rightArmOverride` tidak pernah diputus ke `undefined` di tengah adegan; transisi meraih/melepas memakai arc vertikal; jari menempel ke prop/tombol pada frame kontak.
- [ ] **Foot Lock:** Semua adegan berjalan/duduk/scoot memakai `planSteps` + `footLock` + `diningStance` (`motionFeet`), lolos cek geser `< 0.0001m` di semua frame.
- [ ] **Layar & Insert Mobile-First:** Teks layar maksimal 4–5 baris besar kontras tinggi, terbaca penuh di HP 9:16 tanpa clipping bezel (`camera.near` disesuaikan bila dekat), dan memiliki kursor/sorotan/ketikan tersinkron dengan `taps`.
- [ ] **Skrip Foley + Gate QA (`--check`):** Lolos validasi SHA-256 VO/manifest, `speakerTurns`/`captions`, `landings()`, prop clearance, ambience dinamis, dan mode `--check` byte-identical.
- [ ] **Verifikasi Studio & Teknis:** `npm run lint`, `npx tsc --noEmit`, `npx remotion compositions --is-production=false`, dan inspeksi visual still/scrub di Studio (Full Quality & Fast Preview) pada hook, OTS/insert, kontak prop, dan ending.
