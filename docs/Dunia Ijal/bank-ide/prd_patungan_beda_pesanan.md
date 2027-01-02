# PRD Dunia Ijal — Makan 20 Ribu, Bayar 60 Ribu

**Riset:** 29 Desember 2026 WIB. **Revisi editorial:** 2 Januari 2027, Eric meminta percobaan narator Dunia Ijal. **Status:** konsep dipilih untuk disiapkan produksi; belum VO, visual, render atau tayang.
**Slug:** `dunia-ijal-patungan-beda-pesanan` | **POV:** Lole, Mira, Sari | **Target:** 110 detik / 3300 frame (estimasi), 1080×1920, 30 fps.
**Skor konsep awal:** 46/50 (relatability 10; originality 9; emotional impact 9; discussion potential 10; production feasibility 8). Skor editorial, bukan prediksi views; revisi menambah satu karakter dan acting/prop yang perlu QA.

## Creative brief

- Dunia Ijal pasca-S4, cerita mandiri, bukan SW dan bukan season panjang. Makan siang tiga teman di warung makan; jangan mengunci pekerjaan, hubungan romantis, atau sejarah Sari/Mira di luar fakta yang diperlihatkan. Nama dikenalkan organik melalui panggilan dan percakapan.
- Hook 0–5 s: wajah Lole bereaksi pada Rp60.000 di kalkulator dan struk Rp20.000. Teks `PESAN 20 RB, BAYAR 60 RB?`, dialog langsung, tanpa intro logo.
- Lole menjaga budget tetapi sungkan karena tidak ingin terlihat pelit. Mira menawarkan lauk untuk berbagi, mengira semua ikut makan. Sari yang memesan Rp60.000 tidak mendapat keuntungan apa pun dari mengubah pembagian, tapi peka terhadap Lole.
- Lole sendiri memilih bersuara; Sari membuka ruang, bukan menyelesaikan konflik atas namanya. Mira bukan villain: ada miskomunikasi, ia boleh sempat bingung, lalu menerima fakta.
- Payoff: Rp20.000 + Rp60.000 + Rp100.000 = Rp180.000, rata-rata Rp60.000. Pembayaran sesuai tiga pesanan; status transfer/perhitungan fiktif. Humor akhir muncul dari kesepakatan baru, bukan mempermalukan teman.
- Narator opsional kini sengaja dipakai **dua kali** untuk komedi dan jembatan waktu. Suara/sikap santai, sedikit jahil, observasional, berbeda dari host curhat anonim yang membacakan pengalaman; jangan mengulang dialog atau menjelaskan punchline. Narator tidak terlihat dan tidak menggerakkan mulut cast.

## Cast, canon, properti
- **Lole**: Premium canon; gunakan ID di `src/episodes/kar-voices.json`. Rasa sungkan lalu tegas, humor kering.
- **Sari**: Premium canon, kardigan hijau laut, rambut terikat belakang, kulit terang, tepat satu tahi lalat anatomis kiri dekat telinga. Peka, tenang, mata mendahului kepala; voice **Sulafat**, strict `gemini-3.8-flash-tts`, disetujui B.
- **Mira**: Premium canon, bob gelap/jepit mint, kacamata oval merah anggur, blus koral, freckles. Ceria praktis, tidak menghakimi; voice **Kore**, strict `gemini-3.8-flash-tts`, disetujui D. Baca [voice lock](../VOICE_LOCK_SARI_MIRA.md) dan [rig canon](../studio/V2_6A_FEMALE_CAST.md). Jangan clone, fallback model/voice, atau ganti desain.
- **Narator**: audisi delivery Dunia Ijal dengan voice narrator existing hanya bila cocok; jangan overwrite mapping narator SW. Jika perlu kandidat voice baru, minta persetujuan Eric dulu. Narator dua baris, tidak membacakan cue.
- Penjual/figuran: pilih rig pedagang yang tersedia, non-dialog, gunakan karakter bukan cast utama yang menyamar sebagai kasir. Tampilkan mencatat pesanan dan menerima pembayaran nyata secara visual.
- Warung Pagi/ruang makan modular V2.9, meja dan tiga kursi, menu, piring Lole nasi-telur Rp20k, piring Sari menu Rp60k, beberapa lauk/minum Mira Rp100k (harga ilustratif), struk tiga baris, kalkulator ponsel, transaksi fiktif tanpa QR aktif. Gunakan actual exports dan asset catalog; bentuk prop modular kecil bila belum tersedia, tidak membangun ulang warung.

## Naskah final untuk review • dialog, narator, aksi
Rentang scene menjumlah **110 detik**; estimasi dialog pada tempo conversational + jeda/aksi visual nonoverlap, bukan durasi TTS yang telah terukur. Arahan acting Inggris adalah style metadata, bukan ucapan. Gunakan timing audio aktual; hindari filler. Dua narasi terpisah dari pembicara on-screen.

| Scene / rentang | Visual, tindakan dan kamera | Speaker | Dialog/narasi TTS | Acting |
|---|---|---|---|---|
| 1 — 00:00–00:07 (7 s) | CU Lole, tangan masih memegang HP. Insert kalkulator Rp180.000 / 3 = Rp60.000. Struk porsi Lole Rp20.000. Wajah kaget sebelum dia menoleh. Hook langsung. | Lole | Loh, gua makan dua puluh ribu. Kok jadinya enam puluh? | Quiet disbelief, conversational, stress the contrast of amounts. |
| 2 — 00:07–00:27 (20 s) | Cut termotivasi ke menu/warung, penanda `TADI, WAKTU PESAN` singkat dan perubahan framing. Salah satu warga lewat di kejauhan. Lole memilih menu paling sederhana; penjual mencatat tiga pesanan. | Narator | Siang itu, Lole makan bareng Sari dan Mira. Misinya sederhana: kenyang, tapi saldo tetap selamat. | Warm playful observation, light emphasis on the final phrase; no solemn testimonial tone. |
| | Lole menunjuk menu nasi telur, Sari memindah menu ke Mira. | Lole | Gua nasi telur aja, Bu. | Easygoing, determined. |
| | Sari menunjuk paketnya Rp60k. | Sari | Gua yang paket ini, sama es teh. | Gentle, matter-of-fact. |
| | Mira menunjuk beberapa lauk dan minum Rp100k; penjual mengangguk mencatat. | Mira | Gua yang komplit, deh. Lauknya kalau mau, ambil aja. | Cheerful, genuinely sharing, not boastful. |
| 3 — 00:27–00:44 (17 s) | Hidangan tiba, piring berbeda; Sari menunjuk lauk Mira dan Lole menolak ramah, Mira sibuk menerima minum, tidak jelas mendengar jawaban. Match cut piring tersisa kembali ke waktu kini, tulisan `SELESAI MAKAN` singkat. | Sari | Le, mau nyobain? | Thoughtful invitation. |
| | Lole menggeleng sambil makan nasi telurnya. | Lole | Enggak, cukup ini aja. Gua udah kenyang. | Light, friendly refusal. |
| | Jembatan dari piring ke kalkulator. | Narator | Misi pertama berhasil. Setidaknya, sampai kalkulator Mira dibuka. | Dry comedic pause before the last phrase; don't explain the arithmetic. |
| | Mira mengetuk kalkulator, tampil total 180/3. | Mira | Total seratus delapan puluh. Kita bagi tiga aja, ya? | Casual, practical, unaware. |
| 4 — 00:44–01:04 (20 s) | Kembali ke ekspresi hook. Lole menyiapkan pembayaran Rp60k, jempol nyaris menekan konfirmasi, berhenti. Sari melihat perubahan ekspresi, piring dan struk. | Lole | Oh... iya, enam puluh. | Hesitant, trying to hide discomfort. |
| | Mira sedang mengemas HP, menoleh. | Mira | Kenapa, Le? Kurang duit? | Genuine concern, not mocking. |
| | Lole hendak menjawab tapi menahan diri; Sari menggeser struk ke tengah, melihat Lole, bukan menuduh Mira. | Sari | Bentar, tadi Lole pesen apa aja? | Calm curiosity; give Lole space. |
| | Lole tarik napas, tunjuk piring dan struk. | Lole | Gua cuma nasi sama telur. Yang dua puluh ribu itu. | Begins reserved, then clear. |
| 5 — 01:04–01:23 (19 s) | Mira cek piring, struk tiga baris, sedikit bingung; Sari mengangguk tanpa menggurui. | Mira | Oh, gua kira tadi lu ikut makan lauk gua. | Surprised realization, sincere. |
| | Lole meletakkan HP dan menatap Mira. | Lole | Enggak, Mir. Gua lagi ngatur pengeluaran. Bukan berarti gua nggak mau makan bareng kalian. | Vulnerable but direct, no melodrama. |
| | Sari menandai pesanannya Rp60k, membiarkan Lole memilih. | Sari | Punya gua enam puluh. Jadi mau dibagi rata atau enggak, gua sama aja. | Neutral, warm, no lecture. |
| | Lole mengangkat struk pelan. | Lole | Gua bayar sesuai pesenan aja, ya? | Clear, friendly self-advocacy. |
| 6 — 01:23–01:40 (17 s) | Mira berhenti sebentar, lalu menghitung ulang dan menunjukkan struk/nilai. Tiga karakter bereskan piring dan bayar penjual (handoff atau transaksi terpisah yang jelas, tidak teleport). | Mira | Iya, bener juga. Dua puluh lu, enam puluh Sari, seratus gua. Sorry ya, Le. | Warm, unforced apology; relief. |
| | Lole senyum, konfirmasi nominal Rp20k, penjual menerima. | Lole | Santai. Gua kira bakal awkward banget ngomongnya. | Relaxed, lightly amused. |
| | Sari ikut senyum, ia dan Mira bayar sesuai pesanan. | Sari | Yang penting besok makan bareng lagi. | Easy, affectionate friendship. |
| 7 — 01:40–01:50 (10 s) | Rombongan berdiri dan berjalan keluar warung, Mira menoleh sambil mengangkat HP, Lole respons dengan komedi. Sari ikut ketawa; tahan reaction lalu wide hidup. | Mira | Besok sepakat dulu sebelum pesen, deh. | Amused, genuinely inviting. |
| | Lole mengangkat dua jari dan pura-pura serius, lalu senyum. | Lole | Kalau bagi rata lagi, gua pesen ayam dua ekor, ya. | Dry playful setup, small pause before 'dua ekor'. |
| | Ketawa natural tiga karakter, tidak dialog baru; bila dipakai VO reaction terpisah, jangan clone atau menutup punchline. | — | — | Natural warmth. |

**Pacing:** 182 kata berucap dalam 22 turn, termasuk dua narasi singkat; pada tempo sekitar 145–155 kata/menit memberi ~70–75 detik ujaran, sisanya sekitar 35–40 detik untuk jeda, reaksi, pencatatan/serah piring, klik yang berhenti, pembayaran dan gerak keluar. Ukur aktual setelah TTS, trim jeda/visual yang tidak bermakna bila perlu; jangan stretch suara demi target.

## Brief A — Gemini (VO)
> Baca PRD ini, `kar-voices.json`, `kar-voice-locks.json`, [voice lock](../VOICE_LOCK_SARI_MIRA.md), playbook dan contoh script/timing P2. Siapkan script.json dialog di atas dengan style/pauses; dua baris narrator memakai delivery komedi sehari-hari, bukan tone SW. Audisi singkat narrator dahulu dan pastikan Eric approve; jangan ubah narrator SW atau pilih voice canon lain sebagai substitusi. Sari B Sulafat/Mira D Kore wajib strict gemini-3.8-flash-tts, no fallback. Lole canon sesuai konfigurasi repo. Pakai cache valid bila ada, laporkan model/voice efektif, tak ada fallback diam-diam. Variasikan tempo, keraguan dan reaksi secara alami; tawa penutup boleh cue terpisah dengan timing aktual dan suara canon. Generate scene MP3, timing, word clock, speakerTurns, mouth envelope, manifest hash. Jaga dialog tetap jelas, target 105–115 s (wajib 90–120 s) dengan action beat. STOP setelah VO siap review; jangan visual, render atau publikasi. Commit/push script/timing/manifest, tidak commit MP3 git-ignored. Laporkan singkat.

## Brief B — Visual (Neon atau Codex, setelah VO approve)
> Baca actual VO/timing, production playbook, [Neon directing standard](../studio/NEON_DIRECTING_STANDARD.md), [asset catalog](../studio/V2_9D_ASSET_INDEX.md), [Foley V2.10A](../studio/V2_10A_FOLEY_AMBIENCE.md), dan canon Premium cast. Reuse V2.9 warung, extras, Sari/Mira rigs, Lole canon. Jangan bikin ulang model, konteks 2D, atau styling baru. Bebas eksplorasi kamera/acting sesuai cerita; shot harus termotivasi, jaga axis dan tatapan spesifik Lole/Mira/Sari, sisakan ruang reaksi. Hook jelas di 3–5 detik, dua flashback bridge terbaca, narator tidak menganimasikan mulut cast. UI struk/nominal readable mobile, kamera tidak clipping, posisi tiga kursi/piring konsisten. Gunakan blocking single-source, footLock sesuai rig, grip dan handoff, cue kontak piring/mug/kalkulator/kursi/uang dan ambience warung dari V2.10A, ducking mengikuti speakerTurns termasuk narator; jaga VO canon. Gunakan FloatingCaptions sesuai P1/P2, offset sekali, label narrator berbeda tanpa mengganggu layar. Verifikasi hash lokal relatif worktree, tidak generate ulang VO. QA Studio full/fast, lint/TS/registry dan regresi legacy. Commit/push; stop sebelum full render/publikasi, laporan ringkas.

## Acceptance & QA
- Hook mudah dibaca saat mute; penonton baru paham tanpa S1–S4. Flashback dan balik ke saat ini eksplisit tetapi halus. Dua narasi menambah komedi, bukan mengulang satu informasi.
- Matematika struk: Lole 20k; Sari 60k; Mira 100k; total 180k; split rata 60k. Tidak menukar nominal, tidak mengesankan Mira sengaja menipu, Lole sendiri yang menyatakan pilihan.
- Sari dan Mira recognizable, voice canon tidak berubah, tidak menetapkan hubungan romantis/job history baru. Penjual terlihat memberi pesanan dan menerima pembayaran.
- Periksa timing, ekspresi pembicara/pendengar, lip-sync, subtitle, pijakan, kontak piring/HP/struk, posisi kursi, hindari pop prop/arm, occlusion dan shadow berbayang.
- QA VO dan Foley via speaker HP; pastikan kalimat, kalkulator, dan punchline tak tertutup ambience. Peak gabungan AAC aman; jangan menyimpulkan kealamian hanya dari waveform.
- Preserve old episodes. Render Turbo hanya setelah Eric menyetujui preview; jangan jadwalkan/publikasikan sendiri.

## Packaging usulan
- Judul: Makan 20 Ribu, Bayar 60 Ribu
- Cover: Lole terkejut + struk/kalkulator, teks `PESAN 20 RB • BAYAR 60 RB?` di tengah area crop 4:5.
- Caption: Makan bareng enak, sampai kalkulatornya dibuka. 😭 Kalian tim bagi rata atau bayar sesuai pesanan?
- Pin: Bagi rata atau bayar sesuai pesanan? 👀
- Hashtags: #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan
- Eksperimen: hook/mute readability, reaksi penonton terkait pembagian tagihan, 24h/72h/7d matched age jika tersedia.

## Riset dan batas klaim
[DANA Blog, 2026](https://www.dana.id/blog/apa-itu-split-bill-dan-manfaatnya-untuk-patungan-lebih-praktis/): contoh pembagian sesuai konsumsi; sumber komersial, bukan bukti statistik. [Media Indonesia, 30 September 2026](https://mediaindonesia.com/ekonomi/939371/patungan-makan-hingga-ngopi-makin-mudah-di-tengah-ekonomi-digital): praktik patungan digital. Sumber dibaca pada riset 29 Desember, bukan klaim prevalensi atau harga aktual. Narasi dan adegan fiksi original, tidak menyalin kreator.
