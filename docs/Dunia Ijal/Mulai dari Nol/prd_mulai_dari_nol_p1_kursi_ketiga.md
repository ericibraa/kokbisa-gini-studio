# DUNIA IJAL — Mulai dari Nol • Part 1: Kursi Ketiga

**Status V2.5G** — Naskah revisi disetujui Eric 31 Desember 2026. Take B dan kedua tambahan tetap terkunci. Adaptasi [Premium QA](http://localhost:3000/DuniaIjal-MulaiDariNol-P1-Premium-QA) menunggu review opening dan blocking sebelum ekspor penuh. Master legacy dipertahankan.
**Waktu cerita:** Sabtu, 2 Januari 2027, pagi setelah finale S4.  
**Slug:** `dunia-ijal-mulai-dari-nol-p1` | **Composition:** `DuniaIjal-MulaiDariNol-P1` | 1080×1920, 30 fps.  
**Durasi aktual** — 3.325 frame pada 30 fps (110,83 detik), dalam target 105–115 detik.
**POV:** Raka. Drama keseharian dengan komedi hangat. Narator tidak diperlukan karena tindakan, dialog dan pesan layar sudah memberi konteks.

## 1. Arah editorial

Tahun baru bukan berarti semua orang mulai dari garis yang sama. Raka malu bertemu teman-temannya karena ia belum bisa menjawab pertanyaan tentang karier setelah mengajukan resign. Ia hampir membatalkan janji meski sudah sampai depan gang. Kedatangan Raka bukan penyelesaian akhir: ketika ditanya tentang rencananya, rasa takutnya muncul lagi. Ia akhirnya mengakui rasa malunya, membicarakan kebiasaannya mengandalkan koneksi keluarga, dan memilih mencari pekerjaan sendiri tanpa menolak dukungan teman.

**Hook frame 0:** `TAHUN BARU, TEMAN UDAH PUNYA ARAH. GUA BELUM.` Wajah Raka + HP + rumah di gang; dialog masuk dalam 3–5 detik pertama. Jangan pakai bumper pembuka. **Payoff:** kursi ketiga terisi. Raka meminta bantuan meninjau CV atas inisiatif sendiri, bukan minta dicarikan pekerjaan. Ia bahkan memilih tambah kopi. Cerita utuh tanpa penonton harus hafal S1–S4, dan tanpa cliffhanger palsu.

**Skor editorial:** 46/50 (relatability 10, originality 9, impact 10, discussion 9, feasibility 8). Hipotesis kreatif, bukan ramalan viral.

### Canon & aset yang perlu dijaga

- Ijal bekerja di PT Nusantara. Lole mulai di tempat baru Senin. Raka baru mengajukan resign sukarela; belum menyatakan sudah efektif keluar atau diterima kerja. Koneksi keluarga adalah latar Raka sendiri, bukan mengulang konflik audit.
- Wajah, proporsi, gaya clay dan ID suara ketiga tokoh tetap. Outfit casual dan karakter seperti P1 yang sudah ada. Ijal tidak menjadi motivator; Lole hangat, dry humor; Raka memiliki agensi sendiri.
- Lokasi tepat di halaman rumah Ijal (`lots.home`), meja bulat, tiga kursi, tiga mug, termos, posisi akses pagar sesuai P1 dan ending S4 EP5. Jangan pindahkan ke `lots.terrace` milik tetangga. Gunakan aset V2.1–V2.3 opt-in, bukan mengganti set legacy. Pagi natural, dua sisi gang dan aktivitas warga yang masuk akal.
- Ponsel Raka tampil sebagai benda nyata; pesan keluarga fiktif `Habis keluar, rencananya kerja di mana, Rak?` boleh muncul singkat dan terbaca dengan kontak konsisten. Jangan tampilkan nomor atau akun nyata. Tidak ada suara warga offscreen yang menjelaskan konflik. Warga/sepeda boleh memberi kehidupan gang tanpa mengalihkan perhatian atau memotong jalur tokoh.

## 2. Naskah lengkap dan timeline

Jam berikut ialah estimasi setelah dua scene baru. Seluruh dialogue lama per scene dipertahankan sesuai `script.json` dan rekaman Take B. Waktu actual ditentukan `timing.json`, bukan dipaksakan ke tabel. ID scene lama jangan diganti. Tambahkan dua scene di titik yang ditentukan.

| Waktu (estimasi) | ID / beat | Naskah persis dan tindakan |
|---|---|---|
| 00:00–00:07.7 | `s1_sudah_dekat` / hook | Tracking wajah dan HP Raka sejak langkah awal di mulut gang. Wide singkat pada f53 memperlihatkan kedalaman jalan di antara rumah warga. Kamera mengikuti HP mulai f87 sambil Raka terus berjalan, lalu kembali ke wajahnya pada f192. **Raka:** “Gua harus bilang apa kalau ditanya kerjaan?” OTS layar grup: Lole `Senin gua mulai di kantor baru!`, Ijal `Mampir rumah gua aja. Jam sepuluh.` Raka ketik alasan palsu. **Raka:** “Bilang aja ada urusan. Beres.” |
| 00:07.7–00:11.2 | `s1_ragu_di_gang` | Reverse dari belakang Raka memperlihatkan jarak ke pagar makin pendek. Ia berhenti pada f289, mundur sedikit dan menunggu. Suara langkah ikut berhenti. Cut ke kursi kosong pada f336. |
| 00:11.2–00:19.8 | `s2a_kursi_kosong` | Meja bundar dua kursi terisi, kursi ketiga kosong. **Lole:** “Jal, Raka udah bales belum?” **Ijal:** “Belum. Gua siapin kopinya dulu aja.” Ijal tuang/geser mug dengan kontak tangan. **Lole:** “Gua mau cerita soal kantor baru nih. Sekalian nanya kabar dia.” |
| 00:19.8–00:24.3 | `s2b_pesan_ijal_silent` | Di titik berhenti yang sama, kamera kembali ke HP. Hening keputusan 4,5 detik tetap: pesan Ijal `Gua udah siapin kopi lu.` Raka hapus alasan, ketik `Gua udah di depan, Jal.` lalu send. |
| 00:24.3–00:27.3 | `s2c_keputusan_raka` | Tatapan naik dari layar ke rumah. Raka menurunkan HP dan mulai berjalan lagi pada f795. **Raka:** “Ya udah. Masuk aja.” |
| 00:27.3–00:32.3 | `s3a_sambut_pagar` | Dari jalan terlihat Ijal mendekat ke pagar. Reverse dari halaman mengikuti Raka masuk. Ijal kembali mengitari kursi kosong, lalu duduk. Raka berbelok ke kursinya. **Ijal:** “Woy, Rak! Sini, sini!” **Raka:** “Eh... gua bentar doang, ya.” |
| 00:32.3–00:43.1 | `s3b_kabar_masing_masing` | Three-shot. Raka duduk tegang; Lole tulus senang. **Lole:** “Gila, akhirnya lengkap. Gimana, Rak? Jadi mulai cari yang baru?” **Raka:** “Iya... lagi nyiapin. Lu kan Senin masuk, Ijal juga udah enak di tempat baru.” |
| 00:43.1–01:00.3 | **BARU** `s3c_pertanyaan_keluarga` | Raka membuka lagi chat keluarga, kemudian menurunkan HP. **Raka:** “Tadi di grup keluarga ditanya, habis keluar mau kerja di mana. Gua belum bales.” Lole berhenti tersenyum, menatap Raka, tidak menyela. **Lole:** “Lu kan baru ngajuin resign, Rak. Belum harus punya jawabannya sekarang.” **Raka:** “Masalahnya, dulu gua selalu punya jawaban. Sekarang ditanya dikit aja gua takut.” Raka meletakkan HP telungkup dan akhirnya menatap kedua temannya; biarkan keputusan membuka diri terbaca. |
| 01:00.3–01:15.5 | `s4_jujur_tanpa_dikasihani` | **Raka:** “Lu berdua udah punya kabar bagus. Gua mau cerita apa?” MCU Ijal mendorong mug. **Ijal:** “Rak, kita ngajak lu ngopi, bukan minta laporan pencapaian.” **Lole:** “Iya. Lagian tahun baru baru dua hari, lu udah bikin evaluasi tahunan aja.” Raka tertawa kecil/tersenyum, bahu turun; jangan buru-buru cut. |
| 01:15.5–01:33.3 | **BARU** `s4b_pilih_jalan_sendiri` | Raka kini berani mengakui hal yang ia sembunyikan. **Raka:** “Tadi gua hampir batal datang, lho. Udah sampai depan gang.” **Ijal:** “Lah, lu udah tinggal buka pagar! Kopi lu udah gua bikin.” Raka tersenyum sesaat, lalu menatap keduanya dengan mantap. **Raka:** “Dulu gua kebanyakan ngandelin koneksi keluarga. Sekarang gua mau cari kerja sendiri.” **Ijal:** “Ya lu yang cari. Kalau bingung, ngobrol sama kita aja.” Lole memberi respons nonverbal hangat, Raka mengangguk lalu mengambil mug; jangan menyelesaikan masalah karier secara ajaib. |
| 01:33.3–01:46.4 | `s5_mulai_satu_langkah` | Raka memulai permintaan konkret sendiri. **Raka:** “Eh, besok lu kosong enggak? Gua mau minta tolong liat CV gua.” **Ijal:** “Boleh. Tapi sekarang ngopi dulu.” **Lole:** “Bentar doang katanya, kopi udah mau abis.” **Raka:** “Ya udah, tambah satu.” |
| 01:46.4–01:48.4 | `s5_closing_silent` | Reaksi dan tawa hangat karakter (clip terpisah bila natural), wide menggemakan kursi S2 kini terisi. Kartu kecil Dunia Ijal • Mulai dari Nol – Part 1 opsional. Tidak ada CTA panjang. |

**Perhitungan:** baseline aktual 2.202f/73,4s (10 scene, termasuk 3 scene hening). Dua scene baru 37 + 43 kata = 80 kata. Dengan pace sekitar 2,6–3,0 kata/detik, VO tambahan sekitar 27–31s, ditambah sekitar 4–8s dari turn, reaksi, membuka/meletakkan ponsel dan mengambil mug (bukan hold kosong), estimasi tambahan 35s → 108,4s. Target masing-masing 17,2s dan 17,8s bersifat direction, bukan batas TTS. Jika tak cocok, preview dahulu dan rebalancing blocking atau perbaikan baris baru; jangan stretch atau memotong performa lama. Tawa di akhir dapat memerlukan sedikit penyesuaian durasi dalam target.

## 3. Brief Gemini — hanya VO tambahan

Baca PRD, `docs/Dunia Ijal/studio/PRODUCTION_PLAYBOOK.md`, `PRODUCTION_BRIEF.md`, script/timing aktual, `src/episodes/kar-voices.json` dan generator. Pastikan fetch/pull main terbaru setelah menjaga perubahan lokal. **Tujuh MP3 lama dan metadata scene lama terkunci (Take B)**. Jangan audisi ulang atau regenerate. Jika tidak tersedia di checkout, minta salinan lokal Eric dan teruskan hanya bagian baru; git pull tidak mengambil MP3 ignored.

- Hasil baru: `s3c_pertanyaan_keluarga.mp3`, `s4b_pilih_jalan_sendiri.mp3`; pisahkan clip tawa bila dibutuhkan dan belum ada yang cocok. Jangan pakai tawa stok antarkarakter. Tawa harus punya identitas dan timing nyata. Narasi tambahan tidak diperlukan.
- Voice ID: Raka `voice_e48gckywmef2`, Ijal `voice_8mhh7inxn16e`, Lole `id-id-assistant-1`. Gunakan effective voice/model/preset dan delivery yang sesuai Take B, verifikasi terhadap audio lokal; jangan mengganti identitas ketika key berubah. Jangan melakukan fallback tanpa persetujuan.
- Generator bisa memproses seluruh slug. Audit mekanisme cache dan isolasi sintesis hanya dua scene baru (slug sementara lokal bila perlu); hash tujuh berkas locked sebelum/sesudah. Jika memakai generator baru, pindahkan hasil dengan path final yang benar dan gabungkan metadata, jangan mengganti duration, caption, speaker turns, envelope, delay atau nama scene terkunci. Script/timing final disusun sesuai urutan pada tabel; hitung jumlah frame aktual (fps 30). Jangan commit audio/cache/kredensial.
- Dengarkan dialog baru vs Take B; level suara, accent, usia, energi, artikulasi dan sense of intention harus nyambung. Bukan memperlambat semua dialog atau menambahkan kata. Laporkan durasi aktual, voice IDs, model efektif, hash lama dan hasil decode, minta review Eric sebelum visual.

| Scene / speaker | English intention (not spoken) | Pause saran setelah turn |
|---|---|---:|
| s3c Raka 1 | Tries to explain the concrete trigger for his worry, casual at first, slightly embarrassed on “belum bales”; no melodrama. | 300ms |
| s3c Lole | Warm and grounded, her smile softens into genuine concern; friendly factual reassurance, not a lecture. | 400ms |
| s3c Raka 2 | Opens up; slight beat after the first sentence, honest unease on “takut”, remain audible. | tail visual |
| s4b Raka 1 | Confesses with a sheepish half-smile, relief and a trace of embarrassment; natural intimacy. | 350ms |
| s4b Ijal 1 | Surprise then dry affectionate joking, emphasis on “tinggal buka pagar”, not ridicule. | 300ms |
| s4b Raka 2 | Softens from amusement into determined honesty; grounded, not ashamed of the past or making a speech. | 300ms |
| s4b Ijal 2 | Matter-of-fact warm friend, practical permission to share, no motivational cadence. | tail visual |

## 4. Brief Codex — revisi visual dari komposisi existing

Lanjutkan `DuniaIjal-MulaiDariNol-P1` yang sudah terdaftar, bukan buat duplicate atau rebuild. Baca playbook V2.3 dan checkpoint; telusuri `Video.tsx`, `direction.ts`, `Cast.tsx`, `Props.tsx`, timing dan episode S4 EP5 sebagai acuan teras. Pakai audio aktual yang disetujui; tidak mengganti dialog/VO.

- **Konflik visual:** shot pertama wajah Raka dan ponsel; bangun keheningan keputusan tanpa memanjangkan layar chat. Upgrade angle sesuai emosi menggunakan ShotCamera V2, reverse wide menunjukkan kampung dua sisi, neighborhood life subtle dengan aktivitas warga serta pesepeda pada jarak realistis. Jangan buat crowd yang mengganggu frame.
- Teras tetap identik dengan S4 finale: meja bundar, tiga kursi, mug, termos, orientasi akses, pakaian dan siluet. Reuse lokasi; gunakan `Neighborhood` opt-in quality pagi dan profil production/cinematic sesuai playbook. Jika perlu pisahkan state kopi/props dari jam aksi lama agar penambahan scene tidak menjadikan mug bergerak sendiri. Tetap jaga urutan pegangan, sisa minuman, kursi, posisi HP dan kontak prop.
- Pada dua adegan baru, direction bebas mengembangkan blocking, ekspresi, timing kamera yang kreatif. s3c menunjukkan malu secara konkret berawal dari chat keluarga; s4b perubahan bahu, tatapan, ekspresi dan inisiatif. Reaksi pendengar sama pentingnya dengan mulut yang berbicara. Hindari shot tangan doang atau occlusion, jaga eyeline, kaki tumpu dan lip-sync. Tidak perlu meniru shot referensi orang lain.
- Sound design: uji footage lama dan clip yang ada. Footsteps tepat kontak kaki, pagar/geser kursi/mug/tuang sesuai aksi, ambience kampung jauh dan dekat sesuai perspektif, tawa natural di akhir; gunakan original/authorized assets saja. Tidak wajib BGM. VO dominan, headphone dan speaker HP, cek clipping. Jangan biarkan karakter tertawa dengan mulut hidup tapi audio kosong.
- Subtitle S1–S4 canon: `FloatingCaptions`, safe area, timing word-by-word mengikuti metadata VO; audit delay tidak dihitung ganda. Pisahkan UI chat dan subtitle.
- QA: `npm run lint`, `npx tsc --noEmit`, registry komposisi lama tetap 182 termasuk P1 (durasi P1 memang berubah), regresi komposisi lain; update checkpoint untuk model berikutnya. Cek timeline penuh 9:16 di Studio, scrub scene baru/prop continuity, dialog dan SFX, cek S4 EP5 → P1. Laporan frame aktual, file dan hasil; **jangan render MP4 final/thumbnail atau publish sebelum Eric setuju.**

## 5. Gate editorial dan produksi

- 3–5 detik hook jelas bagi penonton baru. Raka takut dinilai, bukan gagal mendapat pekerjaan seketika.
- Dua eskalasi dan keputusan berbeda: menghapus alasan, datang, lalu mengakui kekhawatiran dan memilih langkah sendiri. Lole/Ijal bukan pemberi solusi ajaib. Tiga kursi dan permintaan CV menutup cerita.
- Durasi hasil aktual dalam 90–120s, ideal 105–115s, tanpa hold artifisial. Jika tidak, perbaiki beat yang bermakna.
- Suara lama tetap; audisi suara baru vs Take B; periksa tawa, footsteps, ambience, gerakan mulut, subtitle, posisi meja/mug dan identitas pelaku. Jangan mengklaim QA yang belum dijalankan.
- Render setelah review Studio dan jadwalkan hanya dengan izin Eric, setelah S4 finale benar-benar tayang.

## 6. Packaging

**Judul:** Tahun Baru, Raka Masih Mulai dari Nol  
**Cover:** wajah Raka tertahan di gang, headline `TEMAN UDAH MAJU. GUA BELUM.` + kecil `MULAI DARI NOL • PART 1`, safe crop 1:1/4:5. Bukan S5.  
**Caption:** Tahun baru, bukan berarti semua orang mulai dari garis yang sama. Raka hampir batal ketemu teman cuma karena belum punya kabar bagus.  
**Pin:** Pernah malu ketemu teman karena ngerasa tertinggal?  
**Hashtag:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan

**Kelanjutan:** Part 2 `Jabatan Apa?` tetap kandidat terpisah tentang memilih posisi dan membuktikan keterampilan, bukan mengulang konflik malu bertemu teman. Jangan mengunci kejadian Part 2 atau status kerja Raka sebelum naskah dipilih.

**Rujukan canon:** [S4 Tutup Buku](../../S4%20-%20Tutup%20Buku/master_prd_season_4_tutup_buku_ep_1_5.md), [Playbook](../studio/PRODUCTION_PLAYBOOK.md), keputusan Eric 31 Desember; bukan adaptasi karya pihak lain.
