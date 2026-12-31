# PRD Dunia Ijal — Bawa Oleh-Oleh, Kok Jadi Jastip Satu Grup?

**Riset:** 31 Desember 2026 WIB. **Status:** Kandidat; belum dipilih, diproduksi, atau tayang.  
**Slug:** dunia-ijal-oleh-oleh-jadi-jastip | **POV:** Lole | **Target:** 111 detik / 3.330 frame, 1080×1920, 30 fps.  
**Genre:** Komedi sosial hangat, standalone satu video. **Narator:** Tidak diperlukan.

**Skor editorial:** 47/50 — relatability 10, originality 9, emotional impact 9, discussion potential 10, production feasibility 9. Konflik ekspektasi teman saat liburan mudah dimengerti tanpa konteks season; koper dan dua kotak menjadi komedi fisik, resolusi menjaga pertemanan tanpa menjadikan semua orang antagonis. Penilaian kreatif, bukan prediksi tayangan.

## Creative brief
- Canon: after S4, akhir pekan awal Januari sebelum Lole memulai pekerjaan baru (perjalanan dan grup pertemanan adalah fiksi kandidat, bukan canon). Raka baru mengajukan resign, bukan otomatis menganggur. Dimas teman yang membantu, bukan atasan Lole.
- Hook 0–3s: **KOPER ISI 2 KOTAK, PESANAN 9 KOTAK?!** Dibuka pada tas berisi dua kotak dan daftar sembilan pesanan.
- Konflik: Lole hanya menyanggupi satu pesanan Raka yang sudah dibayar dan satu kotak hadiah untuk bersama. Dimas meneruskan daftar sembilan kotak tanpa membaca bahwa Lole belum menyanggupinya.
- Eskalasi: Dimas datang membawa tas besar untuk membagikan pesanan, hampir membuka kotak Raka.
- Twist: bukan lupa pesanan, melainkan permintaan disalahartikan sebagai konfirmasi. Dimas sadar waktu, ruang, uang Lole terbatas.
- Pilihan/payoff: Lole jujur, Dimas meluruskan ke grup, Raka menerima pesanannya, mereka menikmati hadiah bersama. Dimas akhirnya mendapat “jastip” membuang bungkus. Fiksi original, bukan adaptasi pengalaman orang atau kreator tertentu.

## Cast dan aset
| Tokoh | Voice ID | Arahan |
|---|---|---|
| Lole | id-id-assistant-1 | Tegas, santai, sedikit lelah setelah perjalanan. |
| Ijal | voice_8mhh7inxn16e | Humor observasional, tidak menggurui. |
| Mas Dimas | voice_n7za1a7s4hqu | Semangat membantu, salah paham, tulus memperbaiki. |
| Raka | voice_e48gckywmef2 | Sopan dan menghargai usaha teman. |

Existing: Neighborhood V2, rig Ijal dan cast canon, ShotCamera V2, setup teras rumah Ijal dari src/episodes/dunia-ijal-mulai-dari-nol-p1/Props.tsx (Patio, meja bundar, kursi, mug; audit animasi timeline P1 dan gunakan geometri/konfigurasi reusable). Wajib: koper/tas perjalanan kecil, tote besar kosong, dua kemasan makanan berbeda (satu bersegel label RAKA, satu bisa dibuka), makanan dan bungkus generik, HP/chat fiktif, kursi lipat lepas bila dibutuhkan. Jangan ubah posisi meja bundar/tiga kursi canon; Dimas dapat berdiri. Opsional warga V2.1A hanya jika branch sudah tersedia dan lolos QA. Warung V2.1B belum diasumsikan siap; tidak dibutuhkan.

## Naskah lengkap
Teks kolom dialog saja dibaca; style English adalah arahan. Teras Ijal sore hangat; foley langkah, zipper, karton dan bungkus mengikuti kontak fisik. Setiap beat di bawah adalah estimasi sebelum TTS.

| Waktu | Visual, kamera, blocking, SFX | Speaker | Dialog TTS | Acting style |
|---|---|---|---|---|
| 00:00–00:08 | Frame 0 dua kotak di koper terbuka, HP daftar 9, tarik ke MCU Lole. Zipper/notifikasi. | Lole | Gua bilang bawa oleh-oleh, bukan buka jastip. Kok ada sembilan kotak di daftar ini? | Dry disbelief, mildly exhausted. |
| 00:08–00:24 | Wide Dimas masuk jalur teras dengan tote besar kosong. | Mas Dimas | Le, gue bawa tas gede. Anak-anak minta dibawain sekalian, biar praktis. | Cheerful, trying to help. |
| | Lole keluarkan kedua kotak ke meja, sejak awal ada di koper. | Lole | Lho, Mas. Yang gua iyain kemarin cuma satu pesanan Raka. Satu kotak lagi ini buat kita makan bareng. | Confused but friendly. |
| 00:24–00:41 | OTS HP Dimas, daftar total 9 kotak generik. | Mas Dimas | Ini, kan, mereka udah kirim daftar rasanya semua. Gue kira tinggal ambil aja. | Puzzled. |
| | Lole scroll balasan lama “Belum tentu ya, koper kecil.” Dimas baca; ekspresi berubah. | Lole | Coba baca balasan gua. Gua bilang belum tentu bisa, koper gua kecil. Gua enggak pernah konfirmasi pesanan itu. | Firm, emphasis on belum tentu. |
| 00:41–01:00 | Dimas meraih kotak bersegel; Lole tahan ringan sebelum terbuka. Insert label RAKA. | Lole | Bentaran, Mas! Yang itu jangan dibuka. Itu punya Raka, dia udah transfer sebelum gua berangkat. | Brief urgent interruption. |
| | CU Dimas tarik tangan, malu. | Mas Dimas | Waduh! Gue kira ini sampelnya. Untung belum kebuka. | Embarrassed, playful. |
| | Ijal melirik tote kosong di kaki Dimas. | Ijal | Mas Dimas udah jadi kurir padahal paketnya belum ada. | Deadpan teasing. |
| 01:00–01:18 | Lole duduk, rapikan koper berisi pakaian. | Lole | Gua tadi hampir bela-belain beli semua, tapi uang makan sama tempat di koper juga ada batasnya. Bukannya gua pelit. | Vulnerable, steady. |
| | Dimas buka HP, ketik “Maaf, yang kemarin baru daftar permintaan. Pesanannya belum disanggupi, ya.” | Mas Dimas | Iya, Le, gue yang salah nangkep. Gue bantu lurusin ke grup sekarang, deh. | Sincerely accountable. |
| 01:18–01:37 | Raka tiba; Lole menyerahkan kotak RAKA, lepas setelah kedua tangan kontak. | Lole | Rak, ini pesanan lu. Cek dulu segelnya, ya. | Relieved, casual. |
| | Raka lihat segel, tersenyum. | Raka | Pas banget. Makasih, Le. Kalau enggak sempet kemarin, tinggal bilang, enggak apa-apa kok. | Grateful, reassuring. |
| | Lole buka kotak hadiah dan letakkan di tengah meja; empat teman berkumpul. | Lole | Nah, yang satu lagi bukan titipan. Ini oleh-oleh buat dimakan bareng. Sini duduk. | Warm, relaxed. |
| 01:37–01:51 | Ijal ambil satu potong setelah izin, Dimas membantu membuka bungkus. | Ijal | Jastip satu lagi, Mas. | Playful setup. |
| | Dimas menoleh spontan. | Mas Dimas | Apaan lagi? | Quick, curious. |
| | Ijal tunjuk bungkus kosong dan tempat sampah. | Ijal | Titip buang sampah bungkusnya. Gratis ongkir! | Dry punchline. |
| | Dimas pura-pura kesal sambil mengambil bungkus; Raka dan Lole tertawa ringan, Dimas ikut senyum, wide makanan dibagi. | Mas Dimas | Lah, belum makan udah dapet orderan. | Amused mock protest. |

### Perhitungan durasi
190 kata pada tempo rata-rata sekitar 125 kata/menit ≈91,2s ucapan; 19,8s aksi/jeda nonoverlap untuk membaca chat, reaksi kotak, keputusan, handoff dan komedi akhir. Total 111s (8+16+17+19+18+19+14); 3330f. Estimasi editorial, bukan timing TTS: pastikan aktual 90–120s (ideal 105–115s); jika berbeda, sesuaikan beat bermakna, bukan filler atau perlambatan VO.

## Brief A — Gemini VO
Baca PRD dan src/episodes/kar-voices.json serta schema/generator aktual; kerjakan audio saja, dialog persis dan ID canon sesuai tabel, style English bukan dialog. Lole lelah tapi tidak sinis, Dimas semangat lalu malu, Ijal deadpan, Raka hangat. Jeda natural saat membaca pesan/kotak hampir terbuka; A/B punchline opsional. Tawa akhir klip reaksi karakter, bukan narasi. Jangan baca hook, label, chat atau SFX. Laporkan durasi tiap baris/scene, effective voice/model, per-word timing dan mouth envelope sesuai pipeline, timing.json dan lokasi audio. Hitung total termasuk aksi nonoverlap, review Eric sebelum lock, jangan mengubah naskah/voice tanpa izin. MP3 git-ignored: gunakan checkout sama atau transfer manual. Tidak membuat visual/render/publikasi.

## Brief B — Codex visual
Setelah VO disetujui, audit checkout, asset export dan rig. Reuse langsung setup teras EP5/P1, bukan mengganti meja dengan box atau pindah landmark; ekstrak konfigurasi reusable jika perlu tanpa mengubah legacy. ShotCamera V2: tracking pendek masuk Dimas/Raka, two-shot, OTS chat, insert kotak, CU reaksi, wide payoff; bebas kembangkan kamera. Box Raka jangan terbuka; kedua kotak sejak hook, continuous transform dan handoff berbasis frame, scrub langsung. Timing dari audio locked, lip-sync speaker, offset sekali, FloatingCaptions S1–S3 Fredoka outline/active word/safe zone. SFX original/berhak hanya ketika kontak, audit aset audio, ambience ringan; musik tidak wajib. Lint, tsc, registrasi, determinisme dan regresi legacy; preview Remotion Studio mute dan bersuara di ponsel. STOP sebelum MP4 final/publikasi.

## Acceptance QA
- Hook sejak frame 0, terbaca dalam 3–5 detik tanpa audio. Daftar 9, hanya satu disetujui/dibayar; kotak kedua hadiah. Data chat/rekening/merek fiktif.
- Dimas salah memahami chat dan meluruskan, bukan mencuri/memaksa. Raka belum resmi keluar kerja; tidak perlu retelling S4.
- Handoff nyata; kedua tangan kontak, segel utuh, makanan baru muncul setelah box dibuka. Furniture canon benar.
- Acting, tawa, subtitle sinkron, tidak menutupi UI/wajah. Periksa actual timing dan playback; tidak publish sendiri.

## Packaging & eksperimen
**Judul:** Bawa Oleh-Oleh, Kok Jadi Jastip Satu Grup? | Dunia Ijal  
**Cover:** OLEH-OLEH APA JASTIP? wajah Lole, dua kotak, Dimas bawa tote kosong; pusatkan crop persegi.  
**Caption:** Niatnya bagi oleh-oleh, tahu-tahu malah dikasih daftar pesanan satu grup. Padahal koper, waktu, dan bujet juga ada batasnya. 😅 #kokbisagini #duniaijal #ceritaijal #oleholeh #ceritaseharihari  
**Pin:** Tim nitip dulu atau tim tunggu ditawarin? 😂  
Hipotesis: hook benda fisik (dua kotak dan koper) + pengakuan kesalahan ringan mengundang share dan pengalaman personal; bandingkan skip 3s, AVD/durasi, shares/reach, komentar di 24h/72h/7d yang setara; bukan klaim kausal.

## Sumber dan alasan
1. [ANTARA, 6 Desember 2026 — Kemenpar: Jateng, Yogyakarta akan dipadati turis di libur akhir tahun](https://www.antaranews.com/berita/5902347/kemenpar-jateng-yogyakarta-akan-dipadati-turis-di-libur-akhir-tahun). Proyeksi keramaian destinasi Nataru; konteks buah tangan, bukan kunjungan aktual atau prevalensi jastip.
2. [detikTravel, 2 Februari 2017 — Titip Oleh-oleh Ada Etikanya Lho!](https://travel.detik.com/travel-news/d-3411630/titip-oleh-oleh-ada-etikanya-lho). Editorial tentang ruang bagasi, biaya, persetujuan, apresiasi; sumber lama, bukan survei atau aturan formal.
Momentum libur akhir tahun relevan; perbedaan hadiah sukarela dan pesanan disanggupi adalah konflik baru (bukan patungan makan, antrean, atau salah alamat). Semua adegan fiksi. Akses komentar terbaru IG tidak terverifikasi, bukan klaim berdasarkan komentar baru.
