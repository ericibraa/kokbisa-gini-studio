# MASTER PRD — Spesial Weekend | Admin Gudang, Kerjaan Satu Gudang

**Status:** Kandidat naskah, belum VO/produksi/tayang. **Slot usulan:** SW03 (rekomendasi utama; belum dikunci). **Skor editorial:** 47/50 (relatability 10, originality 8, emotional impact 10, discussion 10, feasibility 9) (penilaian kreatif, bukan prediksi performa).

## Premis, konflik, dan payoff
Satu admin masuk ke gudang yang berantakan, merapikan semuanya, lalu tanpa atasan langsung mengurus hampir seluruh operasional termasuk pembelian. Jam pulangnya makin malam tanpa bayaran lembur menurut curhatnya. Kontrak berakhir, ia memilih kesempatan baru dengan level dan gaji lebih baik. Dua pengganti berturut-turut pergi; posisi itu akhirnya dikerjakan dua orang. Payoff lahir dari beban yang selama ini tidak kelihatan, bukan balas dendam.

**Fakta dari versi pengirim yang boleh diadaptasi:** Pekerja admin inventory, stok selisih, administrasi dan arsip berantakan, tanggung jawab gudang dan pembelian tanpa kepala gudang/manajer langsung, sering pulang malam dan mengaku tidak menerima uang lembur, kontrak habis lalu dapat pekerjaan lebih tinggi jabatan/gaji; menurut kabar yang diterima dua pengganti sebelumnya pergi dan kini dua orang menangani posisinya.

**Yang tidak diketahui / dilarang diasumsikan:** Nama perusahaan, nominal gaji, lama bekerja, alasan dua pengganti berhenti, siapa yang memberi kabar, apakah pembagian tanggung jawab sekarang identik; jangan menyatakan sebab atau membuat mantan atasan memohon balik.

**Diferensiasi:** Bukan SW01 versi gudang: fokus ketimpangan beban kerja dan pengakuan setelah kontrak berakhir, bukan perusahaan lumpuh karena satu orang. Bukan S1/S2 yang mengandalkan antagonis; payoff visual dua kursi dan dua orang.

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
Ijal host teal, Ardi (samaran) baju kerja sederhana warna abu biru, dua pemeran pengganti berbeda siluet, rekan generik non-canon. WarehouseSet modular: rak kardus generik, meja admin, map, daftar stok fiktif tanpa angka sensitif, barcode/scan ilustratif, jam dinding, pintu keluar. Ruang kerja baru cukup dua shot berbeda lighting, tanpa nama merek.

## Naskah lengkap & timeline (target 110s / 3300 frame)
### 000–005s · frame 0–149 · Hook: satu jabatan, segudang kerja
**Visual/kamera:** Cold open handheld-like push-in: Ardi di meja, kiri map, kanan kardus datang, tangan pindah antara daftar dan rak. Teks tengah aman: JABATAN ADMIN / TANGGUNG JAWAB SATU GUDANG.

**Ijal** (ceplas-ceplos): “Jabatannya admin. Tapi yang ngurus satu gudang, cuma dia.”

**Audio & acting:** Kardus ditaruh, kertas berdesir, reaksi alis Ardi; tidak ada intro panjang.

### 005–018s · frame 150–539 · Hari-hari awal
**Visual/kamera:** Cut host singkat, kemudian wide gudang, close-up stok fisik vs daftar, map menumpuk. Bukan template HUD angka; discrepancy cukup simbol generik.

**Ijal** (penasaran): “Ini cerita Ardi, nama samaran. Waktu pertama masuk, dia nemu stok yang selisih, administrasi acak-acakan, sama arsip yang berantakan.”

**Ardi** (tarik napas): “Oke. Yang ini kita beresin dulu.”

**Audio & acting:** Tape, gesek kertas; ekspresi bingung menjadi fokus.

### 018–032s · frame 540–959 · Pelan-pelan rapi
**Visual/kamera:** Match cut map berantakan ke rapi, kardus dipindah dengan tangan benar-benar memegang, checkmark ringan. Ardi menghela napas puas, kamera bergerak mengikuti.

**Ijal** (apresiatif): “Satu-satu dia cocokin. Barang dicek, data dibenerin, arsip diatur. Pelan-pelan, pekerjaan yang numpuk tadi akhirnya kelar.”

**Ardi** (lega): “Nah. Sekarang kalau nyari barang, nggak perlu bongkar semuanya.”

**Audio & acting:** Scan lembut dan suara langkah, musik ringan tetapi tidak berlebihan.

### 032–048s · frame 960–1439 · Jabatan tetap, beban bertambah
**Visual/kamera:** Track pendek dari meja admin ke rak lalu meja pembelian; Ardi sama di tiap tempat. Frame ada kursi kepala gudang kosong sebagai metafora ilustratif, bukan bukti struktur fisik asli.

**Ijal** (heran): “Masalahnya, di bagian gudang dia nggak punya kepala gudang atau manajer langsung. Jadi urusan stok, penyimpanan, sampai pembelian barang, dia juga yang pegang.”

**Ardi** (ngomel tipis): “Lah, balik lagi ke gue semua?”

**Audio & acting:** Ponsel bergetar, kardus, kursi digeser; sisakan jeda reaksi.

### 048–063s · frame 1440–1889 · Pulang malam
**Visual/kamera:** Match cut jam dinding dari sore ke malam (tanpa angka spesifik), gudang sepi, Ardi masih cek daftar. Tas tergeletak. Tidak ada adegan atasan memaksa yang tidak tercatat.

**Ijal** (getir): “Katanya, dia sering pulang malam buat beresin kerjaan itu. Uang lembur? Nggak pernah dia terima. Lama-lama, orang yang awalnya semangat pun mulai jenuh.”

**Audio & acting:** Ambience gudang makin sunyi, printer berhenti, helaan napas; bukan montase panjang kosong.

### 063–078s · frame 1890–2339 · Kontrak habis, buka pintu baru
**Visual/kamera:** Ardi menutup map, melepas lanyard generik, pindah lewat match cut pintu ke meja tempat kerja baru. Cahaya lebih hangat. Hindari tampilkan dokumen nyata atau nama posisi yang belum diketahui.

**Ijal** (lega): “Pas kontraknya habis, syukurnya Ardi dapat kerja di tempat lain. Jabatannya naik, gajinya juga lebih tinggi. Kali ini, dia punya kesempatan buat mulai lagi.”

**Ardi** (tersenyum kecil): “Alhamdulillah.”

**Audio & acting:** Ritsleting tas, pintu, ambience baru. Jeda senyum.

### 078–097s · frame 2340–2909 · Twist: ternyata perlu dua orang
**Visual/kamera:** Kembali ke set lama melalui label KABAR SETELAHNYA. Dua pergantian tokoh secara transisi jelas, jangan perlihatkan motif resign; lalu dua meja/dua orang sedang bekerja. Ijal melihat ponsel fiktif, menghitung jari satu lalu dua.

**Ijal** (menahan tawa): “Nah, ini bagian yang bikin gue bengong. Dari kabar yang Ardi terima, pertama ada pengganti. Pergi. Pengganti berikutnya juga pergi. Terakhir, katanya sekarang posisi dia diurus dua orang.”

**Ijal** (jeda kemudian nyeletuk): “Dua orang, bro. Dulu, satu admin.”

**Audio & acting:** Dua bunyi langkah keluar simbolik, deadpan beat sebelum dua orang, punchline tanpa sound kartun berlebihan.

### 097–110s · frame 2910–3299 · Payoff dan pertanyaan
**Visual/kamera:** Two-shot pembanding: Ardi satu meja lama vs dua pekerja sekarang (ilustrasi). Cut close-up host natural. Tutup dengan Ardi di meja baru, tidak pamer atau tertawa pada orang lain.

**Ijal** (hangat): “Kadang ukuran kerja seseorang baru kelihatan pas orangnya udah nggak ada. Kalau di tempat lu, ada satu jabatan tapi kerjaannya buat dua orang nggak?”

**Audio & acting:** Jeda refleksi, motif SW pendek, badge dan CTA tipis.

## Manifest Gemini VO
Nama file relatif di folder VO episode yang disetujui. Teks ini sama persis dengan naskah; emosi adalah arahan, bukan dibacakan. Durasikan menurut hasil asli, sisa waktu untuk aksi natural/jeda/cut. Jangan mengisi seluruh scene dengan suara.

| File | Speaker / arahan | Teks |
|---|---|---|
| `s01_ijal.wav` | Ijal · ceplas-ceplos | Jabatannya admin. Tapi yang ngurus satu gudang, cuma dia. |
| `s02_ijal.wav` | Ijal · penasaran | Ini cerita Ardi, nama samaran. Waktu pertama masuk, dia nemu stok yang selisih, administrasi acak-acakan, sama arsip yang berantakan. |
| `s03_ardi.wav` | Ardi · tarik napas | Oke. Yang ini kita beresin dulu. |
| `s04_ijal.wav` | Ijal · apresiatif | Satu-satu dia cocokin. Barang dicek, data dibenerin, arsip diatur. Pelan-pelan, pekerjaan yang numpuk tadi akhirnya kelar. |
| `s05_ardi.wav` | Ardi · lega | Nah. Sekarang kalau nyari barang, nggak perlu bongkar semuanya. |
| `s06_ijal.wav` | Ijal · heran | Masalahnya, di bagian gudang dia nggak punya kepala gudang atau manajer langsung. Jadi urusan stok, penyimpanan, sampai pembelian barang, dia juga yang pegang. |
| `s07_ardi.wav` | Ardi · ngomel tipis | Lah, balik lagi ke gue semua? |
| `s08_ijal.wav` | Ijal · getir | Katanya, dia sering pulang malam buat beresin kerjaan itu. Uang lembur? Nggak pernah dia terima. Lama-lama, orang yang awalnya semangat pun mulai jenuh. |
| `s09_ijal.wav` | Ijal · lega | Pas kontraknya habis, syukurnya Ardi dapat kerja di tempat lain. Jabatannya naik, gajinya juga lebih tinggi. Kali ini, dia punya kesempatan buat mulai lagi. |
| `s10_ardi.wav` | Ardi · tersenyum kecil | Alhamdulillah. |
| `s11_ijal.wav` | Ijal · menahan tawa | Nah, ini bagian yang bikin gue bengong. Dari kabar yang Ardi terima, pertama ada pengganti. Pergi. Pengganti berikutnya juga pergi. Terakhir, katanya sekarang posisi dia diurus dua orang. |
| `s12_ijal.wav` | Ijal · jeda kemudian nyeletuk | Dua orang, bro. Dulu, satu admin. |
| `s13_ijal.wav` | Ijal · hangat | Kadang ukuran kerja seseorang baru kelihatan pas orangnya udah nggak ada. Kalau di tempat lu, ada satu jabatan tapi kerjaannya buat dua orang nggak? |

## Brief Codex / Gemini Visual
Prioritaskan keseharian gudang secara fisik: Ardi berjalan antarrak, mencocokkan stok, menata map, dan berpindah meja dengan props yang benar di tangan. Visualkan satu versus dua secara jelas dan lucu tanpa menyalahkan pengganti. Buat set gudang modular (rak instanced jika sesuai) dan staging baru, bukan office set diganti nama. Kamera eye-level, OTS data, wide rak, close-up exhaustion, payoff two-shot. Jangan bocorkan dua pengganti di hook. Untuk A/B, gunakan scene twist saja setelah VO lock; jaga semua shot lain tetap sama.

## Paket distribusi (draft, belum disetujui untuk publish)
**Thumbnail:** ADMIN SATU / KERJAAN SEGUDANG.

**Judul Shorts:** Jabatannya Admin, Kerjaannya Satu Gudang | Curhat Anonim

**Caption IG/FB/TT:** Jabatan admin, tapi stok, arsip, sampai pembelian dia yang pegang. Kontrak habis, dia pindah. Kabar setelahnya bikin bengong. Pernah punya jobdesk seluas ini?

**Disclaimer caption:** Berdasarkan curhat dari sudut pandang pengirim. Nama, instansi, rupa dan detail identitas disamarkan; adegan serta dialog merupakan dramatisasi. Bukan penetapan fakta hukum atau tuduhan kepada pihak tertentu.

**Pinned comment:** Jobdesk lu pernah setara dua orang nggak? 👀

## QA khusus episode
- [ ] Jelas dua pengganti berturut-turut pergi, bukan dua orang pergi bersamaan.
- [ ] Tidak mengklaim pengganti kabur karena alasan tertentu atau perusahaan bangkrut.
- [ ] Adegan pindah kerja hangat; final dua orang terlihat jelas, bukan hanya teks.
- [ ] Gudang berasa gudang, bukan rumah/office recolor; prop dan scan sinkron.
