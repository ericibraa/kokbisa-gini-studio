# V2.10A · Foley dan ambience

**Review** di `Universe-Foley-V210A`, 1920×1080, 30 fps. A memakai gambar asli tanpa audio. B mulai pada frame 417 (13,9 s) dan mengulang gambar dengan stem stereo. Dengarkan kucing di gang, pintu dan langkah masuk rumah, botol berpindah tangan di minimarket, lalu kursi kayu malam hari. Demo tidak berisi VO.

## Hasil audit dan pilihan produksi

- [Kursi](../../../scripts/kursi_foley.py) dan [Paket](../../../scripts/paket_foley.py) sudah punya timing khusus episode. Pertahankan hasil lama. [Sound S4](../../../src/episodes/s4-ep02-catatan-tambahan/Sound.tsx) memasang audio per cue memakai Sequence. Cek trek aktif sebelum menambah suara agar kontak yang sama tidak berbunyi dua kali.
- Untuk adegan baru, [mixer Node](../../../scripts/foley.mjs) membaca PCM lokal dan membuat satu WAV stereo 24 kHz per adegan atau rangkaian shot. Remotion hanya memasang stem di awal rentang. Tanpa unduhan, pemrosesan DSP per frame, perubahan Turbo atau ketergantungan Python saat render.
- [Demo lengkap](../../../scripts/check_foley.mjs) memakai [potongan](../../../src/shared/audio/foleyCuts.ts) dari LivingKampung dan Interiors. [FoleyStudy](../../../src/shared/audio/FoleyStudy.tsx) memperlihatkan cara memasang stem dengan Audio dari @remotion/media dan staticFile. Simpan stem episode di public/episodes/<slug>/sfx dengan nama baru. VO, tawa, subtitle dan lip-sync tetap di jalur masing-masing.

## Bank rekaman

[Manifest provenance](../../../public/shared/foley/sources.json) memuat judul asli, kreator, tautan Freesound, URL HQ Vorbis dan SHA-256 sumber untuk 25 rekaman. Lisensi setiap halaman diperiksa pada 2 Januari 2027. Seluruh sumber menggunakan [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), termasuk izin adaptasi dan pemakaian komersial. Tidak ada musik atau kloning suara. Pertahankan manifest saat menyalin bank. Rekaman berasal dari berbagai negara. Gunakan kerumunan hanya sebagai gumam jauh tanpa dialog yang dikenali.

| Bunyi | ID dan jumlah variasi | Arahan |
|---|---|---|
| Langkah | asphalt, paving, tile masing-masing 6 | Pilih dari permukaan yang diinjak. Paving memakai rekaman pavement, tile sepatu karet di ubin. |
| Tubuh | cloth 3, sit 1, wood 1 | Gesekan saat mulai membungkuk, beban saat menyentuh jok atau kursi kayu. |
| Rumah | door 1, close 1, chair 2, sweep 3, glass 2 | Buka dan tutup berasal dari sumber door. Bedakan geser kursi dan duduk. Gelas direkam di atas granit. |
| Barang dan jual beli | box 2, bag 2, bottle 2, coins 1, cash 2 | Ketukan kardus, plastik, pegangan botol, koin jatuh dan kertas sebagai pengganti uang. Jangan tambahkan koin saat hanya ada serah barang. |
| Aksen lingkungan | rooster 2, cat 1 | Tempatkan sesekali sesuai aksi. Ayam dan birds dari Bali. |
| Latar 12 detik | birds, night, traffic, wind, room, kitchen, crowd, cooler | Jangkrik malam, kendaraan jauh, angin dedaunan, interior, gumam low-pass dan dengung kulkas. |

52 WAV mono PCM16 dan satu aset stereo study.wav untuk demo siap putar. [Preparasi](../../../scripts/prepare_foley.py) mencatat detik potong, high-pass, downmix, resampling, perataan level dan fade. Untuk membangun ulang, sediakan OGG HQ tiap entri sebagai `<key>.ogg` di direktori lokal, gunakan Python dengan numpy, scipy, soundfile lalu jalankan `python scripts/prepare_foley.py <direktori>`. Skrip menolak hash berbeda. Jika CDN berubah, periksa hak dan audit ulang sumber sebelum memperbarui hash. Jangan commit unduhan mentah.

## Contoh pemakaian

Jalankan sebagai modul Node dari root repo. Untuk memakai track TypeScript dengan import relatif tanpa ekstensi, ikuti registerHooks di skrip demo (Node 24). Contoh ini mengembalikan buffer siap ditulis ke file baru.

```js
import { ambience, landings, mix } from "./scripts/foley.mjs";

export function gang(track, speakerTurns) {
  const steps = landings(track, 1, 110);
  return mix({
    fps: 30, frames: 150,
    dialogue: speakerTurns.map(t => [t.startFrame, t.endFrame]),
    cues: [
      ...ambience("morning", 0, 92, -2),
      ...steps.map(frame => ({
        frame, sound: "paving", db: -10,
        pan: -.5 + frame / 130, distance: 3 - frame / 60,
      })),
      { frame: 114, sound: "cloth", db: -16, pan: .2 },
      { frame: 126, sound: "door", db: -9, pan: .25, panTo: .45 },
    ],
  });
}
```

- `mix` mengembalikan `{wav, peak, scale}`. Peak adalah amplitudo linear sebelum koreksi. Bila melebihi 0,8, seluruh stem diturunkan dengan faktor scale. Ini hanya melindungi stem. Periksa lagi gabungan VO dan hasil AAC.
- Semua cue dan dialog pakai frame lokal pada jam yang sama. End eksklusif. Di P1 speakerTurns sudah memuat voDelayFrames. Untuk menyambung beberapa scene tambahkan offset scene sekali saja. Duck otomatis mulai 80 ms sebelum suara, turun 10 dB untuk latar dan 5 dB untuk aksi, pulih dalam 240 ms. Tanpa daftar dialog tidak ada ducking.
- `landings(track, awal, akhir)` membaca feet.step pada frame sebelumnya sampai akhir inklusif. Hanya gunakan untuk gerak yang benar-benar menapak. Untuk potongan shot, hitung frame stem dengan mengurangi awal potongan lalu menambah posisi cut. Gunakan marker grip, pelepasan atau beban untuk properti. Mixer tidak mendeteksi collision sendiri.
- Urutkan cue secara kronologis. Variasi bergilir per ID atau pilih `variant` mulai 0. Pan −1 kiri hingga +1 kanan, relatif terhadap kamera. Jarak 1 untuk dekat, 2 sekitar −6 dB dengan sedikit redaman frekuensi tinggi. Gunakan panTo dan distanceTo untuk sumber bergerak. Sesuaikan arah pada reverse shot.
- `ambience(place, frame, end, trimDb)` mendukung morning, night, home, warung dan mart. Latar memakai fade dan crossfade equal-power 500 ms saat mengulang. Pilih rentang seperlunya, biarkan bagian hening. Pertahankan satu latar melintasi cut bila lokasinya sama. Untuk durasi panjang, hindari membiarkan motif burung yang sama berulang. Warung dan minimarket memakai kombinasi rekaman, bukan rekaman utuh lokasi itu.

## QA

- Node 24, `node scripts/check_foley.mjs` lulus. Tambah `--build` hanya untuk memperbarui aset demo setelah edit cue. Uji membandingkan WAV byte demi byte, semua variasi, hentakan langkah dalam satu frame, delapan kontak rumah (55–125 tiap 10 frame), tiga kontak kasir (71, 80, 89 lokal transfer), pintu 16, duduk 54, pan, duck, ruang hening, headroom dan lima preset 26 detik melintasi dua sambungan loop. Cek selisih sampel di batas terhadap kemiringan asli agar kicau tidak dianggap klik.
- `npm run render:turbo -- src/index.ts Universe-Foley-V210A out/Foley-V210A.mp4` lulus Vulkan Headless Shell concurrency 4. Gunakan nama output baru untuk pengulangan. H.264 834 frame, 27,800 s. AAC stereo 48 kHz 27,819 s. Padding akhir 19 ms. Enam pasang frame visual diperiksa. A senyap. Korelasi silang B hasil decode 24 kHz terhadap stem pada empat shot memberi lag 0 sampel, korelasi minimal 0,983.
- FFmpeg ebur128 pada B mengukur −24,4 LUFS-I dan −2,9 dBTP tanpa clipping. Ini level demo efek. Simulasi HP mono 250 Hz–8 kHz sekitar −27,9 LUFS-I. Uji terpisah di memori dengan VO lokal P1 s1_sudah_dekat, latar morning dan langkah paving memberi margin RMS suara terhadap efek +18,6 dan +28,1 dB pada dua giliran Raka dalam simulasi. Peak gabungan sekitar −4,75 dBTP. VO tidak ditulis ulang. Belum ada uji dengar di speaker HP fisik. Dengarkan di perangkat target sebelum menyetujui mix episode.
- `npm run lint` (ESLint dan tsc) dan pemeriksaan interiors, living, population, motion, p1_premium lulus. Tidak ada migrasi episode.
