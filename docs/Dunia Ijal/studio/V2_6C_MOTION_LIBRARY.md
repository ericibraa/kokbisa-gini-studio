# V2.6C · Motion Library

[Buka Universe-Motion-V26C di Studio](http://localhost:3000/Universe-Motion-V26C) atau [MP4 QA lokal](../../../out/gait-nFl03v/Motion.mp4). Tiga latihan tanpa audio di Kampung V2.6B. Durasi 16,2 detik, 1920 × 1080, 30 fps. Tidak ada migrasi episode.

| Frame | Periksa |
|---|---|
| 0–131 | Sari dan Mira saling menyapa, berpapasan dan berhenti. Sari berbelok di tempat. Saat melintas, Mira sebentar menutupi Sari dari kamera. |
| 132–283 | Ijal dan Lole bergantian menurunkan pinggul, merespons dan bangkit dari bangku rendah di sisi lapangan. |
| 284–485 | Dimas meraih tumbler di meja pos ronda, mengangkat dan membawanya tiga langkah. Raka menggenggam sebelum Dimas melepas. Kedua tangan menutup penuh pada f424–428. |

## Kontrak untuk adegan baru

Impor [motion.ts](../../../src/shared/three/motion.ts) dari kode adegan. [motionStudy.ts](../../../src/shared/three/motionStudy.ts) berisi koordinat dan timing khusus preview. [MotionPreview.tsx](../../../src/shared/three/MotionPreview.tsx) menunjukkan pemasangan ke enam rig. Pisahkan ketiganya saat menulis adegan lain.

Gunakan satu ruang pentas. Y=0 lantai, +Z depan, yaw dalam radian. Buat track di luar komponen atau lewat useMemo, lalu sampel dengan frame lokal. Semua waktu cue dalam frame absolut sejak awal track. Posisi kaki dan tangan dihitung ulang saat seek. Gunakan satu transform induk yang sama untuk memindahkan pemeran, furnitur dan prop ke lot lain.

```tsx
import { motionTrack, reaction, gesture } from "./motion";

const visit = motionTrack({
  start: [0, 0, 0],
  scale: 1,
  seat: "stool",
  cues: [
    { kind: "walk", x: 0, z: 1.2, steps: 6, end: 66 },
    { kind: "stop", end: 78 },
    { kind: "turn", yaw: 1.2, end: 122 },
    { kind: "sit", end: 161 },
    { kind: "stop", end: 224 },
    { kind: "stand", end: 267 },
  ],
});

const p = visit(f);
const reply = reaction(f, 151, -1);
const wave = gesture(f, 160);
```

- `walk` mempertahankan yaw sebelumnya jika arah tidak diberikan. Tentukan yaw sesuai arah jalan. `turn` memilih lintasan sudut terpendek. `stop` mempertahankan posisi dan status duduk. Gerak saat duduk memerlukan `stand` lebih dahulu.
- `planSteps` dan `footLock` V2.5G/SW03 mengendalikan kedua sepatu. Track mengaktifkan pivot agar perubahan yaw di tempat mengangkat kaki bergantian. Pemanggil lama tetap memakai default lama. Langkah awal dan akhir ruas mandiri dipendekkan mengikuti SW03. Mulai dengan 9–13 frame per langkah dan jarak 0,22–0,30 satuan lokal. Sisakan ruang di belakang pinggul ketika menempatkan kursi.
- `stool` memakai stance V2.5F dengan dudukan Y 0,17 dan Z −0,29. `low` memakai koreksi celana Sari/Mira V2.6A. `dining` memakai koreksi kursi P1. Skala kursi mengikuti skala aktor. Pasang bangku pada pose akhir pendekatan, misalnya `<Stool actor={visit(122)} />`. Jangan ikat bangku ke posisi aktor berjalan.
- Untuk empat karakter pria, gunakan prop canon dari `productionCast("premium")` dan sebarkan `{...p.rig}` setelahnya. Pilih pose idle. Adapter sudah memasang root, kaki, scale, sitProgress, pitch, fase dan kecepatan. Hindari menambah offset langkah kedua. Ijal dan Lole dapat memakai `acting={p.torso}` untuk rotasi bahu dan perpindahan berat.
- Untuk Sari dan Mira, gunakan `<group position={p.position} rotation={p.rotation} scale={p.scale}><Actor {...p.clay} headYaw={reply.headYaw} gaze={reply.gaze} smile={reply.smile} leftArmOverride={wave} /></group>`. Pilih seat low untuk duduk. Rig ini sudah melakukan rotasi balik tubuh dari stride.
- `reaction` mendahulukan mata sebelum kepala dan senyum. Arah −1 atau +1 relatif ke wajah. `gesture` memakai greetingArm V2.1. Sesuaikan tangan bebas, headPitch, gaze dan ekspresi melalui adapter masing-masing. Jangan menimpa tangan yang memegang prop.

## Kontak dan serah terima

```tsx
import { carry, handoff } from "./motion";
import { Palm, Tumbler } from "./MotionProps";

const left = carry(giverTrack(f), -1);
const right = carry(receiverTrack(f), 1);
const pass = handoff(f, left, right, {
  pickup: { at: [0.141, 0.833, -0.246], timing: [4, 31, 41, 60] },
  meet: [0, 0.974, 0.197],
  timing: [93, 119, 130, 140, 144, 153, 170, 195],
});
```

Angka di atas mengikuti penempatan contoh transfer dalam motionStudy. Sesuaikan mark dan pitch kedua pemeran bersama. `carry` menghasilkan posisi istirahat dan genggam relatif ke root yang sudah diskalakan. `reach(actor, point, contact, grip, span)` mengubah pusat prop menjadi target pergelangan lokal. Gunakan span 0 bila point adalah pergelangan itu sendiri. `pickup` dapat dipakai sendiri dengan empat waktu berurutan untuk mulai meraih, menyentuh, menutup genggaman dan selesai mengangkat.

Delapan waktu handoff menandai awal dan akhir menyodorkan, sentuhan dan genggaman penerima, awal dan akhir pelepasan, tangan pemberi menjauh, lalu prop tiba di posisi bawa penerima. Hilangkan pickup jika prop sudah dipegang. Satu pusat prop mengendalikan dua tangan selama overlap.

- Pasang `<Tumbler cup={pass.point} />` sekali. Pasang `<Palm actor={pass.giver} skin={giverSkin} />` dan padanannya untuk penerima. Gunakan `pass.giver.target` pada leftWrist Dimas serta `pass.receiver.target` pada rightWrist Raka. Teruskan pitch yang sama ke torso dan solver.
- Tangan contoh dikalibrasi untuk tumbler tegak dan genggaman dari ±X dengan jarak 0,122. Kontrol kontak dapat dipakai terpisah. Untuk properti dengan gagang, orientasi berbeda atau rig lain, kalibrasi attachment, titik bahu, telapak dan penyembunyian tangan bawaan. API tidak memperpanjang lengan atau menjamin semua target terjangkau.

## Revisi langkah dan pivot

[Buka Universe-Gait-V26C](http://localhost:3000/Universe-Gait-V26C) atau [MP4 enam rig](../../../out/gait-nFl03v/Gait.mp4). Baris atas Sari, Mira dan Ijal. Baris bawah Lole, Raka dan Dimas. Semua memakai lintasan lokal dan tempo sama. Bandingkan jalan samping f8–85 (1,56 satuan), berhenti, putar 135° f96–160, lalu jalan tiga perempat f168–248 (1,84 satuan). Kamera kampung dan durasi cue lama tetap.

Pada 6c9c435, tulang kering vertikal mengikuti target pergelangan. Ketika kaki tertinggal, lutut ikut mundur. Di track Sari lama f0–131 rotasi relatif mencapai −45,7° dan jarak panggul ke lutut bertambah hingga 41,4%. Itu ukuran antarsendi, bukan regangan kain. P1 Premium dan Kampung V2.6B juga memakai solver vertikal. Keduanya tetap memakai jalur lama. Sebagai pembanding, offset Z maksimum pergelangan terhadap panggul pada Raka P1 f0–289 sebesar 0,343 dan Sari V2.6B f0–900 sebesar 0,338. Pada Sari V2.6C turun dari 0,256 ke 0,154.

Untuk motionTrack, panggul bergeser ke kaki penumpu dan turun mengikuti jangkauan kedua kaki. IK mempertahankan panjang 0,25 dan 0,19, membagi rotasi pivot antara panggul dan pergelangan, serta meratakan sol saat menapak. Root melambat saat berhenti. Kaki yang berayun terangkat sesuai jarak, lengan mengimbangi langkah dan siku menyerap sebagian gerakan saat membawa tumbler. Tidak perlu prop baru. Sisakan satu langkah untuk merapatkan kaki. Jika langkah manual terlalu jauh, tambah steps dan sesuaikan durasi.

### QA revisi

- Inspeksi urutan 254 frame, pembesaran kontak dan pivot serta sampel kampung sebelum/sesudah. Tidak terlihat lutut terbalik, selip atau puntiran mencolok. Seek ulang f30 identik di masing-masing mode Studio Full dan Fast.
- `node scripts/check_motion.mjs` menghitung ulang posisi sol dari sendi. Drift maksimum 2,50 × 10⁻¹⁶, galat tinggi sol 1,81 × 10⁻¹⁶. Fleksi maksimum 54,9°, yaw relatif kaki 14,8°, penurunan panggul 0,0303. Perpindahan maksimum tumbler 0,0215 dan pergelangan tangan 0,0302 per frame.
- Tiap GLB diuji pada 254 pose. Vertex celana di bawah Y 0,32 saat bind tetap di sisi masing-masing dengan jarak minimum 0,016 dari bidang tengah. Uji ini tidak mencakup semua kemungkinan tabrakan kain atau medan miring.
- Turbo Vulkan Headless Shell c4 dari bundle siap pakai. Gait 16,57 detik dan Motion 31,77 detik. Keduanya terdekode lengkap, H.264 1920 × 1080 30 fps, 254 dan 486 frame.
- Lint, tsc dan delapan pemeriksaan di bawah lulus. Registry hanya menambah Gait. Sepuluh komposisi lama diuji terhadap 6c9c435 pada frame di bawah dengan P1 Premium f66 dan f105 menggantikan f826. PNG identik per byte.

## QA awal sebelum revisi (6c9c435)

Jalankan `node scripts/check_motion.mjs` di Node 24. Uji menyapu keenam track dan satu track gabungan berskala 1,17. Selisih maksimum sol, pergeseran tumpuan dan hasil FK kedua pergelangan di bawah 10⁻¹⁵ satuan, termasuk ekstrem napas. Sisa ruang minimum 0,1649 antartubuh dan 0,0365 terhadap meja berdasarkan pendekatan radius. Perpindahan terbesar tumbler 0,0168 dan pergelangan 0,0302 satuan per frame. Pemeriksaan geometri ini dilengkapi inspeksi visual sampel. Belum ada deteksi tabrakan otomatis untuk semua vertex pakaian dan jari.

- Studio Full Quality dan Fast Preview menghasilkan tangkapan f425 identik saat seek ulang di masing-masing mode. Pada f425 pusat tumbler di [16.163, 0.974, 15.86]. Pergelangan berada di Z 15,982 dan 15,738 dengan X dan Y sama. Tidak tampak clipping mencolok pada sampel.
- Chrome lokal, viewport 1500 × 875, playback sekitar 5,1 detik mulai f294. Perubahan nomor frame timeline yang teramati melalui requestAnimationFrame setara 28,40 FPS Full dan 29,38 FPS Fast. Ini sampel segmen prop, bukan jaminan FPS seluruh set.
- Turbo Vulkan Headless Shell c4 dari bundle siap pakai memerlukan 33,17 detik, puncak VRAM perangkat 1.900 MiB dengan polling 200 ms. Lint berjalan bersamaan. Seluruh 486 frame H.264 berhasil didekode.
- Lint, TypeScript, check_motion, check_commons, check_cast_blocking, check_sari_blocking, check_sw03_blocking, check_ijal_blocking, check_p1_premium dan check_clay_speech lulus. Registry bertambah satu ID. Sepuluh PNG Vulkan identik per byte terhadap 8f7deaf pada Kampung f335, Sari f252, Connected Neighborhood f154, Life C f122, Visual Polish f86, Cast f315, SW03 f34, P1 Premium f826, P1 lama f1375 dan S4 EP1 f1160.
