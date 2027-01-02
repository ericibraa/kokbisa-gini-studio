# Brief episode Dunia Ijal

Salin blok berikut ke sesi produksi. Ganti bagian dalam kurung siku. Satu brief dapat dilanjutkan oleh model lain melalui checkpoint di bawah. [Playbook](PRODUCTION_PLAYBOOK.md) memuat standar minimum dan contoh teknis. [Katalog aset](V2_9D_PRODUCTION_CATALOG.md) dan [indeks sumber](V2_9D_ASSET_INDEX.md) membantu memilih komponen per scene. [Indeks PRD](../README.md) memuat pilihan cerita.

```text
Kerjakan Dunia Ijal [judul], slug [slug], ID Studio [ID].
Branch [branch], baseline [SHA], checkpoint terakhir [path/bagian].
PRD [path dan revisi]. Ikuti docs/Dunia Ijal/studio/PRODUCTION_PLAYBOOK.md.
Tahap yang diminta [review cerita / audisi VO / visual / QA / ekspor disetujui].
Persetujuan Eric [apa, versi, batas]. Lindungi [file, take, pekerjaan paralel].
Berhenti di [hasil dan keputusan yang menunggu Eric].

Tujuan emosi [apa yang dirasakan penonton]. POV [tokoh].
Masalah dan taruhan [isi]. Pilihan serta payoff [isi].
Waktu cerita, relasi dan fakta canon [isi]. Kandidat yang belum dikunci [isi].
Durasi [target baru atau durasi aktual terkunci]. Narator [fungsi jika ada].
Lokasi dan continuity [akses, posisi, arah layar, pemilik dan keadaan benda].
Acuan [ID, frame, path dan ekspor]. Aset pakai ulang [versi, props, cue].
Celah yang perlu aset baru [alasan dan uji]. Kamera dan POV [tujuan kreatif].
VO [baru / terkunci / belum tersedia], take dan speaker [referensi].
Sumber lokal [script.json, timing.json, public/episodes/<slug>/audio, SFX].
Kriteria khusus [subtitle, detail yang harus terbaca, perangkat, risiko].

Mulai dengan git status -sb dan git log -1 --oneline. Cocokkan branch,
baseline, diff dan file lokal. Baca PRD ini, playbook, checkpoint serta
katalog V2_9D_PRODUCTION_CATALOG.md dan implementasi terdekat.
Utamakan aset yang sesuai. Tentukan kamera dan staging dari cerita.
Telusuri impor yang diperlukan, cek registry di
src/Root.tsx dan cari aset lama sebelum membuat variasi. Jaga pekerjaan lain.

Bila VO disetujui, pakai take lokal dan ikuti waktu aktual. Jika ada yang
hilang, laporkan file tepatnya dan lanjutkan bagian independen. Untuk VO
baru, ikuti tahap Gemini di playbook sesuai mandat. Jangan mengganti suara,
dialog atau timing terkunci. Tentukan sendiri staging, akting, cut dan
suasana yang melayani cerita. Teknik baru boleh diuji secara lokal bila
ada masalah konkret. Bandingkan hasil dan kompatibilitasnya.

Tunjukkan preview Studio dan frame penentu. Laporkan uji yang benar-benar
dijalankan, hal yang belum diperiksa, serta keputusan yang diperlukan.
Simpan checkpoint. Tunggu persetujuan Eric sebelum render final.
```

## Checkpoint lintas model

Simpan bersama catatan episode, misalnya `src/episodes/<slug>/CHECKPOINT.md`, atau gunakan catatan produksi yang sudah ada. Perbarui saat berpindah tahap atau model. Untuk fondasi bersama gunakan [status implementasi](IMPLEMENTATION_STATUS.md). Jangan menyimpan kredensial, cache atau salinan media dalam checkpoint.

```text
[Judul / tahap / tanggal] · [branch @ SHA kode] · [path PRD]
Disetujui [versi naskah, take, bukti, batas ekspor]. Tetap lindungi [isi].
Lokal [slug, file ada/hilang, fps, frame aktual, delay, jeda, overlap].
Perubahan [file dan alasan]. Pekerjaan belum di-commit [pemilik dan path].
Aset [path, ekspor, versi rig/set, cue, adaptasi dan alasan aset baru].
Continuity [frame terakhir, posisi, tatapan, grip, cahaya, profil].
Review [URL Studio, frame, apa yang harus terlihat/terdengar].
QA [perintah, pembanding, hasil, perangkat, batas pemeriksaan].
Berikutnya [satu tindakan konkret, keputusan Eric yang masih dibutuhkan].
```

Contoh serah terima latihan V2.3 ada di [hasil rehearsal](IMPLEMENTATION_STATUS.md#v23--playbook-produksi).
