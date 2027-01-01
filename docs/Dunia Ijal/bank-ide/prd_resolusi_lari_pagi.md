# PRD Dunia Ijal — Resolusi Lari Pagi, Kok Sibuk Foto Sepatu?

**Riset:** 1 Januari 2027 WIB. **Status:** Kandidat, belum dipilih/diproduksi/tayang.
**Slug usulan:** dunia-ijal-resolusi-lari-pagi | **POV:** Ijal + Lole | **Durasi:** estimasi 110 detik / 3300 frame, 30 fps, 1080×1920.
**Genre:** komedi fisik ringan, hangat; standalone utuh, tanpa narator.

**Skor 46/50:** relatability 10 (semangat mulai resolusi tetapi sibuk mendokumentasikan), originality 9 (komedi repetisi take lalu baterai habis), emotional impact 8 (pilihan hadir bersama teman tanpa harus dipamerkan), discussion potential 10 (resolusi vs dokumentasi, banyak alternatif pengalaman), production feasibility 9 (dua karakter canon dan Neighborhood V2; loop jalan/lari ringan, HP, percik kecil perlu QA). Skor editorial bukan prediksi views.

## Creative brief

- Waktu: awal Januari 2027 setelah finale S4. Ijal dan Lole libur pagi, bukan berarti rekan satu kantor. Janjian lari keliling kampung hanya premis kandidat, bukan canon kebiasaan baru.
- Hook 0–4s: sepatu baru masuk frame lalu mundur dua langkah dan ulang pose. Lole: “Jal, itu lari pagi apa syuting iklan sepatu?” Gambar dan dialog memberi masalah bahkan pada penonton baru. Overlay opsional, singkat: **LARI APA SYUTING?**
- Tujuan/risiko: Ijal ingin memulai resolusi sungguhan, sekaligus ingin punya rekaman yang terlihat bagus; Lole punya jendela waktu singkat untuk satu putaran bersama. Bukan soal orang yang mendokumentasikan olahraga selalu salah.
- Eskalasi: foto sepatu → take video dengan Lole → framing kepala terpotong → timer HP mati karena baterai. Setiap pengulangan menambah usaha/kerugian waktu; gambar berbeda, bukan sekadar pengulangan dialog.
- Pilihan: Ijal nyaris kembali ngecas dan kehilangan waktu bersama; Lole memilih tetap berjalan tanpa menahannya. Ijal sendiri memutuskan menyimpan HP dan ikut. Konsekuensi: tidak mempunyai video resolusi.
- Payoff: sepatu yang ditampilkan sempurna justru terciprat air pada putaran sungguhan; galeri 28 foto sepatu tanpa video. Ijal tertawa, tidak dipermalukan. Gambar akhir sepasang sepatu kotor: bukti pengalaman, bukan nasihat panjang.
- Pembeda dari bank: tidak mengulang masalah consent Foto Dulu, Izin Belakangan (Lole tidak memposting orang lain), janji pertemuan Kursi Ketiga/Janjian dari Tahun Lalu (konflik pilihan Ijal saat aktivitas sudah dimulai), atau dua arah Satu Payung (bukan berbagi prop saat mengejar tujuan berbeda). Fiksi original; resolusi sebagai konteks musiman, bukan kalibrasi kesehatan/angka aktivitas.

## Cast dan aset

- Ijal — `voice_8mhh7inxn16e` (kar-voices.json); sweater ungu, jambul tanda tanya, kacamata amber, sneakers putih/amber; ringan obsesif dengan framing tetapi hangat. Wardrobe kasual sesuai checkout; pertahankan siluet/wajah.
- Lole — `id-id-assistant-1`, suara perempuan, humor kering, teman lama. Tidak mengejek bentuk badan atau kemampuan.
- Existing terverifikasi di playbook/main: `Neighborhood` (home, terrace, corner, frontage), lane/map.ts, `ShotCamera`, `StreetLife`, walkToStop dan rig Ijal/Lole/acting canon. `StreetLife` sepi pun memuat Ijal; audit overrides agar tidak ada Ijal ganda, pilih warga menyapu yang jalurnya tidak beririsan. `Neighborhood` mengatur ground/light, audit quality/profile. Jangan ubah default.
- Baru wajib: cue gerak langkah cepat/jog santai loop untuk dua tokoh (jika rig tidak memiliki mode jogging, uji variasi walk/cadence tanpa foot-slide; jangan anggap tersedia), HP dengan UI kamera/timer, foto sintetis dan baterai, dudukan HP/bangku teras bila tidak tersedia, charger/kabel sederhana, genangan kecil dekoratif di jalur pejalan kaki dan percik terlokalisir. Prop sepatu canon diberi overlay material bercak ringan, bukan model baru. UI diegetik tanpa aplikasi/logo/identitas asli.
- Opsional: variaresiden sepeda lewat di jauh, dua angle reverse tambahan; jangan wajibkan keramaian. Fallback: hanya Ijal-Lole dan penyapu terlihat di b-roll; short loop di ruas pejalan kaki + match cut perjalanan, kembali gerbang rumah Ijal; satu langkah melewati genangan aman, bukan sprint berisiko. Peta dan landmark tetap, jangan berpindah posisi rumah.
- Tidak perlu set gym/CFD besar, interior kendaraan, prop merek olahraga, tokoh/voice baru.

## Naskah lengkap

Timecode sebelum TTS; gerakan dan overlay tidak dibaca. Visual framing dan dialog bersifat wajib secara niat, bukan jumlah shot kaku. Gerakan bersamaan dialog tidak dihitung dua kali.

| Waktu / frame | Visual, blocking, kamera | Speaker | Dialog TTS | Acting (English) |
|---|---|---|---|---|
| 00:00–00:04 (f0–119) | CU sepatu Ijal melangkah masuk frame, mundur lagi. Lole sudah menghadap jalan. | Lole | Jal, itu lari pagi apa syuting iklan sepatu? | dry, immediate |
| 00:04–00:11 (f120–329) | Ijal jongkok di teras, arahkan HP ke sepatu, posisi badan stabil. | Ijal | Bentar, cahaya paginya bagus banget. Satu foto lagi, biar resolusi gue kelihatan niat. Jangan jalan dulu. | excited, earnest |
| 00:11–00:16 (f330–479) | Two-shot; Lole menunjukkan satu jari, menunjuk tikungan. | Lole | Gue cuma punya waktu sampai jam tujuh. Satu putaran aja, bareng. | friendly but decisive |
| 00:16–00:22 (f480–659) | Ijal berdiri, melihat HP, lalu sodorkan kepada Lole setelah ia berhenti. | Ijal | Oke. Tapi videoin gue lewat sini ya. Gue masuk dari kiri, lu yang ambil. | directing like an ad |
| 00:22–00:29 (f660–869) | Lole menerima HP. Ijal jogging melintasi pagar; saat berhenti cek foto. | Lole | Udah. Dapet. Ayo, sutradara. Jangan sampai mataharinya keburu pulang. | deadpan amusement |
| 00:29–00:35 (f870–1049) | Insert HP: jambul terpotong; Ijal melirik Lole dengan muka serius. | Ijal | Lho, kepala gue kepotong. Kalo begini orang malah nggak tau itu gue. | mock disappointment |
| 00:35–00:40 (f1050–1199) | Lole balikin HP, menunjuk sweater ungu. | Lole | Jambul sama sweater aja orang kampung udah hafal, Jal. | matter-of-fact |
| 00:40–00:48 (f1200–1439) | Ijal sandarkan HP di bangku teras, aktifkan timer video; buru-buru masuk frame lalu berhenti. | Ijal | Nih, gue taruh di sini aja. Nanti kita lari berdua, balik lagi ambil HP. Cakep kan? | proud of own solution |
| 00:48–00:54 (f1440–1619) | Jeda langkah, Lole melirik layar; HP menggelap. Ijal menunduk, menekan tombol. | Lole | Itu layarnya mati, bukan lagi ngerekam. Baterainya berapa? | curious, no scolding |
| 00:54–00:59 (f1620–1769) | Ijal angkat HP tak menyala; langkahnya terhenti, Lole masih di sisi jalan. | Ijal | Yah, habis. Padahal belum ada satu video yang bisa gue posting. | deflated |
| 00:59–01:06 (f1770–1979) | Lole menunjuk ke tikungan, melangkah duluan tanpa marah. | Lole | Gue tetep keliling dulu ya. Kalo lu mau ngecas, nggak apa-apa. Nanti ketemu di sini. | warm, independent |
| 01:06–01:13 (f1980–2189) | Ijal buka gerbang setengah, melihat charger di teras. Menimbang, tutup gerbang, simpan HP di saku. | Ijal | Eh, tunggu. Kalo gue ngecas dulu, kita malah nggak jadi keliling bareng. Gue ikut aja. | deciding, lighter |
| 01:13–01:20 (f2190–2399) | Ijal menyusul dengan langkah santai; tracking dua orang, tetangga menyapu dengan jalur terpisah. | Lole | Nah gitu. Awas, ada genangan. Yang kiri masih kering. | cheerful, relaxed |
| 01:20–01:26 (f2400–2579) | Ijal melangkah melewati genangan kecil, sol kena percik; wajah kaget lalu tertawa. | Ijal | Waduh. Sepatu baru gue kena cipratan. Tadi bersihnya cuma sampe teras, ternyata. | comic disbelief |
| 01:26–01:32 (f2580–2759) | Lole menahan tawa, tunjuk ujung tikungan; montage kembali tanpa HP. | Lole | Bagus dong. Akhirnya ada bukti sepatu lu dipake beneran. | dry punchline |
| 01:32–01:40 (f2760–2999) | Match cut kembali teras; Lole duduk, Ijal colok HP. Boot, galeri 28 foto sepatu; tak ada rekaman perjalanan. | Ijal | Buset, ini galeri isinya sepatu gue semua. Dua puluh delapan foto. Videonya malah nggak ada. | delighted embarrassment |
| 01:40–01:50 (f3000–3299) | Ijal simpan HP sesudah melihat foto; Lole hendak pulang. CU sepatu bercipratan berdampingan di atas keset, cut ke senyum Ijal. | Lole | Bagus, dong. Besok lari dulu. Fotoin sepatu kalau udah kotor begini, baru keren. | warm teasing |

### Durasi editorial

202 kata; tempo rata-rata sekitar 145 wpm = 83,6 detik ucapan, 26,4 detik nonoverlap untuk pose sepatu, serah-terima HP, putar badan, cek framing, timer yang gagal, pilihan di gerbang, langkah dan percik, match cut pulang + tawa. 110 detik / 3300f. Babak: pembuka 0–16 (480f); usaha rekam 16–40 (720f); kegagalan 40–66 (780f); pilihan dan perjalanan 66–92 (780f); kembali/payoff 92–110 (540f). Ucapan setiap baris muat dengan tempo sekitar 120–150 wpm; jeda sesuai aksi, jangan memperlambat paksa. Di scene terakhir beri match cut waktu sudah istirahat di teras dan HP sempat diisi; tidak menampilkan boot instan. Perjalanan satu putaran disingkat dalam montage dengan arah konsisten; bukan klaim durasi olahraga nyata. Final setelah timing TTS dan aksi: 90–120 detik, ideal 105–115; jika meleset, rapatkan/panjang beat yang bermakna, bukan adegan kosong.

## Brief A — Gemini VO (jalankan hanya setelah dipilih)

Baca PRD, playbook V2.3 dan src/episodes/kar-voices.json di checkout aktif. Pertahankan semua 17 dialog dan kedua ID suara, tidak tambah narator. Verifikasi suara exact di project pemilik dengan read-only voices.get untuk custom ID Ijal bila tersedia, jangan catat key atau asumsikan alternate key/cross-project memiliki voice identik. Jangan ubah ID/model efektif diam-diam, laporkan fallback/error dan hentikan sebelum membuat suara lain. Ijal: awal antusias seperti sutradara kecil, makin kesal pada diri sendiri, lepas saat menyimpan HP, malu geli di akhir. Lole: deadpan singkat, tidak sinis, batas waktu di awal tulus; bukan guru olahraga. Buat tawa singkat natural dari karakter bila perlu, bukan track tertawa penonton. Boleh A/B audisi hook Lole atau punchline dengan teks/voice sama; minta approval dulu. Tulis script.json sesuai skema aktual (speaker, voice, text, style, pause_after_ms); ukur timing dan mouth envelope per speaker/word setelah rekaman, hitung duration dengan aksi dan jeda nonoverlap; jangan menambahkan VO di beat hening. Target total dan frame ikuti QA. Catat take, effective voice/model jika diketahui, path audio lokal; MP3 diabaikan Git, pastikan shared checkout/transfer. Gunakan audio yang telah disetujui, jangan regenerasi take terkunci. Preview audio untuk Eric sebelum lock, tidak render/post.

## Brief B — Codex visual (sesudah VO lock)

1. Audit git status -sb, git log -1, src/Root.tsx, aktual folder episode dan export asset. Ikuti playbook serta canon cast; ShotCamera dan Neighborhood sesuai peta aktual. Daftarkan usulan composition baru hanya jika Eric memilih produksi; jangan menyentuh composition legacy. Reuse rig/wajah/preset lampu yang telah disetujui. Durasi dari timing actual, bukan hardcode 3300 bila tidak sesuai.
2. Koreografi dan arah: frame 0 close sepatu dua langkah; reveal Lole dan Ijal. Tampilkan HP serah-terima tepat saat kedua tokoh berhenti, HP satu instance, anchor grip world-space, tidak melayang. Saat HP diletakkan pada bangku, user timer nyata/visual terbaca lalu mati; close-up cukup sekitar detik yang diperlukan. Jangan mengarang layar merek, data jarak, atau algoritme statistik. Saat Ijal memilih, buka gerbang secara natural, tatap charger dan Lole; lanjut simpan HP dan tutup gerbang. Kamera beri ruang ekspresi dan pilihan. Gunakan tracking eye-level + cut wide gang arah tikungan, lalu match cut pulang dengan landmark terjaga. Pertahankan jalur pejalan kaki dan ketuk sol yang sesuai gerak. HP hanya disentuh saat berhenti. Genangan kecil di area datar; percik di sepatu yang kontak, tanpa jatuh/tabrakan. Bercak sepatu tetap sampai akhir, galeri 28 foto ilustratif bukan video nyata. Gunakan kualitas production/cinematic sesuai shot, lens focus dan shadow yang tidak bikin wajah berbayang ganda; jika fallback turunkan detail yang tidak mengganggu.
3. Acting/lip-sync: map local frame berdasarkan actual scene/VO delay sekali; mouth envelope speaker aktif, ubah eyeGaze/headYaw/headPitch/browLift sesuai rig, pendengar tetap hidup. Subtitle konsisten Fredoka outline kata aktif; safe-zone 9:16 dan persegi cover. Teks HP tidak mengulang dialog panjang. BGM opsional original/berhak bila tersedia; jangan gunakan musik rekaman pihak ketiga yang tidak diizinkan. Foley: bunyi shutter/klik generik, langkah cepat sesuai foot-contact, bangku HP, gerbang, suasana kampung, percik kecil, kabel dan tawa; awasi dialog tetap terbaca tanpa musik menutupi.
4. Uji lint/tsc/registry dan regresi, seek langsung & scrub dua arah, shot cut kontinuitas kostum/sepatu/layar, UI dan blocking. Preview Studio tanpa render MP4 final sebelum Eric menyetujui. Simpan QA checkpoint dengan ID, timer dan take, exact master path hanya bila kelak benar-benar disetujui dan dirender; jangan menandai tayang.

## QA editorial + produksi

- Hook mute: repetisi pose dan reaksi Lole terbaca pada 3–5 detik; dialog memberi alasan Ijal mengulang. Baterai habis terlihat, bukan sekadar disebut; keputusan mengikut Lole tampak melalui gerbang tutup & HP masuk saku.
- Tidak mengukur/merendahkan kondisi fisik, tidak mendorong target olahraga ekstrem, tidak klaim statistik kesehatan. Kamera tidak menempatkan karakter di badan jalan kendaraan; gerak yang ditampilkan aman dan konsisten.
- Rig tidak duplikat, kontak tangan HP & bangku, sepatu pada ground, percik dan bercak berlanjut; karakter canonical, subtitle safe-zone, ekspresi dan suara Lole sesuai. Lihat close-up shadow serta wide gang. VO + SFX terdengar di speaker HP; tidak hanya periksa adanya audio stream.
- Durasi actual 90–120 detik, ideal 105–115. Adegan hening hanya saat aksi diperlukan. Preview review, tidak render final atau jadwalkan otomatis.

## Packaging

**Judul:** Resolusi Lari Pagi, Kok Sibuk Foto Sepatu?
**Cover:** LARI APA SYUTING? Ijal jongkok merapikan sepatu dengan HP, Lole sudah siap berangkat di samping. Judul dan wajah tengah, safe-zone persegi.
**Caption:** Tahun baru, semangat baru. Tapi kok yang paling banyak bergerak malah kamera? 😂 #kokbisagini #duniaijal #ceritaijal #resolusitahunbaru
**Pin:** Resolusi lu udah jalan atau baru masuk galeri? 👀
**Eksperimen:** hook pose mundur berulang + komentar langsung vs hook lebih verbal, pilih sebelum render melalui preview. Hipotesis: reaksi fisik memudahkan penonton mute memahami masalah, payoff sepatu kotor mendorong share. Ukur skip 3s, AVD relatif durasi, completion jika ada, shares/reach dan komentar pada umur 24j/72j/7h yang setara; tidak simpulkan kausal dari satu unggahan.

## Sumber / konteks riset

- [ANTARA, 30 Desember 2026, “Mengapa tren New Year, New Me selalu populer tiap awal tahun?”](https://www.antaranews.com/berita/5942177/mengapa-tren-new-year-new-me-selalu-populer-tiap-awal-tahun). Artikel menyebut pergantian tahun sebagai pemicu target pribadi; media sosial turut membentuk kebiasaan berbagi resolusi. Konteks relevansi, bukan angka prevalensi.
- [Diskusi publik r/indonesia, 31 Desember 2026, “Komodos, apa resolusi kalian untuk 2027?”](https://www.reddit.com/r/indonesia/comments/1yx8nkr/komodos_apa_resolusi_kalian_untuk_2027/). Percakapan menampilkan beragam target personal dan memulai kembali rutinitas; tidak mengutip identitas atau menjadikan komentar sampel representatif.
- [ANTARA, 31 Desember 2026, kebiasaan sehat awal tahun](https://www.antaranews.com/berita/5944193/7-kebiasaan-sehat-yang-bisa-dimulai-pada-awal-tahun). Konteks editorial resolusi aktivitas, bukan nasihat medis untuk tokoh/penonton. Fokus naskah adalah memilih pengalaman nyata dibanding memburu dokumentasi.
- **Fakta:** sumber bertanggal membahas resolusi dan rutinitas awal tahun. **Hipotesis editorial:** situasi ketagihan take mudah dikenali dan cocok untuk komedi visual; belum ada validasi dari komentar aktual akun. **Opini:** akhir dengan bukti sepatu kotor lebih kuat daripada ceramah. Semua dialog, angka 28 foto, detail aksi dan karakter adalah fiksi orisinal, tidak menyalin komentar/karya.
