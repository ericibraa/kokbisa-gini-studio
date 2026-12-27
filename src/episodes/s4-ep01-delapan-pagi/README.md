# 08:00 Pagi · S4 EP1

[Preview Studio](http://localhost:3000/S4-Ep01-DelapanPagi) · 1080 × 1920 · 30 fps

## Status preview 28 Desember

Enam dari sembilan baris memiliki audio. Tiga giliran dengan `pendingTts` memakai jeda hening dan estimasi 420 ms per kata. Studio menandainya di label pembicara. Durasi sementara 1.935 frame (64,50 detik). Tunggu rekaman sebelum menilai tempo atau sinkronisasi akhir.

| Frame episode | Isi |
| --- | --- |
| 0–7 | Jam, map dan headline |
| 8 | Audit masuk lewat J-cut |
| 675–814 | Hendra membahas tender, VO tertunda |
| 1070 | Transisi ke PT Nusantara |
| 1106–1244 | Mas Dimas, VO tertunda |
| 1256–1444 | Ijal, VO tertunda |
| 1467 | Kembali ke audit |
| 1890–1934 | BERSAMBUNG... |

## Audio dan pemeriksaan

Kuota Flash Lite pada akun utama habis. Pertahankan model dan identitas suara di script. Periksa log untuk menghindari pergantian model atau preset suara. Cache baris generator hanya mengidentifikasi teks, gaya dan voice ID. Jika model berubah, pastikan gaya untuk rekaman baru juga berbeda.

```bash
.venv/bin/python scripts/generate_audio.py --episode s4-ep01-delapan-pagi --use-cache
.venv/bin/python src/episodes/s4-ep01-delapan-pagi/mix.py
npm run lint
npx --no-install remotion compositions
git diff --check
npx --no-install remotion studio
```

Periksa transkripsi terhadap PRD sebelum mix. Pertahankan tanda tanya pada hook, ejaan PT dan jeda setelah Lole. Transkripsi Hendra membaca “saja” untuk “aja”, cek bunyi di Studio. Awal rekaman Audit dipertahankan utuh agar konsonan pertama terdengar. Mix WAV di `public/episodes/s4-ep01-delapan-pagi/audio/` mencakup delay, EQ 300–3400 Hz khusus Audit, ambience, musik dan efek lokal S3. Peak sementara per scene −4,2 / −14,2 / −4,4 dBFS. Verifikasi ulang sesudah seluruh VO masuk.

Studio memuat ketiga scene. Pemeriksaan teks melalui Studio mencakup hook, perubahan pembicara dan kartu transisi. Review visual kamera, tangan, ekspresi dan safe zone masih menunggu pemilik. Belum ada render atau publikasi.

## Draf publikasi

**Judul Shorts**
3 Staf Resign, Bos Dipanggil Audit!

**Caption IG / TikTok**
Tender gagal. Tiga staf mengundurkan diri. Sekarang Pak Hendra harus jawab ke audit.

**Komentar pin**
Kalau 3 orang satu tim resign beruntun, apa yang perlu dicek dulu?
