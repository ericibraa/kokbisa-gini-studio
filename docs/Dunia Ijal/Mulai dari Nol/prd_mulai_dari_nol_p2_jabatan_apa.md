# PRD Dunia Ijal — Mulai dari Nol • Part 2: Jabatan Apa?

**Riset:** 29 Desember 2026 WIB. **Status:** Kandidat, belum dipilih/produksi/tayang.  
**Slug usulan:** `dunia-ijal-mulai-dari-nol-p2-jabatan-apa` | **POV:** Raka + Ijal | **Target:** 82 detik / 2460f, 1080×1920, 30fps. Timing editorial, bukan timing final.
**Skor editorial:** 47/50 (relatability 10; originality 9; emotional impact 10; discussion potential 9; production feasibility 9, masing-masing /10). Lanjutan emosi dengan problem baru dan pilihan nyata; komentar potensial tentang gengsi jabatan; tidak perlu membangun kantor baru. Ini penilaian kreatif, bukan prediksi views.

## Creative brief
- **Canon:** Kandidat kelanjutan Kursi Ketiga setelah Part 1 benar-benar selesai dan dipilih untuk tayang; Minggu 3 Januari. Raka baru mengajukan resign, belum pasti tanggal keluar atau pekerjaan baru. Ijal membantu atas permintaan Raka. Tidak perlu tahu kisah Hendra.
- **Hook 0–3s:** `DULU JABATANNYA TINGGI. SEKARANG MAU LAMAR JUNIOR.` + wajah dan konflik, VO 6–12f, tanpa intro logo.
- **Konflik:** Raka ingin mengirim CV berisi gelar besar, tetapi posisi junior lebih cocok dengan bukti kompetensinya. Takut dianggap gagal; deadline malam ini.
- **Twist:** Saat Ijal bertanya tugas konkret, Raka sadar ia punya bukti dua pekerjaan nyata, tetapi tidak bisa jujur mengklaim memimpin semuanya. Nama jabatan resmi tetap dicatat; deskripsi kontribusi diperbaiki.
- **Ending:** Raka memilih lowongan yang persyaratannya sesuai, mengirim CV tanpa klaim palsu. Belum diterima; hasil part ini adalah keputusan melamar.
- Tidak ada narator; gunakan ekspresi dan tindakan. Fiksi original; bukan SW, bukan Season 5, bukan adaptasi kreator lain. Kandidat tidak otomatis menjadi canon.

## Cast dan aset
Raka: voice_e48gckywmef2; Ijal: voice_8mhh7inxn16e.

Existing: Neighborhood, rumah Ijal, cast Raka/Ijal, props HP. Meja dan laptop ukuran sesuai tangan, kursi netral, UI CV/lowongan fiktif wajib (reuse dari Kursi Ketiga bila cocok). Tidak menampilkan data pribadi/berkas perusahaan lama. P1 ruang kerja rumah opsional; gunakan halaman teduh saja jika belum ada.
Audit actual export, pose dan aset repo sebelum coding. Jaga wajah, siluet, wardrobe canon, rig opt-in V2, lakukan investasi reusable bila diperlukan, jangan mengarang bahwa aset sudah siap.

## Naskah lengkap • visual, dialog dan VO direction
Timecode estimasi rentang scene; baris tanpa timecode melanjutkan rentang sebelumnya. Arahan style Bahasa Inggris dimasukkan sebagai metadata TTS, **tidak diucapkan**. Cue ambience sesuai lokasi, footsteps, phone tap/ping, geser properti dan hold reaksi. Hanya gunakan foley/aset audio original yang berhak dipakai. Tahan insert sesuai waktu baca; jika VO lebih cepat/lambat, ikuti timing actual, jangan stretch ke angka target.

| Waktu | Visual / kamera / aksi | Speaker | Dialog TTS | Acting style |
|---|---|---|---|---|
| 00:00–00:08 | CU Raka menatap laptop, lowongan 'Junior Operations Analyst', deadline malam. Ijal dari sisi meja; hook wajah & layar. | Raka | “Junior? Gua kemarin pegang satu tim, Jal.” | Trying to laugh off the lower title; disbelief masks insecurity. |
| 00:08–00:21 | OTS CV fiktif: jabatan tercatat sesuai dokumen, bullet 'memimpin semua proyek' disorot. Ijal menunjuk, Raka menggeser laptop. | Ijal | “Yang ini, lu sendiri ngerjain bagian mana?” | Curious, specific, not accusatory. |
|  | Raka menahan senyum. | Raka | “Ya... laporan akhir gua yang kirim.” | Deflecting with a quick answer, hesitant after 'ya'. |
|  | Ijal diam sejenak, tunjuk bullet. | Ijal | “Yang nyusun datanya?” | Gently probing, no judgment. |
| 00:21–00:35 | Raka melihat layar dan mundur sedikit. Insert file latihan, bukan dokumen rahasia. | Raka | “Tim. Gua bagian ngecek rekap sama bikin rangkuman. Sisanya... dibantu banyak orang.” | Initially defensive, gradually honest and quieter. |
|  | Ijal menatap Raka, geser laptop kembali. | Ijal | “Nah. Itu tulis yang beneran lu kerjain. Jangan ngecilin diri, jangan nambah-nambahin juga.” | Warm practical coaching, stress 'beneran' lightly. |
| 00:35–00:52 | Raka mulai edit: 'mengecek rekap', 'menyusun rangkuman'; lampirkan latihan fiktif yang dibuat sendiri. Dua shot wajah yang mulai fokus. | Raka | “Tapi kalau temen gua tahu sekarang gua ngelamar junior...” | Fear of being judged, trails off without melodrama. |
|  | Ijal senyum kecil, bukan ceramah. | Ijal | “Yang ngelamar kerja lu, bukan temen lu.” | Dry warmth, brief pause after 'lu'. |
| 00:52–01:08 | Raka membaca requirement, cek skill yang cocok, pointer ke Apply. Tahan 1s sebelum klik. | Raka | “Dua dari tiga skill ini gua bisa. Yang satu gua mesti belajar lagi.” | Focused and grounded; brighter on the first clause. |
|  | Ijal menunjuk tombol, tangan kembali ke mug. | Ijal | “Kalau memang sesuai persyaratan, coba aja.” | Matter-of-fact encouragement. |
| 01:08–01:22 | Raka klik, overlay 'Lamaran dikirim' (bukan diterima). Tarik napas dan buka daftar latihan. | Raka | “Udah. Besok gua latihan yang belum bisa.” | Relief turns into quiet determination. |
|  | Ijal berdiri, Raka masih menatap latihan. | Ijal | “Sip. Sekarang laptopnya tutup dulu, kopi gua keburu dingin.” | Playful callback, not triumphant. |

## Brief A — Gemini (VO)
> Baca PRD ini, kar-voices.json, contoh script.json episode yang relevan, dan .agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md. Kerjakan audio saja. Buat script.json dengan dialog persis, ID suara canon, style per line dari tabel; jangan mengucapkan arahan atau UI. Audisi suara baru jika ada, jangan memakai voice tokoh lama secara sembarang. Untuk satu pertukaran kunci, opsional A/B audio singkat: netral vs perubahan niat/emosi; keep words, voice dan model sama untuk test awal; bila perlu eksplorasi delivery/model kompatibel. Pakai style ekspresif dan variasi tempo, jeda antarturn 160–300ms, keraguan/keputusan 350–600ms sesuai adegan, hold visual tanpa memaksa ucapan. Ejaan fonetik jika diperlukan dan subtitle cocok. Pertahankan timbre familiar, jangan ganti naskah tanpa persetujuan. Setelah Eric menyetujui kualitas, generate audio scene dan timing.json melalui pipeline aktif, word clock, speakerTurns, mouthEnvelope; laporkan model/voice efektif dan durasi. Cek intelligibility speaker HP dan level; perbaiki hanya baris bermasalah, jangan semua audio. Saat ada aksi tanpa ucapan gunakan silent scene; pause setelah last line tidak otomatis bekerja. STOP setelah audio siap review, tanpa visual, render atau publikasi. Simpan MP3 di checkout bersama script/timing, tidak mengandalkan git pull (audio git-ignored). 

## Brief B — Codex (visual)
> Setelah VO disetujui, baca PRD, audio/timing actual, roadmap & status V2, S3 E5 dan production workflow. Pastikan semua audio tersedia dan sesuai timing; tidak re-synthesize. Implement episode ini saja, gunakan camera toolkit V2, wide establish untuk gerak, MCU/CU wajah, OTS untuk bukti, reverse/two-shot untuk reaksi, cut termotivasi. Buat properti modular dan NPC yang dibutuhkan bila belum tersedia; wajah dan rig legacy jangan rusak. Contact feet, eye-line, handoff visible, staging fisik dan ambience hidup, tidak teleport. Subtitle pakai FloatingCaptions S3 (Fredoka, outline, active word, safe zone); raw MS caption perlu offset VO sekali, speaker turn frame/mouth envelopes sudah berisi delay. Sesuaikan clock actual, cek end beat. Jangan mengubah dialog/audio. Lint, tsc, registrasi komposisi dan cek komposisi lama; preview Remotion Studio untuk Eric, tanpa MP4/PNG/thumbnail render sebelum disetujui. Tidak publikasi.

## Acceptance & QA
- Konflik konkret terbaca dalam tiga detik; penonton baru paham tanpa S1–S4. Pilihan dan payoff terlihat, bukan khotbah/cliffhanger kosong.
- Nama jabatan resmi tidak dihapus atau dipalsukan; hanya kontribusi relevan diperjelas. Tidak ada bocoran kantor lama, jangan tulis diterima. Part 1 tetap memiliki payoff sendiri.
- Check shot portrait, ekspresi, eye-line, kontak kaki & tangan, natural lipsync/captions. VO audisi dengan telinga Eric, tidak menyatakan suara sudah bagus sebelum didengar. Tidak klaim sumber data atau cerita nyata sebagai fakta plot.
- Pertahankan komposisi lama dan hasil audio final, review Studio sebelum rendering. Jangan jadwalkan atau mempublikasikan sendiri.

## Packaging usulan
- **Judul:** Mulai dari Nol • Part 2: Jabatan Apa?
- **Cover:** wajah tokoh utama + cue masalah, `JABATAN TURUN, HARGA DIRI IKUT? • MULAI DARI NOL PART 2`, safe 4:5.
- **Caption:** Raka punya gelar besar di CV. Tapi sekarang dia harus menentukan pekerjaan yang benar-benar sesuai kemampuannya.
- **Pin:** Berani mulai dari posisi lebih rendah?
- **Hashtags:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan
- **Eksperimen:** uji hook visual dan keterbacaan saat mute di Studio, catat 24h/72h/7d matched age setelah tayang bila data tersedia. Bukan klaim sebab-akibat.

## Riset dan batas klaim
[Kemnaker, 5 Desember 2026](https://www.kemnaker.go.id/news/detail/kemnaker-ajak-pencari-kerja-manfaatkan-karirhub-untuk-akses-lowongan): layanan lowongan berbasis kompetensi dan tantangan pengalaman. [Kemnaker, 13 September 2026](https://www.kemnaker.go.id/news/detail/kemnaker-81171-lowongan-kerja-aktif-di-karirhub-masih-terbuka): mendorong CV disesuaikan dengan posisi. Tidak mengklaim jabatan junior menjamin penerimaan; contoh lowongan fiktif.

Akses 29 Desember 2026. Sumber menginformasikan fenomena, bukan plot/quote dialog atau representasi seluruh audiens. Tidak ada statistik engagement per tema yang diverifikasi dari komentar native pada run ini. Tidak menyalin cerita kreator atau submitter.
