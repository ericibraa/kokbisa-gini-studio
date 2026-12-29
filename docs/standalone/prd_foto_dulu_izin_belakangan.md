# PRD Dunia Ijal — Foto Dulu, Izin Belakangan

**Riset:** 29 Desember 2026 WIB. **Status:** Kandidat, belum dipilih/produksi/tayang.  
**Slug usulan:** `dunia-ijal-foto-dulu-izin-belakangan` | **POV:** Ijal + Lole + warga | **Target:** 79 detik / 2370f, 1080×1920, 30fps. Timing editorial, bukan timing final.
**Skor editorial:** 45/50 (relatability 9; originality 9; emotional impact 9; discussion potential 9; production feasibility 9, masing-masing /10). Batas privasi dalam keseharian, ringan namun bermakna; satu set, konflik bukan toxic office atau screenshot bukti. Ini penilaian kreatif, bukan prediksi views.

## Creative brief
- **Canon:** Setelah awal 2027, Ijal dan Lole bertemu di kegiatan warga; Bu Nani kandidat tetangga, bukan keluarga canon. Tidak mengunci status hubungan baru.
- **Hook 0–3s:** `DIA CUMA MAU BANTU. FOTO MALAH NAIK TANPA IZIN.` + wajah dan konflik, VO 6–12f, tanpa intro logo.
- **Konflik:** Ijal membantu merapikan barang warung, seorang warga mengambil foto candid saat wajahnya tampak lelah; posting ke grup dengan caption bercanda yang membuat ia tidak nyaman.
- **Twist:** Bu Nani bermaksud apresiasi, bukan mempermalukan; ketika Ijal menyampaikan batas secara spesifik, ia punya ide mengganti foto dengan versi yang disetujui.
- **Ending:** Bu Nani menghapus unggahan grup yang dapat ia akses; Ijal bersedia berfoto bersama setelah ditanya. Tidak mengklaim semua salinan hilang. Lole humor dari sisi teman.
- Tidak ada narator; gunakan ekspresi dan tindakan. Fiksi original; bukan SW, bukan Season 5, bukan adaptasi kreator lain. Kandidat tidak otomatis menjadi canon.

## Cast dan aset
Ijal: voice_8mhh7inxn16e; Lole: id-id-assistant-1; Bu Nani: kandidat perempuan dewasa, audisi.

Existing Neighborhood dan warung fasad; Bu Nani kandidat wanita paruh baya dengan rambut disanggul, cardigan coral, voice audisi. Properti HP, dua crate ringan dan poster/foto fiktif lokal, pose foto. Warga terlihat ketika mengambil foto, jangan menampilkan akun sungguhan atau memakai foto asli pribadi.
Audit actual export, pose dan aset repo sebelum coding. Jaga wajah, siluet, wardrobe canon, rig opt-in V2, lakukan investasi reusable bila diperlukan, jangan mengarang bahwa aset sudah siap.

## Naskah lengkap • visual, dialog dan VO direction
Timecode estimasi rentang scene; baris tanpa timecode melanjutkan rentang sebelumnya. Arahan style Bahasa Inggris dimasukkan sebagai metadata TTS, **tidak diucapkan**. Cue ambience sesuai lokasi, footsteps, phone tap/ping, geser properti dan hold reaksi. Hanya gunakan foley/aset audio original yang berhak dipakai. Tahan insert sesuai waktu baca; jika VO lebih cepat/lambat, ikuti timing actual, jangan stretch ke angka target.

| Waktu | Visual / kamera / aksi | Speaker | Dialog TTS | Acting style |
|---|---|---|---|---|
| 00:00–00:08 | MCU Ijal berdebu setelah angkat crate, HP Lole bergetar; preview grup fiktif foto candid dan caption 'Jal, capek banget tapi tetap kerja bakti'. | Ijal | “Loh, foto gua kok udah di grup?” | Caught off guard, uneasy rather than angry. |
| 00:08–00:22 | Beat flashback cerah 5s: Bu Nani memotret saat Ijal menaruh crate, Ijal tidak tahu; balik ke wajah Ijal. | Lole | “Kayaknya Bu Nani mau ngasih apresiasi. Tapi fotonya... yah, lu lagi merem.” | Gently playful, stops before mocking. |
|  | Ijal menatap foto, simpan HP. | Ijal | “Gua seneng bantu, Le. Cuma gua nggak nyaman foto yang ini dipasang.” | Clearly distinguishes intention and personal discomfort. |
| 00:22–00:40 | Ijal mengetik draf marah, urungkan; berjalan ke Bu Nani di warung, tidak mengumumkan ke grup. Bu Nani pegang HP. | Ijal | “Bu, boleh minta fotonya dihapus dari grup? Gua agak nggak nyaman, Bu.” | Polite but direct, no apologetic ramble. |
|  | Bu Nani terkejut, menatap HP lalu Ijal. | Bu Nani | “Lho, Ibu tuh mau bilang makasih, bukan ngeledekin kamu.” | Surprised and slightly defensive, sincere intent. |
| 00:40–00:57 | Ijal angguk, tunjuk foto tanpa mempermalukan siapa pun. Lole menunggu di samping. | Ijal | “Iya, Bu, makasih. Kalau mau foto bareng, gua mau. Yang tadi aja jangan dipakai.” | Warm acknowledgment followed by clear boundary. |
|  | Bu Nani menghapus unggahan yang bisa dihapus, layar tidak klaim all copies gone. | Bu Nani | “Oh, baik. Ibu hapus yang ini ya. Besok Ibu tanya dulu.” | Receptive, gentle apology through action. |
| 00:57–01:19 | Bu Nani bertanya sebelum memotret, Ijal dan Lole setuju dan berpose; foto baru muncul sebagai preview, Ijal mengangguk lalu selesai. Lole bercanda. | Bu Nani | “Nah, yang ini boleh Ibu kirim?” | Cheerful but checking first. |
|  | Ijal lihat preview dan tersenyum. | Ijal | “Boleh, Bu!” | Spontaneous relief. |
|  | Lole menunjuk wajah Ijal di layar. | Lole | “Akhirnya matanya kebuka juga.” | Dry affectionate punchline, not humiliating. |

## Brief A — Gemini (VO)
> Baca PRD ini, kar-voices.json, contoh script.json episode yang relevan, dan .agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md. Kerjakan audio saja. Buat script.json dengan dialog persis, ID suara canon, style per line dari tabel; jangan mengucapkan arahan atau UI. Audisi suara baru jika ada, jangan memakai voice tokoh lama secara sembarang. Untuk satu pertukaran kunci, opsional A/B audio singkat: netral vs perubahan niat/emosi; keep words, voice dan model sama untuk test awal; bila perlu eksplorasi delivery/model kompatibel. Pakai style ekspresif dan variasi tempo, jeda antarturn 160–300ms, keraguan/keputusan 350–600ms sesuai adegan, hold visual tanpa memaksa ucapan. Ejaan fonetik jika diperlukan dan subtitle cocok. Pertahankan timbre familiar, jangan ganti naskah tanpa persetujuan. Setelah Eric menyetujui kualitas, generate audio scene dan timing.json melalui pipeline aktif, word clock, speakerTurns, mouthEnvelope; laporkan model/voice efektif dan durasi. Cek intelligibility speaker HP dan level; perbaiki hanya baris bermasalah, jangan semua audio. Saat ada aksi tanpa ucapan gunakan silent scene; pause setelah last line tidak otomatis bekerja. STOP setelah audio siap review, tanpa visual, render atau publikasi. Simpan MP3 di checkout bersama script/timing, tidak mengandalkan git pull (audio git-ignored). 

## Brief B — Codex (visual)
> Setelah VO disetujui, baca PRD, audio/timing actual, roadmap & status V2, S3 E5 dan production workflow. Pastikan semua audio tersedia dan sesuai timing; tidak re-synthesize. Implement episode ini saja, gunakan camera toolkit V2, wide establish untuk gerak, MCU/CU wajah, OTS untuk bukti, reverse/two-shot untuk reaksi, cut termotivasi. Buat properti modular dan NPC yang dibutuhkan bila belum tersedia; wajah dan rig legacy jangan rusak. Contact feet, eye-line, handoff visible, staging fisik dan ambience hidup, tidak teleport. Subtitle pakai FloatingCaptions S3 (Fredoka, outline, active word, safe zone); raw MS caption perlu offset VO sekali, speaker turn frame/mouth envelopes sudah berisi delay. Sesuaikan clock actual, cek end beat. Jangan mengubah dialog/audio. Lint, tsc, registrasi komposisi dan cek komposisi lama; preview Remotion Studio untuk Eric, tanpa MP4/PNG/thumbnail render sebelum disetujui. Tidak publikasi.

## Acceptance & QA
- Konflik konkret terbaca dalam tiga detik; penonton baru paham tanpa S1–S4. Pilihan dan payoff terlihat, bukan khotbah/cliffhanger kosong.
- Tidak menciptakan privasi anak atau akun real; hapus unggahan milik pengirim saja, jangan menampilkan klaim seluruh salinan lenyap. Bu Nani bukan penjahat; payoff persetujuan terlihat.
- Check shot portrait, ekspresi, eye-line, kontak kaki & tangan, natural lipsync/captions. VO audisi dengan telinga Eric, tidak menyatakan suara sudah bagus sebelum didengar. Tidak klaim sumber data atau cerita nyata sebagai fakta plot.
- Pertahankan komposisi lama dan hasil audio final, review Studio sebelum rendering. Jangan jadwalkan atau mempublikasikan sendiri.

## Packaging usulan
- **Judul:** Foto Dulu, Izin Belakangan
- **Cover:** wajah tokoh utama + cue masalah, `FOTO CANDID LANGSUNG MASUK GRUP`, safe 4:5.
- **Caption:** Niat baik nggak selalu berarti orang yang difoto nyaman.
- **Pin:** Lu biasanya izin dulu sebelum upload foto teman?
- **Hashtags:** #DuniaIjal #KokBisaGini #CeritaIjal #CeritaKehidupan
- **Eksperimen:** uji hook visual dan keterbacaan saat mute di Studio, catat 24h/72h/7d matched age setelah tayang bila data tersedia. Bukan klaim sebab-akibat.

## Riset dan batas klaim
[Komdigi, Indeks Masyarakat Digital Indonesia 2025](https://data.komdigi.go.id/publikasi/document/indeks-masyarakat-digital-indonesia-2025?download=1#page=72): etika privasi dalam berbagi foto, tangkapan layar, dan konten orang lain; data tahun 2025, bukan survei Desember 2026. [IDN Times, Desember 2026](https://www.idntimes.com/life/inspiration/foto-anak-disebar-tanpa-izin-c1c2-01-3kz8p-7qw5vk): topik persetujuan berbagi foto (artikel fokus anak; cerita ini hanya orang dewasa dan bukan nasihat hukum).

Akses 29 Desember 2026. Sumber menginformasikan fenomena, bukan plot/quote dialog atau representasi seluruh audiens. Tidak ada statistik engagement per tema yang diverifikasi dari komentar native pada run ini. Tidak menyalin cerita kreator atau submitter.
