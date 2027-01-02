# DUNIA IJAL — Mulai dari Nol • Part 2: Jabatan Apa?

**Master approved · Belum tayang** — Eric menyetujui versi Astra `ab63fbf`. Integrasi ke `main` melalui `ebe2433` pada 2 Januari 2027. Visual, VO, timing dan Foley terkunci.

**Slug:** `dunia-ijal-mulai-dari-nol-p2` | **Composition ID:** `DuniaIjal-MulaiDariNol-P2` | 1080×1920, 30 fps.

**Durasi master** 110,8 detik (3.324 frame). Brief dan estimasi di bawah mendokumentasikan proses produksi awal.
**POV:** Raka; drama keseharian dengan humor persahabatan. **Skor editorial 47/50** (relatability 10, originality 9, emotional impact 10, discussion potential 9, production feasibility 9; penilaian kreatif, bukan prediksi views).

## 1. Creative brief

**Logline:** Kemarin Raka punya anak buah. Sekarang, ketika membuat CV sendiri, ia harus memilih antara mengejar jabatan yang membuatnya terlihat berhasil atau pekerjaan yang benar-benar sesuai keterampilannya.

- **Continuity:** Minggu 3 Januari, sehari sesudah Kursi Ketiga. Raka datang untuk review CV seperti permintaannya di ending P1; ia baru mengajukan resign, belum pasti efektif keluar, belum diterima kerja. Tidak mengulang audit/Hendra dan tidak perlu mengenal S1–S4. Ijal tidak mencarikan pekerjaan atau menjadi motivator; ia kawan yang membantu melihat masalah secara konkret. Raka punya kompetensi sungguhan dan agensi, bukan orang yang tidak bisa apa-apa.
- **Hook 0–5s:** wajah Raka kaget membaca judul posisi Junior. Teks singkat `DULU PUNYA ANAK BUAH. SEKARANG LAMAR JUNIOR?` (atau versi yang lebih ringkas bila perlu). VO masuk <3s, jangan intro logo, penonton langsung paham posisi vs gengsi.
- **Konflik:** lowongan senior terlihat sejalan dengan jabatan lama, tetapi persyaratan nyata belum ia kuasai. CV lama melebihkan peran; Raka takut gaji/jabatan turun dan dianggap gagal. Deadline lowongan junior malam ini.
- **Eskalasi dan bukti:** ketika Ijal meminta contoh pekerjaan konkret, Raka mengakui bukan semua proyek ia kerjakan. Ia memperagakan sendiri cara memeriksa rekap latihan fiktif, menemukan satu selisih, menjelaskan apa yang ia kerjakan dan apa yang perlu ia pelajari. Ijal tidak mengambil alih laptop. Karakter tidak mendadak mahir.
- **Pilihan:** Raka menulis jabatan resmi yang benar dan kontribusi spesifik, memilih lowongan yang persyaratannya sesuai, klik kirim meski gengsi belum sepenuhnya hilang.
- **Payoff:** status lamaran terkirim (bukan diterima), Raka sendiri mulai menyiapkan latihan next skill. Humor kopi sebagai callback. Tidak cliffhanger kosong. Jika P3 dibutuhkan kemudian, pilih konflik baru tentang proses seleksi; belum menjanjikan penerimaan.
- **Narator:** tidak diperlukan untuk versi ini: masalah, proses, waktu, dan keputusan sudah terlihat lewat aksi/percakapan. Narator tetap opsional untuk cerita lain, bukan aturan umum.

## 2. Cast, lokasi dan props

- Raka (`voice_e48gckywmef2`), Ijal (`voice_8mhh7inxn16e`); suara canon P1, baca konfigurasi dan hasil aktual sebelum sintesis. Kedua karakter **Premium** V2.5F via `productionCast("premium")`, pakaian casual sesuai P1 (hari berbeda, boleh variasi pakaian canon). Identitas, permukaan clay, proporsi, mata, rambut dan bahasa tubuh tidak berubah.
- Teras halaman rumah Ijal, `lots.home` (bukan teras tetangga/gedung lama), meja bulat dan mug dari P1; pertahankan orientasi pagar, gang, rumah dua sisi dan skala. Minggu pagi/menjelang siang, natural light, warga/sepeda bila mendukung dunia tanpa mengganggu beat. Aktivitas mulai sejak frame 0; bukan adegan statis.
- Meja, kursi Raka/Ijal, laptop yang layarnya bisa dibaca, mug, HP bila relevan, rekap latihan sederhana dan CV/UI lowongan **sepenuhnya fiktif**. Tidak memperlihatkan dokumen, nama, dashboard, sistem, atau data asli perusahaan mana pun. Cari prop/rig reusable dahulu; tambah detail baru yang diperlukan, jangan mengganti preset/cast bersama.
- UI rekap contoh: angka stok awal 12, masuk 5, keluar 4, total seharusnya 13 — total tertulis 12. Raka tunjuk selisih satu, sesuaikan rangkuman: “cek rekap dan susun rangkuman”. Gunakan angka fiksi yang mudah terbaca; ia bukan menguasai laporan yang tak pernah dikerjakan. Persyaratan junior: rekap data, rangkuman, dasar visualisasi (bisa belajar; lowongan memungkinkan skill tambahan dipelajari). Senior memerlukan kepemimpinan proyek mandiri/analisis tingkat lanjut. Jangan memaknai “junior” lebih rendah sebagai manusia atau menjamin kelulusan. 

## 3. Naskah dan timeline (estimasi)

Arahan Inggris adalah style TTS, **bukan dialog**. Dialog percakapan Jakarta, suara Raka berlapis: gengsi → defensif → malu → fokus → lega. Ijal dry humor, hangat dan praktis. Jeda dan cut mengikuti intensi. Arah kamera sebagai kemungkinan; sutradara boleh berinovasi selama beat, identitas, VO dan continuity terpenuhi.

| Waktu / scene | Aksi dan arah visual | Speaker | Dialog persis | Acting style (not spoken) |
|---|---|---|---|---|
| 00:00–00:12 `s01_junior` | Mulai CU ekspresi Raka membaca layar; reverse memperlihatkan Ijal datang dengan dua mug, laptop terbuka pada lowongan fiksi Junior. | Raka | “Junior? Lah, kemarin gua punya anak buah, Jal.” | Disbelief, a half-laugh masking insecurity, not contempt. |
| | Ijal taruh mug dan duduk, baca deskripsi di layar. | Ijal | “Emang lu nyari kerjaan, apa nyari jabatan?” | Genuinely curious with understated dry humor. |
| | Raka pindah tab senior. | Raka | “Ya masa turun sejauh itu?” | Defensive, low voice, a little awkward. |
| 00:12–00:29 `s02_cv_lama` | OTS dua posisi; senior: memimpin proyek mandiri dan skill lanjut; buka CV, bullet “memimpin semua proyek”. Raka menunjuk bangga, lalu kikuk. | Ijal | “Gua liat CV lu dulu. Ini, memimpin semua proyek. Lu sendiri ngerjain bagian mana?” | Specific and gentle; stress 'sendiri' without judging. |
| | Raka mencoba menjawab cepat. | Raka | “Ya... laporan akhirnya gua yang kirim.” | Deflects, slightly hesitant. |
| | Ijal tunggu jawaban. | Ijal | “Yang nyusun datanya?” | Calm, one precise question. |
| | Raka turunkan telunjuk, sebentar hening. | Raka | “Tim. Gua lebih sering ngecek rekap sama bikin rangkuman.” | More honest, softer; still speaking naturally. |
| 00:29–00:46 `s03_buktinya` | Raka geser laptop, buka latihan data fiksi. Bukan file kantor asli. Close-up layar secukupnya, wajah Raka. Ia menemukan kesalahan total sendiri. | Ijal | “Kalau itu kerjaan lu, coba tunjukin contohnya yang bisa lu jelasin sendiri.” | Trusting, practical, inviting demonstration. |
| | Raka menghitung dengan jari/pointer, memperbaiki total. | Raka | “Nih, stok awal dua belas, masuk lima, keluar empat. Harusnya tiga belas. Ini malah dua belas.” | Focused; tempo follows mental arithmetic, subtle confidence returns. |
| | Ijal mengangguk dan menarik mug, bukan mengambil alih. | Ijal | “Nah, lu tahu salahnya di mana.” | Small genuine recognition. |
| 00:46–01:03 `s04_harga_diri` | Raka revisi bullet: jabatan resmi tetap, “memeriksa rekap data” dan “menyusun rangkuman laporan”. Tahan cukup agar pilihan terbaca. | Raka | “Ternyata yang bisa gua tulis nggak sebanyak yang udah ada di CV.” | Disappointed but clear, not self-pity. |
| | Ijal melirik CV, lalu wajah Raka. | Ijal | “Bukan berarti lu nggak bisa apa-apa. Cuma sekarang lu tahu bagian mana yang beneran punya lu.” | Grounded warmth; leave a beat. |
| | Raka lihat lagi lowongan junior dan kisaran gaji fiksi bila perlu (tak perlu angka). | Raka | “Gajinya mungkin nggak segede dulu juga, ya.” | Worried; the cost matters. |
| 01:03–01:22 `s05_pilih_posisi` | Raka baca requirement junior: rekap, rangkuman, visualisasi dasar. Ia menandai dua kemampuan, lihat bagian yang perlu dipelajari. | Raka | “Ini dua kerjaan gua bisa. Yang bikin grafik, gua masih mesti belajar.” | Increasingly purposeful, not suddenly expert. |
| | Ijal tidak menekan atau ceramah. | Ijal | “Kalau persyaratannya cocok, coba. Yang belum bisa, ya pelajari.” | Matter-of-fact, encouraging, slight shrug. |
| | Raka lihat lagi tab senior, tutup sendiri. Pause nyata, koneksi emosional. | Raka | “Gua takut temen gua tahu, Jal. Dulu gua yang nyuruh-nyuruh.” | Opens up, embarrassed, not melodramatic. |
| | Ijal tersenyum ringan. | Ijal | “Yang ngelamar kan lu, bukan temen lu.” | Dry warm callback. |
| 01:22–01:39 `s06_kirim` | Raka teliti CV dan contoh latihan, cursor Apply lalu klik. Hold wajah dan status “Lamaran dikirim”, bukan diterima. | Raka | “Ya udah. Kalau nanti ditanya, gua nggak perlu ngarang-ngarang lagi.” | Calm resolve growing into relief. |
| | Ijal mengangguk; Raka tidak langsung merayakan. | Raka | “Udah kekirim. Besok gua belajar bikin grafik deh.” | Relief, then self-driven determination. |
| | Ijal isyarat kecil ke mug. | Ijal | “Sip. Sekarang baru kopi.” | Warm teasing. |
| 01:39–01:50 `s07_kopi` | Raka nutup laptop; Ijal cek mug. Raka akhirnya tersenyum, geser mugnya sendiri. | Ijal | “Lah, kopi gua udah dingin.” | Mild mock annoyance, fond. |
| | Raka berdiri/menoleh ke dalam rumah, mengambil termos sesuai blocking. | Raka | “Sini, gua bikinin lagi. Yang ini jangan masuk CV, ya.” | Playful, self-aware, lighter than opening. |
| | Ijal tertawa/senyum; wide hangat, rasa lega. Audio tawa hanya jika sesuai clip/performa dan visual. | Ijal | “Bisa aja lu.” | Short genuine amused reaction; optional natural chuckle before line. |

**Catatan timing:** sekitar 200 kata dialog. Pada pace conversational 2,4–2,7 kata/detik ≈ 74–83s; tambahkan sekitar 27–36s aksi dan jeda nonoverlap yang bermakna: membandingkan lowongan, demonstrasi rekap, mengetik CV, pilihan sebelum klik, check status dan penutup kopi. Estimasi tengah sekitar 110s; bukan hold kosong. Tabel editorial 110s; ini bukan hasil pengukuran audio. Jika durasi aktual meleset, adjust pace atau blocking wajar dan laporkan; perubahan naskah besar harus kembali review. Jangan menahan UI terlalu lama, mengulang dialog, atau menambah filler. 

## 4. Brief Gemini — VO dahulu, satu take final untuk dua visual

Baca PRD, `docs/Dunia Ijal/studio/PRODUCTION_PLAYBOOK.md`, schema TTS `.agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md`, `src/episodes/kar-voices.json`, `scripts/generate_audio.py`, dan script/timing P1 serta audio lokal yang disetujui. Audit `git status -sb`, `git log -1 --oneline`; jangan memodifikasi episode lain. 
- Buat satu slug P2 dengan scene IDs di tabel, `script.json` valid, dialog exact, style per line + jeda alami, suara Ijal dan Raka identik dengan karakter P1. Style anchor/performa P1 sebagai referensi, bukan baca datar. Catat effective model dan voice actual; jangan mengubah suara saat key beralih, jangan diam-diam fallback/clone/ubah model yang mengubah timbre. Jika konfigurasi akses/kunci tidak mendukung identitas, stop dan lapor tanpa menulis rahasia.
- Uji pertukaran hook dan pengakuan/keputusan yang sulit secukupnya, bukan generate seluruh versi berulang. Buat VO/timing aktual (30fps), word clock, speakerTurns, mouthEnvelope, scene durations, jeda natural, tawa yang masuk akal. Tawa bukan kata “wkwk”; jangan mengucapkan arahan/teks layar. Decode, level, clipping, pengucapan, timbre dan timing. Periksa audio yang disetujui dengan Eric sebelum visual. 
- Final audio, script, timing dikunci sebagai **satu master**. Buat manifest checksum file (bukan isi key). Commit/push script/timing/manifest/checkpoint **tanpa** audio yang git-ignored, cache atau credentials. Salin MP3/audio approved secara lokal ke masing-masing worktree untuk perbandingan; verifikasi hash. Bila akses cloud tidak punya audio, transfer privat dari sumber yang sah atau berhenti di blocking provisional; tidak generate ulang. Stop setelah VO preview siap. Tidak visual, render final atau publish.

## 5. Brief visual — Codex vs Neon, bukan remake pondasi

Pakai satu baseline Git yang sama **setelah** PRD dan script/timing/manifest VO disetujui. Buat dua branch/worktree terisolasi `compare/p2-astra` dan `compare/p2-neon` dari SHA yang identik; satu agent saja per checkout. Simpan file output/cache masing-masing lokal (jangan commit video, credentials atau cache). Jangan gabung keduanya ke main sebelum Eric memilih. 
- Baca PRD, playbook, production brief, implementasi P1 Premium, checkpoint fondasi, V2.5F dan V2.6 motion. Audit aset nyata, registry `src/Root.tsx`, audio lokal hash sesuai master. Gunakan `productionCast("premium")`, neighborhood home, re-use aset rig, kamera V2 dan motion tracks sesuai kebutuhan; jangan buat 2D primitive/pengganti karakter. Boleh mengembangkan properti, shot, acting, staging dan teknik baru yang meningkatkan cerita, tanpa refactor keseluruhan repo, tanpa mengubah canon/playback lama.
- Bebaskan model menentukan sinematografi dan shot. Target clear hook 3–5s, perubahan emosi Raka terlihat dari pose/eyeline/ekspresi, interaksi laptop dan mug believable. Buat posisi layar mudah dibaca, tidak full UI atau tangan terus-menerus. Wide untuk world, close-up/OTS saat bukti dan pilihan, reaction shot saat lawan bicara; cut termotivasi, bukan pola wajib.
- Kontak kaki/tangan, kaki tidak meluncur, no clipping/collision, duduk dan berdiri berkesinambungan, props tidak teleport; tangan laptop/termos/mug memiliki owner dan state konsisten. Siluet premium clay, natural soft lighting, hindari bayangan gelap/ghosting. Ambience kampung, foley footsteps/ketikan/laptop/kopi/kursi sesuai kontak, VO jelas; gunakan aset audio yang dimiliki/diizinkan, tidak wajib BGM. Jangan menambah VO atau dialog, kalau butuh tawa pakai approved take atau foley/reaksi yang tidak menyamarkan percakapan.
- Subtitle `FloatingCaptions` canon, readable portrait/safe area, word timing actual, delay sekali. Gunakan clock aktual VO; lipsync listener tidak ikut bicara. Scene durations menjaga 90–120s, ideal 105–115. 
- Jalankan lint, TypeScript, registry regression, cek Studio timeline lengkap, scrub opening/rekap/klik/closing; visual review actual. Laporkan branch/SHA, ID Studio, durasi, QA yang benar-benar dijalankan, perubahan, blocker dan waktu/kuota jika bisa diukur. Commit dan push **hanya branch masing-masing**, jangan merge main, jangan render master/thumbnail/publish sebelum Eric review.

## 6. Perbandingan & acceptance

Gunakan instruksi visual yang sama, satu approved audio/timing dan baseline, output 1080×1920 30fps, komposisi dan timeline identik, pengaturan review dan render sama. Pilihan awal Astra 6.3 Medium vs Neon Medium (label effort antarprovider tidak menyatakan biaya/kualitas setara). Jika salah satu gagal gate, laporkan sebagai baseline dan baru pertimbangkan retake terpisah; jangan mengubah versi A diam-diam untuk dibandingkan dengan B. Jangan memberi Neon hasil implementasi A sebagai acuan sebelum pembandingan. Kedua model boleh membaca production playbook/P1 Premium sebagai standar bersama. 

Rubrik skor /100:
| Dimensi | Bobot | Gate |
|---|---:|---|
| Hook, visual storytelling, pacing, payoff | 25 | Konflik terbaca sejak awal; pilihan Raka konkret |
| Acting, ekspresi, eyeline, lipsync | 25 | Reaksi hidup; identitas suara/wajah utuh |
| Staging, camera, prop/contact & movement | 20 | Real 3D, tidak melayang/nabrak; continuity |
| Art direction, lighting, world & readability | 15 | Natural premium clay, frame 9:16 jelas |
| SFX, captions, sync | 10 | Audio master sama, aksen bunyi dan sync |
| Technical QA / reuse / efficiency | 5 | lint/tsc, komposisi lama aman, time/quota dicatat bila tersedia |

**Gate wajib**: baseline serta hash audio sama, tidak ada 2D/pengganti rig, dialog/timing terkunci, no regression teknis utama, tidak ada data kantor/secret, durasi sesuai standar, review Eric. Gagal gate bukan pemenang walaupun skor estetik tinggi. Bandingkan hasil tanpa label model bila memungkinkan; pilih untuk produksi berdasarkan cerita dan kualitas plus biaya revisi (bukan klaim ranking universal). Setelah Eric menetapkan pemenang, barulah merge pilihannya dan ekspor master via Turbo default; verifikasi file final, jangan publish otomatis. Standar read-only dan approval publikasi tetap berlaku.

## 7. Packaging usulan

- Judul: **Dulu Punya Anak Buah, Sekarang Lamar Junior? | Mulai dari Nol P2**
- Cover: wajah Raka + laptop, headline `DARI ATAS, MULAI BAWAH?` atau `LAMAR JUNIOR?`; tulisan utama center, aman crop 1:1 dan 4:5; badge P2 kecil.
- Caption: “Dulu Raka punya anak buah. Sekarang dia harus berani mulai dari posisi yang sesuai kemampuannya. Kalau jadi Raka, lu berani?”
- Pin draft: “Berani turun jabatan demi mulai lagi?”
- Hashtag #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan. Jangan publish/schedule/pin tanpa izin.

## 8. Sumber dan batas klaim

Riset awal 29 Desember 2026: [Kemnaker, 5 Desember 2026](https://www.kemnaker.go.id/news/detail/kemnaker-ajak-pencari-kerja-manfaatkan-karirhub-untuk-akses-lowongan), [Kemnaker, 13 September 2026](https://www.kemnaker.go.id/news/detail/kemnaker-81171-lowongan-kerja-aktif-di-karirhub-masih-terbuka), sinyal konteks pencarian kerja dan relevansi kompetensi/CV sesuai posisi, bukan statistik atau bukti cerita ini representatif. Plot original fiktif; jangan mengklaim viral, adanya lowongan nyata, gaji tertentu, atau penerimaan. Canon: [P1 Kursi Ketiga](prd_mulai_dari_nol_p1_kursi_ketiga.md), [Playbook](../studio/PRODUCTION_PLAYBOOK.md), [S4](../../S4%20-%20Tutup%20Buku/). Tidak ada data kantor sebenarnya, tidak meniru kreator lain.
