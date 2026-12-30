# PRD Dunia Ijal — Ramai Pas Makan, Sepi Pas Beresin

**Riset:** 30 Desember 2026 WIB. **Status:** Kandidat, belum dipilih/produksi/tayang.  
**Slug usulan:** `dunia-ijal-ramai-makan-sepi-beresin` | **POV:** Mas Dimas + Ijal + Lole | **Target:** 78 detik / 2340f, 1080×1920, 30fps.  
**Genre:** Komedi hangat/sosial | **Format:** satu video tuntas, bukan S5/SW; narator tidak diperlukan. Durasi final mengikuti VO, bukan batas maksimum.  
**Skor editorial:** 47/50 — relatability 10, originality 9, emotional impact 10, discussion potential 9, production feasibility 9 (setiap aspek /10). Konflik ringan tapi emosional: pembagian kerja di luar kantor, Dimas ikut melakukan kesalahan. Bisa reuse halaman dan props sederhana, relevan setelah acara tahun baru. Penilaian kreatif, bukan prediksi tayangan.

## Creative brief
- **Canon:** Acara fiksi sesudah akhir tahun, bukan bagian otomatis dari Kursi Ketiga dan tidak mengubah keluarga/rumah/pekerjaan. Ijal host di rumah yang sudah ada; Dimas teman/rekan yang berkunjung; Lole bukan rekan kantor baru Dimas. Tiga undangan ekstra kandidat non-dialog, jangan namai/mengunci canon.
- **Hook 0–3s:** `MAKAN BARENG 6 ORANG, BERESIN SENDIRIAN`. Wajah dan aksi masalah langsung terlihat, tanpa bumper/logo. Pertahankan keterbacaan saat mute.
- **Konflik dan eskalasi:** Setelah acara makan sederhana di halaman Ijal, Dimas dan Lole bersiap pulang. Ijal terlihat kewalahan membereskan piring. Dimas hampir ikut meninggalkan, lalu menyadari berkurangnya orang bukan berarti pekerjaan berkurang.
- **Twist:** Ijal sebelumnya menjawab 'gapapa' karena sungkan. Dimas menyadari ia ikut berasumsi, bukan cuma menilai orang lain.
- **Pilihan dan payoff:** Dimas dan Lole kembali ke halaman dan membagi pekerjaan secara konkret; Ijal berani meminta bantuan. Setelah semua bersih, mereka duduk minum lagi, dengan punchline ringan.
- Original fiction, tidak mengadaptasi kreator/curhat nyata. Kandidat tidak menjadi canon sampai dipilih dan diproduksi.

## Cast dan kebutuhan aset
Ijal — `voice_8mhh7inxn16e`; Mas Dimas — `voice_n7za1a7s4hqu`; Lole — `id-id-assistant-1`. Tiga warga calon ekstra dari rig/primitives yang benar-benar mampu pose duduk/berjalan, berbeda siluet, tanpa suara tambahan.

Existing `Neighborhood` dan `lots.home` (cek ruang halaman), ShotCamera, canon rigs; meja, kursi dan mug dari scene Kursi Ketiga hanya jika tersedia di checkout. Wajib meja/kursi modular untuk enam, piring/gelas guna ulang generik, kotak sisa makanan tertutup, kain lap dan dua wadah sampah fiktif. Opsional shot tiga tamu lain pamit sebagai latar. Fallback dua meja kecil sehingga tidak menghalangi jalur keluar; gunakan set outdoor, tidak mengaku ada kitchen interior. No merek/QR.

Audit properti/export di checkout sebelum implementasi, pertahankan wajah canon dan default rig legacy. Buat karakter baru dengan siluet, pakaian, timbre, motivasi khas; catat sebagai kandidat. Jangan anggap aset yang masih backlog sudah siap dipakai.

## Naskah dialog penuh — beat estimasi, kamera, akting
Kode waktu perkiraan; baris tanpa timecode melanjutkan rentang sebelumnya. Kata di kolom dialog saja dibaca, style metadata English. Ijal mempertahankan identitas jambul tanda tanya, kacamata amber, dan sweater/varian kasual ungu. Motif audio SFX: ambience lokasi original yang subtle; langkah dan gerak kursi natural; prop/kertas/HP/gelas hanya pada kontak, quiet bed saat berbicara, reaksi/foley akhir jelas. Tidak ada musik atau VO dari kreator lain. Sesuaikan timing dengan audio nyata.

| Waktu | Visual / kamera / aksi | Speaker | Dialog TTS | Acting style |
|---|---|---|---|---|
| 00:00–00:06 | CU wajah Ijal menatap tumpukan enam piring, lima kursi kosong. Hook frame 0, ambience pesta mereda. | Ijal | Tadi makan enam orang. Kok piring semuanya jadi punya gua? | Dry exasperation, soft. |
| 00:06–00:17 | Cue `15 MENIT SEBELUMNYA`, wide enam orang selesai makan, tiga warga pamit dan membawa tas. Dimas dan Lole bangkit. | Mas Dimas | Jal, gua pamit dulu, ya. Makasih makanannya! | Cheerful, genuinely assumes done. |
|  | Ijal melambaikan tangan sambil mengangkat piring, menahan tumpukan. | Ijal | Santai, Mas. Gua beresin aja. | Automatic politeness, little strained. |
| 00:17–00:29 | Kembali sekarang, Dimas sudah di gerbang, Lole mengejar sambil bawa tas. Dimas menoleh ke suara piring, lihat Ijal membungkuk bolak-balik. | Mas Dimas | Eh, Le. Itu tadi kita udah nanya belum, siapa yang beresin? | Sudden realization, softer. |
|  | Lole ikut menoleh dan berhenti. | Lole | Belum. Kita cuma nanya makan apa. | Dry honesty. |
| 00:29–00:43 | Dimas putar kembali dengan langkah yang benar. MCU Ijal kaget saat Dimas mengangkat dua piring dengan kontak nyata. | Mas Dimas | Jal, gua sama Lole bantu. Ini taruh mana? | Warm, decisive. |
|  | Ijal reflex menyangkal, lalu lihat tumpukan piring, menarik napas. | Ijal | Enggak usah, Mas... Eh, sebenernya boleh. Piring di nampan situ aja. | Hesitation then honest relief. |
| 00:43–01:00 | Lole ambil kain lap, Dimas bawa piring ke nampan di sisi meja, Ijal rapikan sisa makanan ke wadah tertutup; sampah lain dipisah. Semua aksi jelas. | Lole | Gua lap meja, Mas Dimas angkat piring, Ijal rapihin sisanya. Beres. | Practical, brisk. |
|  | Dimas tertawa kecil, menaruh piring terakhir. | Mas Dimas | Nah gini. Jangan kerja kelompok yang nyelesaiin satu orang. | Light self-aware humor. |
| 01:00–01:18 | Time jump pendek visual: halaman bersih, semua piring di nampan dan wadah sampah terpisah. Ijal taruh tiga mug baru dari nampan (bukan muncul tiba-tiba), mereka duduk sejenak. | Ijal | Makasih ya. Sekarang gua bikinin minum lagi? | Warm invitation. |
|  | Lole lepas kain lap, menunjuk mug, senyum. Wide tiga teman tertawa dengan foley dan VO tawa terpisah jika perlu. | Lole | Boleh. Tapi gelas masing-masing dicuci sendiri, ya. | Dry playful punchline. |

Akhiri setelah aksi payoff dan reaksi (1–2 detik bila diperlukan), tanpa ajakan panjang. Tahan insert bukti UI sekitar 3–4 detik, jangan menutupi wajah/safe-zone. Durasi final boleh berbeda mengikuti pembacaan asli; jangan mempercepat akting untuk memenuhi angka.

## Brief A — Gemini (VO)
> Baca PRD ini, `src/episodes/kar-voices.json`, referensi schema TTS di `.agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md` dan pipeline aktual. Kerjakan audio saja: buat script.json scene dan dialog persis; style English pada tabel adalah direction, bukan ucapan. Gunakan voice ID canon yang tercantum; verifikasi effective voice per key/project, jangan diam-diam mengganti identitas, audisi suara kandidat baru tanpa meniru tokoh lama. Buat take A/B maksimal satu pertukaran kunci (netral vs niat emosional), jika bermanfaat; dialog, ID, model dan timing dasar sama. Jangan regenerate seluruh scene untuk satu baris. Jaga variasi intonasi, volume, tempo, jeda antargiliran ~160–300ms dan decision beat ~350–600ms jika sesuai, fonetik natural Indonesia, tanpa menambah narasi; jangan baca overlay, emoji atau SFX sebagai dialog. Untuk aksi tanpa ucapan gunakan silent timing/hold yang eksplisit melalui pipeline. Setelah Eric mendengar dan memilih, generate audio dan timing.json (durasi, per-word clocks, speaker turns, mouth envelopes). Laporkan voice/model efektif per baris, hasil QA, dan lokasi audio; MP3 biasanya git-ignored, pastikan checkout yang sama/transfer manual. Berhenti setelah VO siap review, tanpa visual, render atau publikasi.

## Brief B — Codex (visual)
> Setelah VO disetujui, baca PRD ini, cek `git status`, source aktual dan asset exports. Gunakan ShotCamera V2 dan rig canon opt-in, reuse set/props yang benar-benar tersedia, buat hanya modul/aktor baru yang dibutuhkan cerita. Bebas menentukan cara kamera dan transisi selama konteks langsung dimengerti, jangan menyalin shot referensi secara mekanis. Hook frame 0, VO masuk 6–12f bila sesuai. Gunakan blocking, tingkat mata, lip-sync per speaker, reaction beats, contact feet, handoff fisik, ambience kehidupan dan cut termotivasi. Timecode tabel adalah estimasi, bukan sumber kebenaran: jalankan scene/voice/captions berdasarkan timing audio aktual dengan offset VO sekali saja. `FloatingCaptions` S1–S3 style (Fredoka outline, active word, safe-zone). Jangan ubah dialog/VO yang locked. Periksa visual dengan playback muted pada ponsel, lalu bersuara, periksa pose dan audio per speaker. Gunakan SFX asli/berhak dari repo yang benar-benar tersedia (audit sebelum pemakaian), tidak mengarang track sudah ada. Jalankan lint, typecheck, cek registrasi komposisi dan tidak ada regresi legacy. STOP di Remotion Studio sebelum final MP4/thumbnail/render dan publikasi; Eric yang memilih.

## Acceptance & QA
- Enam tempat/piring di flashback; tiga ekstra terlihat pamit, kedua teman kembali, hasil bersih melalui cut waktu. Kontak piring nyata (jangan tumpuk/clip), tidak memakan sisa tidak layak atau memberi klaim keamanan pangan. Lole/Dimas bukan antagonis, Ijal meminta bantuan, bukan ceramah. Tawa akhir audible dan durasi cukup.
- Hook dapat dipahami oleh penonton baru; pilihan dan konsekuensi terlihat dalam aksi, bukan cliffhanger palsu. Kamera tidak monoton, framing vertikal tidak memotong wajah/teks. Lip-sync/ekspresi konsisten, tidak ada kebocoran VO/overlap speaker. Periksa dengan telinga Eric sebelum lock; tidak mengklaim hasil belum didengar.
- Lakukan perubahan hanya pada episode terpilih. Tidak merender/posting sendiri. Cek lint, tsc, komposisi lama tetap terdaftar; Studio review dan catat pass/fail.

## Packaging usulan
- **Judul:** Ramai Pas Makan, Sepi Pas Beresin
- **Cover:** wajah POV dan prop konflik, `MAKAN BERENAM • BERESIN SENDIRI?`, center safe square 1:1 & 4:5 (1080×1920: letakkan elemen inti dalam x100–980, y520–1400).
- **Caption:** Acara makan bareng selesai. Kerja barengnya jangan ikut selesai dulu.
- **Pin:** Siapa biasanya yang beresin habis acara?
- **Hashtag:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan
- **Eksperimen:** lihat hook pada playback ponsel tanpa suara bersama penonton baru; setelah rilis bandingkan reach, skip awal, AVD/durasi, shares/saves/comments per 1.000 reach (atau views jika reach tidak ada, diberi label) pada 24h/72h/7d. Jangan atribusikan kausalitas dari perbedaan episode.

## Riset dan batas klaim
[KLH/BPLH, 10 Desember 2026](https://www.kemenlh.go.id/news/detail/surat-edaran-nomor-18-tahun-2026-tentang-pengendalian-sampah-pada-perayaan-natal-2026-dan-tahun-baru-2027): pengurangan sampah dan barang guna ulang saat perayaan. [Kalurahan Pendowoharjo, 13 Desember 2026](https://pendowoharjo.bantulkab.go.id/first/artikel/5867): contoh kerja bersama warga dan membantu hajatan. Sumber konteks, bukan plot atau bukti semua orang mengalami ketimpangan beres-beres.

Akses sumber 30 Desember 2026. Sumber adalah konteks faktual, bukan bukti tren nasional atau ramalan viral; premis, twist dan skor adalah hipotesis/editorial. Komentar native platform tidak ditarik pada run ini; diskusi publik hanya sinyal kualitatif, tidak diperlakukan sebagai sampel representatif audiens. Tidak menyalin naskah atau mengungkap identitas siapa pun.
