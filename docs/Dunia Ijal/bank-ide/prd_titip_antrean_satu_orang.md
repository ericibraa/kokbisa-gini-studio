# PRD Dunia Ijal — Katanya Cuma Titip Antrean Satu Orang

**Riset:** 30 Desember 2026 WIB. **Status:** Kandidat, belum dipilih/produksi/tayang.  
**Slug usulan:** `dunia-ijal-titip-antrean-satu-orang` | **POV:** Raka + Ijal | **Target:** 76 detik / 2280f, 1080×1920, 30fps.  
**Genre:** Komedi sosial | **Format:** satu video tuntas, bukan S5/SW; narator tidak diperlukan. Durasi final mengikuti VO, bukan batas maksimum.  
**Skor editorial:** 45/50 — relatability 10, originality 9, emotional impact 8, discussion potential 10, production feasibility 8 (setiap aspek /10). Konflik terlihat tanpa konteks kantor, komedi sosial dengan tokoh utama ikut bertanggung jawab. Perlu beberapa ekstra dan kontak kasir. Penilaian kreatif, bukan prediksi tayangan.

## Creative brief
- **Canon:** Raka belum dikonfirmasi menganggur atau sudah mendapat kerja. Ini pertemuan sehari-hari yang tidak tergantung Kursi Ketiga. Ijal bukan pembela sempurna; Raka mendapat kesempatan mengambil tanggung jawab di konflik baru.
- **Hook 0–3s:** `ANTRE SATU ORANG, KOK JADI ROMBONGAN?`. Wajah dan aksi masalah langsung terlihat, tanpa bumper/logo. Pertahankan keterbacaan saat mute.
- **Konflik dan eskalasi:** Raka ikut Ijal membeli minuman di warung. Ia memberi tempat kepada teman yang bilang sebentar, lalu dua teman ikut masuk. Ijal tidak ingin ribut, tetapi Raka yang memulai masalah memilih mengoreksinya.
- **Twist:** Yang kesal bukan hanya pelanggan di belakang: penjual tidak tahu urutan sehingga menunda semua pesanan. Raka juga salah karena mengizinkan tanpa bertanya.
- **Pilihan dan payoff:** Tiga pelanggan baru mengambil nomor masing-masing, pesanan awal lanjut. Raka menunggu sesuai nomor, dan lelucon datang dari dirinya sendiri.
- Original fiction, tidak mengadaptasi kreator/curhat nyata. Kandidat tidak menjadi canon sampai dipilih dan diproduksi.

## Cast dan kebutuhan aset
Raka — `voice_e48gckywmef2`; Ijal — `voice_8mhh7inxn16e`. Bayu (kandidat pria pertengahan 20-an, rambut keriting pendek, jaket jingga redup; voice kandidat) dan penjual Bu Rini (kandidat perempuan usia 40-an, apron biru, rambut diikat; voice kandidat). Dua pelanggan ekstra berbeda siluet, boleh diam/gestur.

Existing Neighborhood (lane/Neighborhood.tsx), lots.shop dan marks.counter (lane/map.ts), fasad CornerShop, ShotCamera. Wajib: counter pesanan modular dengan nomor antrean dan 3 minuman generik; casting Bayu dan Bu Rini, ekstra berbeda siluet. P0-B sediakan meja counter luar, tidak perlu interior penuh. Fallback kios terbuka terpisah jika ruang anchor counter sempit. Pastikan antrean berada di ruang aman, tidak menghalangi gang.

Audit properti/export di checkout sebelum implementasi, pertahankan wajah canon dan default rig legacy. Buat karakter baru dengan siluet, pakaian, timbre, motivasi khas; catat sebagai kandidat. Jangan anggap aset yang masih backlog sudah siap dipakai.

## Naskah dialog penuh — beat estimasi, kamera, akting
Kode waktu perkiraan; baris tanpa timecode melanjutkan rentang sebelumnya. Kata di kolom dialog saja dibaca, style metadata English. Ijal mempertahankan identitas jambul tanda tanya, kacamata amber, dan sweater/varian kasual ungu. Motif audio SFX: ambience lokasi original yang subtle; langkah dan gerak kursi natural; prop/kertas/HP/gelas hanya pada kontak, quiet bed saat berbicara, reaksi/foley akhir jelas. Tidak ada musik atau VO dari kreator lain. Sesuaikan timing dengan audio nyata.

| Waktu | Visual / kamera / aksi | Speaker | Dialog TTS | Acting style |
|---|---|---|---|---|
| 00:00–00:05 | MCU Raka pegang nomor 04, papan layanan nomor 03; dua orang menyelinap dekat posisi temannya. Hook muncul, Ijal lihat belakang. | Raka | Gua nomor empat. Kok orang di depan gua nambah terus? | Baffled, comedic timing. |
| 00:05–00:15 | Cue `SEBENTAR SEBELUMNYA`: wide warung; Bayu menghampiri Raka dari luar garis antre. Papan menampilkan nomor 03. | Bayu | Rak, gua nitip tempat bentar, ya. Ambil dompet dulu. | Quick and casual. |
|  | Raka menggeser tubuh sedikit. Ijal menunggu dekat papan. | Raka | Ya udah, Bay. Gua kasih depan gua bentar ya. | Initially accommodating. |
| 00:15–00:26 | Kembali saat ini: Bayu kembali bersama dua kawannya, masing-masing pegang daftar pesanan berbeda; penjual mengangkat nomor 04. | Bayu | Sekalian mereka ya, Rak. Udah bareng gua. | Cheerfully assumes permission. |
|  | Ijal melihat pelanggan belakang yang memegang nomor 05, menghela napas. | Ijal | Satu orang jadi tiga orang. Ini antre apa bagi sel? | Dry, low voice. |
| 00:26–00:40 | Bu Rini di counter tidak menyerahkan minuman; lihat nomor 04 pada Raka dan tiga pelanggan lain. | Bu Rini | Mas, nomor empat yang mana? Ini pesanannya tiga nota atau satu nota? | Busy but not angry. |
|  | Bayu menoleh ke Raka, Raka lihat pelanggan belakang menunggu; reaksi sadar. | Raka | Sebentar, Bu. Tadi saya yang bilang boleh nitip. Salah saya. | Awkward, owns mistake. |
| 00:40–00:54 | Raka menunjuk papan nomor, tidak menyentuh Bayu; Bayu berhenti dan melirik antrean. | Raka | Bay, kalau satu tempat buat tiga pesanan, yang belakang jadi nunggu. Ambil nomor sendiri aja ya. | Firm, respectful. |
|  | Bayu lihat antrean, malu; ia mengajak dua teman ke dispenser tiket. | Bayu | Oh iya juga. Sori, Rak. Bu, nomor baru tiga, ya. | Apologetic, no defensiveness. |
| 00:54–01:06 | Bu Rini serahkan tiket baru secara terlihat, nomor 06–08 setelah pelanggan 05; Raka dan pelanggan 05 kembali antre. Bu Rini memanggil 04. | Bu Rini | Nomor empat, es teh satu. Ini Mas. | Slight relief. |
|  | Raka mengambil gelas; Ijal sebagai teman (bukan pelanggan) melihat urutan yang kembali normal. | Ijal | Akhirnya. Gua kira kita ikut daftar keluarga. | Playful aside. |
| 01:06–01:16 | Raka menunjuk Bayu yang kini menunggu dengan nomor baru, senyum; tampak kasir melayani nomor 05. | Raka | Besok kalau nitip antrean, satu orang tetap satu orang. Jangan paket rombongan. | Self-deprecating, not preaching. |

Akhiri setelah aksi payoff dan reaksi (1–2 detik bila diperlukan), tanpa ajakan panjang. Tahan insert bukti UI sekitar 3–4 detik, jangan menutupi wajah/safe-zone. Durasi final boleh berbeda mengikuti pembacaan asli; jangan mempercepat akting untuk memenuhi angka.

## Brief A — Gemini (VO)
> Baca PRD ini, `src/episodes/kar-voices.json`, referensi schema TTS di `.agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md` dan pipeline aktual. Kerjakan audio saja: buat script.json scene dan dialog persis; style English pada tabel adalah direction, bukan ucapan. Gunakan voice ID canon yang tercantum; verifikasi effective voice per key/project, jangan diam-diam mengganti identitas, audisi suara kandidat baru tanpa meniru tokoh lama. Buat take A/B maksimal satu pertukaran kunci (netral vs niat emosional), jika bermanfaat; dialog, ID, model dan timing dasar sama. Jangan regenerate seluruh scene untuk satu baris. Jaga variasi intonasi, volume, tempo, jeda antargiliran ~160–300ms dan decision beat ~350–600ms jika sesuai, fonetik natural Indonesia, tanpa menambah narasi; jangan baca overlay, emoji atau SFX sebagai dialog. Untuk aksi tanpa ucapan gunakan silent timing/hold yang eksplisit melalui pipeline. Setelah Eric mendengar dan memilih, generate audio dan timing.json (durasi, per-word clocks, speaker turns, mouth envelopes). Laporkan voice/model efektif per baris, hasil QA, dan lokasi audio; MP3 biasanya git-ignored, pastikan checkout yang sama/transfer manual. Berhenti setelah VO siap review, tanpa visual, render atau publikasi.

## Brief B — Codex (visual)
> Setelah VO disetujui, baca PRD ini, cek `git status`, source aktual dan asset exports. Gunakan ShotCamera V2 dan rig canon opt-in, reuse set/props yang benar-benar tersedia, buat hanya modul/aktor baru yang dibutuhkan cerita. Bebas menentukan cara kamera dan transisi selama konteks langsung dimengerti, jangan menyalin shot referensi secara mekanis. Hook frame 0, VO masuk 6–12f bila sesuai. Gunakan blocking, tingkat mata, lip-sync per speaker, reaction beats, contact feet, handoff fisik, ambience kehidupan dan cut termotivasi. Timecode tabel adalah estimasi, bukan sumber kebenaran: jalankan scene/voice/captions berdasarkan timing audio aktual dengan offset VO sekali saja. `FloatingCaptions` S1–S3 style (Fredoka outline, active word, safe-zone). Jangan ubah dialog/VO yang locked. Periksa visual dengan playback muted pada ponsel, lalu bersuara, periksa pose dan audio per speaker. Gunakan SFX asli/berhak dari repo yang benar-benar tersedia (audit sebelum pemakaian), tidak mengarang track sudah ada. Jalankan lint, typecheck, cek registrasi komposisi dan tidak ada regresi legacy. STOP di Remotion Studio sebelum final MP4/thumbnail/render dan publikasi; Eric yang memilih.

## Acceptance & QA
- Atur urutan 03 sedang dilayani, Raka 04, pelanggan 05, tiga pelanggan baru 06/07/08; tidak ada nomor teleport atau dua tagihan dianggap satu. Ijal hanya menemani Raka tanpa nomor. Jangan stigmatisasi usia/suku/gender atau menyalin keluhan Reddit. Humor pada perilaku. Penjual terlihat memanggil, menyerahkan minuman dan tiket; tanpa VO hantu.
- Hook dapat dipahami oleh penonton baru; pilihan dan konsekuensi terlihat dalam aksi, bukan cliffhanger palsu. Kamera tidak monoton, framing vertikal tidak memotong wajah/teks. Lip-sync/ekspresi konsisten, tidak ada kebocoran VO/overlap speaker. Periksa dengan telinga Eric sebelum lock; tidak mengklaim hasil belum didengar.
- Lakukan perubahan hanya pada episode terpilih. Tidak merender/posting sendiri. Cek lint, tsc, komposisi lama tetap terdaftar; Studio review dan catat pass/fail.

## Packaging usulan
- **Judul:** Katanya Cuma Titip Antrean Satu Orang
- **Cover:** wajah POV dan prop konflik, `TITIP ANTRE • KOK NAMBAH?`, center safe square 1:1 & 4:5 (1080×1920: letakkan elemen inti dalam x100–980, y520–1400).
- **Caption:** Niatnya nolong teman satu orang, ujung-ujungnya satu rombongan.
- **Pin:** Titip antrean boleh sampai batas mana?
- **Hashtag:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan
- **Eksperimen:** lihat hook pada playback ponsel tanpa suara bersama penonton baru; setelah rilis bandingkan reach, skip awal, AVD/durasi, shares/saves/comments per 1.000 reach (atau views jika reach tidak ada, diberi label) pada 24h/72h/7d. Jangan atribusikan kausalitas dari perbedaan episode.

## Riset dan batas klaim
[Diskusi publik r/indonesiabebas, pertengahan 2026](https://www.reddit.com/r/indonesiabebas/comments/1v7l8fr): berbagi pengalaman umum orang masuk antrean kelompok. [Diskusi r/indonesia, 2026](https://www.reddit.com/r/indonesia/comments/1tc9o28): keluhan antrean kasir. Hanya sinyal bahwa etika antre mengundang diskusi, bukan pembenaran stereotipe atau sampel representatif. Plot, angka, setting dan dialog original.

Akses sumber 30 Desember 2026. Sumber adalah konteks faktual, bukan bukti tren nasional atau ramalan viral; premis, twist dan skor adalah hipotesis/editorial. Komentar native platform tidak ditarik pada run ini; diskusi publik hanya sinyal kualitatif, tidak diperlakukan sebagai sampel representatif audiens. Tidak menyalin naskah atau mengungkap identitas siapa pun.
