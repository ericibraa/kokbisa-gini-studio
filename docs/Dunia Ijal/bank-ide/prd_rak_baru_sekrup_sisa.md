# PRD Dunia Ijal — Katanya 15 Menit, Kok Rak Dibongkar Dua Kali?

**Riset:** 1 Januari 2027 WIB. **Status:** Kandidat, belum dipilih/diproduksi/tayang.  
**Slug:** dunia-ijal-rak-baru-sekrup-sisa | **POV:** Ijal + Raka | **Target:** 110s / 3300f, 1080×1920 30fps.  
**Genre:** Komedi fisik pertemanan, satu video tuntas, tanpa narator.

**Skor 46/50:** relatability 10 (merasa bisa merakit benda rumah sendiri), originality 9 (perubahan status rak menjadi scoreboard kesalahan dan pertukaran peran), emotional impact 8 (teman berani mengakui butuh bantuan; Raka didengar), discussion potential 10 (tim baca petunjuk versus coba dulu), feasibility 9 (dua rig canon, teras, properti modular sederhana; kontak tangan dan status panel wajib diuji). Skor editorial, bukan prediksi views.

## Creative brief
- Januari setelah finale S4. Raka membantu Ijal sebagai teman, bukan karyawan bawahan atau tukang baru. Tidak mengubah status resign/pekerjaannya. Benda baru: rak sepatu rendah kecil di teras Ijal, hanya kandidat jika episode diproduksi.
- Hook f0–f120 (4 detik): kardus terbuka, gambar rak, Ijal percaya diri mengumumkan lima belas menit jadi. Raka pegang manual, Ijal justru mengesampingkannya. Tanpa logo dan tanpa intro.
- Keinginan: Ijal mau merapikan sandal di teras dengan cepat sebelum santai. Raka ingin ikut membantu; awalnya hanya diminta menyiapkan komponen.
- Eskalasi 1: rak sudah tampak berdiri tetapi lubang rak tengah menghadap salah; tidak bisa memasukkan panel. Eskalasi 2: sesudah bongkar pertama, Ijal menemukan dua papan yang terlihat mirip namun salah satu bukan sisi yang benar; Raka menemukan komponen yang masih tertinggal di kardus.
- Pilihan: Ijal mengakui kesalahan, menyerahkan booklet dan keputusan tempo kepada Raka, berhenti memaksakan asumsi. Dismantle kedua dibayar dengan match cut ke keadaan panel terpisah; kemudian benar-benar diperiksa bersama.
- Payoff: rak tuntas, sandal pertama masuk, Ijal sadar satu jam berlalu. Raka naik peran dari asisten jadi pembimbing, bukan sekadar bilang “kan”. Punchline “Baca petunjuk dulu, Pak Teknisi”. Komedi bukan ajakan merakit furnitur tanpa prosedur; benda/diagram fiktif, tidak memuat petunjuk keamanan atau langkah teknik nyata.

## Cast & properti
| Tokoh | Voice ID canon (cek ulang saat produksi) | Acting |
|---|---|---|
| Ijal | `voice_8mhh7inxn16e` | Kasual ungu, kacamata amber/jambul ? tetap. Percaya diri → denial lucu → mengaku salah tanpa menjadi bodoh → kembali santai. |
| Raka | `voice_e48gckywmef2` | Rig Raka casual canon. Awal ramah, dua kali mencoba membantu, tidak mempermalukan, puas ketika dipercaya. |

Existing diverifikasi dari [Neighborhood](../../../src/shared/three/sets/lane/Neighborhood.tsx) dan [Cast P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Cast.tsx): Neighborhood/CourtyardHouse, teras `lots.home`, IjalCharacter3D, RakaCharacter3D, season3Quality, blocking/reach/beat/ShotCamera, geometri patiokopi [Props P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Props.tsx). Pakai geometri meja saja, bukan timeline kopi episode lain, bila diperlukan. [Voice map](../../../src/episodes/kar-voices.json) diperiksa. Tidak perlu lokasi baru, crowd, keluarga, aplikasi atau model baru.

Baru wajib: kardus datar, booklet diagram fiktif generik, rak sepatu rendah dengan state komponen loose/keliru/dibongkar/selesai, panel tengah mudah terbaca, tray properti, alas kerja, satu pasang sandal ringan. Geometri prop sederhana clay, tidak perlu mereplikasi furnitur nyata atau hardware detail. Kesalahan 1: satu slot yang menghadap luar, kesalahan 2: panel top dikira panel sisi, sisi benar tersisa dalam kardus. Tiap panel dibedakan pola serat/warna stiker fiktif agar penonton tahu objek yang sama. Jangan meletakkan beban pada rak belum selesai, menumpuk benda di badan karakter, melangkahi rak, atau memperlihatkan cara memodifikasi struktur. Opsional: timer analog insert tanpa UI merek; fallback teks elapsed sesaat setelah match cut. Periksa space bebas di teras (jalur pagar, pot, meja canon tak terhalang), dua pemeran berdiri atau duduk bangku kecil tanpa clipping. Jangan otomatis mengubah teras P1/EP5 atau membangun interior.

## Naskah lengkap
Kolom Dialog saja untuk TTS. Timestamp editorial, frame range inklusif; frame akhir f3299.

| Adegan | Visual/kamera/aksi | Speaker | Dialog TTS | Acting |
|---|---|---|---|---|
| 00:00–00:20 · f0–599 | Hook f0: Ijal opens box, proudly shows generic picture of low shoe rack; Raka holds folded booklet. | Ijal | Rak sepatu baru. Lima belas menit jadi. Lu duduk aja, Rak. | Confident, grinning |
|  | Two-shot. Raka presents booklet. | Raka | Ini petunjuknya, Jal. Mau gua bacain? | Helpful |
|  | Ijal puts booklet next to box, takes two wooden-looking side panels. | Ijal | Gua tiap hari baca dokumen di kantor. Masa rak begini perlu belajar lagi? | Mock proud |
|  | Raka sets tray, Ijal arranges imaginary first layout; visible state change. | Raka | Ya udah. Gua yang nyiapin komponennya. | Dry, not annoyed |
| 00:20–00:41 · f600–1229 | First assembled shell already stable on mat, no footwear loaded; insert slots not aligned. | Ijal | Nah! Udah mirip gambar, kan? Tinggal rak yang tengah. | Eager |
|  | Raka compares booklet and outer slot, holds loose shelf above the gap without forcing. | Raka | Jal, yang gambar itu bolongannya ada di dalam. Punya lu di luar. | Hesitant but observant |
|  | Ijal walks around, reverse angle still clearly wrong. | Ijal | Masa sih? Coba lu liat dari sebelah sana. | Doubtful |
|  | Long enough reaction, places the loose shelf flat on mat. | Ijal | Oh. Dari sana juga salah. | Deflated, deadpan |
| 00:41–01:03 · f1230–1889 | Match cut completed disassembly, panels laid on mat. | Ijal | Kita ulang. Gampang, tadi cuma salah posisi. | Recovering confidence |
|  | Raka points again. | Raka | Yang itu bagian atas. Di kertas ada tandanya. | Gentle |
|  | Ijal compares mirrored panel surfaces, realizes he's made a different mistake; no actual fastening tutorial. | Ijal | Sebentar. Kok sekarang bagian sisinya sama dua-duanya? | Puzzled |
|  | Raka tips box and reveals the missing panel; Ijal sees the two lookalikes. | Raka | Tadi gua mau bilang. Yang kiri belum lu ambil dari kardus. | Dry |
|  | Ijal moves to opposite side, slides booklet to Raka. | Ijal | Oke. Ternyata gua nggak butuh asisten. Gua butuh pembimbing. | Self-deprecating |
| 01:03–01:28 · f1890–2639 | Two-shot with booklet open in Raka's hands, Ijal takes a breath. | Ijal | Rak, lu yang arahin. Gua ikut. Kalau gua sok tahu lagi, potong aja. | Sincere, sheepish |
|  | Raka sorts illustrative panels beside Ijal; cut passage of time, no hardware instructions. | Raka | Siap. Kita cocokin dulu semuanya sama gambar. Nggak usah diburu. | Calm |
|  | Ijal pauses rather than forcing a part; both inspect together. | Ijal | Nah, yang tadi salah udah bener. Gua tunggu lu cek dulu. | Careful |
|  | Raka nods. Match cut to final stable rack with all fictional parts in place. | Raka | Oke. Sekarang baru cocok. | Satisfied |
|  | Ijal places a light pair of slippers, Raka smiles. | Ijal | Wah, enak juga kerja nggak pake gengsi. | Relieved |
| 01:28–01:50 · f2640–3299 | Ijal looks at completed shelf, cardboard folded beside it. | Ijal | Akhirnya! Berapa menit totalnya, Rak? | Proud, relaxed |
|  | Raka gestures to untouched mug; clear passage of time implied by elapsed caption, not literally one hour video. | Raka | Dari tadi? Satu jam lebih. Pas lu mulai tadi kopi gua masih panas. | Dry |
|  | Ijal walks to patio table, reaches for thermos. | Ijal | Ya udah. Gua bikin kopi lagi. Nanti lu ajarin gua bikin meja, ya? | Cheerful |
|  | Raka taps booklet with finger, Ijal mock salute and both laugh. | Raka | Baca petunjuk dulu, Pak Teknisi. | Deadpan affectionate |

### Durasi
Total 193 kata berdasarkan pemisahan spasi; 80s ucapan (~145 wpm agregat), 30s aksi/jeda nonoverlap. Pembagian: 20 + 21 + 22 + 25 + 22 = 110s; 36/34/42/45/36 kata, masing-masing 15/15/16/17/17s ucapan + 5/6/6/8/5s aksi/jeda (sekitar 127–159 wpm tergantung adegan). Angka belum hasil TTS. Dua match cut antarstate merangkum waktu fiktif satu jam tanpa memanjangkan video; gunakan cue kecil “Beberapa saat kemudian” bila diperlukan. Aksi/jeda: buka dan sortir (5s), periksa arah slot dari dua sisi (6s), bongkar/temukan panel/mengaku (6s), periksa dan perlihatkan perpindahan komponen prop (8s), rak terisi dan reaksi/ketawa akhir (5s). Aksi sambil dialog tidak dihitung ulang. 90–120s wajib, 105–115 ideal; jika timing meleset, rapikan dialog repetitif atau berikan kesempatan Raka memeriksa bukti fisik, bukan stretch VO atau static hold.

## Brief A — Gemini VO
Baca PRD, `kar-voices.json`, schema TTS aktual, playbook. Gunakan speaker persis Ijal, Raka dan voice ID di atas, jangan recreate/replace canon atau diam-diam fallback model/key. Cek kepemilikan ID secara read-only jika perlu; jangan menyalin credential/log sensitif. Gunakan dialog persis sesuai kolom (tidak baca judul, caption, UI, arahan English). Ijal percaya diri singkat lalu denial playful, pengakuan tulus dan hangat; Raka observant, sedikit menahan tawa, bukan menyerang. Jeda alami pada temuan pertama dan pengakuan, jangan paksa lambat. Audisi dua versi pertukaran “Gua butuh pembimbing” dan respons berikutnya (cue Raka tetap hangat); Eric pilih sebelum lock. Catat effective voice/model/take, cache provenance jika diketahui, file audio lokal, script.json/timing.json, word timestamps dan envelope sesuai pipeline; scene timing harus menyisakan aksi/jeda final. Ukur 90–120s keseluruhan dengan jeda/aksi, ideal 105–115s. File MP3 mungkin gitignored, gunakan berkas take disetujui dan jangan rerun tanpa permintaan. QA playback HP, nama Rak adalah sapaan Raka dan “rak” benda, intonasi jelas. Ending tawa kecil boleh klip terpisah atau senyum alami, bukan canned laugh. Berhenti pada persetujuan VO; jangan implementasi visual/render/publish.

## Brief B — Codex visual
Hanya setelah Eric menyetujui VO. Baca checkout aktif, playbook V2.3, peta `lots.home`, rig/props P1 untuk continuity. Buat komposisi slug episode baru dan registrasi sesuai pola yang ada (ID usulan `DuniaIjal-Rak15Menit`, belum ada komposisi). Jangan menyentuh legacy/default/lighting global, faces, existing timeline. Lock VO; timeline final mengikuti timing aktual, mouth envelope per speaker; jangan hitung delay dua kali. Render hanya setelah persetujuan review Studio terpisah.

- Frame 0–4s: MCU kedua wajah + kardus/gambar rak; aksi tangan jelas; bukan close-up tangan saja. Tampilkan hook caption pendek “RAK JADI 15 MENIT?” di safe zone bila membantu.
- Per adegan motif visual berbeda: pengakuan awal two-shot, insert lubang di arah salah dan reverse yang membuktikannya, cut state bongkar (panel tidak teleport dalam shot kontinu), insert kardus berisi satu panel yang benar, Raka memimpin lewat OTS booklet, punchline wide keduanya dengan rak dan sandal terpasang.
- Arah kamera dan axis konsisten; Raka pegang booklet, Ijal pegang panel. Kontak grip, properti actor-local vs world transform, kaki/pose, penempatan panel, shelf status lintas cut scrub frame-by-frame. Frame-driven cue/state, bukan efek physics acak. Satu sumber setiap panel; jangan render duplikat. Komponen ketiga jelas bukan panel sisi kembar; posisi set final sesuai gambar awal fiktif.
- Match cut tahap kerja tak menampilkan tata cara perakitan nyata. Dua bongkar terlihat dari state berubah, gunakan tangan meletakkan bagian di alas; tidak memuat obeng tajam, tindakan paksa, rangka jatuh atau shortcut berbahaya. Tidak ada beban sampai stabil; akhir hanya sandal ringan. Material matte clay, wajah terang alami, shadow tidak berlapis seperti bug P1; uji profil opt-in V2.2 bila dipakai.
- Foley original/berhak: lipatan karton, papan ringan diletakkan, kertas dibuka, langkah sesuai kontak, ambience tetangga lembut, tawa/napas sinkron. Musik tidak wajib; bila dipakai gunakan musik orisinal/berizin. Mix VO tetap jelas, subtitle Fredoka outline active word, safe area UI IG/TT, tidak selalu zoom.
- QA Studio 9:16 mute dan audio; lint, tsc, registry legacy dan determinisme seek bila sesuai. Periksa recover dari dua salah posisi, grounding, clipping, muka dan aksi tangan. Stop setelah review preview; tidak render final atau publikasi. Catat status approvable, durasi/komposisi dan berkas take.

## QA editorial & visual
- [ ] Penonton baru mengerti janji 15 menit dan salah posisi panel dalam shot, tanpa S4 recap.
- [ ] Dua komplikasi berbeda (arah slot vs salah pilih benda), Raka punya kontribusi nyata, Ijal tidak jadi tokoh selalu benar. Kedua tokoh tidak ejek berlebihan; punchline akrab, bukan ceramah.
- [ ] Diagram fiktif konsisten dengan bentuk rak jadi; tidak menggunakan merek, manual/alat nyata atau tips teknis yang tidak diverifikasi. Panel tetap di alas saat salah, dua pembongkaran tersirat jelas, akhir rak stabil dengan sandal ringan.
- [ ] Tidak ada dua booklet/panel teleport atau grip patah, pacing alami, durasi aktual 90–120s, final 105–115s bila memungkinkan. Semua shot jelas dalam tampilan kotak/portrait.
- [ ] Cek audio asli dan mouth envelope, kontras wajah karakter, clip preview/mix dan QA existing. Tidak publish sendiri.

## Packaging
Judul: Katanya 15 Menit, Kok Rak Dibongkar Dua Kali?  
Cover: **KATANYA 15 MENIT?** wajah Ijal bengong memegang panel, Raka menunjuk booklet, rak belum jadi dalam area tengah grid crop (jangan isi teks terlalu bawah).  
Caption: Niatnya pasang rak sebentar. Ternyata yang paling susah bukan raknya, tapi ngaku kalau kita salah baca. 😂 #kokbisagini #duniaijal #ceritaijal #ceritaseharihari  
Pin: Tim baca petunjuk dulu atau tim “coba aja dulu”? 😂  
Hipotesis: physical comedy mudah dimengerti tanpa audio, konflik ringan meningkatkan share/tag teman; payoff Raka memimpin memperkaya hubungan. Bandingkan 3s skip, retention setelah salah kedua, completion, share/reach, komentar pengalaman usia 24h/72h/7d antarplatform sesuai ketersediaan. Tidak mengklaim kausal.

## Sumber & alasan
1. [IKEA Indonesia — Petunjuk perakitan](https://www.ikea.co.id/in/layanan-pelanggan/tentang-produk/petunjuk-perakitan) (akses 1 Januari 2027, halaman tanpa tanggal artikel yang jelas). Fakta: layanan menyediakan cara mencari manual PDF produk; ini sinyal bahwa perakitan perabot mandiri membutuhkan instruksi yang tepat. Tidak menyalin manual, desain atau menyebut merek di cerita.
2. [IKEA Indonesia — Layanan Pemasangan](https://www.ikea.co.id/in/layanan-pelanggan/perakitan) (akses 1 Januari 2027, halaman komersial). Menunjukkan adanya alternatif bantuan perakitan; bukan bukti bahwa mayoritas pembeli mengalami kesulitan atau berapa lama merakit.
Hipotesis editorial: pembalikan peran antara dua teman ketika orang percaya diri gagal pada tugas biasa dapat lucu dan relatable; tidak ada klaim tren/prevalensi, seluruh kejadian adalah fiksi. Tidak ada bukti akses komentar brand terbaru dari riset khusus konsep ini. Konflik berbeda dari draft HP Baru Bapak (kemandirian teknologi) atau Empat File FINAL (komunikasi dokumen kerja), karena kegagalan terbaca pada objek yang dirakit dan payoff berupa kerja bersama/objek tuntas.
