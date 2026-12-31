# PRD Dunia Ijal — Iuran Jalan Terus, Lampu Gang Mati

**Riset:** 30 Desember 2026 WIB. **Status:** Kandidat, belum dipilih/produksi/tayang.  
**Slug usulan:** `dunia-ijal-kas-gang-lampu-mati` | **POV:** Ijal + warga | **Target:** 88 detik / 2640f, 1080×1920, 30fps.  
**Genre:** Drama sosial hangat | **Format:** satu video tuntas, bukan S5/SW; narator tidak diperlukan. Durasi final mengikuti VO, bukan batas maksimum.  
**Skor editorial:** 46/50 — relatability 10, originality 9, emotional impact 9, discussion potential 10, production feasibility 8 (setiap aspek /10). Masalah lingkungan yang kasatmata dan membuka tokoh warga recurring. Keseimbangan kritik transparansi dan empati agar tidak menjadi tuduhan korupsi. Penilaian kreatif, bukan prediksi tayangan.

## Creative brief
- **Canon:** Waktu setelah S4, malam awal Januari (date fleksibel). Pak Bimo boleh kandidat tetangga yang sama dengan ide karaoke, tetapi perannya sebagai koordinator warga hanya kandidat. Jangan jadikan tuduhan pada RT nyata atau jabatan permanen.
- **Hook 0–3s:** `IURAN DIBAYAR, KOK GANG MASIH GELAP?`. Wajah dan aksi masalah langsung terlihat, tanpa bumper/logo. Pertahankan keterbacaan saat mute.
- **Konflik dan eskalasi:** Ijal hampir tersandung saat jalan kaki di gang gelap. Di pertemuan warga ia bertanya kenapa lampu belum diperbaiki padahal iuran dibayar. Pengurus sempat tersinggung, tetapi buku kas memperlihatkan dana terpakai untuk saluran air. Mereka memilih membuat rencana tertulis dan menyepakati perbaikan bersama.
- **Twist:** Dana tidak hilang. Informasi pengeluaran memang belum dikirim, dan lampu perlu jadwal perbaikan. Ijal salah menduga karena kurang informasi; pengurus memperbaiki komunikasi.
- **Pilihan dan payoff:** Warga menyepakati penggunaan sisa dana setelah menerima rincian penawaran, bukan iuran mendadak. Lompatan waktu setelah petugas memasang lampu secara offscreen: lampu menyala, update kas dibagikan.
- Original fiction, tidak mengadaptasi kreator/curhat nyata. Kandidat tidak menjadi canon sampai dipilih dan diproduksi.

## Cast dan kebutuhan aset
Ijal — `voice_8mhh7inxn16e`. Pak Bimo (kandidat, pria 40-an tubuh agak lebar, polo cokelat, rambut cepak, gestur terukur; voice pria middle-register belum ditetapkan). Bu Nani (kandidat perempuan 40-an, kacamata kecil, rambut ikat, cardigan hijau tua; voice belum ditetapkan) atau warga non-dialog; jangan dianggap canon jika belum diproduksi.

Existing Neighborhood (lane/map.ts, lots.home, lots.terrace); street lamp dari kit jalan, ShotCamera, props buku/HP melalui komponen yang sesuai. Wajib varian pencahayaan malam P0-A (jangan klaim sudah tersedia); satu lampu status mati/nyala, meja musyawarah outdoor, ledger fiktif, dua tokoh kandidat. Opsional dua ekstra duduk. Fallback area teras tetangga, bukan kantor; tidak menunjukkan wiring/instalasi listrik, petugas offscreen dan cue beberapa hari kemudian.

Audit properti/export di checkout sebelum implementasi, pertahankan wajah canon dan default rig legacy. Buat karakter baru dengan siluet, pakaian, timbre, motivasi khas; catat sebagai kandidat. Jangan anggap aset yang masih backlog sudah siap dipakai.

## Naskah dialog penuh — beat estimasi, kamera, akting
Kode waktu perkiraan; baris tanpa timecode melanjutkan rentang sebelumnya. Kata di kolom dialog saja dibaca, style metadata English. Ijal mempertahankan identitas jambul tanda tanya, kacamata amber, dan sweater/varian kasual ungu. Motif audio SFX: ambience lokasi original yang subtle; langkah dan gerak kursi natural; prop/kertas/HP/gelas hanya pada kontak, quiet bed saat berbicara, reaksi/foley akhir jelas. Tidak ada musik atau VO dari kreator lain. Sesuaikan timing dengan audio nyata.

| Waktu | Visual / kamera / aksi | Speaker | Dialog TTS | Acting style |
|---|---|---|---|---|
| 00:00–00:06 | Wide gang malam, lampu jalan mati, Ijal berjalan pelan dan berhenti sebelum pot di jalur; MCU kaget, hook sejak frame 0. | Ijal | Bayar iuran tiap bulan, kok gang ini gelap terus, ya? | Annoyed under breath, not accusatory shouting. |
| 00:06–00:17 | Cue `ESOK SORE`; tiga warga duduk di halaman tetangga. Ijal bawa HP dengan status iuran sendiri fiktif, tidak menampilkan data orang lain. | Ijal | Pak, lampu dekat tikungan udah beberapa hari mati. Kalau pakai uang kas, bisa dibenerin enggak? | Polite but direct. |
|  | Pak Bimo tutup buku sebentar, ekspresi defensif. | Pak Bimo | Bukannya kemarin kita baru pakai kas buat saluran air, Jal? | Tired, feels accused. |
| 00:17–00:31 | Bu Nani menoleh, mengingat saluran yang sudah diperbaiki. Ijal bingung; insert lampu mati dan jalan, bukan tuduhan. | Bu Nani | Lho, saluran air udah? Aku juga belum dapet kabarnya. | Genuine surprise. |
|  | Pak Bimo membuka buku, geser ke tengah meja; tangan lepas. Tabel ilustrasi `Saldo awal 1.200.000 / saluran 800.000 / sisa 400.000`. | Pak Bimo | Ini ada catatannya. Sisa empat ratus ribu. Saya belum sempet kirim ke grup, maaf. | Slight embarrassment, sincere. |
| 00:31–00:47 | Close-up Ijal baca buku; hold angka 4s; he relaxes. | Ijal | Oh, pantes. Saya tadi ngira belum ada yang ngurus. Kalau catatannya dibagi, kita jadi tahu, Pak. | Understanding, no victory tone. |
|  | Bu Nani lihat catatan dan kertas penawaran ilustratif 300.000, belum disepakati. | Bu Nani | Kalau tawaran perbaikan lampunya tiga ratus, sisanya masih seratus, kan? Kita sepakat dulu aja. | Pragmatic, collaborative. |
| 00:47–01:02 | Pak Bimo catat rencana `Penawaran 300.000 • konfirmasi semua warga`, tunjuk HP grup; warga yang hadir mengangguk. | Pak Bimo | Oke. Saya kirim rinciannya dulu, kita konfirmasi bareng sama warga lain. Baru panggil tukang. | Calm and accountable. |
|  | Ijal mengangguk dan bantu foto ledger tanpa data pribadi. | Ijal | Sip. Nggak perlu nambah iuran dulu kalau dananya cukup. | Friendly. |
| 01:02–01:28 | Cue `BEBERAPA HARI KEMUDIAN`: lampu menyala setelah perbaikan disepakati semua warga dalam fiksi, papan update `Perbaikan 300.000 / saldo 100.000`; Ijal berjalan pelan di path sama, berhenti lihat HP update; Pak Bimo tampak di teras. | Pak Bimo | Jal, udah terang sekarang? | Pleased. |
|  | MCU Ijal senyum mengangkat tangan; wide lighting gang, bukan lampu berkedip ajaib. | Ijal | Terang, Pak. Saldo kasnya juga sekarang jelas. | Dry affectionate chuckle. |

Akhiri setelah aksi payoff dan reaksi (1–2 detik bila diperlukan), tanpa ajakan panjang. Tahan insert bukti UI sekitar 3–4 detik, jangan menutupi wajah/safe-zone. Durasi final boleh berbeda mengikuti pembacaan asli; jangan mempercepat akting untuk memenuhi angka.

## Brief A — Gemini (VO)
> Baca PRD ini, `src/episodes/kar-voices.json`, referensi schema TTS di `.agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md` dan pipeline aktual. Kerjakan audio saja: buat script.json scene dan dialog persis; style English pada tabel adalah direction, bukan ucapan. Gunakan voice ID canon yang tercantum; verifikasi effective voice per key/project, jangan diam-diam mengganti identitas, audisi suara kandidat baru tanpa meniru tokoh lama. Buat take A/B maksimal satu pertukaran kunci (netral vs niat emosional), jika bermanfaat; dialog, ID, model dan timing dasar sama. Jangan regenerate seluruh scene untuk satu baris. Jaga variasi intonasi, volume, tempo, jeda antargiliran ~160–300ms dan decision beat ~350–600ms jika sesuai, fonetik natural Indonesia, tanpa menambah narasi; jangan baca overlay, emoji atau SFX sebagai dialog. Untuk aksi tanpa ucapan gunakan silent timing/hold yang eksplisit melalui pipeline. Setelah Eric mendengar dan memilih, generate audio dan timing.json (durasi, per-word clocks, speaker turns, mouth envelopes). Laporkan voice/model efektif per baris, hasil QA, dan lokasi audio; MP3 biasanya git-ignored, pastikan checkout yang sama/transfer manual. Berhenti setelah VO siap review, tanpa visual, render atau publikasi.

## Brief B — Codex (visual)
> Setelah VO disetujui, baca PRD ini, cek `git status`, source aktual dan asset exports. Gunakan ShotCamera V2 dan rig canon opt-in, reuse set/props yang benar-benar tersedia, buat hanya modul/aktor baru yang dibutuhkan cerita. Bebas menentukan cara kamera dan transisi selama konteks langsung dimengerti, jangan menyalin shot referensi secara mekanis. Hook frame 0, VO masuk 6–12f bila sesuai. Gunakan blocking, tingkat mata, lip-sync per speaker, reaction beats, contact feet, handoff fisik, ambience kehidupan dan cut termotivasi. Timecode tabel adalah estimasi, bukan sumber kebenaran: jalankan scene/voice/captions berdasarkan timing audio aktual dengan offset VO sekali saja. `FloatingCaptions` S1–S3 style (Fredoka outline, active word, safe-zone). Jangan ubah dialog/VO yang locked. Periksa visual dengan playback muted pada ponsel, lalu bersuara, periksa pose dan audio per speaker. Gunakan SFX asli/berhak dari repo yang benar-benar tersedia (audit sebelum pemakaian), tidak mengarang track sudah ada. Jalankan lint, typecheck, cek registrasi komposisi dan tidak ada regresi legacy. STOP di Remotion Studio sebelum final MP4/thumbnail/render dan publikasi; Eric yang memilih.

## Acceptance & QA
- Aritmetika 1,2 juta − 800 ribu = 400 ribu; sisa 100 ribu setelah 300 ribu. Pengeluaran tambahan baru setelah persetujuan warga dalam fiksi. Tidak mengutip aturan Surabaya sebagai hukum nasional, tidak menyiratkan korupsi. Tidak detail pekerjaan listrik atau risiko keselamatan. Tangani pot di luar jalur; lampu menyala setelah time jump. Buat lighting malam natural, wajah dan jalur terlihat tanpa spotlight.
- Hook dapat dipahami oleh penonton baru; pilihan dan konsekuensi terlihat dalam aksi, bukan cliffhanger palsu. Kamera tidak monoton, framing vertikal tidak memotong wajah/teks. Lip-sync/ekspresi konsisten, tidak ada kebocoran VO/overlap speaker. Periksa dengan telinga Eric sebelum lock; tidak mengklaim hasil belum didengar.
- Lakukan perubahan hanya pada episode terpilih. Tidak merender/posting sendiri. Cek lint, tsc, komposisi lama tetap terdaftar; Studio review dan catat pass/fail.

## Packaging usulan
- **Judul:** Iuran Jalan Terus, Lampu Gang Mati
- **Cover:** wajah POV dan prop konflik, `IURAN LANCAR • LAMPU MATI?`, center safe square 1:1 & 4:5 (1080×1920: letakkan elemen inti dalam x100–980, y520–1400).
- **Caption:** Kadang bukan uangnya yang hilang, tapi kabar soal uangnya.
- **Pin:** Di lingkungan kalian, kas warga dilaporkan rutin?
- **Hashtag:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan
- **Eksperimen:** lihat hook pada playback ponsel tanpa suara bersama penonton baru; setelah rilis bandingkan reach, skip awal, AVD/durasi, shares/saves/comments per 1.000 reach (atau views jika reach tidak ada, diberi label) pada 24h/72h/7d. Jangan atribusikan kausalitas dari perbedaan episode.

## Riset dan batas klaim
[Pemkot Surabaya, Juli 2026](https://surabaya.go.id/id/berita/25387/87-aduan-iuran-masuk-hotline-lapor-cak-eri-pemkot-surabaya-ingatkan-wajib-disetujui-lurah): contoh lokal pembahasan transparansi dan musyawarah iuran, bukan dasar hukum cerita atau klaim berlaku nasional. [Bapenda Jabar, Oktober 2025](https://bapenda.jabarprov.go.id/2025/10/15/dulu-beras-perelek-kini-kencleng-sarebu-kampung-bebas-maling-warga-sakit-terbantu/): contoh pemanfaatan kas warga untuk kebutuhan lingkungan. Konflik, nama, nominal dan hasil fiktif.

Akses sumber 30 Desember 2026. Sumber adalah konteks faktual, bukan bukti tren nasional atau ramalan viral; premis, twist dan skor adalah hipotesis/editorial. Komentar native platform tidak ditarik pada run ini; diskusi publik hanya sinyal kualitatif, tidak diperlakukan sebagai sampel representatif audiens. Tidak menyalin naskah atau mengungkap identitas siapa pun.
