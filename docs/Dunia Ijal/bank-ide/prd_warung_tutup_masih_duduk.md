# PRD Dunia Ijal — Warung Udah Tutup, Kok Masih Pada Duduk?

**Riset:** 1 Januari 2027 WIB · **Status:** Kandidat fiksi, belum dipilih, diproduksi, atau dijadwalkan.  
**Slug:** dunia-ijal-warung-tutup-masih-duduk · **POV:** pemilik Warung Pagi (Bu Narti, nama kandidat) · **Format:** Standalone, komedi sosial hangat.  
**Durasi editorial:** 109 detik / 3.270 frame, 1080×1920, 30fps; bukan timing TTS. Tanpa narator: bunyi gaple dan aksi cukup memperjelas pergantian beat.

**Skor editorial 45/50:** Relatability 9 (warung dan waktu pribadi yang terus tertunda); originality 9 (penjual punya keinginan sendiri, bukan sekadar pemberi barang untuk Ijal); emotional impact 9 (pilihan kecil yang punya harga nyata); discussion potential 10 (siapa yang paling jarang menikmati tempat nongkrongnya sendiri?); production feasibility 8 (set dan rupa pemilik tersedia, acting penjual dan prop domino perlu investasi). Skor opini editorial, bukan prediksi views.

## Creative brief
- Waktu: satu sore libur fleksibel di kampung setelah finale S4, tidak menetapkan keadaan kerja tokoh baru. Ijal dan Mas Dimas hanya pelanggan/teman main; Bu Narti yang memiliki masalah, kecerdikan dan pilihan. Lole/Raka tidak perlu hadir.
- Hook 0–3 detik: close-up batu domino beradu di meja, pemilik warung memegang tali papan BUKA/TUTUP sambil berseru ingin kebagian kursi. Teks cover-hook jika perlu: “PUNYA WARUNG, NGGAK PERNAH IKUT NONGKRONG?” Hubungan meja/warung dan kursi kosong jelas sejak awal.
- Konflik: ingin ikut main gaple walau masih melayani; dua percobaan duduk gagal, pertama bahkan belum keluar counter, kedua baru hampir meletakkan batu. Warga tidak antagonis, Ibu memang memilih melayani.
- Pilihan & harga: setelah menyelesaikan dua transaksi, Ibu benar-benar membalik papan TUTUP dan menolak tambahan satu pesanan wafer. Tidak ada pembelian yang secara ajaib dibayar, Ibu rela kehilangan kesempatan transaksi malam itu. Jangan dramatisasi keuntungan atau klaim ekonomi.
- Twist: bukan Ibu yang perlu diajari main. Dari counter, selama melayani, ia mengamati permainan dan sudah tahu pola lawan. Ia menang satu ronde. Final image: papan TUTUP, meja riuh, gelas Ibu belum disentuh. Tawa datang dari kecerdasan Ibu, bukan mengejek usia atau pedagang.
- Deduplikasi: berbeda dari Beli Banyak (keputusan pembeli), Titip Antrean (kesalahan Raka), Patungan (fair bill) dan Ramai Pas Makan (tanggung jawab beresin). Ending bukan orang lain berubah setelah diberi ceramah; Ibu mengambil keputusan sendiri, tetap menanggung biaya kesempatan penjualan.
- Bukan Curhat Anonim, tidak memakai kisah atau karakter orang nyata, tidak menyepakati canon baru sebelum Eric memilih.

## Cast, lokasi & aset
| Tokoh | Canon/voice | Acting dan desain |
|---|---|---|
| Bu Narti | Kandidat nama untuk pemilik Warung Pagi yang terlihat di rig `Shopkeeper.tsx`; tidak ada voice ID di kar-voices.json. Audisi dan approval wajib, jangan mengarang ID. | Pertahankan rupa rig: rambut gelap beruban dengan pita merah muda, anting emas, celemek teal di atas pakaian merah muda, bentuk/warna wajah. Bicara praktis, jenaka, tegas tanpa galak. Tidak reinkarnasi Bu Sinta. |
| Ijal | `voice_8mhh7inxn16e` | Casual ungu, jambul ?, kacamata amber. Santai dan tidak menjadi penyelamat. |
| Mas Dimas | `voice_n7za1a7s4hqu` | Di luar kantor, pakaian kasual sesuai rig canon; teman main yang salah membaca strategi Ibu. |
| Rini | Warga pembeli kandidat, tidak ada ID canon. | Kandidat perempuan dewasa, rambut ikat rendah, atasan biru muda, tote kain kecil; bicara ringan, bukan pembuat masalah. Audisi suara berbeda dari Lole, Sinta dan Narti. |

**Existing terverifikasi kode main:** `src/shared/three/sets/lane/Frontages.tsx` (`CornerShop` signage “WARUNG PAGI”; prop `open` menukar geometri ServiceBay dengan shell fasad, bukan gerak shutter); `Warung.tsx` (`WarungActivity`, `lots.shop.origin`, Grip dan `Buyer` Ijal terpasang untuk transaksi); `Shopkeeper.tsx` (pose statis/gesture transaksi, kaki selalu berdiri, Face dengan blink/senyum, belum rig bebas berjalan/duduk/lip-sync); `ServiceBay.tsx` (`Banknote`, `Tea`); IjalCharacter3D, neighborhood/Clay primitive dan kamera modular sesuai playbook. Jangan mount WarungActivity di latar bersama owner/buyer versi episode jika akan menggandakan Ibu/Ijal. Fungsi shop origin tetap jadi acuan ruang dan counter; audit actual exported interfaces.

**Baru wajib:** adaptasi acting owner (walk/turn/kontak tangan, duduk, viseme), reusable prop domino 28 batu/versi visual permainan fiktif, papan reversible BUKA/TUTUP (bukan toggle `open`), meja kecil dan 3 bangku yang stabil, biskuit dan wafer kemasan generik tanpa brand, Rini rig bicara serta uang fiktif yang terlihat seperti alat bayar tanpa menerbitkan replika uang sungguhan. Reuse pola properti teatrikal dan transaksi setelah audit, bukan klaim semua sudah tersedia. **Opsional:** pencahayaan senja V2.2, relief, foreground blur setelah QA; warga lintas gang yang tidak menutup blocking utama. **Fallback:** static medium shot counter dan meja berdekatan; match cut kaki keluar counter ke meja, minimal jalur berjalan, tetap satu owner dan kursi terisi nyata. Jika adaptasi rig belum layak, tandai blocker; jangan mengganti pemilik dengan Ijal recolor atau hanya suara.

## Naskah lengkap / scene timeline
Timestamp editorial; hanya kolom dialog dibaca TTS. Aksi yang berlangsung bersama dialog tidak dihitung ulang. Seluruh adegan berada pada sore yang sama; main gaple adalah rekreasi tanpa uang taruhan.

### 00:00–00:11 · 11s · f0–329
Frame 0: insert dua batu gaple beradu, tangan Bu Narti di tali papan BUKA/TUTUP, tatapan mengikuti meja; cut two-shot counter → meja samping, kursi ketiga kosong. Bukan flashback.

| Speaker | Dialog TTS | Acting |
|---|---|---|
| Bu Narti | Jal, sisain satu kursi. Ibu mau main, bukan jualan terus. | playful but sincere |
| Ijal | Wah, siap. Bu, kita tunggu, ya? | friendly |

### 00:11–00:34 · 23s · f330–1019
Warga Rini datang dari gang, terlihat fisik. Bu Narti menahan papan pada posisi BUKA, ambil botol teh dan serahkan, terima uang fiktif. Di meja Dimas dan Ijal mulai giliran tanpa Ibu; mata Ibu ikut gerak batu gaple. Cut insert tumbuk batu, Rini pergi membawa belanja.

| Speaker | Dialog TTS | Acting |
|---|---|---|
| Rini | Bu, beli teh botol satu. Masih buka, kan? | casual |
| Bu Narti | Iya, sebentar. Lima ribu, ya. Lagi mau tutup sebenarnya. | businesslike, hopeful |
| Rini | Ini uang pas, Bu. Makasih! | warm |
| Mas Dimas | Jal, kita pemanasan dulu. Nanti Ibu masuk putaran berikutnya. | easy |
| Bu Narti | Eh, jangan habisin batu yang enak dulu. Ibu mau kebagian menang. | mock warning |

### 00:34–00:55 · 21s · f1020–1649
Ibu berjalan keluar sisi counter, menarik bangku jadi dekat meja. Setengah duduk, tangan menyentuh batu; Rini balik membawa botol yang sama dan meminta biskuit. Ibu berdiri lagi; bangku berderit. Ijal membiarkan batu tetap di meja. Transaksi kedua terlihat.

| Speaker | Dialog TTS | Acting |
|---|---|---|
| Bu Narti | Nah! Sekarang Ibu ikut. Dimas, jangan lihat batu Ibu. | cheerful |
| Mas Dimas | Baru juga duduk, Bu. Saya belum ngapa-ngapain. | amused |
| Rini | Bu, maaf balik lagi. Biskuit yang di toples itu masih ada? | slightly apologetic |
| Bu Narti | Ada. Ya ampun, baru juga panas kursinya. | laughing at circumstances |
| Ijal | Batunya nggak ke mana-mana, Bu. | quietly teasing |

### 00:55–01:21 · 26s · f1650–2429
Setelah pembayaran kedua Rini berjalan pulang. Bu Narti menghitung dua transaksi, melihat meja, melihat jam kecil, ambil keputusan: balik papan fisik TUTUP. Rini muncul lagi di sisi gang dengan teman offscreen TIDAK diperlukan (ia ingin tambahan belanja), menunjuk snack lain. Close-up barang belum diambil; Ibu menolak ramah, tawarkan jam besok; Rini tidak menyerahkan uang. Ibu melepas celemek? Jangan; tetap konsisten. Ia duduk dan mulai giliran.

| Speaker | Dialog TTS | Acting |
|---|---|---|
| Bu Narti | Kalau Ibu tunggu sampai nggak ada yang belanja, entah kapan bisa main. Ya sudah. Segini dulu hari ini. | decisive, matter-of-fact |
| Rini | Bu, sekalian wafer dua dong. Tadi baru inget. | hopeful |
| Bu Narti | Besok pagi, ya, Rin. Ibu udah tutup. Wafernya masih ada kok besok. | kind but firm |
| Rini | Oh, iya. Pantes papannya udah dibalik. Ya udah, Bu. | understanding |
| Ijal | Bu, giliran Ibu nih. | like any other player |

### 01:21–01:49 · 28s · f2430–3269
Ibu memang lihai; potongan round dipadatkan oleh 2 match cut pada tangan dengan perubahan batu yang masuk akal, bukan loncat hasil. Dimas buntu, Ijal menyisakan 3 batu. Ibu tiup jari, menurunkan batu terakhir ke ujung yang cocok. Mulut semua pemain terlihat bergiliran; Rini lewat pulang lagi sebentar melihat hasil dari jalur gang, tak membeli. Closing Ibu menang, gelasnya belum disentuh, papan TUTUP tetap terlihat di background.

| Speaker | Dialog TTS | Acting |
|---|---|---|
| Mas Dimas | Lho, kok angka enam saya ditutup semua? | genuinely puzzled |
| Bu Narti | Dari tadi Ibu perhatiin kalian lewat etalase. Jal masih simpan tiga, kan? | dry confidence |
| Ijal | Kok tahu, Bu? Wah, bahaya nih. | astonished |
| Bu Narti | Habis. Nah, siapa yang kalah? Jangan pura-pura telepon. | joyful triumph |
| Rini | Lho, udah tutup malah rame. Siapa yang menang? | curious |
| Mas Dimas | Ibu, Rin. Ternyata kita dari tadi cuma latihan buat beliau. | warm surrender |
| Bu Narti | Besok belanja boleh. Mainnya jangan kapok! | teasing, laugh naturally |


### Bukti estimasi durasi
| Adegan | Kata | Ucapan @ ~134 kata/menit | Aksi/jeda nonoverlap | Total |
|---|---:|---:|---:|---:|
| 1 | 16 | 7,2s | 3,8s | 11s |
| 2 | 42 | 18,8s | 4,2s | 23s |
| 3 | 39 | 17,5s | 3,5s | 21s |
| 4 | 51 | 22,8s | 3,2s | 26s |
| 5 | 57 | 25,5s | 2,5s | 28s |
| Total | 205 | 91,8s | 17,2s | 109s |

Waktu nonoverlap untuk bukaan batu, dua handoff, tarik bangku, flip sign, reaksi penolakan dan sentuhan batu terakhir. Handoff, tatapan, sebagian blocking dan perpindahan berlangsung di sela percakapan; action yang membutuhkan lebih banyak ruang boleh mengambil waktu dari cut yang padat, bukan mempercepat dialog sampai robotik. Jika TTS aktual kurang 90s, cek apakah pilihan, percobaan dan ronde terakhir benar-benar terbaca; tambahkan aksi bermakna atau respons baru hanya dengan review. Jangan memanjangkan hold papan/insert untuk mengisi durasi. Jika >120s, rapatkan pengulangan/handoff yang tidak penting, bukan time-stretch. Target 105–115s, batas 90–120s.

## Brief A — Gemini (VO/TTS, siap ditempel)
Baca PRD ini, kar-voices.json, playbook dan pipeline script/timing/audio aktual. Lakukan preflight read-only canonical voice Ijal/Dimas pada proyek pemilik; cek ID efektif dan model, expiry hanya bila provider menyediakannya. Jangan print key, jangan mengganti model/voice diam-diam atau memakai cache lama sebagai bukti audisi. Pertahankan suara Ijal dan Mas Dimas. Audisi dua pilihan arah akting Bu Narti dengan voice kandidat perempuan matang yang praktis dan jenaka; Rini lebih ringan, tidak menyerupai Lole; tunggu Eric memilih sebelum lock. Tidak mengkloning suara orang lain atau menciptakan ID baru tanpa persetujuan. Gunakan dialog persis tabel, bukan bacakan judul/timestamp/petunjuk. Bu Narti lega antisipasi → tersendat komikal → memutuskan tanpa ceramah → triumphant; Ijal hangat, Dimas kalah dengan sporty, Rini tulus. Audisi lelucon “baru juga panas kursinya” dan closing, jangan teriak atau sisipkan tawa sitkom. Jika natural laugh dibutuhkan, audisi terpisah per tokoh dan beri timing; jangan overlap kata penting. Tempatkan jeda fisik seperti beat tabel; ukur durasi audio sebenarnya dan time map scene (dialog termasuk jeda + aksi tidak overlap). Output `script.json`, `timing.json`, word-level timestamp/transkripsi, MP3 terpisah menurut pipeline lokal di `public/episodes/dunia-ijal-warung-tutup-masih-duduk/audio/`, daftar SFX cue & QA voice/level/no clipping. Path usulan, audit repo terlebih dahulu. MP3 git-ignored; transfer private lokal bila perlu. Durasi ukur 90–120s, ideal 105–115; review deviasi bermakna sebelum perubahan dialog. Berhenti setelah VO disetujui Eric, lock take dan timing, jangan render.

## Brief B — Codex (visual Three.js/Remotion, siap ditempel)
Baca PRD, playbook V2.3 dan checkpoint terakhir. Mulai `git status -sb`, `git log -1 --oneline`, cek registry, imports dan working tree aktual. Gunakan modul kampung/Warung Pagi dan profile yang telah lulus QA; satu owner dan satu Ijal saja di scene. Pakai VO/timing actual locked, validasi file suara agar tidak diam. Jangan regenerate VO. Usulan composition ID `DuniaIjal-WarungTutupMasihDuduk` (cek unik); produksi episode terisolasi, jangan overwrite legacy rigs. Lihat `WarungActivity` dan `Shopkeeper` untuk reuse rupa, transform, material dan handoff; adaptasikan owner untuk dialog/walk/sit secara modular/opt-in. Papan dibalik oleh tangan dengan grip dan pivot yang natural; jangan tukar `CornerShop.open` saat cut karena itu mengganti bay. Setelah TUTUP tetap fasad, prop dan meja yang sama. Pertahankan dua sisi gang dan depth; meja/3 kursi ditempatkan dekat sisi bangunan, jangan menutup jalan.
Camera: opening insert domino lalu wide hubungan counter-kursi; counter MCU pelanggan, OTS game dari tatapan Ibu, medium dari samping saat bangku nyaris ditempati, close-up flip sign & wajah saat menolak penjualan, reverse reaksi Rini, akhir close-up batu terakhir dan wide hangat. Variasikan shots sesuai audio, bukan terpaku timing editorial. Blok visual transaksi nyata: teh, uang, biskuit dibeli, wafer tidak berpindah; Rini keluar melalui jalur yang terlihat dan kembali untuk belanja tambahan. Hindari kontak tangan palsu, uang teleport, dua owner, kehilangan prop atau overlay yang menutup ekspresi.
Game continuity: perlihatkan batu diletakkan ke ujung cocok, jumlah batu di tangan berkurang; desain satu urutan state sebelum animasi, jangan mengklaim tata aturan universal. Tidak perlu simulasi semua ronde; dua match cut di tangan cukup untuk waktu berlalu dan menang terasa earned. Tidak ada uang taruhan. Ambience lingkungan, bunyi batu domino khas (rekaman sendiri/foley original), tarik bangku, plastik belanja, langkah, bunyi tanda papan, tawa natural. Musik opsional hanya original atau aset proyek yang telah diotorisasi, tidak meniru/mengambil karya terlindungi. Subtitle pakai sistem konsisten episode lama (Fredoka, outline terbaca, active word sesuai timing), safe zone 4:5/grid tengah. Periksa muka Ibu/Ijal tidak berbayang bertingkat; cahaya senja hangat tetap natural. Render final hanya setelah Eric setuju; preview Studio untuk review, lint, tsc, cek registrasi legacy, determinisme seek, prop state di frame kunci, contact/occlusion, dan uji audio/lip-sync. Jika pakai Vulkan, hanya opt-in setelah profile lulus QA dan perbandingan frame; test partial disimpan nested out/gpu-qa-* bukan root Publisher. Catat checkpoint, frame aktual, voice/scene ID, aset baru, uji yang lulus dan yang tidak dilakukan.

## Acceptance / QA
- 0–5s: penonton baru paham pemilik warung mau ikut bermain; tanpa recap S4.
- Dua percobaan punya akibat berbeda (terus layani sebelum duduk, kedua gagal setelah tarik bangku); keputusan membalik TUTUP terlihat fisik, real lost sale tanpa transaksi ketiga.
- Semua pemain terlihat, tidak ada taruhan, Ibu menang dengan pola yang masuk akal; posisi domino dan jumlah benda konsisten. Tidak ada stereotip profesi atau usia.
- Ibu sama dengan rupa existing, hanya satu instance; Rini/kandidat jelas dan suara tidak bertukar, dialog tidak dipotong oleh cut. Aksi kontak kaki-tangan-kursi realistis, eye-line match, wajah clear, subtitle sesuai VO.
- QA 1080×1920 30fps, actual 90–120s; hook, 2 transaksi, penolakan dan kemenangan diperiksa seek/mute serta dengarkan audio pada preview. Simpan checkpoint exact approved cut; jangan render/upload tanpa mandat.

## Packaging & eksperimen
- Judul: Warung Udah Tutup, Kok Masih Pada Duduk?
- Cover: “WARUNG TUTUP, KOK RAME?” Ibu menggenggam batu gaple, Ijal/Dimas melongo, tanda TUTUP di tengah crop yang masih terbaca.
- Caption: Orang bisa tiap hari jualan di tempat nongkrong, tapi belum tentu punya waktu buat ikut nongkrong. Hari ini Bu Narti pengin menang satu ronde aja. 😄 #kokbisagini #duniaijal #ceritaijal #ceritaseharihari
- Pin: “Siapa yang punya warung tapi paling jarang bisa duduk santai? 😅”
- Hipotesis: POV pemilik menghadirkan sisi baru kampung, pilihan nyata dan payoff komedi mendorong share/comment (bukan jaminan views). Eksperimen satu varian cover berfokus wajah owner vs benda gaple sebelum publikasi; pilih oleh Eric, jangan unggah A/B ganda. Pantau skip 3s, retention saat gagal duduk kedua dan flip papan, average watch time / completion bila ada, komentar pengalaman pribadi, share/reach pada 24h/72h/7d setara. Akses komentar terbaru akun belum dikonfirmasi pada riset; jangan mengarang permintaan penonton.

## Sumber dan konteks
1. [Rizki Rahman, UIN Sunan Gunung Djati, skripsi 2022 — Pola interaksi sosial di warung, Pulogebang Jakarta Timur](https://digilib.uinsgd.ac.id/62146/). Observasi/wawancara pada warung sembako dan pembeli; menemukan interaksi melampaui jual beli. Fakta lokal, bukan statistik Indonesia.
2. [Mirna Kusumartina, UNPAR 2018 — Warung sebagai simpul interaksi sosial](https://lppm.unpar.ac.id/wp-content/uploads/sites/17/2018/07/06.-Mirna-Kusumartina.pdf#page=1). Cuplikan indeks publik yang terakses menjelaskan studi kasus Tanah Tinggi, Jakarta Pusat dan peran warung sebagai tempat interaksi; dokumen penuh tidak terakses melalui browser riset ini, jangan mengklaim penelaahan menyeluruh.
3. [ANTARA — Dari warkop hingga kafe, kenapa nongkrong jadi bagian budaya bangsa?](https://www.antaranews.com/berita/5725743/dari-warkop-hingga-kafe-kenapa-nongkrong-jadi-bagian-budaya-bangsa), artikel 2026. Konteks nongkrong, berkumpul, dan berinteraksi di ruang publik sehari-hari. Bukan bukti bahwa isu jam kerja penjual sedang viral.
Fakta: warung dapat menjadi simpul sosial selain kegiatan jual beli. Hipotesis: memberi owner agensi dan kesempatan yang hilang akan terasa dekat bagi pemilik usaha dan pelanggan, berbeda dari pola kantor toxic. Opini editorial: layak dicoba karena menampilkan usaha warga sebagai kehidupan, bukan dekorasi. Kejadian, tokoh bernama kandidat, permainan dan dialog sepenuhnya fiksi asli; tidak meniru episode kreator mana pun.
