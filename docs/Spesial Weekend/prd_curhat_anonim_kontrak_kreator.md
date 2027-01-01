# MASTER PRD — Spesial Weekend | Bangun Akun dari Nol, Kontrak Nggak Diperpanjang

**Status:** Kandidat naskah, belum VO/produksi/tayang. **Slot usulan:** SW05 (usulan). **Skor editorial:** 45/50 (relatability 9, originality 8, emotional impact 10, discussion 9, feasibility 9) (penilaian kreatif, bukan prediksi performa).

## Premis, konflik, dan payoff
Seorang pekerja kreatif membangun akun sosial media perusahaan. Setelah kecelakaan dalam perjalanan kerja dan masa pemulihan, ia kembali mendapati kerabat pemilik sudah mendampingi pekerjaannya. Evaluasi tim dan pembagian kanal tidak menuntaskan persoalan; ia diminta mengajari pengganti sambil menyelesaikan proyek lain, lalu mendapat pemberitahuan kontrak tidak diperpanjang. Ending: ironi keahlian yang diminta untuk diwariskan pada saat kabar kerja sendiri menggantung; tidak menciptakan kemenangan palsu.

**Fakta dari versi pengirim yang boleh diadaptasi:** Menurut pengirim, membangun akun dan mengajari kolaborasi; kecelakaan saat berangkat kerja, operasi dan pemulihan; rekan menjenguk sementara pengirim mengatakan tidak mendapat pertanyaan kabar dari atasan; posisi diisi orang dekat keluarga pemilik, tetap mendampingi setelah kembali; evaluasi output dua orang, kanal dipisah, pengirim menyebut kanalnya bertumbuh sementara kanal lain stagnan dan memakai ulang konten; diminta handover dan mengajari sambil menuntaskan proyek, kontrak berakhir dan tidak diperpanjang tanpa alasan rinci menurut pengirim.

**Yang tidak diketahui / dilarang diasumsikan:** Identitas instansi, hubungan keluarga persis, tanggal/lokasi kecelakaan, detail luka, jenis pekerjaan sebelumnya, angka insight, siapa yang memutuskan, motif nepotisme, status hukum kontrak, pekerjaan berikutnya.

**Diferensiasi:** Kemiripan tema ordal dengan main series harus diimbangi POV pekerja kreatif, proses pemulihan, dashboard pembagian kanal dan akhir reflektif, bukan salin plot Ijal/Raka atau menyebut kerabat sebagai fakta motif.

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
Ijal host; Beni (samaran) sweater netral/hair distinct, karyawan baru samaran dengan siluet berbeda, petugas HR generik, rekan fiktif. Ruang editing/office existing modifikasi meja monitor, dashboard sintetis kanal A/B tanpa logo atau angka, kamar pemulihan generik, folder HANDOVER dan proyek desain generik, tanpa luka grafis.

## Naskah lengkap & timeline (target 110s / 3300 frame)
### 000–005s · frame 0–149 · Hook
**Visual/kamera:** Beni sedang menjelaskan editor di monitor, di sebelahnya folder handover; cut cepat ke surat kontrak sintetis tanpa identitas. Teks 'DISURUH NGAJARIN PENGGANTI?'.

**Ijal** (heran): “Dia yang bangun akun kantornya. Terus dia disuruh ngajarin penggantinya.”

**Audio & acting:** Klik mouse lalu kesenyapan.

### 005–018s · frame 150–539 · Dari awal
**Visual/kamera:** Beni menyusun kalender konten, edit video dan merapikan kartu kolaborasi generik. OTS keyboard; sintetis tanpa hasil konten asli.

**Ijal** (akrab): “Beni, nama samaran, cerita kalau dia ikut bangun akun perusahaan dari awal. Bukan cuma bikin konten, dia juga ngajarin tim cara kolaborasi dengan pihak luar.”

**Audio & acting:** Keyboard, kertas, transisi sketsa ke monitor.

### 018–033s · frame 540–989 · Kecelakaan dan pemulihan
**Visual/kamera:** Tas dan helm di meja, label 'MASA PEMULIHAN', Beni duduk di rumah dengan plester generik non-grafis. Rekan mengantar minuman sebagai metafora kunjungan, bukan rekonstruksi kejadian spesifik.

**Ijal** (serius): “Semuanya berubah setelah dia kecelakaan saat berangkat kerja. Dia harus menjalani perawatan dan pemulihan. Katanya, yang datang menjenguk teman-teman kantor, bukan atasannya.”

**Audio & acting:** Ambience rumah tenang, tidak ada suara tabrakan atau luka.

### 033–048s · frame 990–1439 · Balik kerja, posisi berubah
**Visual/kamera:** Beni kembali, melihat orang lain di meja sebelah, dua monitor. Cut kartu evaluasi generik. Kamera sedikit rendah pada Beni, bukan villain framing.

**Ijal** (menahan heran): “Pas dia balik, pekerjaannya sudah diisi orang yang menurut dia dekat dengan keluarga pemilik. Mereka akhirnya kerja bareng. Tapi hasil mereka berdua malah dianggap seperti kerja satu orang.”

**Beni** (bingung): “Terus, yang kurang dari kerjaan gue apa?”

**Audio & acting:** Kursi bergeser, dialog ilustratif, jeda tatapan.

### 048–063s · frame 1440–1889 · Kanal dibagi
**Visual/kamera:** Split frame 3D dua workstation. Dashboard ilustratif A naik dan B datar tanpa angka atau platform logo. Konten contoh berupa ikon generik yang sama, bukan karya asli.

**Ijal** (objektif): “Akhirnya tugas mereka dibagi. Beni pegang satu kanal, rekannya kanal lain. Menurut Beni, kanal yang dia pegang terus tumbuh, sementara kanal satunya belum banyak berkembang.”

**Audio & acting:** Keyboard, klik timeline, jangan menambah angka statistik atau suara meme.

### 063–080s · frame 1890–2399 · Harus mengajari sambil bekerja
**Visual/kamera:** Beni mendemokan workflow ke rekan; layar kedua menyala proyek desain. Over-the-shoulder dan cut reaksi lelah. Tidak membuat rekan berperilaku jahat.

**Ijal** (getir): “Bukannya selesai, evaluasinya malah diperpanjang. Dia diminta serah terima semua pekerjaan dan ngajarin rekannya. Di saat yang sama, dia masih harus menyelesaikan proyek baru.”

**Beni** (lelah tapi sopan): “Oke, gue jelasin langkahnya dari awal.”

**Audio & acting:** Alt-tab, suara mouse, jeda tatapan; handover fisik folder.

### 080–098s · frame 2400–2939 · Keputusan kontrak
**Visual/kamera:** Pintu HR terbuka; shot dua arah dan close-up mata Beni. Surat generik ‘KONTRAK BERAKHIR’ tanpa nomor, logo, atau fotokopi. Flash of monitor kerja terdahulu sebagai visual ingatan.

**Ijal** (pelan): “Sampai akhirnya, dia dipanggil HR. Katanya kontraknya berhenti di akhir bulan.”

**Beni** (panik tertahan): “Boleh tahu alasannya?”

**HR** (netral): “Kontraknya nggak diperpanjang.”

**Ijal** (getir): “Menurut dia, nggak ada penjelasan lebih lanjut.”

**Audio & acting:** Dead air setelah jawaban, tanpa musik dramatis berlebih.

### 098–110s · frame 2940–3299 · Payoff
**Visual/kamera:** Beni menutup folder handover dan menatap meja yang sudah kosong (ilustrasi). Host close-up. Tidak mengarang pekerjaan baru atau perusahaan gagal.

**Ijal** (empati): “Orang yang dulu diminta membangun, akhirnya juga diminta ngajarin cara menggantikan dirinya. Kalau kerja lu dinilai, menurut lu penilaiannya harus berdasarkan apa?”

**Audio & acting:** Kertas ditutup, napas, akhir motif SW.

## Manifest Gemini VO
Nama file relatif di folder VO episode yang disetujui. Teks ini sama persis dengan naskah; emosi adalah arahan, bukan dibacakan. Durasikan menurut hasil asli, sisa waktu untuk aksi natural/jeda/cut. Jangan mengisi seluruh scene dengan suara.

| File | Speaker / arahan | Teks |
|---|---|---|
| `s01_ijal.wav` | Ijal · heran | Dia yang bangun akun kantornya. Terus dia disuruh ngajarin penggantinya. |
| `s02_ijal.wav` | Ijal · akrab | Beni, nama samaran, cerita kalau dia ikut bangun akun perusahaan dari awal. Bukan cuma bikin konten, dia juga ngajarin tim cara kolaborasi dengan pihak luar. |
| `s03_ijal.wav` | Ijal · serius | Semuanya berubah setelah dia kecelakaan saat berangkat kerja. Dia harus menjalani perawatan dan pemulihan. Katanya, yang datang menjenguk teman-teman kantor, bukan atasannya. |
| `s04_ijal.wav` | Ijal · menahan heran | Pas dia balik, pekerjaannya sudah diisi orang yang menurut dia dekat dengan keluarga pemilik. Mereka akhirnya kerja bareng. Tapi hasil mereka berdua malah dianggap seperti kerja satu orang. |
| `s05_beni.wav` | Beni · bingung | Terus, yang kurang dari kerjaan gue apa? |
| `s06_ijal.wav` | Ijal · objektif | Akhirnya tugas mereka dibagi. Beni pegang satu kanal, rekannya kanal lain. Menurut Beni, kanal yang dia pegang terus tumbuh, sementara kanal satunya belum banyak berkembang. |
| `s07_ijal.wav` | Ijal · getir | Bukannya selesai, evaluasinya malah diperpanjang. Dia diminta serah terima semua pekerjaan dan ngajarin rekannya. Di saat yang sama, dia masih harus menyelesaikan proyek baru. |
| `s08_beni.wav` | Beni · lelah tapi sopan | Oke, gue jelasin langkahnya dari awal. |
| `s09_ijal.wav` | Ijal · pelan | Sampai akhirnya, dia dipanggil HR. Katanya kontraknya berhenti di akhir bulan. |
| `s10_beni.wav` | Beni · panik tertahan | Boleh tahu alasannya? |
| `s11_hr.wav` | HR · netral | Kontraknya nggak diperpanjang. |
| `s12_ijal.wav` | Ijal · getir | Menurut dia, nggak ada penjelasan lebih lanjut. |
| `s13_ijal.wav` | Ijal · empati | Orang yang dulu diminta membangun, akhirnya juga diminta ngajarin cara menggantikan dirinya. Kalau kerja lu dinilai, menurut lu penilaiannya harus berdasarkan apa? |

## Brief Codex / Gemini Visual
Visualize kerja kreatif melalui gesture mouse, pose monitor, lip-sync percakapan HR dan kontras pemulihan–kantor. Jangan menggunakan tampilan akun nyata, logo aplikasi, grafik numerik, wajah atau detail keluarga. Hindari gore, bahkan stylized. Jangan gambarkan rekan bodoh; data hanya visual kualitatif versi Beni. Handover dan kontrak berakhir jadi klimaks, bukan tuduhan penyebab.

## Paket distribusi (draft, belum disetujui untuk publish)
**Thumbnail:** BANGUN AKUN / MALAH DIGANTIKAN.

**Judul Shorts:** Bangun Akun dari Nol, Kontrak Nggak Diperpanjang | Curhat Anonim

**Caption IG/FB/TT:** Setelah masa pemulihan, seorang pekerja kreatif kembali dan mendapati pekerjaannya berubah. Dia diminta serah terima dan mengajari rekan, lalu kontraknya tidak diperpanjang, menurut curhatnya. Evaluasi kerja yang adil itu menurut lu gimana?

**Disclaimer caption:** Berdasarkan curhat dari sudut pandang pengirim. Nama, instansi, rupa dan detail identitas disamarkan; adegan serta dialog merupakan dramatisasi. Bukan penetapan fakta hukum atau tuduhan kepada pihak tertentu.

**Pinned comment:** Menurut lu, penilaian kerja yang adil itu kayak gimana?

## QA khusus episode
- [ ] Hubungan keluarga diringkas dan disampaikan sebagai versi pengirim, tanpa menetapkan motif.
- [ ] Tidak ada luka grafis, nama akun, logo, angka insight atau dokumen asli.
- [ ] Visual dashboard hanya ilustrasi kualitatif, label dramatisasi.
- [ ] Tidak menyimpulkan pelanggaran ketenagakerjaan atau mengarang outcome.
