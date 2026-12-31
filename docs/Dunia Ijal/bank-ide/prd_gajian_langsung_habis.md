# PRD Standalone — Gajian, Langsung Habis

**Slug usulan:** `standalone-gajian-langsung-habis` | **Status:** Naskah lengkap, kandidat produksi (belum dijadwalkan/dirender)  
**Riset:** 27 Desember 2026 | **Skor konsep awal (editorial):** 43/50 (relatability/originality/emotional impact/discussion potential/production feasibility: 10/8/10/9/6)  
**Format:** Fiksi original `@kokbisa.gini`, episodik dalam dunia Ijal pasca-finale S4. Cerita tuntas satu video, bukan S5 atau adaptasi Curhat Anonim; kejadian baru menjadi canon saat dipilih dan benar-benar diproduksi.  
**Output:** 1080×1920, 9:16, 30 fps, target 78 detik (2340 frame). Timing di bawah adalah target editorial, bukan timing TTS aktual.

## 1. Creative brief

Sisi pribadi Mas Dimas, yang biasanya terlihat stabil dan suportif. Kandidat memperkenalkan fakta baru ia membantu kebutuhan keluarga; belum dikunci sampai episode dipilih. Tidak menyebut gaji pasti karena belum ada canon dan tak perlu. Uang, relasi keluarga dan rasa sungkan; bukan kantor toxic.

**Hook frame 0:** `GAJIAN • SISA 150 RIBU`  
**Konflik:** Mas Dimas menyisakan Rp150 ribu setelah pos tanggungan dan menunda kebutuhan pribadi.  
**Twist:** Keluarga sebelumnya mengira ia mampu; Dimas berani bicara terbuka dan ibu bersedia menyusun pembagian biaya bersama.  
**Ending/payoff:** Tidak semua masalah selesai, tapi Dimas memasukkan satu pos kebutuhan sendiri dan merasa didengar.  
**DM-share trigger:** “Gua juga perlu punya ruang buat diri sendiri.”

## 2. Cast dan aset

- Mas Dimas: `MasDimasCharacter3D`, `voice_n7za1a7s4hqu`, tetap ramah tapi sisi rapuh. Ijal: `IjalCharacter3D`, `voice_8mhh7inxn16e`, tetap sopan ke senior. Ibu Mas Dimas baru sebatas chat offscreen (tanpa menentukan nama, penampilan atau voice); jangan pakai rig Bu Sinta.
- `OfficeDeskSet` PT Nusantara untuk satu beat saja, `BedroomSet3D` untuk suasana pribadi. **Aset ideal:** Rumah/kos modular P1 (ruang tengah, meja makan) dan Warung P0-B untuk Ijal ngobrol; fallback kamar + bangku existing. Aset baru belum tersedia.

Jaga keseluruhan desain, suara, hubungan dan perilaku canon. Gunakan `season3Quality={true}` pada cast lama yang mendukung. Tokoh baru offscreen/chat tidak perlu rig atau suara tambahan. Jangan tampilkan badge S4/SW. [Panduan Dunia Ijal dan roadmap aset](../studio/WORLD_AND_ASSET_ROADMAP.md). Set yang diusulkan tapi belum ada tidak boleh disebut siap; fallback yang tercantum tetap boleh digunakan.

## 3. Naskah produksi lengkap

Rentang scene [awal, akhir); timing editorial, sinkronkan ke VO aktual. Dialog final editorial, teks panel tidak perlu dibacakan. Tidak ada narator pembuka. 

### S1 — s1_gajian (00:00–00:10 | 300f)
- **00:00–00:03** Notif “GAJI MASUK” lalu HUD `SISA Rp150.000`. Dimas (VO pelan): “Gajian. Sisa seratus lima puluh ribu.” CU napas.
- **00:03–00:10** Pos anggaran: kebutuhan rumah, kos, transport/makan, tagihan, kebutuhan keluarga. Tidak tampilkan gaji atau detail medis/nomor rekening. Dimas tutup keranjang belanja sepatu.

### S2 — s2_diri (00:10–00:24 | 420f)
- **00:10–00:17** Desk/cut outdoor. Ijal: “Mas, kemarin mau beli sepatu, jadi?” Dimas: “Belum, Jal. Nanti aja.”
- **00:17–00:24** Ijal: “Mas juga bilang nanti bulan lalu.” Dimas ketawa kecil: “Iya. Kayaknya kata favorit saya sekarang nanti.” Cut sepatu lama.

### S3 — s3_jujur (00:24–00:40 | 480f)
- **00:24–00:32** Malam di ruang tengah/kamar. Pesan ibu “Uangnya sudah masuk, Nak. Makasih. Kamu cukup?” Dimas ketik “Cukup kok”, hapus.
- **00:32–00:40** Dimas (voice note lembut): “Sebenernya bulan ini agak mepet, Bu. Ada kebutuhan yang belum bisa saya beli.” Hening singkat, kilap HP.

### S4 — s4_bicara (00:40–00:58 | 540f)
- **00:40–00:48** Balasan ibu “Kok baru bilang? Ibu kira masih bisa nyisihin.” Dimas (VO): “Saya seneng bisa bantu rumah. Cuma kadang lupa kalau saya juga perlu punya ruang buat diri sendiri.”
- **00:48–00:58** Dimas: “Kita hitung bareng ya, Bu?” Chat ibu “Iya, Nak. Kita obrolin sama yang lain. Jangan dipikul sendiri.” Tahan 4 detik. Tidak menjanjikan uang tambahan.

### S5 — s5_anggaran (00:58–01:18 | 600f)
- **00:58–01:08** `BULAN BERIKUTNYA`. HUD anggaran “Kebutuhan pribadi — masuk daftar”. Ijal: “Mas, ngopi?” Dimas: “Boleh, tapi yang sesuai budget.” Senyum.
- **01:08–01:18** Ijal: “Siap, Mas. Gua juga lagi hemat.” Dua gelas kopi, mereka ketawa. Dimas menatap sepatu lama tanpa malu. Teks akhir “Bantu keluarga, jangan lupa diri sendiri.”

## 4. Implementasi Remotion & TTS

- Folder usulan `src/episodes/standalone-gajian-langsung-habis/` (buat saat ide dipilih, bukan sekarang). Ikuti pola episode multi-dialog terbaru: `script.json`, `timing.json`, `Video.tsx`, `scenes/`, data/props seperlunya, registrasi komposisi + Still di `src/Root.tsx`.
- Tiap baris dialog menjadi satu `lines[]` beat unik dengan `speaker`, `voice` eksplisit sesuai cast di atas, `style` bahasa Inggris sesuai emosi, `text` fonetik Indonesia, `pause_after_ms` 100–250 sesuai beat (boleh lebih untuk reaksi bermakna). Model `gemini-3.8-flash-lite-tts` default; `gemini-3.8-flash-tts` untuk hook dan payoff emosional. Jangan mengandalkan `tts_text` saja untuk pengucapan. Gunakan "gua/lu" dan "saya/Pak/Bu" sesuai hubungan.
- `vo_delay_frames` awal 6–8, hook visual sudah ada frame 0; transisi cut/J-cut, tidak ada intro/logo; perubahan framing atau detail visual tiap 2–4 detik tanpa memotong reaksi penting. Overlay sederhana 2D bila bukan komponen existing, bukan 3D baru.
- Fredoka untuk headline/subtitle, Plus Jakarta Sans untuk HUD, cream/amber kontras tinta; subtitle mengikuti word timestamp, area di atas y=1480, margin kanan ≥140 px, tahan angka/bukti penting minimal 105 frame. Tanpa emoji OS di overlay. Jaga cover crop 4:5 dan zona aman lintas platform.
- Gunakan SFX/BGM original proyek yang sudah tersedia setelah cek nama file; cue deskriptif bukan nama file yang dikarang. BGM rendah, beri ruang dialog, tidak ada musik berlisensi eksternal; normalisasi audio sesuai workflow proyek.
- Jalankan `.venv/bin/python scripts/generate_audio.py --episode standalone-gajian-langsung-habis`, baca timing aktual, cek apakah VO muat, pendekkan jeda tak perlu sebelum menambah durasi. `npm run lint`, `npx remotion compositions`, preview frame 0–89, semua cue angka, transisi, akhir dan cover; render dengan ID komposisi aktual. Jangan pakai ID yang belum diregistrasi.
- Acceptance: hook terlihat tanpa suara pada frame 0 dan taruhan terdengar dalam 3 detik, aktor tidak tumpang tindih, overlay tidak menutup ekspresi, alur dimengerti tanpa konteks seri, payoff tuntas, tidak ada klaim hukum/keuangan universal, tanpa watermark platform.

## 5. Paket distribusi (draft, tidak menjadwalkan/publikasi)

- **Cover:** GAJIAN / SISA 150 RB, Mas Dimas dan HP.
- **Caption IG/TikTok/FB:** Kadang orang yang paling terlihat mampu justru sering bilang 'nanti' untuk kebutuhannya sendiri.
- **Judul YouTube Shorts:** Gajian, Kok Sisa Rp150 Ribu?
- **Pin comment:** Hal buat diri sendiri apa yang paling sering lu tunda?
- **Eksperimen:** Pantau hook/skip 3s bila tersedia, AVD relatif durasi, shares per 1.000 views, saves dan jenis komentar, bandingkan umur publikasi 24 jam/72 jam/7 hari hanya bila tersedia; tidak menjamin viral.

## 6. Riset dan batas klaim

- [Media Keuangan Kemenkeu: Generasi sandwich, 15 November 2026](https://mediakeuangan.kemenkeu.go.id/article/show/generasi-sandwich-7-cara-mengelola-keuangan-agar-masa-depan-tetap-terjaga): inspirasi fenomena beban lintas generasi. Angka rekaan, bukan kisaran gaji umum, saran finansial personal atau formula universal.

Nama, percakapan, nilai ilustratif dan kejadian adalah fiksi. Hubungan yang sudah terjadi dalam S1–S4 dipertahankan; kejadian/relasi baru masih kandidat cerita. Sumber hanya inspirasi fenomena, bukan bukti bahwa cerita terjadi. Skor adalah penilaian editorial, bukan data prediksi performa.
