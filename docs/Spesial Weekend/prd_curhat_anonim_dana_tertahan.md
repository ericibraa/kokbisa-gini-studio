# MASTER PRD — Spesial Weekend | Diberhentikan, Dana Tertahan, Malah Ditagih

**Status:** Kandidat naskah, belum VO/produksi/tayang. **Slot usulan:** SW06 (usulan; rilis hanya setelah review akurasi dan consent khusus). **Skor editorial:** 42/50 (relatability 8, originality 10, emotional impact 9, discussion 9, feasibility 6) (penilaian kreatif, bukan prediksi performa).

## Premis, konflik, dan payoff
Seorang pekerja bidang kredit mengaku punya rekam kerja baik, lalu menghadapi pemeriksaan ketika sejumlah nasabah gagal bayar. Pengirim mengakui ada transaksi dengan salah satu nasabah dari hubungan usaha sebelumnya, tetapi membantah bahwa itu fraud. Menurut versinya ia diberhentikan karena konflik kepentingan, kemudian dana terkait akhir kerja tertahan dan tuntutan pengembalian sangat besar. Ending terbuka: seseorang kehilangan pekerjaannya dan belum dapat mengakses dana yang menurutnya haknya. Cerita bukan putusan hukum, jangan menganggap keluhan terbukti atau lembaga berbuat ilegal.

**Fakta dari versi pengirim yang boleh diadaptasi:** Versi pengirim: pernah bekerja di lembaga keuangan di bidang kredit, pernah mendapat penghargaan; sejumlah nasabah gagal bayar dan pemeriksaan internal dilakukan; mengaku pernah bekerja sama dengan nasabah sebelum menjadi karyawan, ada transaksi di rekening; ia membantah fraud dan mengatakan tindakan internal terkait konflik kepentingan berujung PHK; ia mengaku gaji terakhir, kompensasi akhir kerja dan dana pensiun terkait tidak dapat diakses, menyebut tuntutan pengembalian besar, tidak membayar, dana tetap tertahan menurut ceritanya. Seluruh klaim belum diverifikasi dari dokumen/pihak lain.

**Yang tidak diketahui / dilarang diasumsikan:** Nama bank, wilayah, jabatan/tahun penghargaan, tanggal kerja atau deadline, pihak pemeriksa, jumlah dana dan tuntutan persis, detail transaksi/nasabah, validitas dasar PHK, status sengketa, hasil hukum atau fraud, penjelasan pihak perusahaan. Jangan menampilkan angka tepat, memberi saran untuk menolak bayar, atau menyebut percakapan ilustratif sebagai bukti.

**Diferensiasi:** Bukan SW02 ikatan dinas dan bukan narasi sederhana ‘bos jahat’. Konflik punya nuansa: pengakuan hubungan transaksi, bantahan pengirim, temuan etik sebagaimana versi pengirim, tuntutan yang membuatnya bingung. Pertanyaan akhir tentang prosedur dan cara memperjelas informasi, bukan mengarahkan penonton menyerang.

## Standar kreatif dan pipeline
- Format satu video utuh, 1080×1920, 30 fps, H.264 + AAC; target 110 detik (3300 frame), rentang final 90–120 detik; ideal 105–115. Timeline di bawah adalah estimasi, bukan durasi TTS aktual. Audio lock menentukan frame akhir; jangan percepat suara atau menambahkan filler.
- Badge teal `SPESIAL WEEKEND • CURHAT ANONIM`; nomor episode diisi setelah Eric menyetujui urutan. Ijal sebagai host, bukan korban dan bukan bagian canon Dunia Ijal. Gunakan Premium V2.5 Ijal (identitas wajah/kacamata/sweater tetap), rig premium sebagai pilihan untuk pemeran samaran yang berbeda dari cast canon. Bentuk rambut, warna, pakaian, wajah, dan lokasi fiktif. Tidak meniru wajah, logo, identitas atau suara pengirim/atasan nyata.
- **Gemini VO terlebih dahulu**; gunakan referensi suara Ijal SW yang sudah disetujui di repo, konfigurasi voice yang sama lintas API key, dan voice baru yang berbeda untuk tokoh samaran. Baca konfigurasi dan manifest episode sebelumnya, jangan membuat voice canon baru. Rekam per baris; gaya akrab, tidak berkhotbah, jeda dan emosi hidup; transkrip/alignment per kata dari WAV final, dengarkan dan lock audio sebelum produksi visual. Dialog ilustratif, bukan transkrip asli.
- **Visual pilot (Neon / Carbon opsional):** baca `docs/Dunia Ijal/studio/PRODUCTION_PLAYBOOK.md`, brief produksi, V2.5F/G dan implementasi SW02. Neon sebagai eksperimen awal, bukan asumsi lebih baik daripada Astra; bila perlu buat A/B satu adegan dengan Carbon dalam scope yang sama. Audio lock, prompt/shot target, durasi, aset, kualitas render, dan QA identik; nilai acting, continuity, framing, keterbacaan, lip-sync, biaya/waktu. Gunakan shot/acting yang paling efektif; tidak perlu membatasi kreativitas pada satu pola. Implementasi Remotion + Three.js; reuse set dan komponen bila sesuai, buat properti baru modular seperlunya, Blender bukan renderer final. Jangan rombak global legacy atau menyentuh episode lama.
- Gunakan safe zone brand, subtitle Fredoka sesuai SW (kata aktif kuning), host teal/slate, mood sesuai lokasi. Subtitle tidak boleh menutupi wajah, tangan, aksi atau overlay; hindari full-screen HUD kecuali informasi penting. Thumbnail 9:16 dengan semua judul/wajah penting di tengah aman crop 1:1/4:5.
- Suara langkah, kain, props, ruang, keyboard/HP dan ambience harus sinkron aksi, foley berjarak dan di bawah VO. BGM original/berizin yang sudah tersedia di repo; jangan menyalin lagu atau memakai audio referensi tanpa izin. Puncak emosional boleh sunyi. Tidak perlu musik terus.
- QA Studio sebelum render final. Lint, tsc, komposisi lama tetap utuh; cek dialog, timing/subtitle, lip-sync, penempatan prop/tangan/kaki, continuity, privasi, 3–5s pertama tanpa suara, safe crop dan akhir. Render final setelah review: `npm run render -- <composition-id>`, fallback safe bila overlay/artefak gagal. Jangan render master, publish atau komentar tanpa izin Eric. Commit/push hanya file yang relevan setelah validasi; jangan commit audio mentah pribadi, screenshot, key, out atau cache.

## Gate etika dan fakta
- Sumber: curhat pribadi yang diteruskan Eric; bukan verifikasi independen. Jangan memasukkan screenshot, nama/username, foto profil, tanggal pasti, lokasi, logo, identitas instansi, atau metadata DM ke repo/visual/audio. Jangan menghubungi pengirim tanpa persetujuan Eric.
- Semua dialog dan ilustrasi kerja adalah rekonstruksi fiktif. Tampilkan `CURHAT ANONIM • DRAMATISASI` terbaca saat cerita mulai. Jangan menambah peristiwa yang tidak disebut pengirim. Jangan memberi kesimpulan hukum/diagnosis atau menebak motif pihak lain. Sebelum tayang, Eric memastikan persetujuan pengirim untuk adaptasi publik, hak privasi, akurasi fakta dan tingkat penyamaran; bila belum, tahan rilis. Tidak menampilkan bukti asli.

## Cast, aset, dan art direction
Ijal host; Fikri samaran dengan desain generik berbeda cast utama. Set kantor generik tanpa signage; map PENGECEKAN, kartu data fiktif tanpa nama, UI status dana ‘BELUM DAPAT DIAKSES’ ilustratif, meja rumah; tidak tampilkan slip, rekening, nominal, kartu identitas, dokumen hukum asli atau logo bank. Tidak ada karakter korporat berbicara tuduhan langsung.

## Naskah lengkap & timeline (target 110s / 3300 frame)
### 000–005s · frame 0–149 · Hook
**Visual/kamera:** Fikri duduk menghadap layar abstrak status dana belum dapat diakses. Hook ‘SUDAH PHK, DANA TERTAHAN?’ dengan label DRAMATISASI.

**Ijal** (serius): “Udah kehilangan kerjaan, menurut curhatnya dana akhir kerja pun belum bisa diambil.”

**Audio & acting:** Klik layar, napas hening.

### 005–018s · frame 150–539 · Awalnya berprestasi
**Visual/kamera:** Host singkat, flashback Fikri menyusun berkas kredit fiktif; penghargaan abstrak tanpa tahun, lokasi dan peringkat; bukan klaim visual dokumen.

**Ijal** (netral): “Ini cerita Fikri, nama samaran. Dia dulu bekerja di bidang kredit. Menurut ceritanya, performanya pernah dapat penghargaan. Sampai kemudian sejumlah nasabah mengalami gagal bayar.”

**Audio & acting:** Kertas, keyboard; jangan menampilkan uang fisik nasabah.

### 018–033s · frame 540–989 · Pemeriksaan
**Visual/kamera:** Ruang pemeriksaan internal generik, folder diperiksa, Fikri duduk. Visual tidak menunjukkan identitas auditor, tidak ada bukti fraud sintetis yang terlihat nyata.

**Ijal** (jelas): “Katanya, setelah itu dilakukan pemeriksaan internal atas kredit tersebut. Fikri membantah pernah menerima suap atau melakukan fraud. Tapi ada satu hal yang dia sendiri akui.”

**Audio & acting:** Kertas digeser, jeda sebelum pengakuan.

### 033–050s · frame 990–1499 · Pengakuan konflik kepentingan
**Visual/kamera:** Dua kartu timeline 'sebelum bekerja' dan 'saat bekerja' dengan garis waktu abstrak tanpa tahun. Siluet pihak usaha, lalu indikator 'hubungan transaksi' bukan grafik rekening.

**Ijal** (hati-hati): “Sebelum bekerja di lembaga itu, dia pernah punya hubungan usaha dengan salah satu nasabah. Dia cerita ada transaksi yang melibatkan namanya. Fikri menganggap transaksi itu bukan fraud, tetapi menurut ceritanya perusahaan menilai ada konflik kepentingan.”

**Audio & acting:** Transisi lembut, tanpa sirene atau stempel BERSALAH.

### 050–065s · frame 1500–1949 · PHK
**Visual/kamera:** Fikri menaruh lanyard tanpa logo di atas meja, lalu keluar kantor dengan tas. Kamera netral, tidak memvisualkan penyitaan atau tindakan intimidasi.

**Ijal** (tenang): “Menurut Fikri, pemeriksaan itu berujung pada pemberhentian. Dia bilang bisa menjelaskan transaksi tersebut. Pada akhirnya, dia menerima keputusan PHK itu.”

**Audio & acting:** Kain, langkah, pintu; jeda pandang ke belakang.

### 065–082s · frame 1950–2459 · Dana dan tuntutan
**Visual/kamera:** Di rumah, Fikri melihat status dana abstrak ‘BELUM DAPAT DIAKSES’, kartu kedua ‘TUNTUTAN PENGEMBALIAN’ tanpa angka atau bentuk surat asli. Ekspresi kaget lalu berpikir.

**Ijal** (serius): “Tapi menurut curhatnya, gaji terakhir, kompensasi terkait akhir kerja dan sisa dana pensiun belum bisa dia ambil. Dia juga bilang menerima tuntutan pengembalian uang yang nilainya jauh lebih besar dari dana yang tertahan.”

**Fikri** (bingung): “Kok jadi begini, ya?”

**Audio & acting:** Bunyi HP lembut, hening; dialog ilustratif bukan kutipan.

### 082–098s · frame 2460–2939 · Belum ada penyelesaian yang diketahui
**Visual/kamera:** Host dan Fikri di meja terpisah. Fikri menutup map dan layar; kartu 'VERSI PENGIRIM • BELUM TERVERIFIKASI' terlihat.

**Ijal** (tidak menghakimi): “Katanya dia nggak membayar tuntutan itu, dan sampai dia mengirim cerita, dana tersebut masih belum bisa dia ambil. Kita belum punya dokumen maupun penjelasan pihak perusahaan, jadi kita nggak bisa menentukan siapa yang benar.”

**Audio & acting:** Ambience rumah, bukan musik kemenangan atau bunyi pengadilan.

### 098–110s · frame 2940–3299 · Refleksi
**Visual/kamera:** Host menatap penonton, gambar folder tertutup. Tutup dengan pertanyaan, bukan ajakan menyelidiki instansi.

**Ijal** (hangat tegas): “Buat gue, ketika keputusan sebesar itu berdampak ke hidup seseorang, penjelasan yang jelas itu penting. Menurut lu, apa yang harus diperjelas supaya adil bagi semua pihak?”

**Audio & acting:** Outro SW tipis.

## Manifest Gemini VO
Nama file relatif di folder VO episode yang disetujui. Teks ini sama persis dengan naskah; emosi adalah arahan, bukan dibacakan. Durasikan menurut hasil asli, sisa waktu untuk aksi natural/jeda/cut. Jangan mengisi seluruh scene dengan suara.

| File | Speaker / arahan | Teks |
|---|---|---|
| `s01_ijal.wav` | Ijal · serius | Udah kehilangan kerjaan, menurut curhatnya dana akhir kerja pun belum bisa diambil. |
| `s02_ijal.wav` | Ijal · netral | Ini cerita Fikri, nama samaran. Dia dulu bekerja di bidang kredit. Menurut ceritanya, performanya pernah dapat penghargaan. Sampai kemudian sejumlah nasabah mengalami gagal bayar. |
| `s03_ijal.wav` | Ijal · jelas | Katanya, setelah itu dilakukan pemeriksaan internal atas kredit tersebut. Fikri membantah pernah menerima suap atau melakukan fraud. Tapi ada satu hal yang dia sendiri akui. |
| `s04_ijal.wav` | Ijal · hati-hati | Sebelum bekerja di lembaga itu, dia pernah punya hubungan usaha dengan salah satu nasabah. Dia cerita ada transaksi yang melibatkan namanya. Fikri menganggap transaksi itu bukan fraud, tetapi menurut ceritanya perusahaan menilai ada konflik kepentingan. |
| `s05_ijal.wav` | Ijal · tenang | Menurut Fikri, pemeriksaan itu berujung pada pemberhentian. Dia bilang bisa menjelaskan transaksi tersebut. Pada akhirnya, dia menerima keputusan PHK itu. |
| `s06_ijal.wav` | Ijal · serius | Tapi menurut cerhatnya, gaji terakhir, kompensasi terkait akhir kerja dan sisa dana pensiun belum bisa dia ambil. Dia juga bilang menerima tuntutan pengembalian uang yang nilainya jauh lebih besar dari dana yang tertahan. |
| `s07_bayu.wav` | Fikri · bingung | Kok jadi begini, ya? |
| `s08_ijal.wav` | Ijal · tidak menghakimi | Katanya dia nggak membayar tuntutan itu, dan sampai dia mengirim cerita, dana tersebut masih belum bisa dia ambil. Kita belum punya dokumen maupun penjelasan pihak perusahaan, jadi kita nggak bisa menentukan siapa yang benar. |
| `s09_ijal.wav` | Ijal · hangat tegas | Buat gue, ketika keputusan sebesar itu berdampak ke hidup seseorang, penjelasan yang jelas itu penting. Menurut lu, apa yang harus diperjelas supaya adil bagi semua pihak? |

## Brief Codex / Gemini Visual
Tidak ada rekonstruksi rekening, surat tuntutan, tanda tangan, dashboard bank atau screenshot asli. Gunakan icon/kartu abstrak dan acting, bukan membangun alat bukti visual. Fikri bukan tokoh Ijal; jangan membuat lembaga/atasan disebut fraud, pencuri, pemeras atau terbukti salah. Pertahankan semua qualifier di subtitle/caption/thumbnail. Sebelum produksi publik konfirmasi izin dan review risiko reidentifikasi atas rangkaian peristiwa; jika belum yakin, simpan sebagai draft saja.

## Paket distribusi (draft, belum disetujui untuk publish)
**Thumbnail:** PHK / DANA TERTAHAN?.

**Judul Shorts:** Sudah PHK, Dana Akhir Kerja Belum Bisa Diambil? | Curhat Anonim

**Caption IG/FB/TT:** Seorang pekerja menceritakan versi pengalamannya setelah pemeriksaan internal, PHK, dan sengketa dana akhir kerja. Ia mengakui hubungan transaksi sebelumnya dan membantah tuduhan fraud. Kami belum memverifikasi dokumen atau versi pihak lain. Menurut lu apa yang perlu diperjelas agar prosesnya transparan?

**Disclaimer caption:** Berdasarkan curhat dari sudut pandang pengirim. Nama, instansi, rupa dan detail identitas disamarkan; adegan serta dialog merupakan dramatisasi. Bukan penetapan fakta hukum atau tuduhan kepada pihak tertentu.

**Pinned comment:** Apa informasi yang menurut lu paling penting untuk memahami situasi ini secara adil?

## QA khusus episode
- [ ] Tidak memuat nama, jabatan spesifik, periode, wilayah, nominal, transaksi atau dokumen yang dapat mengidentifikasi orang.
- [ ] Bantahan pengirim serta penilaian konflik kepentingan sama-sama jelas sebagai klaim versi pengirim.
- [ ] Jangan beri rekomendasi hukum, jangan ajak menolak bayar/menyerang instansi, jangan menyimpulkan pihak bersalah.
- [ ] Tahan rilis jika consent atau pemeriksaan fakta belum memadai.
