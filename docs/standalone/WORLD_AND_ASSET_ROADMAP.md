# Dunia Ijal — Panduan Cerita & Roadmap Aset Standalone

**Keputusan arah kreatif (27 Desember 2026):** Setelah saga kantor lama tamat di S4, format reguler adalah *episodic shared universe*: cerita utuh per video, karakter dan dunia yang konsisten. Ini bukan S5, bukan Curhat Anonim, dan bukan salinan IP kreator lain. Tidak mengubah PRD S4. Semua aset baru di bawah merupakan **spesifikasi kandidat**, belum dibuat atau dirender.

## 1. Audience promise

Realita orang dewasa Indonesia: pekerjaan, kehidupan rumah, teman, lingkungan, uang, mobilitas, belanja, hobi dan kejadian absurd sehari-hari. Audiens awal pekerja kantoran tetap terlayani, tetapi cerita tidak memerlukan pengalaman kantor untuk dinikmati.

| Format | Pengalaman penonton | Continuity |
|---|---|---|
| Cerita Ijal S1–S4 | Saga drama kantor, arc panjang | Canon ditutup di S4 |
| Curhat Anonim / SW | Ijal membawakan pengalaman yang dikirim dan diizinkan penonton | Lane weekend; samarkan identitas |
| Dunia Ijal / standalone (label kerja, bukan nama tayang final) | Mini-film slice of life; komedi, drama, misteri ringan, refleksi | Tokoh sama, hubungan dan konsekuensi konsisten; cerita selesai per video |

Bentuk dasar: **satu masalah kecil yang jelas → pilihan tokoh → komplikasi atau salah dugaan → tindakan/payoff**. Twist tidak wajib mengejutkan, boleh hangat atau lucu. Tidak wajib narator, tidak ada intro panjang, tidak menumpuk cliffhanger. Ijal bisa menjadi tokoh utama, teman, observer, atau absen sama sekali. Jangan menjadikan semua tokoh korban atau antagonis. Hindari ending ceramah; tindakan kecil bisa menjadi resolusi.

### Cast canon yang dikunci

- **Ijal:** analis PT Nusantara, hangat dan punya batas kerja, sweater ungu/kacamata amber/jambul tanda tanya; bukan superhero paling benar.
- **Mas Dimas:** team lead PT Nusantara, mentor suportif yang juga punya kehidupan dan kelemahan di luar kerja.
- **Lole:** teman lama Ijal, humor kering. S4 finale: diterima di tempat baru, mulai Senin setelah tahun baru. Tidak otomatis menjadi rekan sekantor Ijal. Boleh ketemu di warung, halte, chat atau acara.
- **Raka:** mengajukan resign secara sukarela di finale S4; belum ada konfirmasi pekerjaan selanjutnya. Sedang membangun kemandirian. Cerita tentang pekerjaan yang baru hanya boleh berlangsung setelah waktu yang wajar dan baru dikunci sebagai canon saat dipilih. Jika bebas urutan tayang, berikan cue waktu yang jelas.
- **Bu Sinta:** HRD kantor lama, tetap profesional; jangan otomatis dipindah ke perusahaan lain.
- **Pak Hendra:** wewenang dinonaktifkan sementara, bukan konfirmasi PHK. Tidak dijadikan villain rutin. Saga tidak dibuka ulang untuk mencari konflik.
- Tokoh baru: kasih siluet, warna, suara, nama dan motivasi yang khas. Jangan mengganti nama karakter lama dengan rig/wajah sama sebagai standar reguler. Keluarga/partner/rumah/hubungan baru yang belum ditetapkan ditulis sebagai kandidat; kunci canon setelah produksi dipilih. Jangan jadikan nama, outfit, hobi sementara sebagai fakta permanen sebelum itu.

## 2. Lokasi: audit aset repo (main saat perencanaan)

| Aset existing | Kegunaan sekarang | Batasan |
|---|---|---|
| `OfficeDeskSet` di OfficeDeskSet3D.tsx | legacy/nusantara, mood, phone, monitor, meja | Tetap kantor; jangan dipaksa jadi rumah |
| `MeetingRoomSet` | meeting_room, boss_office, hrd_formal, modern_bright | Tetap sesuai perusahaan canon |
| `OfficeExteriorStreetSet` | lobby, trotoar, bangku, motor, cahaya daylight/sunset, parkir opsional | Fasad kantor terikat set; **bukan** set jalan perumahan umum |
| `ParkingLotSet3D.tsx` | parkiran | Kerap hanya selingan luar kantor |
| `BedroomSet3D` | interior kamar, preset pencahayaan | Kamar; belum ruang tengah/dapur |
| `IjalCharacter3D`, `OfficeCharacters3D.tsx`, `ClayCharacterPrimitives.tsx`, `ClaySculptHelpers.tsx` | karakter canon, rig/clay primitives; season3Quality | OfficeExtraCharacter3D bukan pengganti rig tokoh utama ber-dialog (pose terbatas) |
| Props 3D episode putu dan bedroom lama | referensi benda makanan dan interior | Jangan asumsikan semua props sudah generik; ekstrak hanya setelah audit kode/lisensi |

**Kesimpulan:** lima lokasi utama tersedia, tetapi kebanyakan berputar di kantor. Target bukan bikin set khusus tiap ide, melainkan memperluas pustaka modular sehingga lokasi sehari-hari punya identitas sendiri dan bisa diulang dalam puluhan cerita.

## 3. Roadmap prioritas (rencana, belum implementasi)

| Urutan | Aset/keluarga set | Minimum viable layout dan kegunaan |
|---|---|---|
| P0-A | **Neighborhood street** (baru modular) | Jalan/gang, trotoar, fasad rumah/ruko, pagar, tiang, bangku, pepohonan, drainase tertutup, motor/parkir. Mode gang perumahan, jalan niaga, halte pinggir jalan. Variasi siang/sore/malam/hujan ringan; reuse bentuk motor/bench yang valid dari set existing. Cerita komuter, tetangga, warung, pertemanan. |
| P0-B | **Warung / minimarket kecil** (varian dari kit ruko) | Satu fasad + interior kasir sederhana; meja kursi, kanopi, display botol/kemasan generik, menu, antrean 2–3 ekstra. Preset warung kopi, tempat makan, minimarket. Tidak gunakan logo merek aktual. |
| P1 | **Rumah/kos modular** | Ruang tengah, pintu, sofa, meja makan, kitchenette sederhana dan kamar existing. Keuangan keluarga, paket belanja, kebiasaan penghuni, keluarga datang. Reuse material hangat; hindari rumah semua tokoh identik. |
| P2 | **Transit hub / kendaraan interior** | Mulai halte/peron dan papan jadwal; setelah diperlukan bangun satu interior kendaraan modular, kursi, pegangan, jendela dengan parallax sederhana. Tidak perlu simulasi lalu lintas kompleks. |
| P2 | **Karakter warga recurring** | Tambah dua siluet baru secara bertahap (pilih berdasarkan cerita): tetangga/penjaga warung/rekan baru. Gunakan primitives lama dan layer rambut, outfit, warna, prop; TTS voice kandidat harus diuji dan dicatat dalam cast bible setelah keputusan. |
| P3 | **Tempat umum lain** | Taman, klinik generik, laundry, tempat olahraga atau mall kecil hanya jika ada minimal 2–3 ide yang membutuhkan; tidak perlu membangun seluruh kota sekaligus. |

**Pilihan gue:** mulai P0-A. Sekali punya set jalan yang generik, banyak kamera dan lokasi bisa dibikin dari paket yang sama. P0-B bikin karakter punya ruang bertemu tanpa harus menyatukan mereka dalam satu kantor. Bukan 100% reuse forever, tapi investasi aset yang terukur. Selesaikan S4 dengan aset/PRD yang sudah disepakati; bangun set baru paralel hanya bila kapasitas memungkinkan.

## 4. Spesifikasi kit modular untuk developer (nama usulan, bukan export yang sudah ada)

- File kandidat `src/shared/three/sets/NeighborhoodStreetSet3D.tsx`, lalu `WarungSet3D.tsx`. Ekspor props terpisah: preset layout, palette/material bundle, time/mood, density extras, signage text, seed deterministic, visible modules, prop placement. Contoh preset `residential_lane`, `shopfront`, `bus_stop` hanyalah kontrak desain usulan; gunakan enum aktual saat kode dibuat.
- Modul: RoadSegment, SidewalkSegment, facade blocks interchangeable, storefront shell, bench, street lamp, plant, power pole, crate, signage; tiap modul punya transform sederhana dan ukuran konsisten. Buat satu ground plane yang bersih, lokasi kamera dan jalur karakter teruji. Tidak harus open-world; satu cuplikan jalan modular diulang dari sisi berbeda.
- Pertahankan clay matte, siluet empuk, palet brand amber/purple/cream pada elemen UI dan Ijal, tapi dunia boleh hangat pagi, biru hujan, neon senja. Tekstur prosedural original; tidak memakai layout, visual signature, nama, suara, rig atau plot Kacaurus.
- Character reuse: season3Quality true untuk cast lama; buat outfit casual tambahan secara modular hanya setelah cek struktur rig dan kontak tangan/pose. Role baru jangan sekadar recolor muka lama; uji silhouette sheet, voice differentiation, lipsync dan gesture. Jangan merombak rig S1–S4 supaya render lama tidak rusak.
- Bidikan: set lokasi pada gerak pertama, CU benda/reaksi pada taruhan, 2-shot untuk humor/relasi, OTS detail, wide motivasional saat karakter berpindah, match cut antar tempat/visual, kamera rendah/eye-level untuk perspektif baru. Wide tidak boleh mengorbankan wajah pada frame portrait. Pattern interrupt sekitar 2–4s ketika makna berubah, tidak memotong ekspresi emosional.
- Aksi di luar ruang: rencanakan blocking titik A/B, foreground lewat, langkah/motor/HP, ambience; tidak zoom digital monoton. Jangan menggambarkan berkendara sambil melihat HP.
- Acceptance kit: preview komposisi khusus 1080×1920 30fps, 4–6 shot per preset (wide, medium 2-shot, CU, OTS, entrance, portrait). Tes skala karakter/ground contact, occlusion, pencahayaan, material, render headless, deterministic frame, subtitle safe-zone dan kinerja pada hardware Eric. Catat model/asset yang benar-benar tersedia dan baru update PRD menjadi ready-to-build. Tidak ada klaim aset sudah tersedia sebelum diverifikasi.

## 5. Rotasi konten awal

- Mulai sesudah finale (jadwal bukan keputusan tayang): 2 cerita kantor/pekerjaan, 2 luar kantor/sehari-hari, 1 finansial/keluarga atau komedi absurd sebagai mix riset, bukan kuota wajib setiap saat. Minimal setengah ide punya konflik yang bisa dipahami orang non-kantoran. Khusus Curhat Anonim tetap lane weekend.
- Bank PRD punya status kandidat dan kebutuhan aset. Jika belum build P0, pilih kandidat yang bisa dieksekusi dengan aset existing; jangan diam-diam mengubah lokasi cerita menjadi kantor untuk semua episode.
- Rotasi POV: Ijal, Lole, Raka, Mas Dimas, dan tokoh baru jika telah disetujui. Ada komedi ringan, cerita hangat, cerita kritis. Cek kesinambungan setiap kandidat baru terhadap S4 dan PRD yang benar-benar diproduksi/ditayangkan.
- Ukur hipotesis meluaskan audiens dengan perbandingan 24 jam/72 jam/7 hari setara, share/reach non-follower, retention/completion bila ada, jenis komentar. Jangan menyimpulkan sebab dari perbandingan yang tidak terkontrol.

## 6. Referensi format

[Kacaurus — karakter](https://kacaurus.id/karakter/) dan [format](https://kacaurus.id/tentang/): referensi struktur karakter recurring dan keragaman topik, **bukan** referensi mengambil isi cerita, desain blocky, gaya narator, atau karakter. Dunia Ijal punya identitas clay dan realita dewasa sendiri. 
