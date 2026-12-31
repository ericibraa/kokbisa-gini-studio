# PRD Standalone — Beli Banyak, Buang Banyak

**Riset:** 28 Desember 2026 WIB | **Status:** Kandidat, belum dipilih, diproduksi atau dijadwalkan.  
**Slug usulan:** `standalone-beli-banyak-buang-banyak` | **POV:** Ijal + warung | **Target:** 55 detik (1650 frame), 1080×1920, 30 fps.  
**Skor editorial:** 42/50 (relatability 9/10; originality 8/10; emotional impact 8/10; discussion potential 8/10; production feasibility 9/10). Ini opini editorial, bukan prediksi performa.

Fiksi original untuk **Dunia Ijal** setelah penutupan S4, episodik tuntas. Bukan S5, bukan adaptasi Curhat Anonim, dan bukan salinan kreator lain. Kejadian dan tokoh baru belum canon. [Panduan Dunia Ijal](../studio/WORLD_AND_ASSET_ROADMAP.md).

## Creative brief

**Prioritas #5.** Komedi hemat sehari-hari dan konsumsi, bukan cerita gajian/utang. Di rumah dan Warung Pagi. 
- **Hook frame 0:** `BELI 6 BIAR MURAH. YANG DIMAKAN CUMA 2.` Ijal memandang pisang terlalu matang di keranjang, angka enam dan dua.
- **Konflik:** Ijal tergoda harga borongan karena satuannya murah, padahal hanya perlu dua.
- **Twist:** Pak Jaya, penjual, mengingatkan bahwa membeli dua buah dengan harga satuan lebih mahal tetap lebih murah secara total dari beli enam. Penjual tidak memaksa upsell.
- **Ending:** Ijal membeli dua buah, membayar sesuai harga, menertawakan kebiasaan sendiri. Tetangga warung recurring terasa nyata.
- **Alasan skor:** situasi belanja sangat umum, cerita anti-pemborosan tanpa nasihat panjang; mudah divisualkan, potensi diskusi tentang promo; karakter penjual dan prop baru relatif kecil namun wajib konsisten.

## Cast, lokasi dan aset

- Ijal `IjalCharacter3D`, `voice_8mhh7inxn16e`, casual. Pemilik Warung Pagi **Pak Jaya** nama kandidat (belum canon), pria 50-an berpostur tinggi kurus, kepala rambut menipis dengan kumis pendek, apron cokelat muda di atas polo biru tua; bukan Hendra. Voice pria dewasa ramah, ID belum ditentukan; audition dahulu. Penjual wajib terlihat saat bicara dan mengambil/menyerahkan buah, tidak ulang shortcut offscreen pilot.
- Existing: `Neighborhood` area home/corner, `CornerShop` di Frontages dengan buah yang terlihat, `marks.counter`. Cek ruang di belakang konter. Baru wajib: rig Pak Jaya, bundle enam pisang dan dua buah lepas yang bisa di-attach, keranjang kecil, label harga fiktif. Buah lama ditampilkan di teras (tidak klaim status aman dimakan). Opsional meja dapur modular; fallback meja teras, sudah cukup. 
- Tidak ada logo/brand dagang, kode QR asli, klaim harga pasar atau nutrisi.

## Naskah lengkap — timeline, dialog, shot dan aksi

Rentang waktu [awal, akhir), frame per scene pada 30 fps. Timing final mengikuti hasil TTS. Dialog bukan kutipan sumber.

### S1 — Hemat versi lama (00:00–00:09 | 270f)
- 00:00–00:03 MCU Ijal di teras, pisang yang sangat matang tampak di keranjang di bawah wajah. “Kemarin beli enam biar murah. Yang kemakan dua.” Headline f0.
- 00:03–00:09 GUI ringkas `6 buah Rp12.000 • 4 tersisa`. Ijal: “Empat keburu kelewat mateng. Duh.” Ia menaruh buah yang tidak akan dimakan ke wadah sisa organik, tidak menyatakan seluruh pisang cokelat otomatis tidak layak.
### S2 — Tergoda lagi (00:09–00:21 | 360f)
- 00:09–00:15 tracking singkat Ijal dari gang menuju warung. Cut ke Pak Jaya di balik konter sedang menata buah. “Pisang lagi, Jal?”
- 00:15–00:21 Ijal melihat papan `1 buah 3.000 / 6 buah 12.000` (harga fiktif). “Wah, enam cuma dua belas ribu. Murah dong, Pak.” Pak Jaya tersenyum melihat Ijal menunjuk tandan.
### S3 — Hitungan (00:21–00:35 | 420f)
- 00:21–00:27 two-shot. Pak Jaya: “Kemarin yang enam habis?” Ijal menggeleng: “Hehe, dua doang.”
- 00:27–00:35 Pak Jaya mengambil dua buah lepas dan menaruh di konter. “Kalau buat hari ini dua aja, enam ribu. Ngapain keluar dua belas?” Overlay sederhana `2 × 3.000 = 6.000` vs `6 × 2.000 = 12.000`.
### S4 — Pilihan (00:35–00:46 | 330f)
- 00:35–00:41 Ijal melihat dua pisang. “Bener juga. Hemat per biji, belum tentu hemat belanja.” Pak Jaya: “Kalau ramai-ramai baru beli banyak.”
- 00:41–00:46 Ijal menyerahkan uang ilustratif Rp10.000; Pak Jaya menerima, memberi kembalian Rp4.000 dan dua buah. Kontak tangan dan posisi props sinkron. Ijal: “Dua aja, Pak. Makasih.”
### S5 — Payoff (00:46–00:55 | 270f)
- 00:46–00:51 Ijal berjalan pulang, dua buah di tas kecil. Dari konter Pak Jaya terlihat melambaikan, “Besok mampir lagi, kalau habis!”
- 00:51–00:55 Ijal tertawa: “Siap, Pak. Gua beli buah, bukan stok satu RT.” End pada wajah Ijal dan warung hidup, tidak ada kartu ceramah.

## Detail blocking, sound dan paket distribusi (draft)

Harga murni ilustrasi. 6× Rp2.000 = Rp12.000; 2× Rp3.000 = Rp6.000, selisih total Rp6.000. Jangan klaim borongan selalu buruk, pembeli dengan kebutuhan enam justru bisa lebih hemat per buah. Jangan menyarankan konsumsi pangan rusak. SFX buah menyentuh meja, uang, suasana warung; musik tidak wajib. Periksa penjual memegang buah, uang dan kembalian, tidak teleport. 
**Cover:** Ijal dengan dua buah dan tandan, `HEMAT ATAU BOROS?`. **YT:** Beli Banyak, Buang Banyak. **Caption:** Harga satuan lebih murah belum tentu pengeluaran lebih kecil. Kadang kita cuma butuh dua. **Pin:** Promo apa yang sering bikin lu beli kebanyakan?
**Eksperimen:** saves/share atau komentar kebiasaan belanja; pisahkan dari konten keuangan berat.

## Implementasi teknis dan quality gate

1. Slug/ID di atas adalah usulan, jangan membuat source sampai dipilih. Ikuti workflow studio: `src/episodes/<slug>/script.json` (scene id unik, `lines[]` dengan speaker, voice eksplisit, style sesuai karakter, text, pause_after_ms), timing TTS/transkripsi kata, Video.tsx + scene komponen, data, root registration. Reuse kamera modular `src/shared/three/universe/ShotCamera.tsx` dan struktur neighborhood/map yang sudah diuji bila relevan; pakai preset yang benar-benar diekspor, jangan menebak API. Karakter lama tidak diganti wajah, warna identitas, atau suara; `season3Quality` dan acting opt-in hanya pada rig yang mendukung. Jangan mengubah implementasi episode lama.
2. `gemini-3.8-flash-lite-tts` untuk dialog biasa, `gemini-3.8-flash-tts` bila butuh emosi; gunakan voice di `src/episodes/kar-voices.json` yang sudah diverifikasi untuk karakter lama. Tokoh baru kandidat butuh voice ID baru teruji, tidak pakai pemetaan tokoh lain atau fallback gender keliru. Jalankan generator audio existing per slug, pakai cache hanya bila voice/model/audio benar; transkrip dan lipsync harus mengikuti audio aktual. Dengarkan untuk memastikan karakter benar sebelum melanjutkan.
3. Hook pada gambar pertama wajah + konflik, VO 6–12f; insert objek maksimal sesuai kebutuhan, jangan menjadikan tangan sebagai pembuka tunggal. Tidak ada intro logo, narator SW, badge S4 atau cliffhanger. Framing berganti ketika aksi/emosi berubah, bukan zoom acak. Jadikan timestamp dan frame di atas target editorial; cek total aktual setelah VO, beri ruang jeda/punchline. Komponen subtitle existing `FloatingCaptions` dari S3: Fredoka, outline jelas, active word, label speaker seperlunya, aman di atas UI app; styling rujuk S3 EP5, bukan overlay kotak kecil custom. Overlay chat/harga fiktif, readable saat mute, hindari emoji OS. Semua aksi ditunjukkan di layar secara fisik, prop handoff memiliki titik kontak dan parent transition, aktor yang berbicara/interaksi harus benar-benar terlihat pada beat yang relevan (chat yang jelas dilabeli tetap boleh).
4. SFX deskriptif: gunakan suara original proyek yang sudah diverifikasi atau buat foley original; tidak mengambil audio berlisensi dari luar. Ambience di bawah dialog, hindari musik berlebihan, normalisasi seperti workflow studio. Gerak deterministik berbasis frame, lighting preset teruji; jaga contact kaki, tatapan karakter, tidak clipping atau wajah beku. 
5. Cek TypeScript, lint, registrasi komposisi, timing, shot 0–90f, properti pose, semua interaksi benda, subtitle, cliff-free ending dan cover 4:5. **STOP di Remotion Studio** untuk review Eric. Jangan render MP4/PNG/thumbnail sebelum pemilik menyetujui preview; tidak ada upload/publikasi tanpa persetujuan.
6. Acceptance: cerita dimengerti tanpa S1–S4, karakter tidak memandang kamera terus-menerus, konflik dibayar tindakan bukan ceramah, tidak memalsukan data atau menganggap kejadian ini fakta. Hanya keputusan canon yang dipilih/diproduksi dicatat. Ukur performa setelah tayang pada 24h/72h/7d setara jika data tersedia, jangan isi data kosong.

## Riset dan sumber

- [KLH/BPLH, Dari Meja Makan ke TPA, November 2026](https://kemenlh.go.id/news/detail/dari-meja-makan-ke-tpa-perjalanan-sampah-makanan-yang-jarang-kita-sadari): edukasi pengambilan pangan sesuai kebutuhan, penyimpanan aman, dan pengurangan sisa. Tidak ada klaim kuantitatif di cerita.
- [WRI Indonesia, hasil intervensi pengurangan sampah makanan Bandung, Desember 2026](https://wri-indonesia.org/id/berita/studi-dan-implementasi-wri-indonesia-buktikan-perubahan-perilaku-dapat-mengurangi-20-32): temuan pada program lokal, bukan estimasi nasional atau bukti bahwa cerita akan mengubah perilaku.

**Batas klaim:** sumber sebagai konteks fenomena, bukan kejadian atau dialog nyata karakter. Diskusi publik bersifat anekdot; tidak mengidentifikasi pengirim curhat atau mengklaim representasi audiens. Data komentar native baru tidak tersedia untuk run ini. Tanggal akses 28 Desember 2026. Rekomendasi ide merupakan hipotesis kreatif untuk diuji, bukan janji viral.
