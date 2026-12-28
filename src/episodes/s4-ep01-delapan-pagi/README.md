# 08:00 Pagi · S4 EP1

[Preview Studio](http://localhost:3000/S4-Ep01-DelapanPagi) · 1080 × 1920 · 30 fps

## Status preview 28 Desember

Semua sembilan dialog sudah memiliki audio, timestamp kata dan envelope mulut. Durasi preview 1.960 frame (65,33 detik). Review suara karakter, ekspresi, kontinuitas gerak dan safe zone di Studio sebelum menyetujui render.

| Frame episode | Isi |
| --- | --- |
| 0–7 | Jam, map dan headline |
| 8 | Audit masuk lewat J-cut |
| 701–856 | Hendra membahas tender |
| 1137 | Transisi ke PT Nusantara |
| 1173–1290 | Mas Dimas |
| 1302–1450 | Ijal |
| 1472 | Kembali ke audit |
| 1816 / 1864 | Nama Lole / Raka |
| 1915–1959 | BERSAMBUNG... |

## Audio dan pemeriksaan

Kuota Flash Lite akun utama habis. Tiga baris memakai preset KAR yang sudah ada di akun cadangan sesuai pemetaan proyek. Key 2 untuk pembelaan Hendra tentang tender dan key 3 untuk Dimas dan Ijal. Periksa konsistensi timbre terhadap episode sebelumnya, khususnya kedua giliran Hendra. Model setiap baris tetap sesuai PRD. Di script, `voice` menunjukkan preset untuk rekaman tersebut dan `primary_voice` menyimpan ID akun utama untuk tiga baris itu. `preview_key_index` hanya catatan produksi. Generator standar tidak memilih akun berdasarkan kolom ini.

Pertahankan aset audio lokal. Perintah berikut untuk reproduksi dengan cache lengkap. Generator mengembalikan transkripsi mentah, jadi cocokkan kapitalisasi, tanda baca dan ejaan subtitle dengan PRD sesudahnya.

```bash
.venv/bin/python scripts/generate_audio.py --episode s4-ep01-delapan-pagi --use-cache
.venv/bin/python src/episodes/s4-ep01-delapan-pagi/mix.py
npm run lint
npx --no-install remotion compositions
git diff --check
npx --no-install remotion studio
```

Periksa transkripsi terhadap PRD sebelum mix. Pertahankan tanda tanya pada hook, ejaan PT dan jeda setelah Lole. Transkripsi Hendra membaca “saja” untuk “aja”, cek bunyi di Studio. Awal rekaman Audit dipertahankan utuh agar konsonan pertama terdengar. Mix WAV di `public/episodes/s4-ep01-delapan-pagi/audio/` mencakup delay, EQ 300–3400 Hz khusus Audit, ambience, musik dan efek lokal S3. True peak per scene −4,0 / −6,5 / −4,4 dBTP. Semua mix memiliki jumlah sampel yang sesuai durasi scene dan cocok byte per byte dengan aset yang disajikan Studio.

Lint, TypeScript dan git diff --check lulus. Registrasi bertambah dari 165 ke 170 tanpa perubahan pada daftar lama. Studio memuat ketiga scene. Pemeriksaan teks melalui Studio mencakup hook, perubahan pembicara dan kartu transisi. Review visual kamera, tangan, ekspresi dan safe zone masih menunggu pemilik. Belum ada render atau publikasi.

## Draf publikasi

**Judul Shorts**
3 Staf Resign, Bos Dipanggil Audit!

**Caption IG / TikTok**
Tender gagal. Tiga staf mengundurkan diri. Sekarang Pak Hendra harus jawab ke audit.

**Komentar pin**
Kalau 3 orang satu tim resign beruntun, apa yang perlu dicek dulu?

## Revisi preview

Opening wajah Hendra, insert map f65–82, kembali wajah f83. FloatingCaptions memakai konfigurasi S3 EP5. OTS audit bergeser ke samping dengan Direktur di tepi, ekspresi cliffhanger memakai mulut netral. Nusantara membuka dengan two-shot. Opsi flatBlink hanya aktif untuk Hendra dan Sinta di EP1, default legacy tetap sama.

Voice resmi Sinta diperiksa melalui API dan metadata menyatakan female, KAR Bu Sinta HRD. ID sama digunakan S2 EP4. Generator lama dapat mengganti voice per akun dan fingerprint cache tidak menyertakan model atau key, sehingga asal suara cache lama tidak dapat dipastikan hanya dari nama file. Rekaman scene 3 dibuat ulang dengan ID resmi, model Flash, akun utama dan fallback dimatikan. Scene 1 gagal diregenerasi karena HTTP 429 Flash Lite. Audio lama scene 1 dipertahankan dan masih perlu diperbaiki. Belum ada perbandingan dengar yang mengesahkan konsistensi timbre.

Durasi revisi 1.950 frame, 65 detik. End card f1905–1949. Review langsung diperlukan untuk framing, blink, clipping, suara Sinta dan subtitle. Tidak ada render.
