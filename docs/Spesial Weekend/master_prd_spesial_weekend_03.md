# MASTER PRD — Spesial Weekend | Dua Huruf, Satu Titik: Istri Mau Operasi

**Status:** Kandidat naskah, belum VO/produksi/tayang. **Slot usulan:** SW04 (usulan setelah gudang; dokumen historis SW03, nomor belum dikunci). **Skor editorial:** 46/50 (relatability 10, originality 9, emotional impact 10, discussion 9, feasibility 8) (penilaian kreatif, bukan prediksi performa).

## Premis, konflik, dan payoff
Rendi bekerja lembur, ikut mengurus anak dan rumah, tetapi tuntutan respons grup kerja menyita waktu istirahatnya. Ketika istrinya masuk rumah sakit dan perlu operasi keesokan harinya, ia meminta izin; respons atasan menurut curhatnya hanya ‘Ok.’ dengan titik. Payoff emosional: kontras antara kebutuhan keluarga dan minimnya empati, tanpa mengarang hasil operasi, pembalasan atau kejatuhan atasan.

**Fakta dari versi pengirim yang boleh diadaptasi:** Bersumber pada PRD lama SW03: perubahan manajemen, pulang lembur, mengurus rumah/anak dan membantu masak subuh, ekspektasi siaga grup, larangan cuti Senin menurut pengirim, laporan direksi, istri masuk RS dan akan operasi besok, pertanyaan urgent/emergency lalu balasan Ok., rekan kerja bereaksi. Tidak ada DM sumber asli yang tersedia dalam revisi ini; cek ulang fakta dengan Eric sebelum lock.

**Yang tidak diketahui / dilarang diasumsikan:** Jenis operasi, hasil operasi, detail medis dan identitas keluarga, status izin, motif atasan, tindakan hukum atau pembalasan; tidak boleh diisi dengan asumsi.

**Diferensiasi:** Berbeda dari beban kerja gudang: ketegangan berasal dari kebutuhan keluarga dan komunikasi pada saat genting. Naturalistic host narration dan human reaction, bukan HUD angka atau antagonis karikatur.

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
Ijal host dengan rig Premium, Rendi samaran (ayah lelah, kemeja sederhana) dan atasan generik (suara chat terpisah, ruang kerja sintetis), pasangan hanya siluet aman tanpa detail diagnosis. Rumah hangat, meja makan, mainan anak generik; kantor, ponsel dengan UI pesan fiktif, lorong ruang tunggu RS generik tanpa label nyata. Tidak memakai foto, rekam medis, atau visual operasi.

## Naskah lengkap & timeline (target 110s / 3300 frame)
### 000–005s · frame 0–149 · Hook
**Visual/kamera:** Close-up wajah Rendi menatap HP di lorong ruang tunggu; teks pesan rekonstruksi 'Besok istri saya harus operasi.' balasan 'Ok.' muncul di dekat HP, bukan menutup wajah.

**Ijal** (pelan menahan emosi): “Istri mau operasi. Balasan bosnya cuma, ‘Ok.’ Pakai titik.”

**Audio & acting:** Notif kering, tanpa musik; tahan reaksi setengah detik.

### 005–017s · frame 150–509 · Sebelum hari itu
**Visual/kamera:** Host pengantar, match cut kantor yang awalnya santai ke kalender tugas menumpuk, perubahan supervisor melalui kursi/lighting, tanpa adegan yang mengklaim percakapan asli.

**Ijal** (akrab): “Ini curhatan Rendi, nama samaran. Katanya, dulu timnya cukup nyaman. Setelah berganti manajer, aturan dan tuntutan responsnya mulai berubah.”

**Audio & acting:** Kursi kantor, ambience ketik, tempo halus.

### 017–034s · frame 510–1019 · Dua pekerjaan setelah pulang
**Visual/kamera:** Rendi pulang malam, menaruh tas, membereskan mainan, kontak visual hangat dengan keluarga; pagi menyiapkan masakan. HP berkedip. Anak tidak memiliki wajah identitas nyata.

**Ijal** (hangat): “Pulang lembur, dia masih beresin rumah, main sebentar sama anaknya. Subuh, dia bangun lagi buat bantu masak. Tapi bahkan di rumah, notifikasi grup kerja belum berhenti.”

**Rendi** (lelah): “Sebentar ya. Gue taruh HP dulu.”

**Audio & acting:** Kunci, piring, mainan, getar ponsel pelan, jeda tindakan. Dialog rumah ilustratif.

### 034–048s · frame 1020–1439 · Aturan cuti
**Visual/kamera:** Kalender Senin ditandai tanpa dokumen nyata, Rendi bekerja dengan map generik. Tangan mengambil map, OTS layar laporan tanpa nama; kamera tetap karakter.

**Ijal** (getir): “Dia cerita, hari Senin jadi susah buat cuti. Alasannya menyiapkan laporan direksi. Padahal menurut dia, tanggung jawab itu seharusnya bukan ditaruh semua ke dirinya.”

**Audio & acting:** Kertas, klik mouse, tidak ada indikator menghakimi ego.

### 048–065s · frame 1440–1949 · Kabar dari rumah sakit
**Visual/kamera:** Pindah dengan card kontekstual 'HARI ISTRINYA MASUK RS', Rendi di ruang tunggu. Jempol mengetik, layar ponsel disederhanakan. Tahan tatapan, tidak tampil kamar operasi.

**Ijal** (berat): “Sampai suatu hari, istrinya masuk rumah sakit dan harus operasi keesokan harinya. Rendi mengabari grup kerja. Dia butuh waktu buat menemani keluarga.”

**Rendi** (khawatir tapi sopan): “Pak, izin. Istri saya harus operasi besok.”

**Audio & acting:** Ambience rumah sakit netral, bunyi ketik, musik menghilang.

### 065–083s · frame 1950–2489 · Klimaks
**Visual/kamera:** OTS pesan fiktif. Bubble muncul sesuai VO, sisip close-up alis Rendi. Tidak ada cap perusahaan, tidak ada bukti chat asli.

**Atasan** (singkat dingin): “Kenapa baru ngajuin sekarang? Emang urgent atau emergency?”

**Rendi** (tertahan): “Iya Pak. Istri saya harus operasi besok. Baru masuk rumah sakit tadi sore.”

**Atasan** (datar): “Ok.”

**Ijal** (pelan): “Dua huruf. Satu titik.”

**Audio & acting:** Tahan 0,8–1 detik setelah jawaban, satu notif; hening bukan dramatisasi berlebihan.

### 083–098s · frame 2490–2939 · Tatapan dan reaksi
**Visual/kamera:** Rendi mematikan layar, rekan hanya bubble anonim berupa ringkasan teks 'Rekan kerja juga heran' bukan kutipan langsung. Close-up tangan diam, host melihat kamera.

**Ijal** (empati): “Katanya, teman-teman sekantornya juga heran dengan respons itu. Di momen ketika rumah lagi butuh dia, yang diterima malah jawaban sesingkat itu.”

**Audio & acting:** Helahan napas, ruang hening, musik lembut kembali; tidak mengarang kejadian medis.

### 098–110s · frame 2940–3299 · Refleksi
**Visual/kamera:** Ijal host, ponsel diletakkan di meja. Cut ke Rendi menatap pintu ruang tunggu; tidak menunjukkan hasil perawatan.

**Ijal** (hangat): “Satu kalimat empati mungkin nggak menyelesaikan masalah. Tapi buat orang yang lagi takut, itu berarti. Kalau lu di posisi Rendi, pengin dibales apa?”

**Audio & acting:** Outro SW lembut, tanpa CTA panjang.

## Manifest Gemini VO
Nama file relatif di folder VO episode yang disetujui. Teks ini sama persis dengan naskah; emosi adalah arahan, bukan dibacakan. Durasikan menurut hasil asli, sisa waktu untuk aksi natural/jeda/cut. Jangan mengisi seluruh scene dengan suara.

| File | Speaker / arahan | Teks |
|---|---|---|
| `s01_ijal.wav` | Ijal · pelan menahan emosi | Istri mau operasi. Balasan bosnya cuma, ‘Ok.’ Pakai titik. |
| `s02_ijal.wav` | Ijal · akrab | Ini curhatan Rendi, nama samaran. Katanya, dulu timnya cukup nyaman. Setelah berganti manajer, aturan dan tuntutan responsnya mulai berubah. |
| `s03_ijal.wav` | Ijal · hangat | Pulang lembur, dia masih beresin rumah, main sebentar sama anaknya. Subuh, dia bangun lagi buat bantu masak. Tapi bahkan di rumah, notifikasi grup kerja belum berhenti. |
| `s04_rendi.wav` | Rendi · lelah | Sebentar ya. Gue taruh HP dulu. |
| `s05_ijal.wav` | Ijal · getir | Dia cerita, hari Senin jadi susah buat cuti. Alasannya menyiapkan laporan direksi. Padahal menurut dia, tanggung jawab itu seharusnya bukan ditaruh semua ke dirinya. |
| `s06_ijal.wav` | Ijal · berat | Sampai suatu hari, istrinya masuk rumah sakit dan harus operasi keesokan harinya. Rendi mengabari grup kerja. Dia butuh waktu buat menemani keluarga. |
| `s07_rendi.wav` | Rendi · khawatir tapi sopan | Pak, izin. Istri saya harus operasi besok. |
| `s08_atasan.wav` | Atasan · singkat dingin | Kenapa baru ngajuin sekarang? Emang urgent atau emergency? |
| `s09_rendi.wav` | Rendi · tertahan | Iya Pak. Istri saya harus operasi besok. Baru masuk rumah sakit tadi sore. |
| `s10_atasan.wav` | Atasan · datar | Ok. |
| `s11_ijal.wav` | Ijal · pelan | Dua huruf. Satu titik. |
| `s12_ijal.wav` | Ijal · empati | Katanya, teman-teman sekantornya juga heran dengan respons itu. Di momen ketika rumah lagi butuh dia, yang diterima malah jawaban sesingkat itu. |
| `s13_ijal.wav` | Ijal · hangat | Satu kalimat empati mungkin nggak menyelesaikan masalah. Tapi buat orang yang lagi takut, itu berarti. Kalau lu di posisi Rendi, pengin dibales apa? |

## Brief Codex / Gemini Visual
Prioritaskan ekspresi mikro Rendi, perubahan lokasi kantor–rumah–RS lewat match cut bermakna, UI chat yang mengikuti timing. Gunakan shot 3D lebih banyak dari HUD; tampilkan kalimat/kontras balasan terbaca. Tidak memberi gambaran persalinan, luka, infus detail, atau klaim akhir. Pastikan qualifier ‘katanya/menurut curhat’ dan label dramatisasi.

## Paket distribusi (draft, belum disetujui untuk publish)
**Thumbnail:** ISTRI MAU OPERASI / DIBALAS ‘OK.’.

**Judul Shorts:** Istri Mau Operasi, Bos Cuma Balas ‘Ok.’ | Curhat Anonim

**Caption IG/FB/TT:** Di tengah urusan keluarga yang genting, respons singkat bisa terasa berat. Curhatan seorang ayah yang masih harus menyeimbangkan pekerjaan dan rumah. Kalau di posisi dia, lu pengin dapat respons apa?

**Disclaimer caption:** Berdasarkan curhat dari sudut pandang pengirim. Nama, instansi, rupa dan detail identitas disamarkan; adegan serta dialog merupakan dramatisasi. Bukan penetapan fakta hukum atau tuduhan kepada pihak tertentu.

**Pinned comment:** Kalau lu jadi atasannya, bakal balas apa?

## QA khusus episode
- [ ] Operasi disebut netral, tanpa visual medis spesifik atau hasil tak diketahui.
- [ ] Balasan ‘Ok.’ jelas dari rekonstruksi versi pengirim; 0,8–1s hening.
- [ ] Tidak menggambarkan kejatuhan atau motif atasan.
- [ ] Teks ringkas, reaksi keluarga manusiawi, tidak mengeksploitasi kesedihan.
