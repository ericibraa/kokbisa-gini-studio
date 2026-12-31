# PRD Dunia Ijal — Hari Pertama, Kok Gua Belum Kerja?

**Riset:** 30 Desember 2026 WIB. **Status:** Kandidat, belum dipilih/produksi/tayang.  
**Slug usulan:** `dunia-ijal-hari-pertama-belum-ada-tugas` | **POV:** Lole | **Target:** 83 detik / 2490f, 1080×1920, 30fps.  
**Genre:** Komedi canggung → hangat | **Format:** satu video tuntas, bukan S5/SW; narator tidak diperlukan. Durasi final mengikuti VO, bukan batas maksimum.  
**Skor editorial:** 47/50 — relatability 10, originality 9, emotional impact 10, discussion potential 9, production feasibility 9 (setiap aspek /10). Kontras dengan saga lama: kecemasan berasal dari kebiasaan Lole, bukan bos jahat. Mudah direkam dan dekat dengan orang yang baru mulai aktivitas apa pun. Penilaian kreatif, bukan prediksi tayangan.

## Creative brief
- **Canon:** Setelah Lole mulai Senin di kantor baru sesuai finale S4. Nama perusahaan tidak ditetapkan; bukan Nusantara, bukan perpindahan Ijal/Dimas. Tidak perlu recap S4. Rekan baru Nisa hanya kandidat.
- **Hook 0–3s:** `JAM 10, ANAK BARU BELUM DIKASIH KERJAAN`. Wajah dan aksi masalah langsung terlihat, tanpa bumper/logo. Pertahankan keterbacaan saat mute.
- **Konflik dan eskalasi:** Senin pertama setelah tahun baru, Lole takut dinilai malas karena akses baru belum aktif. Ia berusaha terlihat sibuk, nyaris mengambil tugas yang belum ia pahami. Ia memilih bertanya, lalu menemukan bahwa hari pertama memang untuk belajar; ada tugas kecil yang benar-benar selesai.
- **Twist:** Rekan tidak menyembunyikan pekerjaan; jadwal orientasi belum Lole baca. Ia takut pada pola lama, bukan sedang diuji diam-diam.
- **Pilihan dan payoff:** Lole mengirim catatan onboarding yang berguna dan menerima koreksi ramah. Pada jam pulang ia tutup laptop, bukan pura-pura lembur.
- Original fiction, tidak mengadaptasi kreator/curhat nyata. Kandidat tidak menjadi canon sampai dipilih dan diproduksi.

## Cast dan kebutuhan aset
Lole — `id-id-assistant-1`. Nisa (kandidat, perempuan akhir 20-an, rambut bob dengan poni samping, blouse krem dan tali kartu hijau gelap, karakter sabar tapi langsung); voice perempuan natural belum ditetapkan, audisi terpisah, bukan suara Lole atau Bu Sinta.

Existing: OfficeDeskSet3D.tsx, ClayLaptop3D/desk & chair melalui set meeting/office, ShotCamera, Lole rig. Wajib: varian interior kantor baru dengan dinding/partisi/palette & papan orientasi khas (jangan pakai logo atau mengaku set Nusantara/legacy sebagai kantor Lole). Tokoh Nisa dengan rig dialog baru (primitives existing) dan layar jadwal fiktif. Opsional: dua ekstra yang tampak bekerja, non-dialog; overlay chat tanpa data pribadi. Fallback satu meja onboarding di sudut kantor, bukan lokasi yang sama persis dengan S4.

Audit properti/export di checkout sebelum implementasi, pertahankan wajah canon dan default rig legacy. Buat karakter baru dengan siluet, pakaian, timbre, motivasi khas; catat sebagai kandidat. Jangan anggap aset yang masih backlog sudah siap dipakai.

## Naskah dialog penuh — beat estimasi, kamera, akting
Kode waktu perkiraan; baris tanpa timecode melanjutkan rentang sebelumnya. Kata di kolom dialog saja dibaca, style metadata English. Ijal mempertahankan identitas jambul tanda tanya, kacamata amber, dan sweater/varian kasual ungu. Motif audio SFX: ambience lokasi original yang subtle; langkah dan gerak kursi natural; prop/kertas/HP/gelas hanya pada kontak, quiet bed saat berbicara, reaksi/foley akhir jelas. Tidak ada musik atau VO dari kreator lain. Sesuaikan timing dengan audio nyata.

| Waktu | Visual / kamera / aksi | Speaker | Dialog TTS | Acting style |
|---|---|---|---|---|
| 00:00–00:06 | MCU Lole menatap laptop kosong, jam 10:00, hook frame 0; rekan mulai kerja di latar. | Lole | Gua udah dua jam di kantor baru. Kok belum dikasih kerjaan? | Anxious under her breath, stress dua jam. |
| 00:06–00:15 | OTS laptop: akses akun status menunggu; Lole rapikan pulpen, membuka dan menutup dokumen kosong. | Lole | Kalau diem doang, dikiranya gua gabut enggak, ya? | Dry nervous humor, quick. |
| 00:15–00:23 | Nisa lewat membawa mug, berhenti ketika melihat Lole membuka spreadsheet contoh. | Nisa | Le, udah dapet akses sistemnya belum? | Friendly matter-of-fact. |
|  | Lole refleks angguk lalu geleng; close-up jari batal mengetik. | Lole | Belum, Mbak. Tapi boleh saya bantu rekap data tim dulu? | Eager, insecure. |
| 00:23–00:36 | Nisa geser kursi, menunjuk agenda di dekat laptop; insert `09:00 Kenalan tim / 10:00 Akses / 11:00 Demo alur` tahan 3s. | Nisa | Jangan dulu. Kalau belum ngerti alurnya, nanti malah dua kali kerja. Agenda orientasinya udah kamu buka? | Clear, reassuring; no condescension. |
|  | Lole membuka agenda yang tertutup tab baru; wajah malu lucu. | Lole | Oh... ada agendanya? Saya kira disuruh nebak sendiri. | Genuine surprise, small laugh. |
| 00:36–00:51 | Nisa duduk di samping, buka contoh alur dengan data dummy; gesture tangan nyata. | Nisa | Hari ini kenalan sama alurnya dulu. Coba bikin daftar pertanyaan dari demo ini. Besok kita bahas. | Supportive specificity, steady pace. |
|  | Lole ambil buku dan menulis tiga pertanyaan, bukan melihat HP. | Lole | Oke. Satu kerjaan yang beneran bisa saya selesain. | Relieved, clear. |
| 00:51–01:07 | Cut waktu `15:30`, buku sudah berisi daftar; Nisa baca. Lole tunjuk poin akses yang belum selesai. | Lole | Mbak, ini tiga hal yang saya belum paham. Sama akses laporan masih nunggu, ya. | Confident but polite. |
|  | Nisa mengangguk dan lingkari poin pertama. | Nisa | Sip. Ini membantu. Besok kita mulai dari yang ini. | Warm approval, not overpraise. |
| 01:07–01:23 | Jam 17:00, rekan berdiri. Lole menatap laptop, lalu menutupnya, ambil tas. | Nisa | Udah waktunya pulang, Le. Besok lanjut. | Casual. |
|  | CU Lole tertegun lalu senyum; cut wide mengikuti keduanya keluar. | Lole | Loh. Hari pertama enggak ada soal ujian dadakan? Enak juga. | Dry punchline, light laugh. |

Akhiri setelah aksi payoff dan reaksi (1–2 detik bila diperlukan), tanpa ajakan panjang. Tahan insert bukti UI sekitar 3–4 detik, jangan menutupi wajah/safe-zone. Durasi final boleh berbeda mengikuti pembacaan asli; jangan mempercepat akting untuk memenuhi angka.

## Brief A — Gemini (VO)
> Baca PRD ini, `src/episodes/kar-voices.json`, referensi schema TTS di `.agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md` dan pipeline aktual. Kerjakan audio saja: buat script.json scene dan dialog persis; style English pada tabel adalah direction, bukan ucapan. Gunakan voice ID canon yang tercantum; verifikasi effective voice per key/project, jangan diam-diam mengganti identitas, audisi suara kandidat baru tanpa meniru tokoh lama. Buat take A/B maksimal satu pertukaran kunci (netral vs niat emosional), jika bermanfaat; dialog, ID, model dan timing dasar sama. Jangan regenerate seluruh scene untuk satu baris. Jaga variasi intonasi, volume, tempo, jeda antargiliran ~160–300ms dan decision beat ~350–600ms jika sesuai, fonetik natural Indonesia, tanpa menambah narasi; jangan baca overlay, emoji atau SFX sebagai dialog. Untuk aksi tanpa ucapan gunakan silent timing/hold yang eksplisit melalui pipeline. Setelah Eric mendengar dan memilih, generate audio dan timing.json (durasi, per-word clocks, speaker turns, mouth envelopes). Laporkan voice/model efektif per baris, hasil QA, dan lokasi audio; MP3 biasanya git-ignored, pastikan checkout yang sama/transfer manual. Berhenti setelah VO siap review, tanpa visual, render atau publikasi.

## Brief B — Codex (visual)
> Setelah VO disetujui, baca PRD ini, cek `git status`, source aktual dan asset exports. Gunakan ShotCamera V2 dan rig canon opt-in, reuse set/props yang benar-benar tersedia, buat hanya modul/aktor baru yang dibutuhkan cerita. Bebas menentukan cara kamera dan transisi selama konteks langsung dimengerti, jangan menyalin shot referensi secara mekanis. Hook frame 0, VO masuk 6–12f bila sesuai. Gunakan blocking, tingkat mata, lip-sync per speaker, reaction beats, contact feet, handoff fisik, ambience kehidupan dan cut termotivasi. Timecode tabel adalah estimasi, bukan sumber kebenaran: jalankan scene/voice/captions berdasarkan timing audio aktual dengan offset VO sekali saja. `FloatingCaptions` S1–S3 style (Fredoka outline, active word, safe-zone). Jangan ubah dialog/VO yang locked. Periksa visual dengan playback muted pada ponsel, lalu bersuara, periksa pose dan audio per speaker. Gunakan SFX asli/berhak dari repo yang benar-benar tersedia (audit sebelum pemakaian), tidak mengarang track sudah ada. Jalankan lint, typecheck, cek registrasi komposisi dan tidak ada regresi legacy. STOP di Remotion Studio sebelum final MP4/thumbnail/render dan publikasi; Eric yang memilih.

## Acceptance & QA
- Bedakan akses belum aktif dari tugas yang belum diberikan; tidak ada tuntutan gaji, penilaian hukum atau klaim semua perusahaan serupa. Jadwal realistis. Lole bertanya, menyelesaikan satu tugas, dan pulang; perlihatkan daftar yang benar-benar ada. Kamera memperlihatkan wajah, bukan hanya monitor.
- Hook dapat dipahami oleh penonton baru; pilihan dan konsekuensi terlihat dalam aksi, bukan cliffhanger palsu. Kamera tidak monoton, framing vertikal tidak memotong wajah/teks. Lip-sync/ekspresi konsisten, tidak ada kebocoran VO/overlap speaker. Periksa dengan telinga Eric sebelum lock; tidak mengklaim hasil belum didengar.
- Lakukan perubahan hanya pada episode terpilih. Tidak merender/posting sendiri. Cek lint, tsc, komposisi lama tetap terdaftar; Studio review dan catat pass/fail.

## Packaging usulan
- **Judul:** Hari Pertama, Kok Gua Belum Kerja?
- **Cover:** wajah POV dan prop konflik, `HARI PERTAMA • BELOM KERJA?!`, center safe square 1:1 & 4:5 (1080×1920: letakkan elemen inti dalam x100–980, y520–1400).
- **Caption:** Kadang yang bikin gugup di kantor baru justru kebiasaan dari tempat lama.
- **Pin:** Hari pertama kerja kalian ngapain?
- **Hashtag:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan
- **Eksperimen:** lihat hook pada playback ponsel tanpa suara bersama penonton baru; setelah rilis bandingkan reach, skip awal, AVD/durasi, shares/saves/comments per 1.000 reach (atau views jika reach tidak ada, diberi label) pada 24h/72h/7d. Jangan atribusikan kausalitas dari perbedaan episode.

## Riset dan batas klaim
[Checklist onboarding Talent Hunts Indonesia, Nov 2026](https://www.talenthunts.id/assets/site/files/checklist-onboarding-karyawan-talent-hunts.pdf#page=1): penyiapan akses dan orientasi serta tugas kecil. [Mustika, 2026](https://mustika.co.id/index.php/news/membangun-proses-onboarding-karyawan): artikel praktik orientasi dan mentor. [Diskusi publik r/indonesia, 2021](https://www.reddit.com/r/indonesia/comments/qvsyt1): salah satu orang mendiskusikan kebingungan ketika belum diberi pekerjaan; pengalaman lama, bukan data prevalensi dan tidak disalin.

Akses sumber 30 Desember 2026. Sumber adalah konteks faktual, bukan bukti tren nasional atau ramalan viral; premis, twist dan skor adalah hipotesis/editorial. Komentar native platform tidak ditarik pada run ini; diskusi publik hanya sinyal kualitatif, tidak diperlakukan sebagai sampel representatif audiens. Tidak menyalin naskah atau mengungkap identitas siapa pun.
