# PRD Standalone — Nolong Jemuran Tetangga

**Riset:** 28 Desember 2026 WIB | **Status:** Kandidat, belum dipilih, diproduksi atau dijadwalkan.  
**Slug usulan:** `standalone-jemuran-tetangga` | **POV:** Ijal + warga | **Target:** 52 detik (1560 frame), 1080×1920, 30 fps.  
**Skor editorial:** 44/50 (relatability 10/10; originality 9/10; emotional impact 8/10; discussion potential 9/10; production feasibility 8/10). Ini opini editorial, bukan prediksi performa.

Fiksi original untuk **Dunia Ijal** setelah penutupan S4, episodik tuntas. Bukan S5, bukan adaptasi Curhat Anonim, dan bukan salinan kreator lain. Kejadian dan tokoh baru belum canon. [Panduan Dunia Ijal](../studio/WORLD_AND_ASSET_ROADMAP.md).

## Creative brief

**Prioritas #2.** Komedi ringan dalam gang, bukan soal kantor. Satu hari normal Januari 2027; tidak mengklaim prakiraan spesifik untuk tanggal fiksi. 
- **Hook frame 0:** `HUJAN! JEMURAN SIAPA YANG DISELAMATIN DULU?` Wajah Ijal di pagar, satu tetes di kacamata, baju warna-warni di teras tetangga mulai goyang. 
- **Konflik:** Ijal bergegas membantu tetangga memasukkan jemuran sampai lupa ada jemuran sendiri. 
- **Twist:** Bu Nani (nama kandidat untuk warga penjaga tanaman) lebih dulu menggeser rak kecil Ijal ke bawah teras ketika ia melewati rumah. Hanya satu kaus kaki Ijal yang tertinggal, menggantung di pagar.
- **Ending:** dua tetangga saling menolong, saling tertawa karena kaus kaki; kehidupan gang terasa berpenghuni.
- **Alasan skor:** situasi mudah dikenali, komedi visual dan balasan kebaikan, peluang komentar pengalaman tetangga tinggi; hujan modular, kain, gerak tangan menambah QA.

## Cast, lokasi dan aset

- Ijal `IjalCharacter3D`, `voice_8mhh7inxn16e`, hoodie/casual opt-in. Bu Nani adalah **kandidat** identitas ibu tetangga, bukan Bu Sinta. Gunakan bentuk existing `Gardener` di `src/shared/three/sets/lane/Gardener.tsx` sebagai dasar, hijab kuning, tunik hijau; perluas pose/attach kain hanya jika dipilih. Suara perempuan dewasa hangat yang berbeda dari Bu Sinta, voice ID **belum ditetapkan**, audition dan catat sebelum produksi. 
- Existing `Neighborhood` areas home/terrace, `TerraceHouse` dan `Veranda` di Frontages. Rak/garis jemur yang memang sudah ada diperiksa dimensinya, jangan menganggap kain bisa digenggam.
- Baru wajib: rak portabel, kain 2–3 bentuk ringan yang bisa berpindah parent, keranjang, efek hujan sprite/partikel deterministik, material tanah agak basah. Tidak perlu simulasi cloth penuh atau badai. Opsional: suara rintik prosedural. Fallback hujan hanya terdengar dan tetesan di tepi atap, tetapi pakaian harus benar-benar dipindah oleh karakter, bukan menghilang.

## Naskah lengkap — timeline, dialog, shot dan aksi

Rentang waktu [awal, akhir), frame per scene pada 30 fps. Timing final mengikuti hasil TTS. Dialog bukan kutipan sumber.

### S1 — Rintik pertama (00:00–00:07 | 210f)
- 00:00–00:03 MCU wajah Ijal mengangkat tangan merasakan hujan; jemuran tetangga terlihat belakang. Ijal: “Lah, hujan! Jemuran Bu Nani!” Hook f0.
- 00:03–00:07 Wide dari pagar. Ijal berjalan cepat ke teras tetangga. Bu Nani di bawah atap bawa keranjang, “Jal, tolong yang di ujung, ya!”
### S2 — Operasi jemuran (00:07–00:19 | 360f)
- 00:07–00:13 two-shot dari samping garis jemur, Ijal lepas kaus dari jepit, memasukkan ke keranjang yang benar-benar dipegang Bu Nani. Ijal: “Yang biru ini, Bu?” Bu Nani: “Iya, sama handuknya!”
- 00:13–00:19 montage dua cut: tangan ambil handuk, Bu Nani bawa keranjang ke area terlindung. Ijal: “Aman!” Suara hujan naik sedikit, lalu Ijal berkedip.
### S3 — Ingat sendiri (00:19–00:30 | 330f)
- 00:19–00:24 CU Ijal, mendadak melirik rumah. “Astaga. Jemuran gua sendiri!” Bu Nani melihatnya.
- 00:24–00:30 Tracking dari sisi gang, Ijal jalan cepat, bukan berlari di permukaan licin. Kamera mengikuti sampai pagar, reveal teras dari belakang bahu Ijal. Rak tidak terlihat dari awal supaya twist adil.
### S4 — Duluan (00:30–00:43 | 390f)
- 00:30–00:36 rack pakaian kering di bawah atap. Ijal: “Lah, udah masuk?” Bu Nani datang ke pagar, “Tadi Ibu lewat depan rumah kamu, sekalian geserin raknya.”
- 00:36–00:43 Ijal: “Bu, makasih banget!” Bu Nani: “Sama-sama. Tapi kayaknya ada satu yang kabur.” Ia menunjuk pagar. Mata Ijal mengikuti.
### S5 — Kaus kaki (00:43–00:52 | 270f)
- 00:43–00:48 insert lalu MCU kaus kaki kecil tersangkut ujung pagar rendah di sisi aman, Ijal mengangkatnya memakai dua jari. “Pantes dari kemarin tinggal sebelah.”
- 00:48–00:52 Bu Nani tertawa: “Ternyata udah pindah rumah.” Ijal ikut ketawa, jalan masuk membawa kaus kaki. End pada wajah keduanya cukup satu beat, bukan teks nasihat.

## Detail blocking, sound dan paket distribusi (draft)

Render preview Studio saja sampai approval. Cuaca gradual, bukan efek kedip; cahaya mendung, rintik tipis hanya di luar atap; lantai teras tetap wajar. Kaus yang ditarik tetap di tangan sampai keranjang, jepit dilepas, jumlah kain konsisten. Rak Ijal hanya muncul di posisi akhir yang logis, karena Bu Nani sudah memindahkannya sebelum shot 0. Uji keranjang dan kaus kaki aman, tidak melayang. 
**Cover:** wajah panik Ijal + jemuran + rintik, `JEMURAN SIAPA DULU?`. **YT:** Nolong Jemuran Tetangga. **Caption:** Panik nyelametin jemuran tetangga, baru inget jemuran sendiri. **Pin:** Siapa yang suka jadi alarm hujan di rumah?
**Eksperimen:** lihat komentar pengalaman rumah/gang dan share per 1.000 views; pembuka wajah + aksi dibanding cerita bertopik kantor.

## Implementasi teknis dan quality gate

1. Slug/ID di atas adalah usulan, jangan membuat source sampai dipilih. Ikuti workflow studio: `src/episodes/<slug>/script.json` (scene id unik, `lines[]` dengan speaker, voice eksplisit, style sesuai karakter, text, pause_after_ms), timing TTS/transkripsi kata, Video.tsx + scene komponen, data, root registration. Reuse kamera modular `src/shared/three/universe/ShotCamera.tsx` dan struktur neighborhood/map yang sudah diuji bila relevan; pakai preset yang benar-benar diekspor, jangan menebak API. Karakter lama tidak diganti wajah, warna identitas, atau suara; `season3Quality` dan acting opt-in hanya pada rig yang mendukung. Jangan mengubah implementasi episode lama.
2. `gemini-3.8-flash-lite-tts` untuk dialog biasa, `gemini-3.8-flash-tts` bila butuh emosi; gunakan voice di `src/episodes/kar-voices.json` yang sudah diverifikasi untuk karakter lama. Tokoh baru kandidat butuh voice ID baru teruji, tidak pakai pemetaan tokoh lain atau fallback gender keliru. Jalankan generator audio existing per slug, pakai cache hanya bila voice/model/audio benar; transkrip dan lipsync harus mengikuti audio aktual. Dengarkan untuk memastikan karakter benar sebelum melanjutkan.
3. Hook pada gambar pertama wajah + konflik, VO 6–12f; insert objek maksimal sesuai kebutuhan, jangan menjadikan tangan sebagai pembuka tunggal. Tidak ada intro logo, narator SW, badge S4 atau cliffhanger. Framing berganti ketika aksi/emosi berubah, bukan zoom acak. Jadikan timestamp dan frame di atas target editorial; cek total aktual setelah VO, beri ruang jeda/punchline. Komponen subtitle existing `FloatingCaptions` dari S3: Fredoka, outline jelas, active word, label speaker seperlunya, aman di atas UI app; styling rujuk S3 EP5, bukan overlay kotak kecil custom. Overlay chat/harga fiktif, readable saat mute, hindari emoji OS. Semua aksi ditunjukkan di layar secara fisik, prop handoff memiliki titik kontak dan parent transition, aktor yang berbicara/interaksi harus benar-benar terlihat pada beat yang relevan (chat yang jelas dilabeli tetap boleh).
4. SFX deskriptif: gunakan suara original proyek yang sudah diverifikasi atau buat foley original; tidak mengambil audio berlisensi dari luar. Ambience di bawah dialog, hindari musik berlebihan, normalisasi seperti workflow studio. Gerak deterministik berbasis frame, lighting preset teruji; jaga contact kaki, tatapan karakter, tidak clipping atau wajah beku. 
5. Cek TypeScript, lint, registrasi komposisi, timing, shot 0–90f, properti pose, semua interaksi benda, subtitle, cliff-free ending dan cover 4:5. **STOP di Remotion Studio** untuk review Eric. Jangan render MP4/PNG/thumbnail sebelum pemilik menyetujui preview; tidak ada upload/publikasi tanpa persetujuan.
6. Acceptance: cerita dimengerti tanpa S1–S4, karakter tidak memandang kamera terus-menerus, konflik dibayar tindakan bukan ceramah, tidak memalsukan data atau menganggap kejadian ini fakta. Hanya keputusan canon yang dipilih/diproduksi dicatat. Ukur performa setelah tayang pada 24h/72h/7d setara jika data tersedia, jangan isi data kosong.

## Riset dan sumber

- [BMKG, prakiraan sepekan 25–31 Desember 2026](https://www.bmkg.go.id/berita/prakiraan-cuaca-indonesia-sepekan-periode-25-31-desember-2026-musim-hujan-semakin-meluas-waspadai-potensi-hujan-lebat-di-penghujung-tahun): akhir tahun sejumlah wilayah mengalami hujan intens dan musim hujan meluas. 
- [BMKG, pemutakhiran musim hujan 2026/2027 Desember 2026](https://www.bmkg.go.id/iklim/prediksi-musim/prediksi-musim-hujan-tahun-2026-2027-di-indonesia-pemutakhiran-desember-2026): puncak musim bervariasi menurut zona. Tidak meramal hujan tepat di rumah Ijal; komedi rumah tangga fiksi, jangan meremehkan dampak bencana.

**Batas klaim:** sumber sebagai konteks fenomena, bukan kejadian atau dialog nyata karakter. Diskusi publik bersifat anekdot; tidak mengidentifikasi pengirim curhat atau mengklaim representasi audiens. Data komentar native baru tidak tersedia untuk run ini. Tanggal akses 28 Desember 2026. Rekomendasi ide merupakan hipotesis kreatif untuk diuji, bukan janji viral.
