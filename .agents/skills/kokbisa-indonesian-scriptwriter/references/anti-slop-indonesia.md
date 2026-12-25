# Anti-AI-Slop Bahasa Indonesia (`@kokbisa.gini`)

Adapted from `humanizer` and `anti-slop` principles specifically for spoken Indonesian narration, dialogue, and social captions.

## 1. Patterns to Catch & Rewrite Immediately

| AI-Slop Pattern (Hindari) | Kenapa Terasa Robotik | Perbaikan Natural (Pakai Ini) |
|---|---|---|
| *"Bukan hanya X, melainkan/tapi juga Y"* / *"Ini bukan sekadar..."* | Pola kontras buatan khas LLM terjemahan | Langsung sebut intinya: *"Ini soal..."* atau gabungkan dalam satu kalimat padat |
| *"Mari kita selami / telusuri / bedah lebih dalam..."* | Pembuka basa-basi blog AI | Masuk langsung ke mekanisme atau adegannya: *"Pas digoreng, air di dalam adonan berubah jadi uap..."* |
| *"Di era modern / dunia yang serba cepat saat ini..."* | Klise pengantar tanpa isi | Mulai dari momen spesifik yang dialami penonton |
| *"Yang paling krusial / fundamental / esensial / transformatif"* | Kata serapan kaku tidak pernah diucapkan orang di tongkrongan | Pakai kata sehari-hari: *"yang paling ngaruh"*, *"intinya"*, *"kuncinya"* |
| *"Hal ini menjadi pengingat bahwa..."* / *"Pada akhirnya, yang terpenting adalah..."* | Penutup moral generik (*one-line closer*) yang mengulang isi paragraf | Hentikan di konsekuensi nyata atau emosi karakternya; biarkan penonton menyimpulkan sendiri |
| Tiga kata sifat/benda dipaksa sejajar (*"cepat, akurat, dan terpercaya"*) | *Forced triad* untuk terdengar lengkap | Pilih 1–2 hal yang benar-benar relevan, buang pengisinya |
| Terlalu banyak tanda hubung `—` di tengah kalimat | Mengganggu ritme baca & jeda TTS | Pecah jadi 2 kalimat pendek atau gunakan koma / `...` untuk jeda napas |
| Kalimat pasif tanpa pelaku (*"Keputusan telah diambil untuk..."*) | Kaku seperti surat dinas | Sebut pelakunya: *"HRD langsung motong..."* atau *"Pak Hendra nahan gaji..."* |
| Menjawab bantahan imajiner (*"Memang tidak semua orang setuju, namun..."*) | Berdebat dengan orang yang tidak ada | Hapus; langsung sampaikan klaim atau data yang nyata |

## 2. Don't Over-Sterilize (Jaga Nyawa Suara Karakter)

Menghapus kata AI bukan berarti kalimatnya jadi datar seperti buku paket.
- **Pertahankan partikel bicara:** *sih, deh, kok, tuh, lho, kan, eh, nah* — secukupnya sesuai karakter.
- **Variasikan panjang kalimat:** gabungkan kalimat pendek yang nendang dengan kalimat penjelas yang mengalir.
  - *Robotik:* "Grafik ini menunjukkan lonjakan signifikan. Lonjakan terjadi pada kuartal ketiga. Hal ini disebabkan oleh faktor musiman."
  - *Hidup:* "Lihat lonjakan di kuartal tiga ini—naik hampir dua kali lipat cuma gara-gara satu momen musiman."
- **Sesuaikan jarak sosial & karakter (`Season 2` register):**
  - *Ijal ke Raka / Lole:* santai (`"gua/lu"` di `script.json`, jangan `"gw"` agar Gemini TTS tidak salah baca), kalimat pendek, kadang agak nyeleneh atau empatik.
  - *Ijal ke atasan / HRD / tim baru (Pak Hendra / Bu Sinta / Mas Dimas):* lebih rapi (`"saya/Mas/Pak/Bu"`), tetap tenang, sopan, dan tegas lewat bukti/dokumen—bukan ceramah panjang ala motivator AI.
  - *Pak Hendra (antagonis kantor):* pasif-agresif dan manipulatif secara halus (*"Dulu kamu nggak pernah hitung-hitungan begini..."*), jangan dibuat berteriak seperti penjahat kartun klise.
  - *Lole (comic relief & cerminan realitas):* celetukan singkat bernada satir (*"Kerja tanpa uang transport."*), bukan nasihat panjang.
  - *Narator Serial (`id-id-podcaster-1`):* hangat, sedikit satir/reflektif, **tidak pernah menjelaskan gambar yang sudah terlihat di layar**, dan tidak menggurui penonton.
  - *Narator Edutainment / Baca Grafik (`id-id-podcaster-1`):* `"kamu"`, hangat, penuh rasa ingin tahu, seperti teman yang jago menjelaskan hal rumit secara sederhana.

## 3. Tes Cepat Sebelum Final (`4-Point Gate`)

1. **Read-Aloud Test:** Baca naskah dengan suara keras dalam tempo normal. Kalau ada frasa yang bikin lidah kesandung atau terdengar seperti terjemahan Google Translate, tulis ulang.
2. **Swap Test:** Kalau nama `@kokbisa.gini` atau karakter Ijal diganti channel lain dan naskahnya masih terasa identik, berarti sudut pandang/detail spesifiknya masih kurang kuat.
3. **Fact & Number Integrity:** Di konten baca grafik/edukasi, pastikan setiap angka, perbandingan, atau kutipan berasal dari data/file yang diverifikasi. Jangan mengarang statistik atau memelintir korelasi jadi sebab-akibat.
4. **Caption Slop Check:** Untuk caption IG/TikTok/YT (`docs/caption/`), hindari daftar bullet berlabel tebal bertubi-tubi, hindari penutup klise *"Bagaimana menurut kalian? Tulis di kolom komentar!"* yang kaku—ganti dengan pertanyaan spesifik ke konflik/topik videonya (contoh bagus di `docs/caption/pre post`: *"H-1 hari terakhir kerja, muka Raka pucat banget... Menurut kalian Raka mau ngakuin rahasia apa?"*).
