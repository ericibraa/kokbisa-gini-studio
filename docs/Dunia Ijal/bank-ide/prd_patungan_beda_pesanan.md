# PRD Dunia Ijal — Makan 20 Ribu, Bayar 60 Ribu

**Riset:** 29 Desember 2026 WIB. **Status:** Kandidat, belum dipilih/produksi/tayang.  
**Slug usulan:** `dunia-ijal-patungan-beda-pesanan` | **POV:** Lole + Mira (kandidat) | **Target:** 76 detik / 2280f, 1080×1920, 30fps. Timing editorial, bukan timing final.
**Skor editorial:** 46/50 (relatability 10; originality 9; emotional impact 9; discussion potential 10; production feasibility 8, masing-masing /10). Angka langsung dimengerti dan mendorong diskusi tanpa penjahat kantor; topic uang, pertemanan dan rasa sungkan. Ini penilaian kreatif, bukan prediksi views.

## Creative brief
- **Canon:** Setelah Lole mulai kerja di tempat baru. Mira hanya kandidat rekan, bukan canon permanen. Makan bersama bukan satu kantor dengan Ijal.
- **Hook 0–3s:** `PESAN 20 RIBU, KOK PATUNGANNYA 60 RIBU?` + wajah dan konflik, VO 6–12f, tanpa intro logo.
- **Konflik:** Lole sengaja pesan menu murah untuk menjaga budget. Teman lunch memesan lebih banyak, lalu otomatis membagi rata.
- **Twist:** Mira sebenarnya mengira semua orang ikut makan lauk untuk berbagi; Lole menunjukkan bahwa makanannya hanya satu porsi. Teman bisa menerima koreksi, bukan sengaja memanfaatkan.
- **Ending:** Mereka membayar sesuai pesanan, Lole bisa makan bersama tanpa mengorbankan budget. Komedi penutup: mulai besok sepakat sebelum pesan.
- Tidak ada narator; gunakan ekspresi dan tindakan. Fiksi original; bukan SW, bukan Season 5, bukan adaptasi kreator lain. Kandidat tidak otomatis menjadi canon.

## Cast dan aset
Lole: id-id-assistant-1. Mira: kandidat female natural, audisi ID baru; Pak Jaya: kandidat pria dewasa, boleh non-dialog terlihat menerima pembayaran.

Existing: LocationSet/Neighborhood; warung P0-B fasad belum otomatis jadi interior makan. Wajib set meja makan modular di depan warung dengan food props dan struk + QR generik tanpa kode aktif; Mira (perempuan akhir 20-an, rambut pendek bergelombang, outfit hijau zaitun) dan penjual (Pak Jaya kandidat berbeda siluet) terlihat bila mengambil pesanan/pembayaran, voice audition. Bila belum ada set, build meja warung outdoor modular; jangan gunakan meja kantor sebagai restoran.
Audit actual export, pose dan aset repo sebelum coding. Jaga wajah, siluet, wardrobe canon, rig opt-in V2, lakukan investasi reusable bila diperlukan, jangan mengarang bahwa aset sudah siap.

## Naskah lengkap • visual, dialog dan VO direction
Timecode estimasi rentang scene; baris tanpa timecode melanjutkan rentang sebelumnya. Arahan style Bahasa Inggris dimasukkan sebagai metadata TTS, **tidak diucapkan**. Cue ambience sesuai lokasi, footsteps, phone tap/ping, geser properti dan hold reaksi. Hanya gunakan foley/aset audio original yang berhak dipakai. Tahan insert sesuai waktu baca; jika VO lebih cepat/lambat, ikuti timing actual, jangan stretch ke angka target.

| Waktu | Visual / kamera / aksi | Speaker | Dialog TTS | Acting style |
|---|---|---|---|---|
| 00:00–00:08 | MCU Lole menatap struk di meja, lauk berbeda; angka 'pesan Rp20.000 / split Rp60.000' jelas. Di meja ada dua porsi, Mira Rp100.000; total Rp120.000. Harga ilustratif. | Lole | “Loh, gua makan dua puluh ribu. Kok jadinya enam puluh?” | Low surprised tone to herself, not shout; stress numbers. |
| 00:08–00:23 | Flashback singkat dalam set sama: Lole pilih satu nasi sederhana, Mira pesan makanan lengkap untuk dirinya. Penjual terlihat mencatat, dua piring tiba melalui handoff/cut waktu. | Mira | “Gua pesen yang paket komplit sama minum, ya.” | Cheerful, casual about appetite. |
|  | Lole menatap menu dan HP budget fiktif. | Lole | “Gua nasi yang biasa aja, Pak.” | Easygoing but deliberate, no explanation. |
| 00:23–00:37 | Saat ini, Mira menyodorkan kalkulator: 120 dibagi 2, Lole lihat sisa nasi sendiri. | Mira | “Total seratus dua puluh. Kita bagi dua aja, Le?” | Casual assumption, genuinely thinks it is convenient. |
|  | Lole memegang HP mau bayar, lalu berhenti. | Lole | “Ehm... lu tadi makan paket komplit kan? Gua cuma nasi sama telur.” | Hesitant first syllable then clear, friendly assertion. |
| 00:37–00:54 | Mira terlihat kaget, melirik piring sendiri; penjual di counter siap menerima. Lole tunjuk struk tanpa menunjuk wajah. | Mira | “Oh iya! Gua kira lu ikut nyobain lauk gua.” | Surprised realization, not defensive. |
|  | Lole senyum, tarik struk dekat. | Lole | “Nggak jadi tadi. Gua bayar punya gua aja ya.” | Warm and firm, relaxed on 'aja'. |
|  | Mira mengangguk, hitung kembali. | Mira | “Bener juga. Dua puluh lu, seratus gua.” | Quick self-correction, sincere. |
| 00:54–01:16 | Keduanya bayar sendiri di counter, icon transaksi fiktif 'Lunas' masing-masing. Kembali ke meja, Mira angkat minum. | Mira | “Besok sepakat dulu sebelum pesen, deh.” | Laughing lightly at the misunderstanding. |
|  | Lole menatap paket di menu lalu tertawa kecil. | Lole | “Iya. Kalau dibagi rata, sekalian gua minta setengah ayamnya.” | Dry playful humor with timing beat before punchline. |

## Brief A — Gemini (VO)
> Baca PRD ini, kar-voices.json, contoh script.json episode yang relevan, dan .agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md. Kerjakan audio saja. Buat script.json dengan dialog persis, ID suara canon, style per line dari tabel; jangan mengucapkan arahan atau UI. Audisi suara baru jika ada, jangan memakai voice tokoh lama secara sembarang. Untuk satu pertukaran kunci, opsional A/B audio singkat: netral vs perubahan niat/emosi; keep words, voice dan model sama untuk test awal; bila perlu eksplorasi delivery/model kompatibel. Pakai style ekspresif dan variasi tempo, jeda antarturn 160–300ms, keraguan/keputusan 350–600ms sesuai adegan, hold visual tanpa memaksa ucapan. Ejaan fonetik jika diperlukan dan subtitle cocok. Pertahankan timbre familiar, jangan ganti naskah tanpa persetujuan. Setelah Eric menyetujui kualitas, generate audio scene dan timing.json melalui pipeline aktif, word clock, speakerTurns, mouthEnvelope; laporkan model/voice efektif dan durasi. Cek intelligibility speaker HP dan level; perbaiki hanya baris bermasalah, jangan semua audio. Saat ada aksi tanpa ucapan gunakan silent scene; pause setelah last line tidak otomatis bekerja. STOP setelah audio siap review, tanpa visual, render atau publikasi. Simpan MP3 di checkout bersama script/timing, tidak mengandalkan git pull (audio git-ignored). 

## Brief B — Codex (visual)
> Setelah VO disetujui, baca PRD, audio/timing actual, roadmap & status V2, S3 E5 dan production workflow. Pastikan semua audio tersedia dan sesuai timing; tidak re-synthesize. Implement episode ini saja, gunakan camera toolkit V2, wide establish untuk gerak, MCU/CU wajah, OTS untuk bukti, reverse/two-shot untuk reaksi, cut termotivasi. Buat properti modular dan NPC yang dibutuhkan bila belum tersedia; wajah dan rig legacy jangan rusak. Contact feet, eye-line, handoff visible, staging fisik dan ambience hidup, tidak teleport. Subtitle pakai FloatingCaptions S3 (Fredoka, outline, active word, safe zone); raw MS caption perlu offset VO sekali, speaker turn frame/mouth envelopes sudah berisi delay. Sesuaikan clock actual, cek end beat. Jangan mengubah dialog/audio. Lint, tsc, registrasi komposisi dan cek komposisi lama; preview Remotion Studio untuk Eric, tanpa MP4/PNG/thumbnail render sebelum disetujui. Tidak publikasi.

## Acceptance & QA
- Konflik konkret terbaca dalam tiga detik; penonton baru paham tanpa S1–S4. Pilihan dan payoff terlihat, bukan khotbah/cliffhanger kosong.
- Matematika benar: 20+100=120, rata-rata 60. Tidak buat Mira villain; pembayaran terlihat, jangan klaim harga warung nyata. Tidak gunakan logo atau QR aktif.
- Check shot portrait, ekspresi, eye-line, kontak kaki & tangan, natural lipsync/captions. VO audisi dengan telinga Eric, tidak menyatakan suara sudah bagus sebelum didengar. Tidak klaim sumber data atau cerita nyata sebagai fakta plot.
- Pertahankan komposisi lama dan hasil audio final, review Studio sebelum rendering. Jangan jadwalkan atau mempublikasikan sendiri.

## Packaging usulan
- **Judul:** Makan 20 Ribu, Bayar 60 Ribu
- **Cover:** wajah tokoh utama + cue masalah, `PESAN 20 RB • BAYAR 60 RB?`, safe 4:5.
- **Caption:** Makan bareng itu seru sampai cara bagi tagihannya beda sama yang kita bayangkan.
- **Pin:** Bagi rata atau bayar sesuai pesanan?
- **Hashtags:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan
- **Eksperimen:** uji hook visual dan keterbacaan saat mute di Studio, catat 24h/72h/7d matched age setelah tayang bila data tersedia. Bukan klaim sebab-akibat.

## Riset dan batas klaim
[DANA Blog, 2026](https://www.dana.id/blog/apa-itu-split-bill-dan-manfaatnya-untuk-patungan-lebih-praktis/): contoh pembagian menurut konsumsi berbeda; sumber komersial, bukan bukti statistik. [Media Indonesia, 30 September 2026](https://mediaindonesia.com/ekonomi/939371/patungan-makan-hingga-ngopi-makin-mudah-di-tengah-ekonomi-digital): praktik membagi tagihan digital. Cerita tidak merekomendasikan merek.

Akses 29 Desember 2026. Sumber menginformasikan fenomena, bukan plot/quote dialog atau representasi seluruh audiens. Tidak ada statistik engagement per tema yang diverifikasi dari komentar native pada run ini. Tidak menyalin cerita kreator atau submitter.
