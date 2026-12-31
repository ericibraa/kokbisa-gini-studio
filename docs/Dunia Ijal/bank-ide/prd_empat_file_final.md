# PRD Standalone — Empat File FINAL

**Riset:** 28 Desember 2026 WIB | **Status:** Kandidat, belum dipilih, diproduksi atau dijadwalkan.  
**Slug usulan:** `standalone-empat-file-final` | **POV:** Lole + rekan baru | **Target:** 64 detik (1920 frame), 1080×1920, 30 fps.  
**Skor editorial:** 43/50 (relatability 10/10; originality 8/10; emotional impact 8/10; discussion potential 9/10; production feasibility 8/10). Ini opini editorial, bukan prediksi performa.

Fiksi original untuk **Dunia Ijal** setelah penutupan S4, episodik tuntas. Bukan S5, bukan adaptasi Curhat Anonim, dan bukan salinan kreator lain. Kejadian dan tokoh baru belum canon. [Panduan Dunia Ijal](../studio/WORLD_AND_ASSET_ROADMAP.md).

## Creative brief

**Prioritas #3.** Minggu pertama Lole di pekerjaan baru (setelah Senin 4 Januari). Jangan menetapkan nama perusahaan/posisi sebelum Eric memilih. Konflik bukan bos toxic: sistem file yang membingungkan dan rasa malu bertanya. 
- **Hook frame 0:** `DI KANTOR BARU, ADA EMPAT FILE “FINAL”.` Wajah Lole dan panel empat nama berkas dalam satu frame.
- **Konflik:** diminta pakai file final tapi tiap nama terlihat benar; Lole takut kelihatan tidak kompeten.
- **Twist:** rekan yang lebih dulu masuk juga butuh petunjuk, karena kekacauan file tim; bukan ujian Lole.
- **Ending:** mereka memastikan versi aktif dan mengusulkan penamaan konsisten. Lole sadar bertanya itu wajar; lelucon tentang nama file menutup cerita.
- **Alasan skor:** pengalaman administrasi lintas profesi, humor visual, payoff kerja kolaboratif; varian ruangan dan tokoh baru menambah usaha, tetapi tidak butuh proyek 3D besar.

## Cast, lokasi dan aset

- Lole `LoleCharacter3D`, `id-id-assistant-1`; ekspresi flat → serious → relaxed, kamera jangan memperbesar artefak kelopak. Rekan bernama kandidat **Mira**, perempuan akhir 20-an, rambut pendek bergelombang, kacamata persegi slate, cardigan coral, siluet lebih tinggi dan ramping; bukan recolor Sinta atau Ijal. Voice perempuan muda, friendly, ID belum tersedia; audition dan catat. Ia rekan tim, bukan bos/HR.
- Existing: reuse geometri `OfficeDeskSet` dari `src/shared/three/sets/OfficeDeskSet3D.tsx`, saat ini officeVariant hanya `legacy | nusantara`; buat adapter/preset opt-in yang tidak mengubah keduanya. Jangan menggunakan label PT Nusantara atau kantor lama.
- Baru wajib: varian layout dua meja bersebelahan, palet olive/cream, tanaman dan papan kecil generik; rig dialog Mira (primitives existing, gesture/talking QA), panel folder fiktif overlay. Opsional: pantry nantinya; tidak untuk cerita ini. Fallback jika varian belum siap: Lole dan Mira berdua di ruang meeting netral yang dinyatakan coworking orientasi, laptop mereka di meja, bukan kantor PT Nusantara.

## Naskah lengkap — timeline, dialog, shot dan aksi

Rentang waktu [awal, akhir), frame per scene pada 30 fps. Timing final mengikuti hasil TTS. Dialog bukan kutipan sumber.

### S1 — Versi mana? (00:00–00:10 | 300f)
- 00:00–00:03 MCU Lole dengan OTS folder panel `FINAL.xlsx`, `FINAL_BENERAN.xlsx`, `FINAL_FIX.xlsx`, `FINAL_FIX_2.xlsx`. Lole: “Ini kantor baru, apa multiverse file final?” Frame 0 headline.
- 00:03–00:10 Pesan tim fiktif di HP/laptop `Le, cek angka di file final ya, sebelum dikirim.` Lole: “Final yang mana? Baru masuk, nanya gini malu juga.” Ia tidak mengirim file apa pun.
### S2 — Tebak-tebakan (00:10–00:24 | 420f)
- 00:10–00:17 OTS masing-masing tab angka contoh 18, 19, 20, 17; jangan tampilkan data nyata. Lole: “Eh, beda semua.” Close reaksi, cursor berhenti sebelum klik “Kirim”.
- 00:17–00:24 Mira hadir dari meja samping, menarik kursi dan menoleh. Mira: “Le, udah nemu filenya?” Lole: “Udah… nemu empat.” Mira mengangkat alis; Lole perlahan putar layar.
### S3 — Nggak sendirian (00:24–00:37 | 390f)
- 00:24–00:30 Mira periksa folder dari sebelah Lole, efek scroll ringan. “Oh, yang itu. Kemarin gua juga salah buka.”
- 00:30–00:37 Lole: “Lah, lu yang udah duluan aja bingung?” Mira tersenyum: “Iya. Yuk, tanya di grup, biar enggak dua orang nebak.” 
### S4 — Satu versi (00:37–00:51 | 420f)
- 00:37–00:44 OTS mereka mengetik `Yang dipakai yang mana? Boleh share satu link aktif?` Balasan overlay tim `Pakai rekap_2027-01-04_v4, link ini ya.` Lole: “Nah, ketemu!”
- 00:44–00:51 Mira: “Kita usul pin satu link aja, versi lama pindah arsip biar enggak ketuker.” Lole: “Setuju. Daripada final fix final fix lagi.” Tampilkan folder baru sebagai usulan, bukan Lole menghapus berkas tanpa izin. 
### S5 — Final sungguhan (00:51–01:04 | 390f)
- 00:51–00:58 Time cut setelah rekap tim disetujui, panel `LINK AKTIF • v4` dan angka 20 (angka fiktif yang konsisten). Mira: “Udah jelas, kan?” Lole: “Jelas. Tinggal satu yang belum final.”
- 00:58–01:04 Mira: “Apa?” Lole: “Makan siang di mana.” Keduanya berdiri menghadap pintu, senyum. Cut, tuntas.

## Detail blocking, sound dan paket distribusi (draft)

Setiap angka/huruf folder harus terbaca saat mute, tahan minimal 90f. Tidak ada UI Excel resmi, merek atau data perusahaan nyata. Tangan/layar bukan hook tunggal. Jangan menambah antagonis. Jaga sudut OTS dari sisi yang tidak memblokir lawan bicara, gestur melihat folder bukan menatap kamera. Mira harus terlihat dan berbicara natural, bukan suara tanpa badan. 
**Cover:** Lole skeptis dengan empat folder file. **YT:** Empat File FINAL di Kantor Baru. **Caption:** FINAL, FINAL FIX, FINAL BENERAN… yang mana yang benar? **Pin:** Nama file “final” paling absurd di kantor lu?
**Eksperimen:** komentar tentang workflow, save/share, AVD dan skip. Ini cerita kantor positif; uji apakah humor proses bisa menarik tanpa bos toxic.

## Implementasi teknis dan quality gate

1. Slug/ID di atas adalah usulan, jangan membuat source sampai dipilih. Ikuti workflow studio: `src/episodes/<slug>/script.json` (scene id unik, `lines[]` dengan speaker, voice eksplisit, style sesuai karakter, text, pause_after_ms), timing TTS/transkripsi kata, Video.tsx + scene komponen, data, root registration. Reuse kamera modular `src/shared/three/universe/ShotCamera.tsx` dan struktur neighborhood/map yang sudah diuji bila relevan; pakai preset yang benar-benar diekspor, jangan menebak API. Karakter lama tidak diganti wajah, warna identitas, atau suara; `season3Quality` dan acting opt-in hanya pada rig yang mendukung. Jangan mengubah implementasi episode lama.
2. `gemini-3.8-flash-lite-tts` untuk dialog biasa, `gemini-3.8-flash-tts` bila butuh emosi; gunakan voice di `src/episodes/kar-voices.json` yang sudah diverifikasi untuk karakter lama. Tokoh baru kandidat butuh voice ID baru teruji, tidak pakai pemetaan tokoh lain atau fallback gender keliru. Jalankan generator audio existing per slug, pakai cache hanya bila voice/model/audio benar; transkrip dan lipsync harus mengikuti audio aktual. Dengarkan untuk memastikan karakter benar sebelum melanjutkan.
3. Hook pada gambar pertama wajah + konflik, VO 6–12f; insert objek maksimal sesuai kebutuhan, jangan menjadikan tangan sebagai pembuka tunggal. Tidak ada intro logo, narator SW, badge S4 atau cliffhanger. Framing berganti ketika aksi/emosi berubah, bukan zoom acak. Jadikan timestamp dan frame di atas target editorial; cek total aktual setelah VO, beri ruang jeda/punchline. Komponen subtitle existing `FloatingCaptions` dari S3: Fredoka, outline jelas, active word, label speaker seperlunya, aman di atas UI app; styling rujuk S3 EP5, bukan overlay kotak kecil custom. Overlay chat/harga fiktif, readable saat mute, hindari emoji OS. Semua aksi ditunjukkan di layar secara fisik, prop handoff memiliki titik kontak dan parent transition, aktor yang berbicara/interaksi harus benar-benar terlihat pada beat yang relevan (chat yang jelas dilabeli tetap boleh).
4. SFX deskriptif: gunakan suara original proyek yang sudah diverifikasi atau buat foley original; tidak mengambil audio berlisensi dari luar. Ambience di bawah dialog, hindari musik berlebihan, normalisasi seperti workflow studio. Gerak deterministik berbasis frame, lighting preset teruji; jaga contact kaki, tatapan karakter, tidak clipping atau wajah beku. 
5. Cek TypeScript, lint, registrasi komposisi, timing, shot 0–90f, properti pose, semua interaksi benda, subtitle, cliff-free ending dan cover 4:5. **STOP di Remotion Studio** untuk review Eric. Jangan render MP4/PNG/thumbnail sebelum pemilik menyetujui preview; tidak ada upload/publikasi tanpa persetujuan.
6. Acceptance: cerita dimengerti tanpa S1–S4, karakter tidak memandang kamera terus-menerus, konflik dibayar tindakan bukan ceramah, tidak memalsukan data atau menganggap kejadian ini fakta. Hanya keputusan canon yang dipilih/diproduksi dicatat. Ukur performa setelah tayang pada 24h/72h/7d setara jika data tersedia, jangan isi data kosong.

## Riset dan sumber

- [PwC Indonesia, Hopes and Fears Survey 2026](https://www.pwc.com/id/hopes-and-fears-2026) dan [Indonesia highlights](https://www.pwc.com/id/en/publications/consulting/hopes-and-fears-2026.pdf#page=5): survei Mei–Juni 2026, 817 responden Indonesia, mencatat kesiapan adaptasi dan perhatian terhadap menghindari kesalahan. Tidak meneliti spesifik penamaan file.
- [Diskusi r/karir, November 2026, hari pertama kerja](https://www.reddit.com/r/karir/comments/1xy2p6x/baru_hari_pertama_langsung_ngerasa_gak_cocok_sama/): sinyal anekdotal transisi pekerjaan dan ekspektasi yang belum cocok. Konflik folder dan tokoh sepenuhnya fiksi, tidak mengambil cerita pribadi.

**Batas klaim:** sumber sebagai konteks fenomena, bukan kejadian atau dialog nyata karakter. Diskusi publik bersifat anekdot; tidak mengidentifikasi pengirim curhat atau mengklaim representasi audiens. Data komentar native baru tidak tersedia untuk run ini. Tanggal akses 28 Desember 2026. Rekomendasi ide merupakan hipotesis kreatif untuk diuji, bukan janji viral.
