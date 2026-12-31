# PRD Dunia Ijal — Tas Orang, Bus Sendiri

**Riset:** 29 Desember 2026 WIB. **Status:** Kandidat, belum dipilih/produksi/tayang.  
**Slug usulan:** `dunia-ijal-tas-di-halte` | **POV:** Mas Dimas + warga | **Target:** 82 detik / 2460f, 1080×1920, 30fps. Timing editorial, bukan timing final.
**Skor editorial:** 45/50 (relatability 9; originality 10; emotional impact 9; discussion potential 9; production feasibility 8, masing-masing /10). Perjalanan dan keputusan kecil memiliki stakes yang terlihat. Variasi POV Dimas di luar kantor; set halte bisa dipakai ulang. Ini penilaian kreatif, bukan prediksi views.

## Creative brief
- **Canon:** Dimas di luar jam kerja, halte generik fiktif; agenda pagi pribadi, tidak menetapkan status keluarga.
- **Hook 0–3s:** `BUSNYA DATANG. TAPI TAS INI BUKAN PUNYANYA.` + wajah dan konflik, VO 6–12f, tanpa intro logo.
- **Konflik:** Dimas melihat tas milik penumpang tertinggal saat busnya datang. Mengambil risiko kehilangan kesempatan berangkat atau meninggalkannya tanpa tindakan.
- **Twist:** Orang yang kembali panik tidak langsung dikasih tas; Dimas menanyakan ciri pembeda secara pribadi kepada pemilik dan penjaga. Tas punya gantungan kunci unik yang diketahui pemilik.
- **Ending:** Penjaga dan pemilik menyelesaikan cocok ciri; Dimas memilih mengambil bus berikutnya dan temannya memaklumi keterlambatan. Bukan pahlawan yang merendahkan orang lain.
- Tidak ada narator; gunakan ekspresi dan tindakan. Fiksi original; bukan SW, bukan Season 5, bukan adaptasi kreator lain. Kandidat tidak otomatis menjadi canon.

## Cast dan aset
Mas Dimas: voice_n7za1a7s4hqu; Petugas dan Pemilik: kandidat suara pria/wanita jelas, audisi sebelum lock.

Existing halte Phase 3.5, modular street kit, MasDimas rig. Wajib tas berwarna abu dengan gantungan kunci daun, bus eksterior generik (tidak perlu interior), petugas/penjaga halte fiktif terlihat dan pemilik tas kandidat (wanita jaket biru, rambut ikat). Jika tidak ada petugas existing buat siluet/rig baru dengan audisi, bukan recolor cast; tidak mengklaim layanan halte nyata. Jalan kaki safe, jangan berlari ke ruas jalan.
Audit actual export, pose dan aset repo sebelum coding. Jaga wajah, siluet, wardrobe canon, rig opt-in V2, lakukan investasi reusable bila diperlukan, jangan mengarang bahwa aset sudah siap.

## Naskah lengkap • visual, dialog dan VO direction
Timecode estimasi rentang scene; baris tanpa timecode melanjutkan rentang sebelumnya. Arahan style Bahasa Inggris dimasukkan sebagai metadata TTS, **tidak diucapkan**. Cue ambience sesuai lokasi, footsteps, phone tap/ping, geser properti dan hold reaksi. Hanya gunakan foley/aset audio original yang berhak dipakai. Tahan insert sesuai waktu baca; jika VO lebih cepat/lambat, ikuti timing actual, jangan stretch ke angka target.

| Waktu | Visual / kamera / aksi | Speaker | Dialog TTS | Acting style |
|---|---|---|---|---|
| 00:00–00:08 | MCU Dimas duduk, tas tertinggal di bangku sebelah; bus mulai berhenti di belakang, dia berdiri ragu. | Dimas | “Lho, tas siapa ini? Bus gua udah dateng lagi.” | Surprise, mild urgency, naturally quick on second phrase. |
| 00:08–00:23 | Wide Dimas menoleh, orang lain naik. Ia menunjuk tas ke petugas yang terlihat; petugas mendekat, Dimas tidak membuka isi. | Dimas | “Pak, tadi ada orang duduk di sini. Tasnya ketinggalan.” | Clear practical call, not alarmed. |
|  | Petugas melihat tas, siapkan catatan. | Petugas | “Biar saya catat dulu, Mas. Jangan dibuka di tempat ramai.” | Calm professional reassurance. |
| 00:23–00:37 | Bus bergerak pergi saat Dimas masih di halte, ia lihat jam dan kirim pesan pribadi 'Agak telat, ambil bus berikutnya.' Penumpang perempuan berlari pendek dari trotoar, berhenti. | Pemilik | “Pak, ada lihat tas abu-abu? Saya tadi duduk di bangku itu.” | Breathless concern but intelligible, no scream. |
| 00:37–00:54 | Petugas menjaga tas di counter, Dimas tatap petugas. Pemilik menyebut ciri tanpa Dimas memamerkannya ke publik. | Petugas | “Boleh sebut ciri khusus tasnya, Bu?” | Respectful, measured. |
|  | Pemilik menunjukkan gestur gantungan, tas masih di bawah meja counter. | Pemilik | “Ada gantungan kunci bentuk daun di resleting depan.” | Anxious but specific, relief beginning. |
|  | Petugas cocokkan, serahkan fisik setelah konfirmasi. Dimas senyum. | Petugas | “Iya, sesuai. Ini, Bu.” | Warm professional, no dramatic flourish. |
| 00:54–01:08 | Pemilik pegang tas dan berterima kasih, Dimas melihat jalan, bus berikutnya belum datang. | Pemilik | “Makasih banyak, Mas. Tadi saya panik banget.” | Relieved, grateful without tears. |
|  | Dimas tersenyum dan menggeleng. | Dimas | “Untung masih di sini. Lain kali cek bangkunya dulu, Bu.” | Friendly and light, no patronizing. |
| 01:08–01:22 | Bus berikutnya datang dalam cut waktu jelas 'beberapa menit kemudian'; balasan chat teman 'Santai, gua juga baru berangkat.' Dimas ketawa kecil, naik bus dari trotoar aman. | Dimas | “Ternyata yang gua kejar dari tadi... orangnya juga belum jalan.” | Amused anticlimax, small comic pause. |

## Brief A — Gemini (VO)
> Baca PRD ini, kar-voices.json, contoh script.json episode yang relevan, dan .agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md. Kerjakan audio saja. Buat script.json dengan dialog persis, ID suara canon, style per line dari tabel; jangan mengucapkan arahan atau UI. Audisi suara baru jika ada, jangan memakai voice tokoh lama secara sembarang. Untuk satu pertukaran kunci, opsional A/B audio singkat: netral vs perubahan niat/emosi; keep words, voice dan model sama untuk test awal; bila perlu eksplorasi delivery/model kompatibel. Pakai style ekspresif dan variasi tempo, jeda antarturn 160–300ms, keraguan/keputusan 350–600ms sesuai adegan, hold visual tanpa memaksa ucapan. Ejaan fonetik jika diperlukan dan subtitle cocok. Pertahankan timbre familiar, jangan ganti naskah tanpa persetujuan. Setelah Eric menyetujui kualitas, generate audio scene dan timing.json melalui pipeline aktif, word clock, speakerTurns, mouthEnvelope; laporkan model/voice efektif dan durasi. Cek intelligibility speaker HP dan level; perbaiki hanya baris bermasalah, jangan semua audio. Saat ada aksi tanpa ucapan gunakan silent scene; pause setelah last line tidak otomatis bekerja. STOP setelah audio siap review, tanpa visual, render atau publikasi. Simpan MP3 di checkout bersama script/timing, tidak mengandalkan git pull (audio git-ignored). 

## Brief B — Codex (visual)
> Setelah VO disetujui, baca PRD, audio/timing actual, roadmap & status V2, S3 E5 dan production workflow. Pastikan semua audio tersedia dan sesuai timing; tidak re-synthesize. Implement episode ini saja, gunakan camera toolkit V2, wide establish untuk gerak, MCU/CU wajah, OTS untuk bukti, reverse/two-shot untuk reaksi, cut termotivasi. Buat properti modular dan NPC yang dibutuhkan bila belum tersedia; wajah dan rig legacy jangan rusak. Contact feet, eye-line, handoff visible, staging fisik dan ambience hidup, tidak teleport. Subtitle pakai FloatingCaptions S3 (Fredoka, outline, active word, safe zone); raw MS caption perlu offset VO sekali, speaker turn frame/mouth envelopes sudah berisi delay. Sesuaikan clock actual, cek end beat. Jangan mengubah dialog/audio. Lint, tsc, registrasi komposisi dan cek komposisi lama; preview Remotion Studio untuk Eric, tanpa MP4/PNG/thumbnail render sebelum disetujui. Tidak publikasi.

## Acceptance & QA
- Konflik konkret terbaca dalam tiga detik; penonton baru paham tanpa S1–S4. Pilihan dan payoff terlihat, bukan khotbah/cliffhanger kosong.
- Pemilik menyebut ciri sebelum diperlihatkan, handoff terlihat, tidak bocorkan identitas, tidak meminta akses isi tas. Bus bergerak dengan posisi aman; Dimas tidak berlari ke jalan.
- Check shot portrait, ekspresi, eye-line, kontak kaki & tangan, natural lipsync/captions. VO audisi dengan telinga Eric, tidak menyatakan suara sudah bagus sebelum didengar. Tidak klaim sumber data atau cerita nyata sebagai fakta plot.
- Pertahankan komposisi lama dan hasil audio final, review Studio sebelum rendering. Jangan jadwalkan atau mempublikasikan sendiri.

## Packaging usulan
- **Judul:** Tas Orang, Bus Sendiri
- **Cover:** wajah tokoh utama + cue masalah, `BUS DATANG, TAS ORANG TERTINGGAL`, safe 4:5.
- **Caption:** Cuma ada beberapa detik buat memilih: naik bus atau memastikan tas orang ini nggak hilang.
- **Pin:** Kalau lu jadi Dimas, bakal gimana?
- **Hashtags:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan
- **Eksperimen:** uji hook visual dan keterbacaan saat mute di Studio, catat 24h/72h/7d matched age setelah tayang bila data tersedia. Bukan klaim sebab-akibat.

## Riset dan batas klaim
[KAI, semester I 2026](https://www.kai.id/publikasi/artikel-berita/12656-barang-tertinggal-ditemukan-kai-semester-i-2026-dari-dompet-hingga-laptop): pencatatan dan pencocokan ciri barang tertinggal. [ANTARA, 25 Desember 2026](https://banten.antaranews.com/berita/401546/kai-jakarta-kembalikan-31-barang-tertinggal-kepada-pemiliknya): kasus pengembalian barang saat Nataru. Set halte dan prosedur generik fiktif, bukan instruksi resmi suatu operator; tidak menjanjikan barang selalu kembali.

Akses 29 Desember 2026. Sumber menginformasikan fenomena, bukan plot/quote dialog atau representasi seluruh audiens. Tidak ada statistik engagement per tema yang diverifikasi dari komentar native pada run ini. Tidak menyalin cerita kreator atau submitter.
