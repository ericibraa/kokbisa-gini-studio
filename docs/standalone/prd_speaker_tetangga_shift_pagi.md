# PRD Dunia Ijal — Jam 11 Malam, Tetangga Masih Karaoke

**Riset:** 29 Desember 2026 WIB. **Status:** Kandidat, belum dipilih/produksi/tayang.  
**Slug usulan:** `dunia-ijal-speaker-tetangga-shift-pagi` | **POV:** Ijal + Pak Bimo (kandidat) | **Target:** 85 detik / 2550f, 1080×1920, 30fps. Timing editorial, bukan timing final.
**Skor editorial:** 46/50 (relatability 10; originality 9; emotional impact 9; discussion potential 10; production feasibility 8, masing-masing /10). Isu hidup bertetangga yang musim perayaan membuat relevan; dua posisi manusiawi, bukan pertengkaran viral. Ini penilaian kreatif, bukan prediksi views.

## Creative brief
- **Canon:** Akhir pekan pasca-finale, tidak mengubah jam kerja canon Ijal; ia ada agenda pagi, bukan klaim bekerja shift. Judul editorial diganti menjadi 'Besok Pagi Harus Berangkat, Tetangga Masih Karaoke' agar sesuai adegan. Pak Bimo kandidat pemilik rumah tetangga, tidak canon.
- **Hook 0–3s:** `JAM 11 MALAM. BESOK JAM 6 HARUS BERANGKAT.` + wajah dan konflik, VO 6–12f, tanpa intro logo.
- **Konflik:** Ijal butuh tidur sebelum urusan pagi. Tetangga menggelar karaoke; ia hampir mengirim pesan pasif-agresif ke grup RT.
- **Twist:** Di depan pintu Ijal melihat tetangga berkumpul dengan saudara yang jarang datang. Pak Bimo tidak menyadari suara speaker mengarah ke rumah Ijal.
- **Ending:** Ijal meminta tepat apa yang dibutuhkan, Pak Bimo mengecilkan suara dan memindah speaker menghadap dalam. Ijal kembali tidur; balasan humor kecil tanpa mempermalukan warga.
- Tidak ada narator; gunakan ekspresi dan tindakan. Fiksi original; bukan SW, bukan Season 5, bukan adaptasi kreator lain. Kandidat tidak otomatis menjadi canon.

## Cast dan aset
Ijal: voice_8mhh7inxn16e; Pak Bimo: voice kandidat pria paruh baya, audisi; ekstra non-dialog.

Existing Neighborhood dan BedroomSet3D. Wajib lighting malam opt-in, speaker generik, kursi dan Pak Bimo kandidat (pria paruh baya, kemeja kotak, rambut pendek beruban), dua ekstra non-dialog yang terlihat sedang berbincang. Lampu practical, HP chat. Jika karaoke, suara nyanyian **tidak merekonstruksi lagu apa pun**; gunakan ambience keramaian/SFX original atau musik original yang disediakan proyek yang diizinkan. Tidak perlu adegan nyanyi lagu dikenal.
Audit actual export, pose dan aset repo sebelum coding. Jaga wajah, siluet, wardrobe canon, rig opt-in V2, lakukan investasi reusable bila diperlukan, jangan mengarang bahwa aset sudah siap.

## Naskah lengkap • visual, dialog dan VO direction
Timecode estimasi rentang scene; baris tanpa timecode melanjutkan rentang sebelumnya. Arahan style Bahasa Inggris dimasukkan sebagai metadata TTS, **tidak diucapkan**. Cue ambience sesuai lokasi, footsteps, phone tap/ping, geser properti dan hold reaksi. Hanya gunakan foley/aset audio original yang berhak dipakai. Tahan insert sesuai waktu baca; jika VO lebih cepat/lambat, ikuti timing actual, jangan stretch ke angka target.

| Waktu | Visual / kamera / aksi | Speaker | Dialog TTS | Acting style |
|---|---|---|---|---|
| 00:00–00:08 | CU Ijal di kamar menatap jam 23:00, cahaya HP alarm 06:00; bunyi keramaian muffled, bukan musik berhak cipta. | Ijal | “Besok jam enam gua berangkat. Ini masih serame ini?” | Sleepy frustration, voice low then rises slightly. |
| 00:08–00:21 | Ijal duduk, chat grup fiktif: draf 'Ada yang punya rumah sendirian di gang ini?' belum dikirim. Hapus draf, pakai sandal, berjalan menuju halaman. | Ijal | “Ah, kalau gua kirim sekarang, bisa panjang urusannya.” | Irritation softens into hesitation; quick self-awareness. |
| 00:21–00:36 | Wide malam, tetangga ngobrol, speaker mengarah ke jalan. Ijal sampai bukaan pagar, panggil Pak Bimo visible. Musik latar hanya efek lingkungan original. | Ijal | “Pak Bimo, permisi, Pak.” | Polite, intentionally calmer than earlier. |
|  | Pak Bimo berdiri dan menghampiri pagar. | Pak Bimo | “Eh, Jal! Sini, kebetulan keluarga lagi kumpul.” | Warm greeting, unaware of the problem. |
| 00:36–00:55 | Ijal melihat keluarga yang sedang bersenda gurau, lalu tunjuk arah speaker. | Ijal | “Seru banget kayaknya, Pak. Cuma suaranya kedengeran sampai kamar. Besok gua mesti berangkat pagi.” | Start appreciative, clear request intent, don't apologize excessively. |
|  | Pak Bimo melihat speaker dan rumah Ijal, sedikit kaget. | Pak Bimo | “Lho, sampai sana? Kirain pelan, soalnya speakernya di luar. Tunggu, ya.” | Genuine surprise, quick helpful resolution. |
| 00:55–01:11 | Pak Bimo memanggil keluarga dengan gesture, mengecilkan volume lalu memutar speaker ke arah teras, tunjuk gestur konfirmasi. Ijal angguk. | Pak Bimo | “Gini cukup, Jal?” | Checks, genuinely considerate. |
|  | Ijal membalas santai. | Ijal | “Jauh lebih enak. Makasih, Pak. Selamat kumpul-kumpul.” | Relief and warm thanks. |
| 01:11–01:25 | Match cut jam, Ijal berbaring; chat pribadi Pak Bimo: 'Kalau masih kedengeran, kabarin.' Ijal senyum, matikan HP. | Ijal | “Nah. Ternyata gua nggak perlu jadi admin perang grup RT.” | Soft dry humor, relaxed and half asleep. |

## Brief A — Gemini (VO)
> Baca PRD ini, kar-voices.json, contoh script.json episode yang relevan, dan .agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md. Kerjakan audio saja. Buat script.json dengan dialog persis, ID suara canon, style per line dari tabel; jangan mengucapkan arahan atau UI. Audisi suara baru jika ada, jangan memakai voice tokoh lama secara sembarang. Untuk satu pertukaran kunci, opsional A/B audio singkat: netral vs perubahan niat/emosi; keep words, voice dan model sama untuk test awal; bila perlu eksplorasi delivery/model kompatibel. Pakai style ekspresif dan variasi tempo, jeda antarturn 160–300ms, keraguan/keputusan 350–600ms sesuai adegan, hold visual tanpa memaksa ucapan. Ejaan fonetik jika diperlukan dan subtitle cocok. Pertahankan timbre familiar, jangan ganti naskah tanpa persetujuan. Setelah Eric menyetujui kualitas, generate audio scene dan timing.json melalui pipeline aktif, word clock, speakerTurns, mouthEnvelope; laporkan model/voice efektif dan durasi. Cek intelligibility speaker HP dan level; perbaiki hanya baris bermasalah, jangan semua audio. Saat ada aksi tanpa ucapan gunakan silent scene; pause setelah last line tidak otomatis bekerja. STOP setelah audio siap review, tanpa visual, render atau publikasi. Simpan MP3 di checkout bersama script/timing, tidak mengandalkan git pull (audio git-ignored). 

## Brief B — Codex (visual)
> Setelah VO disetujui, baca PRD, audio/timing actual, roadmap & status V2, S3 E5 dan production workflow. Pastikan semua audio tersedia dan sesuai timing; tidak re-synthesize. Implement episode ini saja, gunakan camera toolkit V2, wide establish untuk gerak, MCU/CU wajah, OTS untuk bukti, reverse/two-shot untuk reaksi, cut termotivasi. Buat properti modular dan NPC yang dibutuhkan bila belum tersedia; wajah dan rig legacy jangan rusak. Contact feet, eye-line, handoff visible, staging fisik dan ambience hidup, tidak teleport. Subtitle pakai FloatingCaptions S3 (Fredoka, outline, active word, safe zone); raw MS caption perlu offset VO sekali, speaker turn frame/mouth envelopes sudah berisi delay. Sesuaikan clock actual, cek end beat. Jangan mengubah dialog/audio. Lint, tsc, registrasi komposisi dan cek komposisi lama; preview Remotion Studio untuk Eric, tanpa MP4/PNG/thumbnail render sebelum disetujui. Tidak publikasi.

## Acceptance & QA
- Konflik konkret terbaca dalam tiga detik; penonton baru paham tanpa S1–S4. Pilihan dan payoff terlihat, bukan khotbah/cliffhanger kosong.
- Speaker diarahkan ulang di layar, volume ambience benar-benar berubah. Tidak tampilkan kode atau tata cara penggunaan petasan; tidak ada musik cover lagu. Hindari stereotip tetangga.
- Check shot portrait, ekspresi, eye-line, kontak kaki & tangan, natural lipsync/captions. VO audisi dengan telinga Eric, tidak menyatakan suara sudah bagus sebelum didengar. Tidak klaim sumber data atau cerita nyata sebagai fakta plot.
- Pertahankan komposisi lama dan hasil audio final, review Studio sebelum rendering. Jangan jadwalkan atau mempublikasikan sendiri.

## Packaging usulan
- **Judul:** Jam 11 Malam, Tetangga Masih Karaoke
- **Cover:** wajah tokoh utama + cue masalah, `JAM 11 MALAM, TETANGGA MASIH RAME!`, safe 4:5.
- **Caption:** Bukan melarang orang senang-senang. Cuma pengen bisa tidur tanpa perang di grup RT.
- **Pin:** Tegur langsung atau chat grup RT?
- **Hashtags:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan
- **Eksperimen:** uji hook visual dan keterbacaan saat mute di Studio, catat 24h/72h/7d matched age setelah tayang bila data tersedia. Bukan klaim sebab-akibat.

## Riset dan batas klaim
[ANTARA, 18 Desember 2026](https://www.antaranews.com/berita/5926832/pemkot-makassar-larang-petasan-dan-konvoi-di-malam-tahun-baru-2027): perayaan akhir tahun dan kebutuhan warga beristirahat. [ANTARA Babel, 24 Desember 2026](https://babel.antaranews.com/berita/603974/warga-babel-diminta-tidak-bunyikan-petasan-berlebihan-dalam-merayakan-nataru): perhatian atas kenyamanan bersama. Tidak menyatakan aturan Makassar berlaku di gang fiktif; fokus negosiasi, bukan petasan atau hukum.

Akses 29 Desember 2026. Sumber menginformasikan fenomena, bukan plot/quote dialog atau representasi seluruh audiens. Tidak ada statistik engagement per tema yang diverifikasi dari komentar native pada run ini. Tidak menyalin cerita kreator atau submitter.
