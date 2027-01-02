# PRD Dunia Ijal — Pinjam Pompa Lima Menit, Baliknya Jadi Suling

**Riset:** 2 Januari 2027 WIB. **Status:** Kandidat, belum dipilih/diproduksi/tayang; fiksi orisinal.
**Slug:** `dunia-ijal-pompa-pinjam-rusak` · **POV:** Ijal + Pak Wawan (kandidat tetangga) + Lole · **Durasi editorial:** 110 detik / 3300 frame, 30 fps, 1080×1920.
**Genre:** komedi sosial benda dan awkwardness yang berakhir hangat; standalone tanpa narator.

**Skor 46/50:** relatability 10 (rasa tidak enak mengakui barang rusak saat dipinjam), originality 9 (komedi bunyi bocor, nyaris menutupinya, tindakan memperbaiki lalu kepercayaan dibayar), emotional impact 9 (pemilik kecewa wajar, peminjam menanggung akibat), discussion potential 10 (pernah jadi kedua pihak?), feasibility 8 (set teras/akses gang dan dua rig canon ada, perlu satu rig kandidat serta prop kontak baru). Penilaian editorial, bukan prediksi performa.

## Creative brief

- Awal Januari sesudah finale S4, siang hari di kampung. Ijal meminjam pompa lantai Pak Wawan supaya bisa ikut Lole bersepeda santai. Wawan tetangga **kandidat** sebelumnya di PRD *HP Baru Bapak*, bukan ayah/paman canon. Tidak menetapkan hobi baru permanen maupun status kerja Lole/Raka.
- **Hook 0–4s:** kamera rendah pada pompa saat Ijal menggeser badan pompa sementara selangnya tertahan kaki standar sepeda; sambungan selang lepas/tertarik, satu dorongan pompa berbunyi *fiiit* pendek. Lole: "Jal, itu pompa apa suling?" Overlay opsional **PINJAM POMPA, BALIK RUSAK?**. Masalah terlihat tanpa intro/recap.
- Konflik: Ijal takut merusak kepercayaan Pak Wawan; ia sempat tergoda menutup sambungan dengan lilitan selotip supaya tidak terlihat. Lole mengingatkan bahwa pemilik akan terpaksa menanggung masalah jika ia diam. Ijal hampir menyerahkan pompa dalam keadaan rusak; ia menahan tangan sendiri dan membuka selotip, mengaku.
- Eskalasi: rencana bersepeda Ijal gagal, barang dibutuhkan pemilik siang itu. Wawan bukan villain; ia boleh kecewa dan meminta solusi, tidak langsung menghapus konsekuensi. Ijal menawarkan mengganti pompa, Wawan meminta cek dulu apakah selang bisa diganti sesuai model. Ijal memilih pergi sambil membawa pompa, menanggung biaya/perjalanan dan melewatkan gowes. Tidak menampilkan tutorial perbaikan bertekanan; perbaikan dilakukan pelayanan ahli di luar frame.
- Payoff terlihat: pompa yang sama, tanda gores pada tabung tetap, selang pengganti dan catatan servis generik, diuji Wawan pada sepedanya. Pemilik menyerahkan kembali untuk Ijal pakai, tetapi Ijal memilih membantu pompakan dulu. Punch: Wawan bercanda menawarkan instrumen, Lole menunjuk pompa yang kini tidak berbunyi. Penutup gerak dua pompa sukses, ikatan hubungan kembali; bukan nasihat atau pengampunan tanpa tanggung jawab.
- Pembeda dari *Paket Salah Alamat* (bukan salah pemilik barang), *Katanya 15 Menit, Kok Rak Dibongkar Dua Kali?* (bukan gagal mengikuti panduan rak), *Satu Payung* (bukan berbagi benda karena tujuan berbeda), *Servis Motor* (bukan debat harga bengkel), *Cuma Parkir Lima Menit* (bukan konflik akses). Fokus **si peminjam yang bertanggung jawab**, bukan memarahi tetangga. Jangan menyimpulkan semua peminjam nakal atau semua kerusakan otomatis wajib ganti baru.

## Cast dan aset

- **Ijal** — `voice_8mhh7inxn16e`; Premium dari `productionCast("premium")`; kasual ungu, kacamata amber, jambul tanda tanya tetap. Ramah namun punya kelemahan: berpikir cari alasan karena malu, lalu memilih bertanggung jawab. Dengan Wawan memakai "saya/Pak", dengan Lole "gua/lu".
- **Lole** — `id-id-assistant-1`; Premium, humor kering, suara perempuan canon; bukan polisi moral, tidak mempermalukan Ijal di depan tetangga. Tidak menganggap Lole satu kantor Ijal. ID dicek di `src/episodes/kar-voices.json`, main pada riset.
- **Pak Wawan** — profil kandidat dari *HP Baru Bapak*: pria usia awal 60-an, tegap, rambut uban pendek, kumis tipis, kemeja krem bergaris/celana hijau gelap, humor sadar diri; voice matang hangat unik **pending audition/approval**, bukan Hendra/Dimas atau reuse suara canon lain. Belum diasumsikan rig jadi; jangan ubah wajah cast lama. Sari/Mira tidak diperlukan dan suara mereka belum lock.
- **Existing terverifikasi:** Neighborhood dan peta lot home/terrace; V2.6B profil produksi/commons, `anchor` untuk lot jika area baru dipilih; rig Ijal/Lole Premium; V2.6C `motionTrack`, `reaction`, `gesture`, `carry`, `reach`, `pickup`, `handoff` (lihat `motion.ts`, `MotionPreview.tsx`). Preview V2.6B memuat pesepeda, bukan bukti sepeda itu punya API pompa; audit model/stand/valve untuk prop baru. Teras Wawan kandidat di lot tetangga, tidak memindahkan pagar/rumah/warung canon.
- **Baru wajib:** rig Wawan; dua sepeda generik (fallback satu sepeda Wawan dan ban/roda sepeda Ijal yang terlihat di teras), pompa lantai modular dengan badan tetap, piston/gagang, selang utuh dan selang rusak di sambungan, kepala valve, gores tanda pengenal di tabung, gulung selotip kecil, strip yang bisa dilepas, catatan servis fiktif tanpa biaya/nama toko asli. Rak kecil dekat teras untuk pompa (jika perlu). Vertex/attachment hose konsisten sepanjang episode, bukan morph barang hilang. Sepeda tidak ditunggangi saat kempis.
- **Opsional:** satu warga dengan sapu pada latar jauh, tidak beririsan jalur; detail nota servis kecil. Tidak perlu interior bengkel/toko baru. Fallback teras Ijal + teras depan rumah tetangga existing, cut perpindahan melalui gang; perjalanan ke servis offscreen, tunjukkan Ijal kembali sambil membawa pompa dan catatan servis. Model/gagang kompatibel, tanpa logo actual, angka PSI, harga atau instruksi DIY.

## Naskah lengkap

Text dialog saja masuk TTS; arahan acting bukan ucapan. Timing indikatif, belum audio. Interval [awal, akhir), aksi yang berlangsung di bawah dialog tidak dihitung lagi.

| Waktu / frame | Visual, blocking, aksi atau kamera | Speaker | Dialog TTS | Acting |
|---|---|---|---|---|
| 00:00–00:04 / 0–120 | Low CU standar sepeda menahan selang; Ijal menggeser pompa, sambungan terlepas, dorongan singkat bunyi fiiit. Tilt ke Lole. | Lole | Jal, itu pompa apa suling? | Deadpan, genuinely puzzled. |
| 00:04–00:10 / 120–300 | MCU Ijal lihat selang, tutup mata sesaat. Lole lihat ban kempis. | Ijal | Waduh! Itu pompa Pak Wawan. Gua baru pinjam lima menit yang lalu. | Sudden panic, lowers voice. |
| 00:10–00:16 / 300–480 | Side medium two shot: Lole pegang selang rusak untuk menunjukkan, bukan menarik lagi. | Lole | Tadi selangnya kejepit standar. Lu tarik pompanya keras banget. | Observant, no scolding. |
| 00:16–00:23 / 480–690 | Ijal angkat pompa perlahan, lirik teras seberang, tutup gagang dengan tangan. | Ijal | Gua bilang cuma sebentar. Sekarang masa gua balikin begini? Nggak enak banget. | Sheepish, looks away. |
| 00:23–00:29 / 690–870 | Lole ulurkan telapak, cue gaze ke seberang. | Lole | Ya bilang aja rusak, Jal. Jangan pura-pura nggak tahu. | Matter-of-fact, friendly. |
| 00:29–00:36 / 870–1080 | Ijal menemukan selotip di rak, satu lilitan longgar menutupi sambungan. Dia menimbang ide. | Ijal | Kalau gua lilit ini, dari luar kayak nggak ada yang rusak, kan? | Tempted, seeking reassurance. |
| 00:36–00:42 / 1080–1260 | Lole tunjuk ban yang belum penuh, Ijal berhenti sebelum menekan lagi. | Lole | Tapi besok bapaknya yang repot. Pompa lu kelihatan sehat, doang. | Dry, kind. |
| 00:42–00:48 / 1260–1440 | Wide gang; Wawan terlihat di teras seberang sambil memegang sepeda sendiri, menyapa. | Pak Wawan | Jal, sudah selesai? Bapak mau pakai pompanya siang ini. | Warm, natural. |
| 00:48–00:54 / 1440–1620 | Ijal menggenggam badan pompa, jaga selang terangkat, cut ia sudah di teras Wawan. | Ijal | Eeh... sudah, Pak. Ini, saya balikin. | Awkward, nearly evades. |
| 00:54–01:01 / 1620–1830 | Tangan Wawan hendak menerima; Ijal tarik tangannya sendiri sebelum transfer, buka lilitan selotip, perlihatkan rusaknya selang. | Ijal | Eh, tunggu, Pak. Maaf. Selangnya rusak waktu saya pakai. Tadi kejepit, terus saya tarik. | Honest, relieved after admission. |
| 01:01–01:08 / 1830–2040 | Wawan inspeksi sambungan. Ekspresinya kecewa tipis; bukan membentak. | Pak Wawan | Aduh, Jal. Padahal Bapak butuh buat isi angin sepeda sebelum pergi. | Disappointed, grounded. |
| 01:08–01:15 / 2040–2250 | Ijal berdiri tegak, arahkan badan pompa ke dirinya lagi. | Ijal | Saya yang beresin, Pak. Kalau memang nggak bisa diperbaiki, saya ganti. | Responsible, not theatrical. |
| 01:15–01:22 / 2250–2460 | Wawan menunjuk sambungan, mengangguk memberi izin dibawa. Tidak repair sendiri. | Pak Wawan | Coba tanya tukang sepeda dulu. Kalau selangnya bisa diganti, nggak perlu beli satu pompa. | Practical, still cautious. |
| 01:22–01:28 / 2460–2640 | Ijal berhenti di depan rumah; Lole siap membawa sepeda. Ijal berangkat membawa pompa. | Ijal | Lu gowes dulu, Lol. Gua harus urus ini. | Accepts consequence. |
| 01:28–01:32 / 2640–2760 | Match cut arah perjalanan; cue **SORE HARI** kecil. Ijal kembali membawa pompa yang sama, selang baru, note servis. | — | — | Quiet purposeful walk; no time-padding. |
| 01:32–01:39 / 2760–2970 | Ijal letak benda di lantai teras, berikan nota. Wawan menerima dan melihat sambungan baru. | Ijal | Pak, kata tukangnya selangnya bisa diganti. Sudah diganti, ini notanya. Coba dulu, Pak. | A little hopeful. |
| 01:39–01:45 / 2970–3150 | Wawan pasang kepala ke ban sepeda sendiri lalu 1x uji, bunyi lembut normal, senyum. | Pak Wawan | Nah, beres! Kalau ban kamu belum keisi, pakai sini lagi. | Relief, offers trust. |
| 01:45–01:50 / 3150–3300 | Ijal terima gagang dan mulai membantu pompa ban Wawan dulu. Lole kembali dari gowes dan melintas; ia berhenti menoleh, tersenyum. | Lole | Wah, sekarang sulingnya udah pensiun. | Deadpan warmth. |

### Estimasi durasi

17 line dialog, 170 kata (hitung kata yang dipisah spasi). Pada 126–130 kata/menit ≈ 78–81 detik VO; 29–32 detik aksi/jeda nonoverlap: kerusakan terlihat, inspeksi/keheningan sesaat, selotip, menahan tangan dan mengaku, Wawan mengamati, walk/cut pergi-pulang, serah terima, satu uji, payoff. Total target **110 detik = 3300 frame**. Jaga adegan 00:54–01:01 untuk jeda sebelum pengakuan; jangan mempercepat sampai rasa malu hilang. Jika actual take kurang/lebih dari 90–120s (ideal 105–115), retime gap aksi bermakna atau usulkan penyesuaian dialog dahulu, bukan time-stretch/filler/hold UI. Periksa khusus tail uji pompa dan punchline.

## Brief A — Gemini VO

1. Audit PRD, `kar-voices.json`, schema/pipeline aktual; Ijal dan Lole gunakan ID canon persis. Untuk Wawan audisi satu timbre pria matang hangat unik, jangan copy suara Hendra/Dimas; approval Eric sebelum lock atau perubahan voice map. Jangan menganggap Wawan sudah punya ID. Pakai konfigurasi voice yang sama pada seluruh take/re-run sesuai dokumentasi provider, bukan membuat voice canon baru.
2. VO exact dialog. Bahasa Indonesia casual natural, Pak Wawan dengan sapaan "Bapak", Ijal sopan tapi nyaman. Lole ringan, bukan marah. Pilih satu variasi pengakuan (malu tetapi jujur vs tercekat singkat) dengan teks yang sama; evaluasi emosi. Jangan baca arahan English, overlay, timecode atau SFX. Tidak ada narator.
3. Simpan audio, `script.json`, `timing.json`, timestamps kata dan data lip-sync/envelope sesuai schema aktual. Laporkan ID efektif, durasi tiap line, durasi total dengan aksi planned nonoverlap, bagian yang butuh retime. Berikan audition Eric sebelum lock. Target 90–120s, ideal 105–115. MP3/audio lokal yang git-ignored ditransfer privat hanya bila perlu, tanpa kredensial/DM asli. Tidak implementasi visual/publish.

## Brief B — Codex visual

1. Audit head/status, Root, Neighborhood/peta lot, implementasi episode terkini dan versi rig Premium. Ikuti V2.6C `motionTrack`, sampler pose/posisi/fase sepatu satu ruang pentas. Aset baru mulai dari reusable pump/bicycle modules; jangan mengubah default legacy atau bikin rig canon baru. Profil Wawan khusus kandidat, berbeda siluet/wajah. Kontak handoff gunakan API `reach`, `carry`, `pickup`, `handoff` hanya setelah mengkalibrasi grip prop berbadan silinder/selang; tidak menyalin angka tumbler atau tangan ganda. `motionTrack` untuk walk-stop-turn di jalur dan clearance dari sepeda, bukan translate root berdiri. Jangan menganggap sistem IK otomatis menyelesaikan semua collision.
2. Lock audio dari brief A. Tetapkan frame0 low insert slam kecil yang readable tanpa teks; sambungan terlihat jelas, kain/selang tidak tembus standar. Dorongan hanya terjadi setelah kerusakan dan segera berhenti; jangan lanjut menekan pompa bocor. Link fisik gagang–tangan–piston, hose curve dengan anchor yang berubah realistis; saat terlepas state rusak tetap hingga cut servis. Pump same shape/sticker/gores sebelum & sesudah. Selotip adalah percobaan menyembunyikan yang dibatalkan, bukan perbaikan. Wawan harus terlihat dan benar-benar menerima benda, bukan VO ghaib. Tidak menampilkan detail repair atau angka tekanan.
3. Kamera: low insert kerusakan → MCU malu/eyeline → wide orientasi dua teras → close-up tangan menahan handoff dan buka lilitan → reverse reaksi Wawan → cut perjalanan bermakna → medium kontak uji ban → wide tiga wajah dan punch akhir. Kreativitas kamera bebas jika beat tetap terbaca portrait. Jangan mengulang hook akhir lalu flashback otomatis. Cahaya siang ke sore natural. SFX: klik plastik, bunyi bocor pendek sinkron; selotip sobek, handle bergerak, sepatu/roll sepeda, ambience kampung rendah. Bunyi ketawa/aksi bila diperlukan original/berizin, tanpa BGM/rekaman musik yang tidak diizinkan. Foley uji pompa berbeda dari bocor. FloatingCaptions sesuai brand, subtitle sinkron word alignment dan safe zone; CTA hanya caption/pin.
4. Lint/TS, uji determinism seek, uji foot-lock/contact/pump states dan regressions/registry legacy. Cek Full Quality & Fast Preview; laporkan frame review. Jangan render master sebelum Studio disetujui Eric, jangan publish. Fallback safe only if needed.

## Checklist QA

- Hook terbaca dalam 3–5s; alasan kerusakan terlihat dan tidak diklaim penyebab semua pompa bocor. Status awal, rusak, percobaan selotip batal, pengakuan, perbaikan offscreen berizin, uji sukses, barang kembali pemilik terlihat. Tidak ada benda teleport/berubah merek/warna.
- Wawan punya kebutuhan dan suara/reaksi sendiri; tidak dipermalukan; Ijal memilih pengakuan sebelum bisa lolos, menanggung waktu/biaya nyata, tidak sekadar janji. Tidak ada pressure gauge/price claim/ajaran hukum, merek, receipt data asli, maupun identitas nyata. Sepeda kempis tidak ditunggangi.
- QA geometri pada handoff batal & uji: satu pompa, tangan dan gagang tetap terhubung saat mendorong, selang tidak clipping dengan ban/tubuh, kedua kaki menapak saat berhenti, tidak ada foot-slide/pose snap, vendor note diterima. Uji 0–120, 1620–1830, 2760–3150, 3150–3299. Cek kamera portrait tanpa occlusion tangan, eyeline, subtitle, ending tepat.
- Review actual durasi 90–120s (ideal 105–115) dan ending selesai per video, bukan cliffhanger. No publish tanpa consent; ide/rig/voice Wawan kandidat.

## Packaging dan eksperimen

**Judul:** Pinjam Pompa Lima Menit, Baliknya Jadi Suling  
**Cover:** PINJAM 5 MENIT… / BALIK RUSAK? — Ijal pegang selang lepas, Pak Wawan tampak menunggu, negative space aman untuk grid; jangan spoiler servis atau kepercayaan pulih.  
**Caption:** Niatnya pinjam sebentar, eh balikinnya harus bawa keberanian juga. Pernah nggak rusakkin barang pinjaman terus bingung mau ngomong apa? 😭 #kokbisagini #duniaijal #ceritaijal #tetangga  
**Pin:** Kalau barang pinjaman rusak di tangan kamu, biasanya langsung bilang atau cari solusi dulu? 😅  
**Hipotesis:** bunyi bocor + gestur panik mendorong skip rendah; tension tangan tertahan dan pengakuan mendorong retention; payoff trust mendorong share dan komentar pengalaman. Ukur komprehensibilitas frame0 saat mute, 3s/skip, retention sekitar pengakuan dan konsekuensi; share/reach, comments dan follower conversion pada matched age 24h/72h/7d. Jangan menyimpulkan kausalitas/mengejar ragebait. Jangan display A/B hook berbeda beruntun pada konten sama tanpa rencana Eric.

## Sumber dan alasan

1. [Hukumonline — Tanggung Jawab Tetangga yang Meminjam Sepeda Motor Hingga Rusak](https://www.hukumonline.com/klinik/a/tanggung-jawab-tetangga-%20yang-meminjam-sepeda-motor-hingga-rusak-lt54af6013a0cc1/) (konsultasi historis, akses 2 Jan 2027). Pertanyaan publik tentang barang pinjaman yang kembali rusak dan tanggung jawab. Kasus kendaraan melibatkan keadaan hukum berbeda, bukan referensi putusan untuk pompa; PRD tidak menyampaikan klaim hukum.
2. [detik's Advocate — Moge Saya Dipinjem Teman dan Rusak karena Kecelakaan, Siapa yang Perbaiki?](https://news.detik.com/berita/d-6101335/moge-saya-dipinjem-teman-dan-rusak-karena-kecelakaan-siapa-yang-perbaiki) (2022, akses 2 Jan 2027): pertanyaan pembaca tentang siapa menanggung kerusakan saat peminjam menganggapnya tidak disengaja. Sinyal konflik tanggung jawab dan hubungan, bukan salinan kasus atau bukti prevalensi.
3. [Topeak — HOSE replacement kit](https://www.topeak.com/global/en/product/454-hose-replacement-kit) (akses 2 Jan 2027): produsen memperlihatkan suku cadang selang untuk model pompa tertentu. Mendukung kemungkinan cerita perbaikan yang wajar **jika kompatibel**, bukan semua pompa bisa diservis atau sparepart dijamin tersedia. Tidak gunakan merek/angka pada gambar.
4. [r/indonesia — Yang suka ngutang tapi gak bayar](https://www.reddit.com/r/indonesia/comments/134yink/yang_suka_ngutang_tapi_gak_bayar/) (2023, akses 2 Jan 2027): salah satu komentar publik menyinggung rasa kapok bila barang pinjaman kembali rusak. Diskusi utamanya uang dan pengalaman individu; hanya sinyal sosial, bukan survei atau kisah pengirim DM. Tidak kutip username/komentar secara literal.

**Batas data:** sumber historis dan diskusi publik memberi alasan relevansi editorial, bukan klaim berapa persen tetangga Indonesia berbuat demikian. Isi komentar terbaru akun @kokbisa.gini tidak terverifikasi pada riset ini. Fiksi ini tidak mengadaptasi orang nyata, tidak menargetkan individu, dan belum merupakan keputusan tayang.
