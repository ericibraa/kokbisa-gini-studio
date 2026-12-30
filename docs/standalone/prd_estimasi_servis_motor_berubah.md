# PRD Dunia Ijal — Servis 150 Ribu, Kok Jadi 400 Ribu?

**Riset:** 30 Desember 2026 WIB. **Status:** Kandidat, belum dipilih/produksi/tayang.  
**Slug usulan:** `dunia-ijal-estimasi-servis-motor-berubah` | **POV:** Ijal | **Target:** 86 detik / 2580f, 1080×1920, 30fps.  
**Genre:** Drama ringan transaksi → humor | **Format:** satu video tuntas, bukan S5/SW; narator tidak diperlukan. Durasi final mengikuti VO, bukan batas maksimum.  
**Skor editorial:** 45/50 — relatability 10, originality 9, emotional impact 9, discussion potential 10, production feasibility 7 (setiap aspek /10). Taruhan uang sangat konkret, beda dari patungan: persetujuan biaya jasa. Membuka lokasi bengkel yang berguna jangka panjang; butuh aset modular baru. Penilaian kreatif, bukan prediksi tayangan.

## Creative brief
- **Canon:** Ijal bekerja di PT Nusantara; kendaraan skuter generik untuk episode ini, tidak menetapkan merek/type kendaraan Ijal. Tokoh bengkel baru calon recurring, kejadian fiksi.
- **Hook 0–3s:** `SERVIS 150 RIBU, ESTIMASI BARU 400 RIBU?!`. Wajah dan aksi masalah langsung terlihat, tanpa bumper/logo. Pertahankan keterbacaan saat mute.
- **Konflik dan eskalasi:** Ijal membawa motor untuk servis dengan estimasi awal 150 ribu dan kemampuan bayar 250 ribu. Setelah pemeriksaan, bengkel menampilkan estimasi tambahan 250 ribu. Ia khawatir tagihan sudah berjalan; ternyata belum disetujui. Ia meminta rincian dan menentukan langkah dengan aman.
- **Twist:** Angka 400 ribu masih usulan sebelum pengerjaan tambahan; mekanik bukan penipu, namun awalnya komunikasi terlalu singkat.
- **Pilihan dan payoff:** Ijal setujui pemeriksaan/servis awal dengan rincian dan memberi batas biaya tambahan; jika perbaikan perlu sebelum kendaraan aman, motor tetap ditinggal sampai disepakati. Ia pulang sebagai penumpang transportasi umum atau jalan (tanpa berkendara motor belum aman).
- Original fiction, tidak mengadaptasi kreator/curhat nyata. Kandidat tidak menjadi canon sampai dipilih dan diproduksi.

## Cast dan kebutuhan aset
Ijal — `voice_8mhh7inxn16e`. Pak Ardi (kandidat mekanik/penerima servis pria 30-an, rambut pendek ikal, baju kerja abu kebiruan, apron navy, tanda tangan khas), audisi voice pria natural belum ditetapkan; bukan suara Hendra. Tidak perlu pelanggan lain bicara.

Existing ClayMotorScooter3D dari OfficeExteriorStreetSet3D, facade storefront kit, ShotCamera, Neighborhood opsional untuk jalan depan. Wajib bengkel modular P0-B: fasad ruko terbuka, counter kecil, skuter berhenti, stool/papan `SERVIS MOTOR`, clipboard estimasi, helm; mechanic rig kandidat. Interior detail mesin/alat optional; tidak perlu bongkar mesin, tidak memakai brand/teknik perbaikan nyata. Fallback parkir depan bengkel + counter outdoor dengan identitas visual khas, bukan warung berganti tulisan saja.

Audit properti/export di checkout sebelum implementasi, pertahankan wajah canon dan default rig legacy. Buat karakter baru dengan siluet, pakaian, timbre, motivasi khas; catat sebagai kandidat. Jangan anggap aset yang masih backlog sudah siap dipakai.

## Naskah dialog penuh — beat estimasi, kamera, akting
Kode waktu perkiraan; baris tanpa timecode melanjutkan rentang sebelumnya. Kata di kolom dialog saja dibaca, style metadata English. Ijal mempertahankan identitas jambul tanda tanya, kacamata amber, dan sweater/varian kasual ungu. Motif audio SFX: ambience lokasi original yang subtle; langkah dan gerak kursi natural; prop/kertas/HP/gelas hanya pada kontak, quiet bed saat berbicara, reaksi/foley akhir jelas. Tidak ada musik atau VO dari kreator lain. Sesuaikan timing dengan audio nyata.

| Waktu | Visual / kamera / aksi | Speaker | Dialog TTS | Acting style |
|---|---|---|---|---|
| 00:00–00:06 | MCU Ijal pegang dua lembar estimasi: awal Rp150.000, baru Rp400.000 dengan status `MENUNGGU PERSETUJUAN`; hook jelas. Skuter parkir di belakang. | Ijal | Loh, Pak. Tadi seratus lima puluh. Kok sekarang empat ratus? | Alarmed but polite; stress amounts. |
| 00:06–00:16 | Flashback singkat label `PAGI TADI`; Ijal tuntun motor yang berhenti ke tempat penerimaan, helm di tangan. | Ijal | Pak, estimasi servis awal berapa? Budget saya dua ratus lima puluh. | Casual, transparent. |
|  | Ardi menulis estimasi awal, serahkan copy ke Ijal. | Pak Ardi | Servis awal seratus lima puluh, Mas. Nanti kalau ada temuan tambahan saya kabarin. | Neutral, clear. |
| 00:16–00:30 | Kembali saat ini; Ijal melihat angka, tangan menahan HP pembayaran. Ardi menunjuk lembar baru. | Ijal | Saya bukan nggak mau bayar, Pak. Tapi ini udah dikerjain semua? | Firm concern, not accusing. |
|  | Ardi geser lembar ke hadapan Ijal, tunjuk status persetujuan. | Pak Ardi | Belum. Yang dua ratus lima puluh itu usulan pekerjaan tambahan. Saya tunggu persetujuan Mas dulu. | Clear reassurance, no shame. |
| 00:30–00:44 | OTS rincian: `Servis awal 150.000 / usulan tambahan 250.000 / total bila setuju 400.000`, tahan 4s; Ijal bandingkan salinan awal. | Ijal | Nah, boleh dijelasin satu-satu? Mana yang perlu supaya motor aman, dan mana yang bisa dijadwal ulang? | Calm, curious. |
|  | Ardi menunjukkan lembar pemeriksaan (simbol generik, tidak menunjuk komponen spesifik). | Pak Ardi | Bisa. Kita pastikan hasil ceknya dulu. Kalau belum aman dipakai, jangan dibawa dulu, Mas. | Professional, responsible. |
| 00:44–01:01 | Ijal mengangguk; isi form `Setuju servis awal Rp150.000; konfirmasi ulang tambahan` dan tanda tangan fiktif, Ardi menerima. | Ijal | Oke. Yang awal saya setuju. Kalau perlu biaya tambahan, hubungin saya dulu sebelum dikerjain, ya. | Relieved yet clear. |
|  | Ardi duplikasi salinan, menunjuk skuter yang tetap diparkir. | Pak Ardi | Siap. Motornya di sini dulu. Nanti saya kirim rincian hasil pemeriksaannya. | Businesslike. |
| 01:01–01:16 | Cut waktu: Ijal menerima nota servis awal bertanda `150.000 LUNAS`; pekerjaan tambahan status tunggu konfirmasi; skuter masih di bengkel. Ijal pakai jaket casual, pegang helm. | Ijal | Ya udah, pulang naik angkutan dulu. Daripada dompet kaget sama motor ikut bermasalah. | Wry laugh. |
| 01:16–01:26 | Wide Ijal berjalan di trotoar menuju halte; Ardi di counter mencatat. Ijal lihat HP setelah berhenti, chat `Rincian menyusul` (fiktif). | Ijal | Yang bikin lega bukan harga murah. Tapi tahu duitnya buat apa. | Soft, practical closing. |

Akhiri setelah aksi payoff dan reaksi (1–2 detik bila diperlukan), tanpa ajakan panjang. Tahan insert bukti UI sekitar 3–4 detik, jangan menutupi wajah/safe-zone. Durasi final boleh berbeda mengikuti pembacaan asli; jangan mempercepat akting untuk memenuhi angka.

## Brief A — Gemini (VO)
> Baca PRD ini, `src/episodes/kar-voices.json`, referensi schema TTS di `.agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md` dan pipeline aktual. Kerjakan audio saja: buat script.json scene dan dialog persis; style English pada tabel adalah direction, bukan ucapan. Gunakan voice ID canon yang tercantum; verifikasi effective voice per key/project, jangan diam-diam mengganti identitas, audisi suara kandidat baru tanpa meniru tokoh lama. Buat take A/B maksimal satu pertukaran kunci (netral vs niat emosional), jika bermanfaat; dialog, ID, model dan timing dasar sama. Jangan regenerate seluruh scene untuk satu baris. Jaga variasi intonasi, volume, tempo, jeda antargiliran ~160–300ms dan decision beat ~350–600ms jika sesuai, fonetik natural Indonesia, tanpa menambah narasi; jangan baca overlay, emoji atau SFX sebagai dialog. Untuk aksi tanpa ucapan gunakan silent timing/hold yang eksplisit melalui pipeline. Setelah Eric mendengar dan memilih, generate audio dan timing.json (durasi, per-word clocks, speaker turns, mouth envelopes). Laporkan voice/model efektif per baris, hasil QA, dan lokasi audio; MP3 biasanya git-ignored, pastikan checkout yang sama/transfer manual. Berhenti setelah VO siap review, tanpa visual, render atau publikasi.

## Brief B — Codex (visual)
> Setelah VO disetujui, baca PRD ini, cek `git status`, source aktual dan asset exports. Gunakan ShotCamera V2 dan rig canon opt-in, reuse set/props yang benar-benar tersedia, buat hanya modul/aktor baru yang dibutuhkan cerita. Bebas menentukan cara kamera dan transisi selama konteks langsung dimengerti, jangan menyalin shot referensi secara mekanis. Hook frame 0, VO masuk 6–12f bila sesuai. Gunakan blocking, tingkat mata, lip-sync per speaker, reaction beats, contact feet, handoff fisik, ambience kehidupan dan cut termotivasi. Timecode tabel adalah estimasi, bukan sumber kebenaran: jalankan scene/voice/captions berdasarkan timing audio aktual dengan offset VO sekali saja. `FloatingCaptions` S1–S3 style (Fredoka outline, active word, safe-zone). Jangan ubah dialog/VO yang locked. Periksa visual dengan playback muted pada ponsel, lalu bersuara, periksa pose dan audio per speaker. Gunakan SFX asli/berhak dari repo yang benar-benar tersedia (audit sebelum pemakaian), tidak mengarang track sudah ada. Jalankan lint, typecheck, cek registrasi komposisi dan tidak ada regresi legacy. STOP di Remotion Studio sebelum final MP4/thumbnail/render dan publikasi; Eric yang memilih.

## Acceptance & QA
- 150+250=400, 250 budget, tambahan belum dilakukan. Jangan klaim tarif nyata atau solusi perbaikan; tidak menyarankan menunda perbaikan keselamatan sambil mengendarai. Jika belum aman, skuter tetap di bengkel. Posisi motor dan helm konsisten, transaksi dan handoff terlihat; prop invoice jelas, tidak brand/QR aktif.
- Hook dapat dipahami oleh penonton baru; pilihan dan konsekuensi terlihat dalam aksi, bukan cliffhanger palsu. Kamera tidak monoton, framing vertikal tidak memotong wajah/teks. Lip-sync/ekspresi konsisten, tidak ada kebocoran VO/overlap speaker. Periksa dengan telinga Eric sebelum lock; tidak mengklaim hasil belum didengar.
- Lakukan perubahan hanya pada episode terpilih. Tidak merender/posting sendiri. Cek lint, tsc, komposisi lama tetap terdaftar; Studio review dan catat pass/fail.

## Packaging usulan
- **Judul:** Servis 150 Ribu, Kok Jadi 400 Ribu?
- **Cover:** wajah POV dan prop konflik, `SERVIS 150 RB • JADI 400 RB?`, center safe square 1:1 & 4:5 (1080×1920: letakkan elemen inti dalam x100–980, y520–1400).
- **Caption:** Estimasinya beda pas motor dicek. Yang penting, jangan sampai baru tahu biaya tambahan saat bayar.
- **Pin:** Pernah estimasi servis berubah? Gimana komunikasinya?
- **Hashtag:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan
- **Eksperimen:** lihat hook pada playback ponsel tanpa suara bersama penonton baru; setelah rilis bandingkan reach, skip awal, AVD/durasi, shares/saves/comments per 1.000 reach (atau views jika reach tidak ada, diberi label) pada 24h/72h/7d. Jangan atribusikan kausalitas dari perbedaan episode.

## Riset dan batas klaim
[Wahana Honda, Desember 2026](https://www.wahanahonda.com/blog/jelang-libur-nataru-wms-hadirkan-promo-ahass-diskon-jasa-servis-20-untuk-persiapan-perjalanan): perawatan kendaraan jelang libur, konteks musiman dan sumber komersial. [Suzuki Indonesia, halaman layanan](https://www.suzuki.co.id/services/motorcycle): harga layanan dasar tidak mencakup perbaikan tambahan, tergantung hasil pemeriksaan. [Honda Fans Bali, syarat layanan, 2026](https://v2.hondafansbali.com/syarat-ketentuan): contoh estimasi pekerjaan tambahan sebelum pengerjaan. Ini contoh praktik, bukan klaim universal/tarif atau aturan hukum. Semua harga dalam fiksi ilustratif.

Akses sumber 30 Desember 2026. Sumber adalah konteks faktual, bukan bukti tren nasional atau ramalan viral; premis, twist dan skor adalah hipotesis/editorial. Komentar native platform tidak ditarik pada run ini; diskusi publik hanya sinyal kualitatif, tidak diperlakukan sebagai sampel representatif audiens. Tidak menyalin naskah atau mengungkap identitas siapa pun.
