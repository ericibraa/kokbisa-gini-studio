# Spesial Weekend — bank naskah

Per 2 Januari 2027, SW01–02 tayang terkonfirmasi; lihat [ledger tayang](../RELEASE_STATUS.md). **SW03 Admin Gudang** dipilih dan masuk produksi: VO/timing terkunci 113,77 detik; visual Premium dan koreksi motion/grip diimplementasikan (`28f6563`). Master akhir, persetujuan editorial, jadwal dan tayang belum terverifikasi. Tiga naskah lain tetap kandidat; nomor SW04–06 usulan editorial saja. PRD lama `master_prd_spesial_weekend_03.md` tetap di path historis untuk menjaga tautan, bukan slot #03.

| Prioritas | Judul | Skor editorial | Durasi | Kenapa | PRD |
|---|---|---:|---:|---|---|
| 1 · SW03 (produksi) | Admin Gudang, Kerjaan Satu Gudang | 47/50 | 110s | Twist dan payoff pernah dirasakan pekerja, ringan setelah finale S4 | [PRD](prd_curhat_anonim_admin_gudang.md) |
| 2 · usulan SW04 | Dua Huruf, Satu Titik: Istri Mau Operasi | 46/50 | 110s | Emosi kuat, empati keluarga, berbeda dari sindiran kerja | [PRD revisi](master_prd_spesial_weekend_03.md) |
| 3 · usulan SW05 | Bangun Akun dari Nol, Kontrak Nggak Diperpanjang | 45/50 | 110s | POV pekerja kreatif, pemulihan dan evaluasi kerja | [PRD](prd_curhat_anonim_kontrak_kreator.md) |
| 4 · usulan SW06 | Diberhentikan, Dana Tertahan, Malah Ditagih | 42/50 | 110s | Konflik berlapis, perlu verifikasi khusus dan risiko identifikasi | [PRD](prd_curhat_anonim_dana_tertahan.md) |

Skor adalah opini editorial (relatability, originality, emotional impact, discussion potential, feasibility; masing-masing 1–10), bukan estimasi views. Target durasi mengikuti VO aktual; jangan menambah filler. Semua naskah bersumber dari versi pengirim, dramatisasi dan penyamaran, tidak memuat DM/dokumen asli. Review izin adaptasi dan fakta oleh Eric sebelum rilis; kasus sensitif perlu pemeriksaan ekstra. No posting tanpa persetujuan. Eksperimen SW03: Gemini/Neon mengerjakan VO dan visual awal, lalu Astra mengoreksi gerak dan kontak properti. Review master final sebelum rilis; tidak perlu mengulang VO yang terkunci.

## Acuan visual thumbnail Spesial Weekend

Gunakan [SW03-Thumbnail](../../src/episodes/sw03-admin-gudang/Thumbnail.tsx) sebagai contoh. [SpesialWeekendCover](../../src/shared/components/SpesialWeekendCover.tsx) menyediakan label teal, judul Fredoka putih dan kuning, garis tepi navy, vignette, serta kredit Curhat Anonim. Nomor episode tidak diperlukan. SW01 dan SW02 tetap memakai desain aslinya.

- Isi `setup` dengan fakta paling konkret dari cerita dan `punchline` dengan reaksi pendek. Di SW03, “KERJAAN 2 ORANG” memberi konteks dan “SENDIRIAN?!” menyampaikan rasa heran. Cocokkan klaim dengan naskah.
- Susun adegan khusus cover sebagai `children`. Pilih satu wajah ekspresif dan satu benda yang menjelaskan masalah. Arahkan tatapan ke benda tersebut. Di SW03 Ardi memegang kardus sambil melirik tumpukan di sebelahnya. Kamera dan pencahayaan cover terpisah dari video.
- Di kanvas 1080 × 1920, pertahankan label seri, dua baris judul dan wajah di antara y 420–1500 untuk crop persegi. Crop 4:5 mencakup y 285–1635. Kredit bawah hanya tampil di versi vertikal penuh.
- Cek hasil pada lebar 320 px di ketiga rasio. Pastikan judul bebas dari rambut, wajah dan tepi. Jika teks meluap, ringkas dulu lalu sesuaikan `setupSize` dan `punchlineSize` bila perlu. Kedua baris tidak membungkus otomatis.

Untuk membuat ulang contoh, jalankan `npx remotion still SW03-Thumbnail out/SW03-Thumbnail.png --gl=vulkan` dari root proyek.
