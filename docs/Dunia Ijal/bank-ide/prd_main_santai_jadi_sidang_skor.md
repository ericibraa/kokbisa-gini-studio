# PRD Dunia Ijal — Katanya Main Santai, Kok Jadi Sidang Skor?

**Riset:** Sabtu, 2 Januari 2027 (WIB)  
**Status:** Kandidat; bukan canon tambahan, belum dipilih, VO belum dibuat, belum dijadwalkan/tayang.  
**Slug usulan:** `dunia-ijal-main-santai-sidang-skor` · **ID Studio usulan:** `DuniaIjal-MainSantaiSidangSkor` (belum teregistrasi)  
**Format:** komedi keseharian standalone, 1080 × 1920, 30 fps  
**Target:** 110 detik = 3.300 frame. Rentang wajib 90–120 detik, ideal 105–115; sesuaikan durasi terhadap TTS aktual dengan aksi bermakna, bukan filler.

## 1. Sinyal riset dan audiens

Permainan olahraga warga merupakan konteks yang mudah dikenali lintas usia dan tidak wajib berpengalaman kantor. Kemenpora pernah mendukung pertandingan bulutangkis antar-RW di Sumedang Selatan; laporan tahun 2025 juga menyebut bulutangkis sebagai salah satu pilihan olahraga komunitas dalam program Tarkam. Ini menunjukkan adanya konteks olahraga warga, **bukan bukti semua warga main badminton, selalu berdebat skor, atau angka minat audiens akun kita**. Pertengkaran skor, batas waktu dan karakter merupakan fiksi orisinal.

Sudut masalah: orang ingin rekreasi santai di ruang bersama, tetapi mengejar menang pada permainan kecil sampai menghabiskan slot bermain sendiri dan waktu orang lain. Humor muncul karena dua orang yang sama-sama menganggap dirinya objektif dan seorang teman yang awalnya hanya ingin gantian, malah berubah jadi "wasit". Penonton tetap dapat mengikuti tanpa paham aturan badminton resmi.

- **POV:** Ijal dan Raka (dengan Lole sebagai penyeimbang; Dimas silent cameo sebagai calon pemain berikut).
- **Genre:** komedi fisik, komedi percakapan, hangat; tidak mengulang konflik kantor, tidak mengulang PRD olahraga resolusi lari/foto sepatu, bukan perjudian atau perundungan atlet.
- **Hook:** kok jatuh dekat garis, Ijal dan Raka masing-masing menunjuk tempat berbeda; Lole melipat tangan. Teks sejak frame 0: `MAIN SANTAI, KOK JADI SIDANG?` Jelas dalam 3–5 detik, aksi mendahului penjelasan.
- **Want:** Ijal/Raka ingin membuktikan siapa menang sampai tujuh poin dalam slot 15 menit; Lole hanya menjaga giliran berikut.
- **Conflict:** sengketa titik jatuh, perhitungan ulang dan interpretasi kesepakatan. Mereka menghabiskan hampir seluruh slot.
- **Pilihan:** memanfaatkan sisa waktu untuk satu rally kooperatif tanpa menuntut hasil pertandingan, lalu serahkan lapangan tepat waktu.
- **Konsekuensi:** tidak ada pemenang skor; mereka akhirnya benar-benar berkeringat dan kedua teman berikutnya tidak perlu menunggu lebih lama.
- **Payoff:** papan skor dibalik menjadi tanda GILIRAN; Raka nyaris menghitung ulang rally tetapi memilih menertawakan dirinya. Ijal menyerahkan kok tepat saat timer berbunyi. Tidak perlu ceramah.
- **Narator:** tidak digunakan; konflik/pilihan terlihat dari dialog, papan skor, timer, dan tatapan.

### Skor editorial (estimasi 1–10, bukan prediksi views)

| Faktor | Skor | Alasan |
|---|---:|---|
| Relatability | 9 | Teman kompetitif, debat receh, dan giliran ruang bersama mudah dimengerti. |
| Originality | 9 | Komedi "sidang" berkembang jadi kerjasama, bukan sekadar olahraga gagal atau resolusi tahun baru. |
| Emotional impact | 8 | Ringan, rasa malu yang relatable, payoff kebersamaan dan tawa. |
| Discussion potential | 9 | Bisa memicu cerita teman yang memperdebatkan skor atau replay; pertanyaan netral, bukan komentar mengejek. |
| Production feasibility | 9 | Lokasi V2.6B ada, tiga voice canon; sport-specific pose dan prop net/raket/kok perlu kalibrasi serta fallback potong aksi sederhana. |
| **Total** | **44/50** | Kandidat komedi di luar kantor; nilai feasibility diturunkan bila rig sport tidak lulus. |

## 2. Canon dan casting

Setelah S4, suatu pagi akhir pekan tanpa tanggal tertentu. Ijal dan Raka sedang bermain bersama teman. Tidak mengunci bulutangkis sebagai hobi tetap, tidak menetapkan pekerjaan Raka baru, tidak mengubah status relasi atau lokasi kerja Lole, tidak romantis. Tidak ada perusahaan asli, akun asli, nama turnamen nyata atau taruhan uang.

Voice ID dicek **2 Jan 2027** dari [src/episodes/kar-voices.json](https://github.com/ericibraa/kokbisa-gini-studio/blob/main/src/episodes/kar-voices.json). Verifikasi lagi sebelum produksi; jangan copy API key atau membuat variasi voice canon tanpa izin.

| Tokoh | Voice ID | Delivery |
|---|---|---|
| Ijal | `voice_8mhh7inxn16e` | Ceria, defensif lucu ketika merasa dirugikan; akhirnya sadar dan mengajak main. |
| Raka | `voice_e48gckywmef2` | Cepat mengoreksi dan ingin tepat, bukan kasar. Saat akhir santai dan tertawa. |
| Lole | `id-id-assistant-1` | Kering, lugas, penengah yang ikut gemas, bukan wasit profesional. |
| Mas Dimas | `voice_n7za1a7s4hqu` | Silent cameo; duduk dengan raket sendiri, lihat jam, bangkit saat giliran. Tidak perlu generate klip kosong. |

Lole dan Mas Dimas tidak berada di jalur ayunan raket. Semua figuran nonverbal; jangan buat karakter/hubungan baru permanen. Canon cast Premium dipakai opt-in.

## 3. Set, prop dan strategi produksi

| Status | Aset | Catatan |
|---|---|---|
| **Existing terverifikasi di main 2 Jan** | V2.6B `Neighborhood` area `commons`; `commonsLots.court`, `links.court`, jalan, pos ronda, lapangan dengan gawang/jaring. | [Dokumentasi V2.6B](https://github.com/ericibraa/kokbisa-gini-studio/blob/main/docs/Dunia%20Ijal/studio/V2_6B_WORLD_EXPANSION.md). Lapangan **bukan sudah jadi lapangan badminton**; gunakan area kosong di dalam set ketika tidak ada pertandingan lain. Jangan pindah gawang atau ubah map canon. |
| Existing | Ijal/Raka/Lole/Dimas Premium; camera toolkit; `motionTrack` dan `footLock`; prop contact tools/stance; `reaction`. | [V2.6C](https://github.com/ericibraa/kokbisa-gini-studio/blob/main/docs/Dunia%20Ijal/studio/V2_6C_MOTION_LIBRARY.md), revisi `13de582`. Gait/jangkar P1/SW03 valid untuk pola teruji, **belum berarti ayunan raket dan split-step badminton sudah jadi**. |
| Existing (cek kompatibilitas shot) | Bangku rendah, HP/overlay generik, ambience kampung, material prop clay. | Batas ruang swing, clearance kepala/ujung net/editing. Jangan asumsikan komponen skor/timer persis siap. |
| **Baru wajib** | Kit rekreasi badminton portabel: net dan dua kaki penyangga, boundary sementara tape/chalk fiktif (ukuran proporsional sesuai arena), raket berbeda warna, 1–2 kok, papan skor dua sisi, timer slot di HP Lole atau timer generik. | Tidak perlu mereplikasi seluruh lapangan regulasi BWF; aturan main dan garis adalah kesepakatan dalam cerita. Buat reusable prop opt-in, tanpa merek. Satu kok aktif; reserve kok disimpan di pinggir. Tidak mengubah lapangan global. |
| Baru bila perlu | Simple racket grip pose, underhand serve, forward tap, clear pelan dan 2–3 side steps; tangan menerima/menyerahkan kok. | Gunakan target pergelangan lokal/world, cek clearance tip raket; jangan menjanjikan animasi olahraga atletis. Aksi sparring pelan dan grounded. |
| Fallback | Potong **serve → reaction → kok melintas/landing → reaction** via continuity. Short static side angle, swing hanya saat terlihat kontak, tidak perlu shot rally ekstrem/motion capture. | Tetap terlihat sebab-akibat, tidak memakai still bergerak palsu atau teleport kok/raket. Bila full rally gagal QA, kurangi hit count menjadi 5–6 *konsisten* dan adaptasi dialog sebelum lock audio. |

Tata panggung: satu ruang panggung lokal dalam lot court; gunakan `anchor(commonsLots.court, offset)`, ukur area kosong yang ada. Pos pemain A/B terpisah oleh net, Lole & Dimas di luar garis sisi dengan clearance ayunan. Pastikan tidak ada warga berpapasan di area in-play; jalur di luar court tetap hidup, satu aktivitas latar cukup. Main siang/pagi yang terang teduh. Jangan memaksa fit di jalur depan rumah yang dilalui sepeda.

## 4. Naskah final — 110 detik / 3.300 frame

Semua interval [awal, akhir), waktu dalam detik, 30 fps. Aksi selama VO boleh berlangsung, tetapi kolom **alokasi** memisahkan jatah waktu VO dari aksi/jeda nonoverlap supaya estimasi tidak double-count. Durasi jika TTS lebih panjang mengikuti pace natural dan persetujuan Eric. Gunakan delivery santai sekitar 2,5–3 kata/detik, dengan jeda napas antartokoh; estimasi bukan hasil TTS.

Skor papan **Ijal kiri / Raka kanan**: 3–3 → 3–4 → klaim 4–4 masih disengketakan (papan tetap 3–4) → tidak ada hasil resmi. Kesepakatan fiksi: poin meragukan diulang, main sampai tujuh namun slot hanya 15 menit. Tidak ada klaim aturan olahraga resmi. Jam dieksplisitkan sebagai waktu cerita terkompresi melalui cut; 110 detik video bukan berarti satu slot berlangsung 110 detik.

### S1 · 0–5s (f0–149) — Pembuka in medias res
**0–1s:** SFX tap kok, kok jatuh dekat garis sementara; dua jari menunjuk titik beda. CU kok, rack head masuk frame hanya sesudah tap, bukan kepala pemain. Hook text sudah tampak f0.  
**1–5s dialog (4s):**
- **Ijal:** "Masuk!"
- **Raka:** "Keluar. Ulang!"
- **Lole** (datar): "Katanya main santai?"

Wajah Lole masuk cut, satu alis naik. Audio: tap kok + desah singkat → ambience kampung. Jangan gunakan sports broadcast audio atau musik populer.

### S2 · 5–15s (f150–449) — Aturan sederhana
**5–12s dialog (7s):**
- **Lole:** "Skor tetap tiga sama. Ingat, lima belas menit, habis itu gue sama Mas Dimas."
- **Raka:** "Santai, sampai tujuh aja."

**12–15s aksi (3s):** Lole tunjuk papan 3–3 dan timer generik. Dimas mengangkat raket dari bangku, mengangguk; Ijal membalas thumbs-up. Kamera wide memperlihatkan net, dua pemain, bangku dan jalur keluar; jangan cut ke panel penjelasan.

### S3 · 15–28s (f450–839) — Poin yang sebenarnya jelas
**15–21s aksi (6s):** Raka servis pelan, Ijal berusaha balas; kok menyangkut/jatuh dekat kaki Ijal. Cut side-on kontak; net bereaksi lembut, kok jatuh natural. Lole flip papan menjadi 3–4.
**21–28s dialog (7s):**
- **Raka:** "Empat tiga gue."
- **Ijal:** "Eh, gue tadi belum siap."
- **Raka:** "Lu sendiri yang bilang mulai!"
- **Lole:** "Alasan cadangan, simpan dulu ya."

Ijal ambil kok dan menggaruk pipi, Raka menahan senyum. Tangan tetap di gagang raket; SFX kulit/sol, papan flip, jangan meniru efek olahraga TV.

### S4 · 28–42s (f840–1259) — Muncul sengketa baru
**28–33s aksi (5s):** Raka servis lagi, Ijal mengembalikan pelan. Kok mendarat dekat batas sisi Raka; penonton bisa melihat jatuh dekat garis, tapi titik tepat tidak perlu dihakimi. Lole hampir membalik kartu skor saat Ijal berseru, tetapi menahan tangan; angka papan tetap 3–4.
**33–42s dialog (9s):**
- **Ijal:** "Tuh, empat sama!"
- **Raka:** "Itu jatuhnya sini, bukan situ."
- **Ijal:** "Nih, gue tunjukin. Deket garis."
- **Raka:** "Perspektif dari tempat lu beda, Jal!"
- **Lole:** "Waduh."

Cut reaction → medium dua pemain menunjuk titik dari sisi berlawanan. Keduanya menaruh raket aman ketika mendekat garis (raket jangan berpindah tangan tanpa cue); Dimas terlihat masih menunggu.

### S5 · 42–55s (f1260–1649) — "Sidang" membesar
**42–46s aksi (4s):** Raka mengukur jarak dari garis pakai sisi raket yang diturunkan; Ijal mulai menunjuk titik versinya. Lole berjalan satu langkah mendekat dan membuat gestur telapak terbuka. Jangan buat raket dianggap alat resmi.
**46–55s dialog (9s):**
- **Lole:** "Udah, kalau beda lihat, ulang poin."
- **Ijal:** "Berarti empat sama dulu, kan?"
- **Raka:** "Justru belum empat sama."
- **Lole:** "Gue bawa papan skor, bukan berkas perkara!"

Lole putar papan sebentar karena tidak tahu harus menampilkan angka; Ijal dan Raka saling pandang, bukan marah berlebihan. Papan kembali tertahan pada angka sebelum poin diputuskan, belum ada pemenang. 

### S6 · 55–68s (f1650–2039) — Biaya yang baru disadari
**55–59s aksi (4s):** timer Lole setelah beberapa cut komedi sudah menunjukkan sisa 02:00; titel kecil `SISA 2 MENIT` terbaca. Dimas berdiri dari bangku rendah dan melihat jam, ada satu warga lewat di luar court. Wajah Ijal berubah lega-malunya saat menyadari waktu.
**59–68s dialog (9s):**
- **Lole:** "Tinggal dua menit."
- **Raka:** "Hah? Baru segini skornya."
- **Lole:** "Mainnya sebentar, rapat skornya yang lama."
- **Ijal:** "Waduh, Mas Dimas dari tadi nungguin."

Papan skor terlihat tapi kamera beralih ke orang yang terdampak, bukan teks berlama-lama. 

### S7 · 68–80s (f2040–2399) — Pilihan
**68–77s dialog (9s):**
- **Raka** (menarik napas): "Ya udah, gak usah ngejar tujuh. Coba berapa kali kita bisa balikin sebelum jatuh."
- **Ijal:** "Yang penting beneran gerak."
- **Lole:** "Deal. Abis ini giliran gue."

**77–80s aksi (3s):** Ijal memberi gestur oke/cengengesan, Raka mundur ke mark servis dengan gait grounded. Lole membalik papan skor agar angka tidak terlihat. Dimas menyiapkan kok cadangan di tasnya. Cut ke wide, klarifikasi bahwa sisa slot tidak diperpanjang.

### S8 · 80–101s (f2400–3029) — Satu rally tanpa "kasus"
**80–84s aksi:** Raka servis pelan (tap jelas), Ijal melakukan step kecil dan return underhand.  
**84–87s dialog (3s):** **Lole** (bersemangat): "Satu... dua... tiga!"  
**87–93s aksi (6s):** rally montage kooperatif; 2–3 return pendek, tampak keduanya bergerak benar-benar, bukan hanya zoom. Shuttle cukup lambat untuk dipahami, jalur mulus.  
**93–96s dialog (3s):** **Ijal:** "Pelan dikit, Rak!" **Raka:** "Nih!"  
**96–101s aksi (5s):** satu return terakhir gagal; kok jatuh; keduanya tertawa natural, tidak memukul saat orang mendekat. Timer beep tepat f akhir segmen. Ijal dan Raka sedikit berkeringat (subtle shading, bukan efek cair berlebihan), mengambil napas. Hit count boleh terlihat sebagian melalui cut; **tidak perlu mengklaim jumlah rally persis** selama audio tidak mencantumkan total, tiga hit pertama terlihat berurutan.

Di bagian ini aksi adalah payoff fisik, bukan filler. Jangan tambah replay panjang. Musik opsional instrumental original/berizin; utamakan tap, sepatu, napas dan tawa.

### S9 · 101–110s (f3030–3299) — Giliran, bukan gugatan
**101–107s dialog (6s):**
- **Ijal** (nyaris refleks): "Tadi berapa, ya?"
- **Raka** (tertawa): "Udah, udah."
- **Lole:** "Nah, baru olahraga. Sini, giliran gue!"

**107–110s aksi (3s):** Ijal serahkan kok kepada Lole (satu prop center, target kedua pergelangan dan release jelas); Raka gunakan papan skor yang telah dibalik sebagai penanda GILIRAN di pinggir court, bukan membiarkan angka sengketa. Dimas dan Lole berjalan ke sisi masing-masing setelah jalur clear. Ijal dan Raka keluar lapangan, senyum. Cut terakhir wide lapangan kini dipakai teman lain. End card tidak diperlukan.

### Estimasi waktu nonoverlap

| Segmen | VO/dialog | Aksi/jeda nonoverlap | Total | Frame |
|---|---:|---:|---:|---:|
| S1 | 4s | 1s | 5s | 150 |
| S2 | 7s | 3s | 10s | 300 |
| S3 | 7s | 6s | 13s | 390 |
| S4 | 9s | 5s | 14s | 420 |
| S5 | 9s | 4s | 13s | 390 |
| S6 | 9s | 4s | 13s | 390 |
| S7 | 9s | 3s | 12s | 360 |
| S8 | 6s | 15s | 21s | 630 |
| S9 | 6s | 3s | 9s | 270 |
| **Jumlah** | **66s** | **44s** | **110s** | **3300** |

44 detik aksi terbagi menjadi land/serve/net, scoreboard, ukur titik, timer/reaction, rally fisik dan handoff; tidak ada hold kosong atau dialog dihitung dua kali. Jika hasil audisi pace berbeda, sesuaikan batas scene; tetap pilih 105–115 detik jika masuk akal. Aksi S8 dapat dipadatkan tanpa menghilangkan pilihan/konsekuensi; jangan meregang VO.

## 5. Brief A — Gemini VO (jalankan hanya saat Eric memilih)

```text
Dunia Ijal kandidat "Katanya Main Santai, Kok Jadi Sidang Skor?".
Baca PRD ini, PRODUCTION_PLAYBOOK.md dan src/episodes/kar-voices.json terbaru.
Mulai hanya dari audisi/VO jika disetujui Eric. Naskah di atas lengkap, jangan ubah kata,
speaker, ekspresi karakter atau konflik tanpa konfirmasi. Ijal voice_8mhh7inxn16e,
Raka voice_e48gckywmef2, Lole id-id-assistant-1. Verifikasi ID; Dimas silent cameo.
Narator off. Indonesiana casual, celetukan cepat tetapi natural, bukan pembacaan
kaku atau shouting toxic. Ijal defensif lalu sadar; Raka presisi kemudian
tertawa; Lole dry humor sampai ikut mendukung. Boleh satu audisi A/B baris
"Gue bawa papan skor, bukan berkas perkara!" dan punchline, karakter suara sama.
Timing 66s dialog + 44s aksi/jeda adalah ESTIMASI; generate sesuai prosedur
voice yang ada, ukur file nyata, word-level alignment, napas natural dan jeda.
Simpan script/timing manifest sesuai repo dan hanya VO sintetis di folder episode
lokal. Tidak commit API key, file audio mentah atau token. Bila potongan missing,
laporkan path, tidak mengganti suara. Review take dan alignment; stop sebelum lock
VO atas nama Eric atau membuat visual/render panjang.
```

### VO + SFX acceptance

- SFX sintetis/berizin: tap raket-kok pendek, gesekan sepatu, net flutter halus, flip papan, ambience pagi, beep timer, napas, tawa alami; jangan mengambil soundtrack siaran, lagu dilindungi, atau SFX merek tanpa izin.
- Tidak ada announcer resmi, crowd stadion, umpire whistle berlebihan, atau musik yang menenggelamkan punchline. Tawa boleh klip terpisah bila TTS tidak natural; beri timing manifest dan jangan mengganggu akhir dialog.
- VO bersih dan seimbang, label speaker benar, jangan menambah narrator. Audio dikunci hanya sesudah Eric mereview take; gunakan timing aktual untuk brief berikutnya.

## 6. Brief B — Codex/visual (setelah VO/review disetujui)

```text
Implementasikan hanya bila Eric memilih PRD ini: Dunia Ijal, slug
dunia-ijal-main-santai-sidang-skor, usulan comp DuniaIjal-MainSantaiSidangSkor.
Cek git status -sb, head/main, asset/registry dan PRODUCTION_PLAYBOOK + V2.6B/V2.6C.
Jangan ganggu legacy atau pekerjaan episode lain. Aset existing: Premium cast,
Neighborhood commons pitch bergawang, motionTrack/footLock/reaction, contact
library. Badminton bukan set existing; buat kit court/net sementara, boundary,
raket, kok, skor, HP/timer sebagai modular episode-specific. Tidak memindahkan
gawang atau mengubah map canon. Peta commonsLots.court + anchor; cek area aman.
Re-use rig; new shots and creative angle bebas jika kualitas/canon terjaga.
VO/timing final diberikan sesudah approved; jangan regen. Ikuti scene beats,
3–5s hook, skor konsisten (Ijal kiri, Raka kanan), sisa time dan reveal waiting
friend, aksi berbeda dari ide resolusi lari/foto. Poin meragukan diulang sesuai
kesepakatan tokoh, bukan aturan olahraga resmi. Keduanya akhirnya memilih rally
kooperatif dan menyerahkan giliran. Dimas hanya waiting cameo.
Calibrate underhand serve/return grip, head/eye gaze, grounded walk/side-step
with V2.6C gait. One active shuttle, trajectory continuity/racket contact, no
body/racket/net intersection or invented athletic rig readiness. Use cutaways
for complex movement, preserve match cause-effect. No empty scoreboard hold.
Show Remotion Studio first (no full render before Eric approves). QA lint/TSC,
contact/collider samples, regression stills, shot-level motion, audio/overlay
and cover crop. Main render via Turbo default only after approval with safe
fallback. Commit relevant code/docs only; no media cache/secret. Report
short commit, composition ID, PASS/FAIL tests, real blockers and decision.
```

### Camera, continuity & blocking acceptance

- Hook frame 0 action readable tanpa suara/subtitle; kok/garis bukan jatuh berulang di setiap cut. Wide establish arah pemain/net, medium eye-line saat dialog, CU sesaat untuk skor/timer dan ekspresi; reverse harus mempertahankan orientasi. Kamera tidak menembus net, tiang, gawang atau warga.
- Grounded root and feet: posisi dan target kaki/yaw dari satu `motionTrack` sample; jangan menambahkan root interpolate setelah solver. Gerak dua/tiga langkah lateral dan settle diuji terpisah; jangan menggunakan gait jalan biasa untuk lompatan tanpa QA. 60°–90° turn kecil atau cut yang konsisten, bukan snap.
- Tangan memegang gagang raket konsisten; orientasi gagang/face string sesuai stance sederhana. Jalur kok satu world-space prop dengan fase flight/contact/drop; kontak raket sebelum flight berikut; saat dead point kok tidak muncul kembali di tangan tanpa pickup/cut nyata. Posisi raket aman ketika pemain mendekat ke garis atau menyerahkan giliran.
- Papan Ijal kiri/Raka kanan; hanya flip satu kali ke 3–4 pada S3. Saat klaim 4–4, tangan Lole berhenti sebelum membalik; tetap 3–4. Sesudah keputusan S7, papan dibalik agar angka hilang. Timer 02:00 pada S6 menunjukkan slot cerita sudah lewat sebagian; final beep tepat setelah rally.
- Dimas bangkit dan Lole memilih giliran, bukan tertimpa pemain. Satu handoff kok: giver benar-benar melepaskan sebelum receiver bergerak; atau fallback taruh kok di telapak meja/kotak statis, cut jelas. 
- Semua properti baru tetap opt-in; regression still di P1 Premium, SW03, baseline V2.6B. Pakai `npm run lint`, TSC repo, `node scripts/check_motion.mjs`, `node scripts/check_commons.mjs`, check_cast_blocking jika tersedia; hasil numerik pendekatan bukan bukti semua vertex aman. Preview Full Quality dan Fast Preview; cek f awal/akhir tiap cut serta frame contact, lift, turn, net/shuttle; tambahkan test posisi prop/clearance jika perlu.
- Audio: timing aktual, semua speaker/VO identik versi approved, lip sync sesuai word alignment, tidak ada musik/VO putus atau subtitle menutup tangan/garis. Cover title dan wajah dalam safe crop (9:16, 4:5, 1:1); cek ukuran mobile 320px. Validasi output 90–120 detik dan 1080 × 1920 @30fps; jangan klaim elapsed/fps render tanpa pengukuran.
- Release hanya dengan persetujuan owner; kandidat tidak otomatis canon atau jadwal tayang.

## 7. Packaging dan eksperimen (usulan, belum dibuat/dikirim)

- **Cover:** `MAIN SANTAI?` / `INI SIDANG!` Dua wajah dan satu kok dekat garis, Lole memegang papan skor di sebelah dengan alis naik; jangan terlalu banyak teks. Center-safe, bukan badge Curhat Anonim.
- **Caption:** "Katanya main santai, eh satu poin bisa dibahas lebih lama daripada mainnya 🤣 Pernah punya temen yang jadi wasit dadakan?"
- **Pin comment:** "Tim ulang poin atau lanjut aja kalau beda lihat?"
- **Hook overlay A:** `MAIN SANTAI, KOK JADI SIDANG?` pada kok, jari, reaksi; opsi B `SATU POIN, DEBATNYA PANJANG`. Pilih angle dengan 1–3s readable sebelum publish, bukan dua upload duplikat untuk menguji.
- Hipotesis (bukan hasil): hook sengketa fisik meningkatkan retention 3s dan komentar karena pengalaman main santai lebih luas daripada cerita kantor; payoff kerjasama menjaga ending hangat. Jika dipilih, bandingkan 24/72 jam/7 hari dengan cerita komedi keseharian lain pada platform sama. Periksa views/reach, watch/subtitle-retention jika tersedia dan komentar substantif. Jangan pakai AVD sebagai completion rate; jangan memancing debat menghina. Jika hanya satu unggahan, jangan mengklaim causal.
- Waktu tayang usulan slot Dunia Ijal biasa setelah mini-arc yang sudah diprioritaskan, bukan pengganti SW (weekend Curhat Anonim). Tidak jadwalkan tanpa izin.

## 8. Sumber publik (dibaca/terverifikasi 2 Januari 2027)

1. Kemenpora RI, **24 Desember 2022**, [Implementasikan DBON, Kemenpora RI Beri Bantuan Karpet Lapangan Bulutangkis di GOR Sumedang](https://www.kemenpora.go.id/detail/3022/implementasikan-dbon-kemenpora-ri-beri-bantuan-karpet-lapangan-bulutangkis-di-gor-sumedang). Berita resmi tentang pemberian sarana dan pembukaan pertandingan antar-RW di Pesanggrahan Baru, Sumedang Selatan. Menunjukkan konteks olahraga bulutangkis lingkungan; bukan sumber cerita sengketa skor.
2. Kemenpora RI, **Laporan Kinerja Tahun 2025**, tersedia pada 2026, [laporan PDF hlm. 109–110](https://image.kemenpora.go.id/2026/02/27/lkj-tahun-2025-gBDwL.pdf#page=109). Bagian Kejuaraan TARKAM menjelaskan upaya olahraga berbasis komunitas, salah satu cabor pilihan bulutangkis. Bukan survei kebiasaan pemain di kampung Ijal.
3. Repo internal kreatif yang bisa dibaca: [V2.6B World Expansion](https://github.com/ericibraa/kokbisa-gini-studio/blob/main/docs/Dunia%20Ijal/studio/V2_6B_WORLD_EXPANSION.md), [V2.6C Motion Library](https://github.com/ericibraa/kokbisa-gini-studio/blob/main/docs/Dunia%20Ijal/studio/V2_6C_MOTION_LIBRARY.md), [index PRD](https://github.com/ericibraa/kokbisa-gini-studio/blob/main/docs/Dunia%20Ijal/README.md). Cek aset existing, API, status kandidat dan deduplikasi; bukan sumber fakta sosial.

**Keterbatasan riset:** tidak memiliki survei representatif konflik skor permainan informal, tidak dapat menarik angka prevalensi, tidak mengatribusikan cerita kepada komunitas/badan nyata. Tidak mengklaim komentar @kokbisa.gini atau performa video terbaru dari sumber ini.
