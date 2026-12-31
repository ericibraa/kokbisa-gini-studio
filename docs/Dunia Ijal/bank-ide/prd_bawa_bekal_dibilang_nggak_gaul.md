# PRD Dunia Ijal — Bawa Bekal, Dibilang Nggak Mau Gaul

**Riset:** 31 Desember 2026 WIB. **Status:** Kandidat, belum dipilih/diproduksi/tayang.  
**Slug:** dunia-ijal-bawa-bekal-dibilang-nggak-mau-gaul | **POV:** Lole | **Target:** 110s / 3300f, 1080×1920 30fps.  
**Genre:** Komedi sosial hangat; satu cerita utuh, tanpa narator.

**Skor 46/50:** relatability 10 (tekanan ikut kebiasaan), originality 9 (cara bergabung, bukan bos toxic/split bill), emotional impact 9 (ingin diterima tanpa mengorbankan pilihan), discussion potential 10 (kebiasaan makan), production feasibility 8 (dua area, tiga tokoh, properti makan; dua rig baru). Opini editorial, bukan prediksi tayangan.

## Creative brief
- Tempat kerja baru Lole, usulan Kamis 7 Januari 2027 setelah mulai Senin 4 Januari; bukan PT Nusantara atau kantor lama S4. Kebiasaan bekal kandidat, bukan canon permanen.
- Hook sejak frame 0: BAWA BEKAL = NGGAK GAUL? Fikri lihat kotak makan Lole, canda “Lu nggak mau gaul, ya, Le?”
- Lole ingin mengenal rekan baru, sudah membawa makan dan menjaga pengeluaran. Eskalasi: hampir membeli menu tambahan hanya demi dianggap bergabung.
- Pilihan: batalkan sebelum transaksi, minta ikut duduk tanpa pesan. Twist: Sari juga membawa bekal, sebelumnya pesan minum agar merasa termasuk. Fikri ternyata hanya ingin teman ngobrol.
- Payoff: makan bersama beda menu, sambal Lole justru diincar. Fiksi original dan berbeda dari hari pertama tanpa tugas atau patungan beda pesanan.

## Cast dan aset
Lole — id-id-assistant-1, humor kering agak canggung. Fikri kandidat pria tinggi ramping, belah samping, cardigan jingga bata, supel bukan antagonis; voice pria unik belum lock. Sari kandidat perempuan pendek rambut sebahu, kacamata kotak, blouse sage, observasional; audisi voice perempuan berbeda dari Lole/Bu Sinta. Nama dan hubungan kandidat. Existing: rig Lole, clay primitives, OfficeDeskSet3D.tsx dan furnitur MeetingRoomSet3D.tsx, ShotCamera V2, blocking, FloatingCaptions. Wajib baru: varian kantor Lole yang jelas berbeda, area istirahat kantor dengan meja/kursi (boleh makan bekal), kotak bekal buka/tutup, makanan clay, tumbler, sendok dan bungkus generik, HP overlay daftar pesanan, dua rig kandidat. Opsional pantry modular; tidak perlu warung/adegan transaksi. Audit source sebelum implementasi, tidak ubah legacy.

## Naskah lengkap
Dialog di kolom TTS saja dibaca; style bukan ucapan. Timecode editorial sebelum audio.

| Waktu | Visual/kamera/aksi | Speaker | Dialog TTS | Acting |
|---|---|---|---|---|
| 00:00–00:15 | MCU Lole menaruh lunchbox, Fikri masuk membawa HP daftar pesanan; headline frame 0. | Fikri | Bawa bekal lagi? Lu nggak mau gaul, ya, Le? | Playful teasing, not hostile. |
| | Lole menoleh, tutup masih di tangan. | Lole | Gue ikut makan, kok. Tapi udah masak dari rumah. | Friendly, awkward. |
| | Fikri melirik daftar. | Fikri | Terus nama lu gue masukin pesanan apa? | Genuine confusion. |
| 00:15–00:33 | Two-shot, insert menu singkat. | Fikri | Pesen ayam aja. Di sini makan bareng udah semacam acara wajib. | Casual invitation. |
| | Lole tahan senyum, tunjuk bekal. | Lole | Acara wajib ada undangannya nggak? Kotak makan gue udah siap. | Dry humor. |
| | Fikri turunkan HP dan tunjuk meja kerja. | Fikri | Ya biar ngobrolnya enak. Kemarin lu makan sendiri di meja kerja. | Warm. |
| 00:33–00:52 | Lole buka menu HP, insert ayam Rp28.000 + minum Rp10.000 (fiktif). | Lole | Bentar, gue cek dulu. | Thinking. |
| | Tatap bekal yang belum dimakan. | Lole | Ayam sama minum tiga puluh delapan ribu. Bekal gue belum dibuka juga. | Quiet realization. |
| | Sari datang, belum mengirim pesanan. | Sari | Mau gue pesenin satu? | Helpful. |
| | Lole geleng, batalkan pilihan sebelum pembayaran. | Lole | Jangan, Sar. Gue batal pesan. Tapi gue boleh duduk sama kalian, kan? | Firm, hopeful. |
| 00:52–01:11 | CU Fikri, ekspresi dari bingung jadi paham. | Fikri | Eh, boleh lah. Gue kira lu pengen makan sendirian. | Surprised, reassuring. |
| | Lole tutup kotak, ambil tumbler, berdiri. | Lole | Gue pengen kenal kalian, cuma nggak pengen beli makan dua kali. Bukan karena nggak suka pilihan kalian. | Honest. |
| | Fikri mengangguk; berjalan ke area makan. | Fikri | Oalah. Berarti soal pesanan, bukan orangnya. | Understanding. |
| 01:11–01:34 | Cut setelah makanan Fikri tersedia bungkus tertutup; Sari keluarkan bekal sendiri. | Lole | Lah, Sari juga bawa bekal? | Surprised. |
| | Sari buka kotak, senyum malu. | Sari | Iya. Kemarin gue pesan minum ekstra biar nama gue ikut masuk daftar. | Embarrassed laugh. |
| | Fikri menatap daftar lalu tarik satu kursi kosong. | Fikri | Waduh, gue bikin aturan sendiri. Padahal gue cuma pengen ada yang nemenin makan. | Self-aware. |
| | Lole taruh bekal, duduk setelah kursi berhenti. | Lole | Udah, Fik, kursi itu buat gue, ya. | Comfortable. |
| 01:34–01:50 | Three-shot; Fikri ubah judul daftar jadi MAKAN BARENG, daftar pembelian terpisah. | Fikri | Sip. Besok bebas bawa makanan sendiri. | Easy-going. |
| | Sari melirik sambal tanpa mengambilnya. | Sari | Eh, sambel lu wangi banget. Besok bawa lagi, ya? | Impressed, teasing. |
| | MCU Lole pura-pura curiga, tawa kolektif pendek, wide tiga makanan berbeda satu meja. | Lole | Lah, tadi gue pengen gabung. Kok menu gue sekarang masuk daftar? | Deadpan punchline. |

### Perhitungan durasi
184 kata pada ~122 wpm ≈90,5s VO +19,5s nonoverlap (keluarkan bekal, reaksi, cek harga, batalkan sebelum dikirim, perpindahan, buka bekal Sari, kursi, tawa). Total 110s (15+18+19+19+23+16), 3300f. Beat yang bersamaan dialog tidak dihitung ganda; timing final mengikuti audio. Batas 90–120s, ideal 105–115s. Bila meleset, rapatkan atau tambah pilihan/aksi bermakna; tidak filler, hold UI otomatis atau time-stretch.

## Brief A Gemini VO
Audit kar-voices.json, schema serta pipeline aktual. Script.json dialog persis, Lole id-id-assistant-1, audisi Fikri/Sari dengan voice berbeda; sebelum lock cek effective voice, jangan ganti canon. Fikri supel tidak sadar canda terasa menekan, Lole humor kering lalu mantap, Sari sedikit malu. Pengucapan harga natural; tidak baca overlay/menu. Tawa pendek karakter bila perlu terpisah; A/B pertukaran keputusan opsional. Laporkan durasi nyata, timing per kata, mouth envelopes, speaker, timing.json dan path audio; total 90–120s ideal 105–115 termasuk aksi nonoverlap. Audisi Eric sebelum lock; MP3 git-ignored perlu checkout sama/transfer. Stop setelah audio, tidak visual/render/publish.

## Brief B Codex visual
Setelah VO approved, audit checkout dan export. Varian kantor dan area istirahat baru (bukan kantor lama diberi nama berbeda); reuse furniture/rig primitives/material/lighting kompatibel. Siluet kandidat unik, kontak tangan kotak, HP, tumbler, kursi; kamera motif muka+bekal, CU keputusan dan respons Fikri, three-shot payoff. Aksi properti kontinu; makanan tersedia setelah cut berlalunya waktu. Timeline dari audio locked, lipsync speaker dan reaksi pendengar, FloatingCaptions S1–S3 Fredoka outline active-word safe-zone. Insert harga/menu hanya selama perlu baca, data fiktif; SFX kontak tutup/geser kursi/ambience/notif/tawa original atau berhak setelah audit; musik tidak wajib. Lint, tsc, registrasi serta regresi legacy; QA preview mute dan bersuara, durasi 90–120s. STOP di Studio sebelum render final/publikasi.

## Acceptance QA
Hook 3–5s non-follower; Fikri bukan bos jahat, pembelian dibatalkan sebelum bayar; Sari bukan statistik perilaku pekerja. Area makan boleh membawa makanan sendiri. Harga 28.000+10.000=38.000 fiktif. Kontak prop/kursi/pose, ekspresi, subtitle dan actual duration diuji; tidak mengunci rumah/finansial/kebiasaan Lole permanen. Jangan publish sendiri.

## Packaging
Judul: Bawa Bekal, Dibilang Nggak Mau Gaul. Cover: BAWA BEKAL = NGGAK GAUL? Lole, kotak bekal, Fikri dengan HP; pusatkan crop persegi.  
Caption: Niatnya hemat makan siang, kok malah dikira nggak mau gabung? Wkwk. Kadang yang kita butuhin cuma teman makan, bukan harus pesan menu yang sama. #kokbisagini #duniaijal #ceritakantor #bawabekal  
Pin: Tim bawa bekal atau jajan bareng? 🍱  
Uji preview hook kotak dan muka vs two-shot; ukur skip 3s, AVD/durasi, shares/reach, komentar/konversi follower usia setara. Hipotesis konflik penerimaan sosial dapat dipahami non-follower; bukan bukti.

## Sumber
1. [detikFinance, 12 Agustus 2025 — Siasat Pegawai Kantoran Tekan Biaya Makan Siang](https://finance.detik.com/berita-ekonomi-bisnis/d-8057414/siasat-pegawai-kantoran-tekan-biaya-makan-siang-biar-tak-tembus-rp-100-ribu). Wawancara pekerja Jakarta memilih bekal untuk kendalikan biaya, bukan estimasi umum.
2. [Ayana Punya, 4 Juni 2024 — Suka Duka Ibu Bekerja yang Membawa Bekal Makan Siang](https://www.ayanapunya.com/2024/06/suka-duka-ibu-bekerja-bawa-bekal.html). Pengalaman pribadi mengenai bekal dan rasa sepi saat rekan makan di luar; komentar publik memperlihatkan ragam kebiasaan, bukan sampel representatif. Tidak mengadaptasi orang atau dialog.
3. [RRI, Mei 2026 — Menu Meal Prep Praktis untuk Bekal Kantor dalam Seminggu](https://rri.co.id/takengon/kuliner/2439334/menu-meal-prep-praktis-untuk-bekal-kantor-dalam-seminggu), konteks rutinitas bekal, tanpa klaim nutrisi/angka biaya untuk naskah.
Fakta: contoh pilihan konsumsi dan sosialisasi nyata. Hipotesis: tekanan sosial serupa lintas komunitas; opini: Lole cocok untuk humor canggung tanpa antagonis.
