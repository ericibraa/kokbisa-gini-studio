# DUNIA IJAL — Mulai dari Nol • Part 1: Kursi Ketiga

**Status:** dipilih Eric untuk mencoba produksi pembuka Dunia Ijal; naskah untuk review, belum diproduksi atau dijadwalkan.  
**Tanggal:** 28 Desember 2026 WIB. **Waktu cerita:** Sabtu 2 Januari 2027, pagi, sesudah finale S4.  
**Slug usulan:** `dunia-ijal-mulai-dari-nol-p1` | **Composition:** `DuniaIjal-MulaiDariNol-P1` (usulan). **Format:** 1080×1920, 30fps, estimasi 83–95 detik.  
**POV:** Raka. **Genre:** drama keseharian, komedi hangat. **Narator:** tidak ada (dialog dan tindakan cukup).  
**Tujuan:** transition dari saga kantor ke kehidupan tiga teman; penonton baru memahami konflik tanpa hafal S1–S4.

## 1. Arah editorial

**Premis:** Ketika teman sudah menemukan arah baru, Raka merasa malu datang ke pertemuan sederhana karena belum bisa berbagi kabar baik. Ia hampir membatalkan janji padahal sudah sampai depan gang. Ia memilih jujur dan hadir. Ada kursi ketiga yang sejak awal disiapkan untuknya, bukan untuk pencapaiannya.

**Hook frame 0:** `TAHUN BARU, TEMAN UDAH PUNYA ARAH. GUA BELUM.` Wajah Raka menahan cemas di gang sambil memegang HP; langsung dialog, tanpa intro logo. Chat tiga teman memperlihatkan ajakan ngopi, kabar Lole masuk Senin, Raka belum menjawab. Jangan gunakan kartu teks saja.

**Konflik:** Raka menyamakan nilai diri dengan kemajuan karier. **Eskalasi:** menulis alasan palsu, sudah terlanjur dekat rumah Ijal, mendengar cerita Lole tentang kantor baru dan nyaris pergi. **Pilihan:** menghapus alasan, mengirim pesan jujur dan membuka diri. **Payoff:** kursi ketiga terisi, ia ikut tertawa dan meminta bantuan meninjau CV atas inisiatif sendiri. Tidak ada pekerjaan ajaib atau ceramah. Resolusi hubungan tuntas; jika dilanjutkan, Part 2 membahas keputusan karier yang berbeda.

**Skor editorial 46/50:** relatability 10, originality 9, emotional impact 10, discussion potential 9, feasibility 8 (three-character blocking, hand prop transfer, duduk dan jalan membutuhkan QA). Hipotesis kreatif, bukan prediksi viral. Bukan adaptasi karya Kapurnama/Kacaurus atau curhat anonim. Tidak perlu membuat dua cerita ngopi berurutan dengan kandidat Janjian dari Tahun Lalu.

### Canon dan aset

- Ijal sudah bekerja di PT Nusantara. Lole diterima di tempat baru, mulai Senin. Raka baru **mengajukan** resign dan ingin mulai dari bawah tanpa koneksi keluarga; jangan menyebut tanggal efektif keluar atau sudah menganggur sebagai fakta. Tidak ada Hendra/audit/recap.
- Gunakan identitas `IjalCharacter3D`, `LoleCharacter3D`, `RakaCharacter3D` dengan opt-in kualitas/acting V2. Hoodie/casual Ijal ungu, kacamata kuning dan rambut sama; Lole casual, Raka outfit santai yang menjaga wajah/siluet, hilangkan badge kantor melalui prop opt-in jika diperlukan tanpa perubahan default. Raka bukan korban yang selalu lemah: ia membuat keputusan.
- Lokasi: `Neighborhood` di `src/shared/three/sets/lane/Neighborhood.tsx`, rumah Ijal `lots.home`, `marks.gate` dan `marks.start` dari `lane/map.ts`. Tempat duduk di dalam halaman/space teras rumah Ijal, bukan klaim `lots.terrace` (rumah tetangga). Tes posisi sebenarnya agar kursi/meja tidak memblokir jalur maupun menembus pagar. Jika halaman terlalu sempit, tempatkan meja kecil di area halaman yang valid dengan penyesuaian blocking lokal, bukan memodifikasi seluruh neighborhood. Gunakan wide yang menampilkan rumah tetangga, kendaraan parkir, jalan dan (bila tersedia) gardener yang melakukan aktivitas dari lokasi aktual; hindari warga teleport. Tidak perlu interior baru atau casting pemilik warung.
- Props: HP Raka, tiga kursi, meja, tiga mug, termos. Reuse mesh/prop yang cocok; bila belum ada buat modular lokal, semua telah disiapkan sejak awal; Ijal menuangkan kopi dan Raka mengambil mug dengan kontak fisik. Tidak ada minuman tiba-tiba muncul. Pose duduk netral Raka tanpa HP jika memungkinkan, opsi lokal bila rig belum mendukung.
- Nuansa pagi awal tahun: sinar hangat, ambience gang (burung, air disiram, kendaraan jauh) dari aset original proyek yang tersedia. Bukan suasana perayaan penuh dekorasi, bukan kantor.

## 2. Naskah final untuk review + shot plan

Waktu berikut **estimasi editorial**, bukan timestamp audio final. Setiap dialog ditulis persis dalam kolom teks; pesan layar / arahan visual tidak dibaca TTS kecuali memang dialog. `pause_after_ms` adalah target antardialog; adegan diam gunakan `tail_padding_frames` atau silent scene. Jaga gaya subtitle S3, teks hook tetap jelas pada frame 0.

### S1 — Sudah dekat (00:00–00:14)

| Beat | Shot dan tindakan | Dialog |
|---|---|---|
| 00:00–00:04 | MCU Raka dari trotoar gang; rahang kaku, alis naik, pandang HP lalu ke depan rumah. Judul hook maksimum dua-tiga baris, VO mulai 6–10f. | **RAKA:** “Gua harus bilang apa kalau ditanya kerjaan?” |
| 00:04–00:10 | OTS HP, tetap ada bahu kepalanya: grup `Ngopi pagi, yuk`. Lole: `Senin gua mulai di kantor baru!`; Ijal: `Mampir rumah gua aja. Jam sepuluh.` Raka ketik `Sori, ada urusan mendadak.` Jangan auto-send. Insert cukup 3–4s untuk keterbacaan; cut balik wajah. | **RAKA** (meyakinkan diri): “Bilang aja ada urusan. Beres.” |
| 00:10–00:14 | Wide gang, rumah Ijal sudah terlihat. Raka berhenti, gerak kaki mundur satu langkah. Tangan ragu di HP. | Diam; ambience. |

### S2 — Kursi kosong (00:14–00:30)

| Beat | Shot dan tindakan | Dialog |
|---|---|---|
| 00:14–00:20 | Cut halaman Ijal. Wide: tiga kursi, dua terisi sementara kursi ketiga menghadap sisi meja. Ijal menuang kopi; Lole memperhatikan HP, kemudian menatap Ijal. | **LOLE:** “Jal, Raka udah bales belum?” **IJAL:** “Belum. Gua siapin kopinya dulu aja.” |
| 00:20–00:26 | Two-shot, Lole senyum kecil, cek jam; bukan sedang cemas. Ijal menggeser mug ketiga ke dekat kursi kosong. | **LOLE:** “Gua mau cerita soal kantor baru nih. Sekalian nanya kabar dia.” |
| 00:26–00:30 | Kembali Raka; layar pesan belum terkirim. Ia dapat pesan Ijal `Gua udah siapin kopi lu.` Hapus alasan, ketik `Gua udah di depan, Jal.` Send terlihat. | **RAKA** (lirih, keputusan): “Ya udah. Masuk aja.” |

### S3 — Kabar masing-masing (00:30–00:49)

| Beat | Shot dan tindakan | Dialog |
|---|---|---|
| 00:30–00:35 | Wide dari dalam halaman, Ijal bangun dan menuju pagar pada jalur valid, menyambut Raka. Cut dari walk ke posisi duduk dengan waktu yang masuk akal. | **IJAL:** “Woy, Rak! Sini, sini!” **RAKA:** “Eh... gua bentar doang, ya.” |
| 00:35–00:41 | Three-shot; Raka duduk di tepi kursi dengan bahu tegang. Lole hangat, Ijal membungkuk ringan untuk menuang kopi Raka (kontak termos/mug). | **LOLE:** “Gila, akhirnya lengkap. Gimana, Rak? Jadi mulai cari yang baru?” |
| 00:41–00:49 | CU Raka, berusaha senyum, tatapan turun, jemari menggenggam lutut atau HP yang nyata; jangan menutup wajah dengan properti. | **RAKA:** “Iya... lagi nyiapin. Lu kan Senin masuk, Ijal juga udah enak di tempat baru.” |

### S4 — Jujur tanpa dikasihani (00:49–01:10)

| Beat | Shot dan tindakan | Dialog |
|---|---|---|
| 00:49–00:56 | Raka hendak berdiri/setengah menggeser tubuh, melihat dua teman. Close-up niat yang berubah; ia tetap duduk. | **RAKA:** “Lu berdua udah punya kabar bagus. Gua mau cerita apa?” |
| 00:56–01:03 | Reverse MCU Ijal, tatap Raka, bukan kamera. Ia dorong mug sedikit lebih dekat dan lepas tangan; gurauan lembut, bukan kalimat motivator. | **IJAL:** “Rak, kita ngajak lu ngopi, bukan minta laporan pencapaian.” |
| 01:03–01:10 | Lole reaksi dulu, tilt kepala, Raka mulai santai. | **LOLE:** “Iya. Lagian tahun baru baru dua hari, lu udah bikin evaluasi tahunan aja.” |
| akhir beat | Hold reaksi Raka: napas lega, senyum sungguhan, baru ambil mug. Jangan potong begitu punchline selesai. | Diam 12–18f, ambience. |

### S5 — Mulai satu langkah (01:10–01:27/01:35)

| Beat | Shot dan tindakan | Dialog |
|---|---|---|
| 01:10–01:17 | Three-shot. Raka pegang mug, badan lebih rileks. Ia letakkan HP kembali dan membuka percakapan dari keinginannya sendiri. | **RAKA:** “Eh, besok lu kosong enggak? Gua mau minta tolong liat CV gua.” |
| 01:17–01:22 | Ijal mengangguk, Lole melirik mug Raka. | **IJAL:** “Boleh. Tapi sekarang ngopi dulu.” **LOLE:** “Bentar doang katanya, kopi udah mau abis.” |
| 01:22–01:27 | Raka ketawa kecil. Kembali wide yang menggemakan kursi ketiga pada S2, sekarang ketiganya benar-benar duduk. Tidak ada cliffhanger palsu. | **RAKA:** “Ya udah, tambah satu.” |
| akhir | Beat tawa/reaction, tutup visual hangat. Kartu kecil `DUNIA IJAL • MULAI DARI NOL — PART 1` opsional 45–60f, tanpa CTA panjang dan tanpa janji Part 2 pasti tayang. | Diam. |

**Durasi:** 87s + ruang 3–8s jika akting butuh; jangan stretch untuk memenuhi angka. Total 2.610–2.850f bila 87–95s. Prioritas pada intelligibility, komedi, dan payoff. Jeda hening harus mempertahankan aktivitas visual. Plot tidak bergantung pada musik.

## 3. BRIEF A — Tempel ke Gemini (produksi VO)

> Baca PRD ini, `.agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md`, `src/episodes/kar-voices.json`, dan pipeline audio yang aktif. Buat episode slug `dunia-ijal-mulai-dari-nol-p1`: script.json sesuai dialog di atas, gunakan ID suara yang sudah ada; jangan ubah kata naskah maupun identitas tokoh. Prioritas voice acting, bukan sekadar hasil TTS standar. Gunakan catatan intention per line dalam field style berbahasa Inggris, tidak dilafalkan. Audisi dulu pertukaran Raka–Ijal di S4 sebagai dua take singkat A/B dengan dialog, ID, model, pause sama: netral vs perubahan niat sesuai arahan. Dengarkan dari ponsel, pilih yang terasa paling natural dan sesuai karakter. Jika pipeline mengenerate semua scene, buat slug audisi lokal sementara yang hanya berisi pertukaran itu; `--only` adalah cache override, bukan pembatas scene. Lakukan perbaikan hanya pada baris bermasalah. Setelah Eric memilih/memeriksa suara, lanjutkan seluruh episode dengan pipeline yang ada; hasilkan script.json, audio, timing.json termasuk transcript/word clocks, speaker turns dan durasi aktual. Laporkan voice ID/effective voice, model efektif, take terpilih, durasi scene, pronunciation atau cache problem. Jangan mengganti suara diam-diam, membuat visual, merender, mempublikasikan, atau commit audio/cache/credential.

| Speaker | Voice ID terverifikasi | Karakter suara |
|---|---|---|
| Raka | `voice_e48gckywmef2` | awal defensif, berusaha casual; akhir lega dan aktif |
| Ijal | `voice_8mhh7inxn16e` | hangat, spontan, dry humor, tidak menggurui |
| Lole | `id-id-assistant-1` | ekspresif, cepat saat bercanda, peka terhadap suasana, suara perempuan canon |

**Per-line acting direction** (angka pause ms setelah baris jika masih ada turn, bukan perintah yang diucapkan):

| Scene / baris | Style (English; intention, not exaggeration) | Pause |
|---|---|---:|
| S1 Raka “Gua harus...” | Quietly anxious, trying to rehearse an answer before meeting friends; stress 'kerjaan' as worry slips out, not theatrical. | 420 |
| S1 Raka “Bilang aja...” | Quick, self-protective, attempting to sound decisive; 'Beres' slightly unconvincing, a small trailing breath. | tail 16f |
| S2 Lole “Jal, Raka...” | Friendly inquiry to a close friend, casual upward inflection, not alarmed. | 160 |
| S2 Ijal “Belum...” | Relaxed while doing an everyday task, matter-of-fact welcoming tone, emphasize 'kopinya'. | 200 |
| S2 Lole “Gua mau...” | Genuinely pleased about new job, then curious about Raka, not boasting. | tail 12f |
| S2 Raka “Ya udah...” | A breath before speaking, quiet resolve replacing avoidance. | tail 18f |
| S3 Ijal “Woy, Rak...” | Bright spontaneous welcome, a little faster and louder because Raka is outside, familiar warmth. | 180 |
| S3 Raka “Eh...” | Tries to sound casual, hesitant half-smile in his voice, a small pause before 'gua'. | 300 |
| S3 Lole “Gila...” | Delighted to have three together; a friendly question, no interrogation. | 260 |
| S3 Raka “Iya...” | Brief hesitation, turns attention toward others' progress as a way to avoid talking about himself; softer ending. | tail 12f |
| S4 Raka “Lu berdua...” | First sentence almost casual, protective humor fades; second slips out quieter with honest embarrassment. Never sob or whisper inaudibly. | 400 |
| S4 Ijal “Rak, kita...” | Notices vulnerability and makes it safe for him to stay; warmly matter-of-fact, gentle stress on 'ngopi', not a motivational speech. | 300 |
| S4 Lole “Iya...” | Puts him at ease with dry affectionate humor, quick setup, tiny beat before 'evaluasi tahunan', no mocking. | tail 18f |
| S5 Raka “Eh, besok...” | More relaxed, tentative but intentional ask; 'CV gua' is a real first step, not a plea. | 220 |
| S5 Ijal “Boleh...” | Immediate agreement, smile in voice, playful emphasis on 'sekarang'. | 140 |
| S5 Lole “Bentar doang...” | Lightly teasing her friend, playful rhythm, not sarcastic. | 250 |
| S5 Raka “Ya udah...” | Real, small laugh in delivery if voice supports naturally; relaxed, playful answer. | tail 24f |

**Audio notes:** gunakan model ekspresif yang tersedia dan telah cocok dengan ID suara lama untuk baris kunci Raka S1/S4, Ijal S4, Lole punchline; jangan wajibkan model baru yang tidak tersedia. Skema repo mendokumentasikan `gemini-3.8-flash-tts` dan `gemini-3.8-flash-lite-tts`; cek implementasi aktif. Gunakan ejaan gua/lu; pastikan CV dibaca “ce ve” bila perlu dengan ejaan fonetik dan caption yang benar. Pisahkan dialog dari teks chat. Jangan paksa ketawa/breath sintetis yang aneh; gunakan hold/reaction visual bila lebih alami. Jaga artikulasi Indonesia, loudness konsisten, emosi tidak clipping atau terlalu keras; cek tiap turn agar tidak saling menimpa. `pause_after_ms` tidak berlaku pada last line; gunakan tail atau silent shot. Timestamp aktual harus mengikuti generated audio. Jika cache salah suara/model, isolasi hanya line cache terkait. Tidak perlu mengganti engine; hasil ditentukan audit pendengaran Eric.

## 4. BRIEF B — Tempel ke Codex setelah audio disetujui

> Implementasikan satu episode Dunia Ijal sesuai PRD ini (bukan pilot/demonstrasi), di main yang sudah berisi V2, dengan perubahan commit lokal yang scoped; periksa git status dan jangan menimpa work in progress S4 maupun komposisi lama. Gunakan file audio dan timing final dari Gemini; jangan re-generate audio, mengganti kata atau voice. Baca `docs/PRODUCTION_WORKFLOW.md`, `docs/standalone/IMPLEMENTATION_STATUS.md`, komposisi V2 terdekat, dan S3 E5 untuk subtitle. Buat komposisi hanya untuk episode ini dan Still definition bila perlu (tanpa export). Timings berasal dari hasil VO/transkrip. Gunakan S1–S5 dan shot plan sebagai arah, longgarkan panjang beat sesuai performa audio. Reuse neighborhood dan rig, pembaruan modular lokal seperlunya; wajah/siluet canon tidak boleh berubah. Tidak boleh render MP4, PNG, atau thumbnail sebelum Eric menyetujui Remotion Studio. Jangan upload/publish. Lint, TypeScript, registrasi komposisi dan regresi daftar komposisi lama; laporkan file, checks, durasi, dan URL Studio. STOP untuk review.

**Directing visual:**
- ShotCamera V2: MCU face-first, OTS chat, wide establishment, warm three-shot, close-up reaction, reverse shot; pergerakan kamera hanya ketika informasi atau emosi bergeser. Jaga arah tatapan, screen direction, prop continuity. Hindari foreground yang menutupi wajah dan shot yang hanya memperlihatkan tangan.
- Raka: bahu dan kepala sedikit guarded, tatap HP, satu langkah mundur, send message, jalan masuk (kontak kaki, torso tidak memutar sol), duduk dan menyembunyikan cemas; eye-line beralih, wajah melunak ketika Ijal merespons. Ijal: aktivitas tuang, ajak dengan gesture kecil, mendengar, bukan menatap kamera. Lole: reaksi dengan mata/alis dan lelucon ringan, jangan ekspresi berlebihan.
- Hook tetap readable 0–3s, pakai S3 hook typography, `FloatingCaptions` Fredoka / outline / active word; reuse speaker label dan safe spacing. Caption/cut tidak boleh drift karena voDelayFrames dihitung dua kali: audit clock aktual dari data. Tidak ada subtitle untuk pikiran tak terucap; teks chat terpisah, minimal 3s akses baca bila penuh.
- Pastikan tiga kursi tetap di dunia yang sama, tidak teleport karakter; mug dan termos berubah posisi hanya saat disentuh, tangan berinteraksi dengan properti, cangkir tetap nyata ketika cut. Jika pouring stream tidak stabil, lakukan staging tuang dari sudut yang memperlihatkan termos di atas mug lalu hold hasil; bukan efek objek muncul. Tambah kegiatan lingkungan existing yang berguna, tidak distract.
- SFX original yang tersedia: ponsel vibrate singkat, send, langkah, kursi bergeser, tuang kopi, mug di meja, ambience. Audio VO dominan. Musik tidak wajib; jangan mengimpor musik reference. Cek layout ponsel dan safe area halaman caption. Preview di Remotion Studio.

## 5. Acceptance sebelum produksi final

- [ ] Penonton baru mengerti dari hook dan 10 detik pertama Raka takut bertemu karena merasa tertinggal, bukan karena masih berkonflik dengan Hendra.
- [ ] Raka memilih menghapus alasan palsu, mengirim pesan dan benar-benar masuk. Kursi kosong menjadi terisi. Ada konflik, pilihan, dan resolusi.
- [ ] Audition audio membuktikan perbedaan niat, bukan hanya versi B lebih keras/sedih. Ketiga voice ID tepat, Lole tidak terdengar laki-laki, emosi terdengar wajar, percakapan tidak impulsively cut. Eric mendengarkan sebelum visual.
- [ ] Ada lingkungan rumah tetangga dan aktivitas nyata, handoff/mug dan jalan/duduk realistis, tidak ada suara misterius. Canon wajah dan gaya clay konsisten.
- [ ] Subtitle sinkron kata/turn, readable 9:16; timing akhir mengikuti audio; cek seluruh shot secara interaktif. Tidak render sebelum review.
- [ ] S4 dan komposisi lama tetap utuh. Tidak ada publish/test post tanpa persetujuan.

## 6. Packaging usulan

**Judul:** Tahun Baru, Raka Masih Mulai dari Nol  
**Cover:** wajah Raka tertahan di gang, di belakang tampak rumah/gerbang; headline `TEMAN UDAH MAJU. GUA BELUM.` kecil `MULAI DARI NOL • PART 1`, aman crop 4:5. Jangan beri label S5.  
**Caption:** Tahun baru, bukan berarti semua orang mulai dari garis yang sama. Raka hampir batal datang cuma karena belum punya kabar bagus.  
**Pin:** Pernah malu ketemu teman karena ngerasa tertinggal?  
**Hashtag:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan  
Tidak dijadwalkan; review dan rilis hanya sesudah S4 finale tayang.

**Arah kelanjutan (belum naskah yang dipilih):** Part 2, Raka meninjau CV, melihat lowongan yang gelarnya lebih rendah dari posisi sebelumnya, memilih merepresentasikan keterampilan nyata dan melamar dengan jujur. Part 3 hanya jika punya konflik berbeda yang cukup kuat: praktis membuktikan skill tanpa koneksi, dengan hasil yang masuk akal, bukan otomatis diterima. Part 1 berdiri sendiri.

**Konteks:** kelanjutan canon [S4 Tutup Buku](../S4%20-%20Tutup%20Buku/master_prd_season_4_tutup_buku_ep_1_5.md), diskusi editorial Eric 28 Desember, bukan klaim fenomena statistik atau adaptasi episode pihak lain. Kandidat awal [Janjian dari Tahun Lalu](./prd_janjian_dari_tahun_lalu.md) tetap alternatif, jangan diproduksi berdampingan dengan konflik pertemuan yang serupa.
