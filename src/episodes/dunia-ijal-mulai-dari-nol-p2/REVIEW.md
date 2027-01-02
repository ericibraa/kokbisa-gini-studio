# Jabatan Apa? · Review visual P2

Buka `DuniaIjal-MulaiDariNol-P2` di Studio. 1080 × 1920, 30 fps, 3.324 frame, 110,8 detik. Alt+P mengaktifkan atau menonaktifkan Fast Preview. Gunakan Full Quality untuk membandingkan gambar.

## Reproduksi

Basis VO `1861951173d8ef64e6976e4a44bd74d76182a637` sudah mencakup V2.10A. Ketujuh MP3 lokal harus ada sesuai field `file` pada [manifest](vo_manifest.json). Jangan memakai abs_path untuk playback. Jalankan dari root dengan Node 24.

```sh
node scripts/p2_astra.mjs
node scripts/p2_astra.mjs --check
npm run lint
npx remotion studio src/index.ts --port=3056
```

Skrip memeriksa SHA-256 script, timing dan audio sebelum membuat stem Foley lokal `public/episodes/dunia-ijal-mulai-dari-nol-p2/sfx/astra.wav`. Mode --check memeriksa stem yang sudah ada tanpa menulis ulang. Semua audio episode tetap di luar Git. Kontak tombol memakai potongan pendek ketukan kardus, mug memakai kontak gelas. Suasana pagi dan room tone masuk selektif. Mixer mengurangi level efek di 23 giliran bicara. Pengukuran gabungan PCM lokal dari MP3 dan stem sekitar −17,2 LUFS-I, puncak oversampling 2× sekitar −4,3 dBFS. Belum ada pengukuran AAC final.

## Titik review Eric

| Frame | Beat |
|---|---|
| 0–174 | Reaksi Junior, dua mug turun di 92 dan 106, lalu kursi Ijal merapat |
| 277–881 | Persyaratan senior, klaim di CV dan jawaban pendek “Tim” |
| 1076–1343 | Highlight stok 12 + 5 − 4. Warna menandai total keliru, dikoreksi pada 1300 |
| 1405–1578 | Ketikan dan dua kontribusi konkret. “Supervisor” adalah usulan label jabatan lama karena PRD tidak menyebut gelar persis |
| 1904–2463 | Dua keterampilan ditandai, tab senior ditutup, Raka masih ragu |
| 2509–2898 | Lampiran, klik 2739, status terkirim dan catatan latihan besok |
| 2976–3323 | Laptop ditutup, kopi dingin dan termos. Raka menoleh sambil tetap duduk |

[Blocking](blocking.ts) membagi koordinat props dengan tangan dan animasi laptop. Kursi, meja, mug dan termos menggunakan geometri P1. Script, timing dan registry P1 dipertahankan. [Kamera](shots.ts) memakai 43 shot dengan insert dari atas keyboard. [Video](Video.tsx) membaca envelope pada waktu scene dan memasang VO beserta caption pada satu delay yang sama.

## Batas QA

Registry Vulkan Headless Shell memuat 215 komposisi termasuk kedua P1 pada 3.325 frame. Lint, TypeScript, check_motion, check_p1_premium dan check_foley lulus. Pemeriksaan semua frame memeriksa urutan kamera, telapak Ijal saat menapak dan jarak badan mug/termos dari alas laptop setelah penyajian. Studio diperiksa lewat seek Full Quality dan Fast Preview. Kontak jari, gagang, gerak bibir dan ekspresi ditinjau pada sampel visual. Pemeriksaan numerik tidak mengukur setiap vertex atau kecocokan fonem. Belum ada render master.

Uji playback pertama terputus saat server Studio berhenti pada scene kelima. Sesudah server dijalankan kembali, Chrome Fast Preview memutar satu siklus penuh hingga kembali ke awal dan memuat tujuh MP3 serta satu WAV. Inspeksi Full Quality memakai direct seek. Tidak ada perubahan VO.
