# PRD Standalone — Cuma Parkir Lima Menit

**Riset:** 28 Desember 2026 WIB | **Status:** Kandidat, belum dipilih, diproduksi atau dijadwalkan.  
**Slug usulan:** `standalone-cuma-parkir-lima-menit` | **POV:** Ijal + Lole + warga | **Target:** 57 detik (1710 frame), 1080×1920, 30 fps.  
**Skor editorial:** 43/50 (relatability 10/10; originality 8/10; emotional impact 8/10; discussion potential 10/10; production feasibility 7/10). Ini opini editorial, bukan prediksi performa.

Fiksi original untuk **Dunia Ijal** setelah penutupan S4, episodik tuntas. Bukan S5, bukan adaptasi Curhat Anonim, dan bukan salinan kreator lain. Kejadian dan tokoh baru belum canon. [Panduan Dunia Ijal](../studio/WORLD_AND_ASSET_ROADMAP.md).

## Creative brief

**Prioritas #4.** Komedi sosial di gang, bukan debat hukum. Lole mampir ke rumah Ijal, menaruh motor sejenak di depan bukaan pagar. Ia tidak bermaksud mengganggu; Ijal menunjukkan konsekuensi ketika warga harus lewat.
- **Hook frame 0:** `“CUMA 5 MENIT.” TAPI GANGNYA KETUTUP.` Wajah Lole santai, Ijal memandang motor melintang di jalur; troli galon berhenti di latar.
- **Konflik:** motor menghalangi akses; Lole pikir masih bisa lewat.
- **Twist:** bukan motor orang lain; justru Lole menyadari troli berat tidak bisa melewati celah saat ia sendiri mencoba menuntun.
- **Ending:** Lole segera memindah motor ke titik aman dengan izin Ijal, meminta maaf dan membantu warga. Humor kecil tanpa mempermalukan.
- **Alasan skor:** konflik ruang bersama mudah dipahami dan sangat memancing diskusi; twist empati lewat aksi, staging motor/troli dan karakter ketiga perlu quality gate.

## Cast, lokasi dan aset

- Ijal `IjalCharacter3D`, `voice_8mhh7inxn16e`; Lole `LoleCharacter3D`, `id-id-assistant-1`. Warga kandidat **Pak Bimo** pengantar galon, badan lebih pendek/stocky, rambut salt-and-pepper, kumis tipis, kaus mustard dan rompi abu, sepatu karet; bukan Hendra. Voice laki-laki dewasa ramah berbeda, ID belum ada; audition.
- Existing `Neighborhood`, jalan map `lane`, `marks.gate`, posisi motor/prop dari set existing dicek. Baru wajib: motor yang bisa dirotasi/didorong dengan rig/staging, troli dua galon rig sederhana, posisi parkir di area privat yang cukup (cek bentuk pagar, jangan ubah layout besar). Pak Bimo terlihat menarik troli dan berhenti. 
- Opsional: satu ekstra di kejauhan, tanpa crowd. Fallback jika model motor tidak bisa dipindah, gunakan motor yang sama sebagai prop lokal dengan keyframed transform, gerak manusia menuntun di samping dan roda berputar sesuai jarak. Jangan pakai motor melayang/teleport.

## Naskah lengkap — timeline, dialog, shot dan aksi

Rentang waktu [awal, akhir), frame per scene pada 30 fps. Timing final mengikuti hasil TTS. Dialog bukan kutipan sumber.

### S1 — Lima menit (00:00–00:09 | 270f)
- 00:00–00:03 two-shot wajah Lole dan Ijal di pagar, motor diletakkan melintang dekat akses sempit, Pak Bimo berhenti di ujung frame. Lole: “Gua parkir sini lima menit doang, Jal!”
- 00:03–00:09 Ijal menunjuk celah. “Le, motor lu makan jalan.” Lole: “Masih muat kok.” Letakkan kamera sehingga lebar jalur bisa dibaca.
### S2 — Coba lewat (00:09–00:22 | 390f)
- 00:09–00:15 wide dari sisi gang, Pak Bimo menarik troli, berhenti tanpa menabrak. Pak Bimo: “Permisi, Mas. Mau lewat.”
- 00:15–00:22 Lole berdiri, menggeser badan menunjukkan celah. “Oh, iya Pak. Di sini bisa.” Pak Bimo menunjuk roda troli, “Kalau saya doang sih bisa, Mas.” Close roda dan galon, tidak perlu menabrak.
### S3 — Sudut pandang (00:22–00:34 | 360f)
- 00:22–00:28 Lole: “Sini Pak, saya bantu.” Ia pegang handle troli, Pak Bimo mengawasi; troli tetap berhenti ketika roda mendekati motor. Lole: “Lah, mentok.”
- 00:28–00:34 Ijal: “Kan gangnya buat lewat, bukan buat muter troli.” Lole tertawa malu: “Oke, oke. Gua pindahin.” Kembalikan pegangan troli ke Pak Bimo.
### S4 — Pindah (00:34–00:48 | 420f)
- 00:34–00:41 Ijal membuka pagar lebar. Lole menuntun motor dengan mesin mati, roda berputar, pindah ke titik dalam halaman yang cukup. Pak Bimo menunggu aman. Lole: “Maaf ya, Pak.”
- 00:41–00:48 wide sumbu yang sama seperti shot awal, celah kini terbuka; Pak Bimo lewat sambil menarik troli. “Makasih, Mas. Saya udah mau nyerah tadi.” Ijal: “Hati-hati, Pak.” 
### S5 — Payoff (00:48–00:57 | 270f)
- 00:48–00:53 Lole menatap motor di halaman. “Ternyata parkir bener cuma butuh satu menit.”
- 00:53–00:57 Ijal: “Yang lima menit tadi buat debat.” Lole: “Yaudah, yaudah!” Tawa berdua, cut ke jalur terbuka. Tidak ada ancaman atau mempermalukan warga.

## Detail blocking, sound dan paket distribusi (draft)

Satu peta gang, penempatan motor bukan menutup akses darurat seluruh kampung; staging cukup memperlihatkan satu titik sempit. Kontak tangan–handle, putaran roda dan arah troli nyata, tidak menggambar bawa dua galon tanpa dukungan. Jangan memperlihatkan aktivitas berbahaya, tidak perlu menyalakan mesin. SFX roda, langkah, bunyi pagar. 
**Cover:** Lole, motor dan warga tertahan; `CUMA 5 MENIT`. **YT:** Cuma Parkir Lima Menit. **Caption:** Buat kita cuma sebentar. Buat yang mau lewat, jalanannya berhenti. **Pin:** Pernah susah lewat gara-gara parkiran?
**Eksperimen:** pantau komentar solusi vs debat; jangan memancing doxxing alamat/tetangga. Bandingkan share rate slice-of-life dengan seri drama.

## Implementasi teknis dan quality gate

1. Slug/ID di atas adalah usulan, jangan membuat source sampai dipilih. Ikuti workflow studio: `src/episodes/<slug>/script.json` (scene id unik, `lines[]` dengan speaker, voice eksplisit, style sesuai karakter, text, pause_after_ms), timing TTS/transkripsi kata, Video.tsx + scene komponen, data, root registration. Reuse kamera modular `src/shared/three/universe/ShotCamera.tsx` dan struktur neighborhood/map yang sudah diuji bila relevan; pakai preset yang benar-benar diekspor, jangan menebak API. Karakter lama tidak diganti wajah, warna identitas, atau suara; `season3Quality` dan acting opt-in hanya pada rig yang mendukung. Jangan mengubah implementasi episode lama.
2. `gemini-3.8-flash-lite-tts` untuk dialog biasa, `gemini-3.8-flash-tts` bila butuh emosi; gunakan voice di `src/episodes/kar-voices.json` yang sudah diverifikasi untuk karakter lama. Tokoh baru kandidat butuh voice ID baru teruji, tidak pakai pemetaan tokoh lain atau fallback gender keliru. Jalankan generator audio existing per slug, pakai cache hanya bila voice/model/audio benar; transkrip dan lipsync harus mengikuti audio aktual. Dengarkan untuk memastikan karakter benar sebelum melanjutkan.
3. Hook pada gambar pertama wajah + konflik, VO 6–12f; insert objek maksimal sesuai kebutuhan, jangan menjadikan tangan sebagai pembuka tunggal. Tidak ada intro logo, narator SW, badge S4 atau cliffhanger. Framing berganti ketika aksi/emosi berubah, bukan zoom acak. Jadikan timestamp dan frame di atas target editorial; cek total aktual setelah VO, beri ruang jeda/punchline. Komponen subtitle existing `FloatingCaptions` dari S3: Fredoka, outline jelas, active word, label speaker seperlunya, aman di atas UI app; styling rujuk S3 EP5, bukan overlay kotak kecil custom. Overlay chat/harga fiktif, readable saat mute, hindari emoji OS. Semua aksi ditunjukkan di layar secara fisik, prop handoff memiliki titik kontak dan parent transition, aktor yang berbicara/interaksi harus benar-benar terlihat pada beat yang relevan (chat yang jelas dilabeli tetap boleh).
4. SFX deskriptif: gunakan suara original proyek yang sudah diverifikasi atau buat foley original; tidak mengambil audio berlisensi dari luar. Ambience di bawah dialog, hindari musik berlebihan, normalisasi seperti workflow studio. Gerak deterministik berbasis frame, lighting preset teruji; jaga contact kaki, tatapan karakter, tidak clipping atau wajah beku. 
5. Cek TypeScript, lint, registrasi komposisi, timing, shot 0–90f, properti pose, semua interaksi benda, subtitle, cliff-free ending dan cover 4:5. **STOP di Remotion Studio** untuk review Eric. Jangan render MP4/PNG/thumbnail sebelum pemilik menyetujui preview; tidak ada upload/publikasi tanpa persetujuan.
6. Acceptance: cerita dimengerti tanpa S1–S4, karakter tidak memandang kamera terus-menerus, konflik dibayar tindakan bukan ceramah, tidak memalsukan data atau menganggap kejadian ini fakta. Hanya keputusan canon yang dipilih/diproduksi dicatat. Ukur performa setelah tayang pada 24h/72h/7d setara jika data tersedia, jangan isi data kosong.

## Riset dan sumber

- [r/indonesia, Oktober 2026, diskusi kendaraan besar dan garasi](https://www.reddit.com/r/indonesia/comments/1xahjb7/ada_apa_di_balik_pemikiran_orang_yang_mobilnya/): diskusi publik tentang ruang parkir di permukiman; komentar tidak representatif.
- [r/indonesia, November 2024, diskusi parkir dekat rumah tetangga](https://www.reddit.com/r/indonesia/comments/1glqneq): contoh historis anekdotal akses gerbang terhambat; bukan berita kejadian Ijal, bukan dasar klaim hukum. Naskah mengangkat motor kecil dan troli, bukan menyalin kejadian tersebut.

**Batas klaim:** sumber sebagai konteks fenomena, bukan kejadian atau dialog nyata karakter. Diskusi publik bersifat anekdot; tidak mengidentifikasi pengirim curhat atau mengklaim representasi audiens. Data komentar native baru tidak tersedia untuk run ini. Tanggal akses 28 Desember 2026. Rekomendasi ide merupakan hipotesis kreatif untuk diuji, bukan janji viral.
