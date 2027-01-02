# Beli Teh Lima Ribu, Kok Duitnya Utuh Lagi?

**Dunia Ijal · Bank Ide Harian — 2 Januari 2027 (WIB)**  
**Slug:** `dunia-ijal-kembalian-lebih-balik-warung` · **Status:** Kandidat (belum dipilih, bukan canon baru, belum VO/visual/tayang)  
**POV:** Niko (usulan warga baru) + Ijal; Bu Narti (usulan nama pemilik Warung Pagi). **Genre:** komedi keseharian, hangat, uang dan lingkungan.  
**Durasi estimasi:** **110 detik / 3.300 frame @30fps** (1080×1920); satu cerita utuh, bukan mini-arc. Durasi aktual menunggu TTS dan review.

## Premis, konteks dan pembeda

Niko buru-buru beli teh senilai Rp5.000 sebelum urusan di ujung gang. Ia bayar **dua lembar Rp5.000**, tetapi karena dua lembar kembalian menempel, tanpa disadari pemilik warung mengembalikan Rp10.000 sekaligus. Niko baru sadar saat sudah berjalan. Mau lanjut agar tidak telat atau balik dan menghadapi rasa canggung dikira menagih uang lebih? Ijal menemani. Niko mengembalikan satu lembar; lembar itu langsung berpindah ke pembeli berikutnya, Ijal, sebagai kembalian yang benar. Payoff terakhir: Niko terlalu fokus mengurus uang sampai lupa mengambil teh yang tadi ia letakkan di konter. Owner memanggilnya balik; Niko kira uangnya salah lagi, ternyata tehnya. Bukan cerita dapat hadiah karena berbuat baik, ceramah moral, patungan, jastip, atau antrean. Konflik datang dari human error, tekanan waktu, rasa canggung dan benda nyata; penonton melihat uang benar-benar berpindah dan masalah selesai.

**Canon:** Ijal tetap hangat dan tidak menghakimi. Lingkungan Warung Pagi sudah tersedia. Niko dan nama/karakter Bu Narti masih kandidat, tidak mengubah hubungan, pekerjaan, keluarga atau status canon. Niko dapat menjadi warga baru di cerita ini tanpa menetapkan rumah atau relasi permanen. Bu Narti adalah nama kerja kandidat pemilik, bukan otomatis canon; jangan gunakan voice kandidat sebagai canon. Sari/Mira tidak digunakan karena status desain/voice masih menunggu keputusan. Tidak menyatakan peristiwa nyata dari akun atau pengalaman spesifik seseorang.

### Skor editorial

| Faktor | /10 | Alasan |
|---|---:|---|
| Relatability | 10 | Salah hitung/nota uang menempel dan telat adalah pemicu yang dapat dipahami audiens lintas profesi tanpa konteks season. |
| Originality | 9 | Prop uang menjadi motif yang berpindah; callback teh tertinggal, bukan moral satu arah atau mengulang konflik uang patungan. |
| Emotional impact | 8 | Ketegangan kecil dari takut dianggap menagih, kemudian kontak manusia hangat dan humor diri. |
| Discussion potential | 9 | Pengalaman menerima kembalian keliru dan bagaimana memulai percakapan tanpa menghakimi pihak lain. |
| Production feasibility | 8 | Lokasi/teh/uang ada, tetapi perlu Niko dengan rig unik dan voice yang belum ada, serta handoff berulang dan hitung lembar tepat. |
| **Total** | **44/50** | Opini editorial, bukan prediksi views. |

**Alasan pemilihan:** di luar kantor dan berbeda dari patungan (29 Des), jastip (31 Des), titip antrean (30 Des), domino/warung tutup (1 Jan). Bisa jadi pilihan komedi setelah drama/horor, bukan dua episode serupa beruntun.

## Cast dan VO (audit repo 2 Jan)

| Speaker | Desain/arah | Voice |
|---|---|---|
| Niko (kandidat) | Warga dewasa baru, ramah agak kikuk, buru-buru tapi bukan penipu. Siluet dan warna mandiri, usulan rambut pendek acak natural, kaos netral + overshirt terracotta, tas kain kecil, tidak menyerupai Ijal/Raka/Dimas. | **Belum ditetapkan**; audisi 2 opsi suara laki-laki Indonesia dewasa, tempo agak cepat saat buru-buru, tetap jelas, berbeda dari Ijal dan Raka. Jangan mengarang voice ID atau menetapkan canon tanpa persetujuan. |
| Ijal | Canon, hangat-humoris, kacamata amber, jambul, sweater ungu. Premium V2.5. | `voice_8mhh7inxn16e` terverifikasi di `src/episodes/kar-voices.json`; cek ulang checkout/voice config efektif saat produksi. |
| Bu Narti (kandidat owner) | Pemilik terlihat sepanjang transaksi, cekatan sedang melayani, tidak digambarkan ceroboh terus-menerus; rasa heran lalu tertawa kecil. Reuse rig/profil jika sudah disetujui kemudian, jika belum lakukan review desain kandidat. | **Belum ditetapkan**; audisi perempuan Indonesia dewasa/lebih matang, hangat natural, bukan voice Bu Sinta/Lole yang diganti nama. |
| Warga latar | Satu ekstra non-speaking yang lewat saat transaksi pertama, tidak terlibat plot. | Tidak ada dialog. |

**Narator:** tidak dipakai; seluruh informasi lewat penonton melihat transaksi, dialog, dan aksi. Tidak ada suara notifikasi sebagai dialog tambahan.

## Aset dan continuity

| Status | Aset/tugas |
|---|---|
| Existing, terverifikasi | `Neighborhood` dan area gang/warung `lots.shop`; Warung Pagi + `ServiceBay.tsx`, `Tea flavor="TEH"`, `Banknote()` dengan nominal fiktif **Rp5.000**; `WarungActivity` / `trade.ts` sebagai referensi kontak pembayaran; `StreetLife`, `ResidentActivity`, `ShotCamera`, `MiniatureLens`; `IjalCharacter3D` + `productionCast("premium").ijal`; `FloatingCaptions`; rig visual `Shopkeeper` existing (bukan langsung voice canon). |
| Baru wajib | Rig Niko berwajah/siluet/ekspresi unik berbasis primitive/mesh Premium yang sudah teruji, bukan recolor atau new primitive yang menurunkan kualitas. Voice kandidat Niko dan owner; extend/adapt owner yang sudah terlihat agar dapat lip-sync dan gestur bila kontrol saat ini belum mendukung. Pose baru handoff *dua lembar* dan fan/open satu lembar di palm, uang ber-ID properti, tas/saku generik dan price card fisik "TEH Rp5.000". Dua prop botol teh yang berbeda. |
| Opsional/fallback | Map kecil kertas/tas/HP untuk memberi cue waktu, tanpa notifikasi yang dibaca. Jika HP mengganggu prop, gunakan jam tangan/gestur mendesak dan dialog saja. Jika mengembangkan rig warga/owner terlalu lama, batasi staging ke two-shot/insert berbasis rig ekspresif yang telah di-review; jangan ganti nama/wajah cast canon atau membuat owner voice-only. Jika satu extra sulit, cukup kegiatan latar lewat sepeda yang sudah tersedia. Lokasi fotokopi/janji tidak perlu dibangun/ditampilkan. |

**Kontinuitas nominal (wajib lulus QA):**

- Niko membawa dua lembar A+B, masing-masing Rp5.000; bayar A+B (Rp10.000) untuk botol Niko T1 Rp5.000; kembalian yang benar satu lembar Rp5.000.
- Owner memberi dua lembar C+D, masing-masing Rp5.000, nempel → total Rp10.000, kelebihan **Rp5.000**, bukan cashback sungguhan. C bertanda lipatan kecil sudut; D tetap di saku Niko.
- Niko mengembalikan C; owner menerima C. Setelah itu Ijal memesan T2, bayar dua lembar E+F yang berbeda dari C/D (Rp10.000), menerima C kembali sebagai Rp5.000. Owner menerima bersih Rp10.000 untuk kedua botol, Niko dan Ijal masing-masing membayar bersih Rp5.000. Tidak ada diskon/hadiah tambahan.
- Kuncinya bukan identitas seri uang sungguhan: hanya uang dunia fiktif nominal terbaca dengan lipatan C mudah dikenali visual. Jangan mereproduksi detail uang asli; gunakan art repo yang original. Clip uang ke satu pemilik/grip/world-space target pada tiap waktu; tidak menduplikasi entity saat cut.
- T1 sepanjang scene 1–5 di tangan kiri Niko sampai ia menaruhnya pada konter ketika kembali; T2 diberikan dan dipegang Ijal. T1 tetap di konter sampai payoff akhir; Niko baru mengambilnya dan adegan berakhir. Tiap botol satu prop tunggal, identitas warna cap boleh sedikit berbeda.
- Warung dibuka pagi, arah keluar lewat akses gang yang aman di depan warung, kembali melalui titik yang sama. Latar warga tetap bergerak wajar, jangan menembus aktor/selokan. Jam cerita kontinu, tidak flashback/holding UI. Satu `Neighborhood` world owner (ground, lighting, fog) untuk kontinuitas.

## Full naskah + timeline

**Perhitungan estimasi:** 179 kata dialog @ sekitar 135 kata/menit = 79,6 detik, 30,4 detik beat aksi/jeda nonoverlap. Semua range [start,end), frame inclusive ditulis s.d. akhir-1; 110 × 30 = 3.300 frame. Perkiraan blok VO berikut adalah anggaran, bukan timing TTS; suara dan aksi simultan tidak dihitung ulang. Setiap dialogue line harus masuk script terpisah untuk kontrol speaker, subtitle, timing. TTS aktual dapat menggeser beat setelah review agar tetap 105–115s ideal (wajib 90–120s), tanpa stretch/filler.

| Scene | Waktu / frame | Anggaran dialog + aksi/jeda terpisah | Fokus |
|---|---|---|---|
| S1 | 00–04s / 0–119 | 3,1 + 0,9 | Hook angka konkret |
| S2 | 04–16s / 120–479 | 6,2 + 5,8 | Handoff keliru |
| S3 | 16–31s / 480–929 | 12,4 + 2,6 | Realisasi setelah pergi |
| S4 | 31–46s / 930–1379 | 12,0 + 3,0 | Pilihan meski kikuk |
| S5 | 46–58s / 1380–1739 | 5,8 + 6,2 | Jalan balik, disangka kurang |
| S6 | 58–78s / 1740–2339 | 16,9 + 3,1 | Rekonsiliasi / contact |
| S7 | 78–94s / 2340–2819 | 12,0 + 4,0 | Uang yang sama berpindah |
| S8 | 94–110s / 2820–3299 | 11,1 + 4,9 | Callback botol |
| **Total** | **110s / 3.300f** | **79,5 + 30,5** | Catatan: selisih 0,1s dari pembulatan. |

### S1 · 00:00–00:04 — Harga, uang (hook di frame 0)

**Visual/action:** cold open, close-up tangan Niko meletakkan dua lembar bernilai Rp5.000 di konter tepat di sebelah botol dengan price card kecil baru "TEH Rp5.000". Tilt/pull cepat memperlihatkan wajah owner, bukan layar penuh. Uang terlihat dua lembar sejak frame awal. Kamera eye-level/insert 3/4, fokus di nominal. Cut reaksi Niko bergegas.

**Bu Narti** — (ramah, menjelaskan harga): “Teh lima ribu, Mas.”  
**Niko** — (cepat-sopan, menunjukkan uang): “Ini sepuluh, Bu.”

**SFX:** kertas uang menyentuh kayu, ambience burung/gang. Jeda 0,9s untuk kedua lembar terlihat jelas; jangan overlay chart atau playback flashback.

### S2 · 00:04–00:16 — Kembalian yang keliru

Medium two-shot dari akses warung. Owner memasukkan dua lembar pembayaran A+B ke tempat kas, mengambil tumpukan C+D yang menempel; mata beralih sebentar ke warga lewat yang mengangguk, bukan kelalaian buruk. Niko menoleh ke arah gang, mengecek waktu; mengambil T1 kiri dan lipatan C+D kanan lalu masukkan uang ke saku tanpa dihitung. Close-up grip handoff; penonton melihat dua pinggir kertas, Niko tidak melihat. SFX kertas bersentuhan, botol terangkat, langkah.

**Bu Narti** — (ringan, sibuk tetapi perhatian): “Kembaliannya lima ribu ya, Mas.”  
**Niko** — (buru-buru, tulus): “Iya, Bu. Makasih, saya udah ditunggu orang.”  
**Bu Narti** — (ceria, spontan): “Sip. Hati-hati!”

**Jeda/aksi nonoverlap 5,8s:** 1,5s tangan ambil dua lembar; 1,3s transfer uang/teh, 1s Niko saku; 2s wide mengarah ke jalur keluar. Boleh shot berjalan kontinu melayani durasi, jangan menahan gambar kosong.

### S3 · 00:16–00:31 — Baru sadar di jalan

Gunakan match cut langkah Niko dari warung ke gang yang sama beberapa meter lebih jauh. Ijal ada di sisi jalur pejalan, baru menoleh setelah Niko berhenti. Niko membuka saku kanan, dua lembar terpisah terlihat pada close-up sebelum reaksi wajah; botol T1 tetap kiri. Niko menghitung dua lembar dengan jari, kening naik lalu pandang kembali warung. Ijal melirik uang lalu teh, deadpan.

**Niko** — (bingung, hitung dari ingatan): “Jal, bentar. Gue tadi bawa dua lembar lima ribu. Gue kasih dua buat bayar, kan?”  
**Ijal** — (tanya singkat, alis naik): “Iya?”  
**Niko** — (akhirnya sadar, nunjuk masing-masing lembar): “Teh lima ribu. Kok duit gue masih dua lembar?”  
**Ijal** — (celetukan komedi, tidak menuduh): “Lho. Cashback seratus persen?”

2,6s aksi/jeda: kaki Niko stop 0,9s, close-up uang fan 0,8s dan reaksi Ijal/Niko 0,9s. Kata “cashback” gurauan, bukan promo bank.

### S4 · 00:31–00:46 — Memilih balik

Medium two-shot, Niko pandang arah yang harus dituju dan warung yang tadi dilewati; pertentangan waktu/rasa malu diperlihatkan lewat bahu dan mata. Ijal tetap santai, tidak berceramah atau mengambil alih. Niko mengambil satu lembar C yang sisi sudut terlipat, simpan D di saku, tarik napas; belok setelah keputusan.

**Niko** — (cepat, bimbang, volume rendah): “Ini pasti kembalian lebih. Gue udah ditunggu orang. Balik lagi, takut dikira mau nagih kurang.”  
**Ijal** — (gampang, praktis): “Bilang aja lebih. Gue sekalian beli teh.”  
**Niko** — (menghela napas, memutuskan sendiri): “Duh, bentar. Kepikiran terus gue.”

Aksi/jeda 3s: lirikan ke arah tujuan 0,7s, simpan D dan pegang C 1,5s, pivot tubuh membuka arah balik 0,8s. Choice ada pada Niko; tidak ada voice nasihat moral.

### S5 · 00:46–00:58 — Balik, salah paham pertama

Establish wide reverse dari gang, Niko berjalan kembali dengan Ijal mengiringi sedikit belakang dan berhenti di sisi yang tidak menutup kamera. Niko menaruh botol T1 di konter kosong (ditetapkan titik Z lokal), uang C masih kanan. Owner menoleh, ekspresi heran karena tersendat dari urusan merapikan stok. Awali percakapan canggung.

**Niko** — (sopan, ragu sedikit): “Bu! Saya yang tadi beli teh.”  
**Bu Narti** — (berusaha membantu, mengira ada keluhan): “Loh, Mas? Ada yang kurang?”  
**Niko** — (senyum gugup): “Sebaliknya, Bu.”

Aksi/jeda nonoverlap 6,2s: jalur jalan 3,8s dengan langkah tumpu benar (jangan slow motion), berhenti 0,7s, letak botol di konter dengan kontak 1,2s, reaksi hening 0,5s. SFX langkah, botol toc sebelum line owner. Owner terlihat, tidak voice-only.

### S6 · 00:58–01:18 — Membetulkan uang dengan sopan

Close-up Niko menunjukkan lembar C dan menjelaskan dua lembar nempel. D tetap di saku; tidak perlu muncul lagi kecuali satu insert kecil ketika penonton bingung. Owner menerima C dengan kedua mata mengikuti objek, halus menyadari lalu ekspresi lega. Rasa malu kedua pihak tidak jadi tuduhan. Kamera pindah dari close-up ke two-shot tanpa mengubah clock aksi.

**Niko** — (jelas, santai setelah mulai bicara): “Ini kembaliannya dua lembar lima ribu. Saya tadi bayar sepuluh. Yang satu saya balikin.”  
**Bu Narti** — (terkejut, melihat uang, lalu lega; jeda di antara frasa): “Loh? Sini Ibu lihat. Oh iya, tadi nempel! Ibu kira cuma selembar. Makasih ya, Mas.”  
**Niko** — (senyum kecil): “Sama-sama, Bu. Saya juga baru sadar pas udah jalan.”

Aksi/jeda nonoverlap 3,1s: perlihatkan transfer dan grip 1,5s, reaksi owner 0,9s, senyum balas 0,7s. Owner menaruh C di dekat baki, tetap accessible di frame S7. T1 tetap di konter. Tidak ada reward, tidak ada narasi “orang baik pasti dibalas”.

### S7 · 01:18–01:34 — Duit muter, barang tertinggal

Ijal maju ke sisi konter, Niko bergeser sedikit untuk memberi ruang, ia mulai memperhatikan arah tujuan. Ijal meletakkan E+F dua lembar fisik, owner mengambilnya dan memindahkan C yang tadi dikembalikan ke tangan kanan Ijal. Ambil T2 dengan tangan lain; T1 masih di konter. Owner menunjukkan satu lembar, tertawa kecil. Ijal membalik C, mengenali lipatan, menunjukkan ke Niko. Kamera insert lipatan pada line Ijal dan kembali two-shot.

**Ijal** — (biasa, ringan): “Bu, saya teh satu. Ini sepuluh.”  
**Bu Narti** — (membilang satu dengan playful): “Lima ribu, satu lembar. Nah, kali ini bener!”  
**Ijal** — (kaget lucu, memandangi C): “Lah, lipetannya sama persis. Ini uang yang tadi!”  
**Niko** — (deadpan, senyum tipis): “Muter gang, pindah tangan doang.”

Aksi/jeda nonoverlap 4s: pembayaran 1,1s, transfer C dan T2 1,8s, tatap dua tokoh 0,6s, Niko mulai melangkah 0,5s. Owner menerima tepat jumlah. Jaga konter tidak menutupi badan tokoh, handoff satu benda nyata.

### S8 · 01:34–01:50 — Callback, bukan ceramah

Niko berjalan keluar beberapa langkah bersama Ijal. Owner melihat T1 tertinggal, mengangkat satu tangan sambil memanggil. Niko reaktif memegang saku uang kanan, kaget. Cut reverse owner menunjuk botol, medium shot Niko berbalik langkah pendek. Niko mengambil T1, tersenyum malu; Ijal tertawa pendek. Kamera wide 3/4 keduanya berjalan menjauh dengan botol berbeda, Niko mengusap pelipis; cut end natural setelah joke.

**Bu Narti** — (memanggil, bukan marah): “Mas! Balik lagi!”  
**Niko** — (panik lucu singkat, mengecek saku): “Hah? Uangnya salah lagi, Bu?!”  
**Bu Narti** — (menahan tawa, menunjuk T1): “Tehnya masih di sini, Mas!”  
**Ijal** — (ketawa kecil, jahil hangat): “Lu jajan teh apa latihan jalan bolak-balik?”  
**Niko** — (pasrah lucu, mengambil T1): “Tehnya dingin, gue yang anget.”

Aksi/jeda nonoverlap 4,9s: Niko stop dan menoleh 0,8s, lihat botol owner 0,7s, penyesuaian jalur dan ambil 1,4s, jalan bersama 2s. Tidak perlu CTA suara atau kartu moral. Ending satu botol per orang, masing-masing Rp5.000 dibayar, masalah selesai.

## Visual/Audio direction dan acceptance

- Vertikal 1080×1920/30fps; clay matte, cahaya pagi lembut, palet original. Wide pembuka hanya cukup establish; harga terlihat pada insert; wajah, tatapan, mata, grip lebih penting daripada ruangan. Eksperimen kamera bebas selama blocking natural. Jangan cuma zoom in/out, hindari shot terhalang rak.
- `Neighborhood` gunakan satu world; `lots.shop` dan `anchor` aktual dari peta. Cek akses selokan, jangan crossing di titik tanpa pelat. Jalur Niko dan Ijal memiliki clearance antar aktor/konter/properti. Gunakan world-space footLock terbaru dan langkah terukur, jangan interpolasi root tanpa gait tumpu; referensi SW03-motion dan P1. Hentikan ekstra Ijal/owner default bila sudah ditampilkan eksplisit.
- Kas/konter existing `trade.ts`: counterTop = 0.816 pada lokal set ketika audit; verifikasi koordinat aktual, gunakan handoff custom episode. `WarungActivity` preset existing hanya contoh transaksi satu note+bottle, **bukan** sistem kembalian dua note yang tersedia. Extend minimal tanpa merusak default pilot/episode lama. Pastikan ownership prop deterministik ketika seek maju–mundur, tidak double render saat pindah pemilik.
- Lip-sync dari audio final: listener tertutup mulut sambil bereaksi, jangan kepala selalu menghadap kamera. Timing captions menggunakan `FloatingCaptions`, tidak menutupi mata/nominal/gerakan tangan. Tidak ada raw CTA atau overlay yang menggantikan ekspresi.
- SFX ambience gang, langkah sesuai heel/toe contact, kertas, botol menyentuh kayu, notifikasi satu bunyi generik tidak berlebihan. BGM original/berizin, ambient ringan yang sudah tersedia bila cocok; jangan meniru protected music. Hening sejenak pada pilihan dan twist, bukan string melodrama.

## Brief A — Gemini VO (siap ditempel bila Eric memilih)

```text
Produksi VO baru Dunia Ijal "Beli Teh Lima Ribu, Kok Duitnya Utuh Lagi?" hanya setelah Eric memilih PRD. Baca playbook, script naskah lengkap S1–S8 dan src/episodes/kar-voices.json aktual. Tidak pakai narator. Ijal pakai voice canon terverifikasi voice_8mhh7inxn16e, jangan ubah. Niko dan Bu Narti belum punya voice canon; audisi dua opsi voice dewasa Indonesia masing-masing dari pertukaran S3/S6 dengan kata sama, jaga siluet suara Niko cepat-kikuk dan owner hangat matang; jangan pakai voice tokoh utama lain untuk ganti nama. Minta review Eric sebelum ID kandidat dikunci. Tone natural conversational, gunakan niat dan emosi per baris pada naskah; Niko gugup tidak terdengar panik semua waktu, Ijal deadpan, owner heran lalu lega. Kecuali kata dialog, jangan membaca action/SFX/metadata. Verifikasi pelafalan Rp5.000 ("lima ribu"), Rp10.000 ("sepuluh ribu"), "cashback". Pertahankan jeda reaksi, natural laughs opsional, jangan stretch VO. Siapkan script.json/timing.json sesuai generator aktif repo dan VO file episode lokal, word alignment, active speaker/mouth envelopes, total actual audio/action/jeda dan timeline (estimasi 110s ideal 105–115s, wajib 90–120s). Jika kurang/panjang review beat bermakna, bukan filler; jangan regenerate take yang sudah lock. Jangan visual, render final/publish. Laporkan take/voice efektif, timing aktual, QA dan blocker ringkas, tanpa kredensial.
```

## Brief B — Visual Codex (setelah VO disetujui)

```text
Implement kandidat Dunia Ijal "Beli Teh Lima Ribu, Kok Duitnya Utuh Lagi?" setelah VO lock dan pilihan Eric. Baca PRD, docs/Dunia Ijal/studio/PRODUCTION_PLAYBOOK.md, PRODUCTION_BRIEF.md, Warung Pagi, V2.5 Premium, V2.6 dan SW03-motion; audit git status/head, Root registry dan kontrol rig aktual. Pertahankan locked audio/script/timing, jangan regenerate. Gunakan Neighborhood/Warung Pagi existing, Ijal Premium, Niko dan Bu Narti desain/voice kandidat yang sudah direview, owner visible. Jika Niko belum ada, investment asset unique reusable rig dengan eye/eyelid/hand/footLock berbasis Premium; referensi shared mesh, bukan recolor cast canon. Cek scope owner lip-sync. Dua note fiktif Rp5k direct handoff; state prop A+B/C+D/E+F dan botol T1/T2 sesuai PRD, marker lipatan C, satu owner/entity per cue, contact real saat jari memegang, seek-safe. Jangan merombak shared defaults atau menjadikan relasi/canon baru. Timeline dari audio aktual, shot angle dan acting bebas selama hook price/handoff, keputusan balik, reveal dan ending botol terlihat jelas; jaga 105–115s ideal (wajib 90–120), no filler. Gunakan camera wide, insert nominal, medium two-shot, reaction close-up, footsteps sesuai langkah. Audit lint/TS, numerik dan visual foot-contact, collision dan grip, overlay safe zone, decode/audio. Beri comp ID Studio, still/range f0–119, 120–479, 1740–2339, 2340–2819, 2820–3299 untuk review, sesuaikan frame bila timing aktual berbeda. Berhenti di preview; full render hanya atas approval Eric. Kalau diminta commit & push, hanya file relevan, jangan out/cache/.env/audio. Balas ringkas: commit, composition ID, QA, blocker.
```

## QA checklist

- [ ] Konsep mandiri satu cerita, tidak pakai flashback/hasil-akhir sebagai hook. Harga dan dua lembar bayar terbaca dalam 3–5s sejak f0, penonton dapat mengikuti transaksi tanpa narator.
- [ ] Seluruh dialog/audio aktual dihitung dengan aksi/jeda nonoverlap, total target masuk range 90–120s; tidak filler. Estimasi 110s / 3300f bukan hasil TTS.
- [ ] Canon wajah/voice Ijal konsisten. Niko dan owner nama/profil/voice kandidat sudah disetujui sebelum produksi. Tidak menyebut pekerjaan/relasi Sari/Mira atau tokoh lain yang belum dikunci.
- [ ] Tag prop/ownership A+B/C+D/E+F, T1/T2 tepat; arithmetic 10–5=5, kelebihan 5, dikembalikan 5; C ditangan owner lalu Ijal, D tetap di saku Niko, kas bersih 10. Tidak teleport/double prop/diskon/hadiah.
- [ ] Full-body jalan, footLock world-space, langkah/stop/pivot dan clearance di jalur; prop contact frame sebelum/pada/sesudah transfer, uang tidak menembus jari, tangan tidak nabrak konter, botol tidak hilang saat cut. Periksa seek di momen C menempel/terpisah dan dua botol di konter.
- [ ] Periksa subtitle/lipsync, natural pause, VO+ambience/SFX/volume dan focus pada ponsel; uji sample caption tanpa menutupi nominal. Semua 8 scene readable.
- [ ] Studio preview review owner, lint/TS dan screenshot regressions komposisi lama; hindari render final penuh sampai disetujui, ekspor Turbo + Headless Shell dengan fallback safe bila masalah. Master dipilih sebelum penjadwalan.

## Packaging & distribusi (draft, tidak dijadwalkan)

- **Judul/video:** “Beli Teh Lima Ribu, Kok Duitnya Utuh Lagi?”
- **Thumbnail:** Niko ekspresi heran memegang dua lembar Rp5.000, owner terlihat di belakang, botol teh di bawah frame. Teks dua baris **BELI 5 RIBU** / **KEMBALI 10?!**; nominal tidak menumpuk dengan tangan, cek crop 1:1/4:5. Jangan spoil ending botol tertinggal.
- **Caption IG/FB/TT:** “Tehnya udah di tangan, uangnya kok masih sama? 😭 Pernah kelebihan kembalian terus baru sadar pas udah jalan? Gimana cara lu balikinnya?”
- **YT Shorts:** “Beli Teh Rp5.000, Kok Kembaliannya Rp10.000? | Dunia Ijal”
- **Pin comment draft:** “Pernah baru sadar kembalian salah pas udah jauh? Lu waktu itu balik atau gimana?”
- **Eksperimen:** baseline opening angka konkret 0–4 detik dengan physical cash insert + reaksi. Jika dirilis, ukur skip/retention 3–5s jika tersedia, AVD, share/1k views, komentar relevan per 1k dan post age ~24h, 72h, 7d; bandingkan dengan satu komedi keseharian setara durasi pada usia publikasi sama. Hipotesis: visual uang jelas + payoff botol membuat non-follower mengerti dan memicu cerita pengalaman. Jangan interpretasi sebagai sebab pasti dan jangan reupload simultan untuk A/B tanpa izin. Komentar hanya dibaca jika tersedia, lindungi identitas dan jangan menulis jawaban sendiri.

## Sumber konteks dan keterbatasan

Dibaca 2 Januari 2027. Ini **original fiksi**, bukan adaptasi berita/curhat; referensi hanya verifikasi konteks uang tunai dan pecahan, bukan klaim kejadian salah kembalian umum atau statistik audiens.

1. [BI dan Pemerintah Meluncurkan Uang Rupiah Kertas TE 2022](https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2421922.aspx), Bank Indonesia, **18 Agustus 2022**. Mengonfirmasi Rp5.000 merupakan salah satu pecahan rupiah kertas TE 2022; konteks nominal.
2. [Gambar Uang — Rp5.000 TE 2022](https://www.bi.go.id/id/rupiah/gambar-uang/Detail-Uang.aspx?Bahan=Kertas&ID=5), Bank Indonesia, tanggal penerbitan pecahan **17 Agustus 2022**. Mengonfirmasi pecahan dan konteks fisik uang; art production tetap memakai uang Dunia Ijal fiktif original, bukan menyalin desain pahlawan/uang asli.
3. [Uang: Pengertian, Penciptaan dan Peranannya dalam Perekonomian (hlm. tercetak 10–11)](https://www.bi.go.id/id/edukasi/Documents/1.%20Uang.pdf#page=18), Solikin & Suseno, PPSK Bank Indonesia, **Desember 2002** (dokumen edukasi historis; bukan data perilaku 2027). Konteks uang kertas/logam dalam transaksi harian nilai kecil.
4. [Indeks Dunia Ijal](https://github.com/ericibraa/kokbisa-gini-studio/blob/main/docs/Dunia%20Ijal/README.md) dan [Production Playbook](https://github.com/ericibraa/kokbisa-gini-studio/blob/main/docs/Dunia%20Ijal/studio/PRODUCTION_PLAYBOOK.md), audit deduplikasi/feasibility. [ServiceBay](https://github.com/ericibraa/kokbisa-gini-studio/blob/main/src/shared/three/sets/lane/ServiceBay.tsx) dan [voice config](https://github.com/ericibraa/kokbisa-gini-studio/blob/main/src/episodes/kar-voices.json), audit nominal prop dan voice canon. Aset dan kandidat bisa berubah; cek HEAD sebelum implementasi.

Akses isi komentar akun terbaru tidak diverifikasi; tidak mengarang komentar, angka prevalensi, maupun trend viral. Nama/kejadian/nominal hanya perangkat fiksi. Kandidat belum diproduksi atau mendapat jadwal.
