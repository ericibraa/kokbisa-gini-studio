# Katalog produksi Dunia Ijal · V2.9D

**Mulai dari aksi yang perlu terbaca.** Cari satu contoh terdekat di tabel, lihat frame penentunya di Studio, lalu pilih bagian yang bisa dipakai ulang. Kamera, waktu reaksi, blocking dan urutan informasi mengikuti cerita baru.

Audit sampai `bed1963` (V2.9C). [Indeks berkas, ekspor dan bunyi](V2_9D_ASSET_INDEX.md) menautkan kode. [Playbook](PRODUCTION_PLAYBOOK.md) mengatur alur produksi. [Root.tsx](../../../src/Root.tsx) menentukan ID, ukuran, fps dan durasi aktual. Di bawah ini, jalur pendek seperti `motion.ts` relatif terhadap [src/shared/three](../../../src/shared/three). Contoh TSX mengasumsikan berkas adegan di `src/episodes/<slug>/` dan frame lokal `f` pada 30 fps.

## Pilih per scene

| Yang perlu terlihat atau terdengar | Mulai di sini | Periksa sebelum dipakai |
|---|---|---|
| Tokoh baru datang dari gang | `Universe-Living-Kampung-V29A` f58, 164, 350 dan 540 | Arah jalan, sisi trotoar, langkah terakhir hingga ambang |
| Pintu, makan, istirahat | `Universe-Interiors-V29B` f16–59, 201, 278–385, 660–743 | Engsel, sisi tubuh, posisi meja, pijakan dan cahaya |
| Warga menyapa atau bekerja | `Universe-Population-V29C` f52, 131, 257, 291 dan 337 | Siluet, kepadatan, ruang sapu atau paket, wajah pemeran utama |
| Uang, minuman dan kasir | `Universe-Neighborhood-Life-B` f194 dan 314, `Universe-Population-V29C` f530–534 | Warung memakai baki dan uang, mart memakai satu botol yang berpindah tangan |
| Dua orang papasan, duduk, serah terima | `Universe-Motion-V26C` f0–131, 132–283, 424–428 | Arah lutut, sepatu saat pivot, siapa menahan beban benda |
| Ekspresi dan timing percakapan | `Shared-Cast-V25F`, `Shared-Sari-V26A`, `DuniaIjal-MulaiDariNol-P1-Premium-QA` | Lihat mulut dan reaksi tanpa suara dahulu, lalu cocokkan take, tawa dan highlight |
| Kantor, halte atau ruko | `Universe-Meeting-Preview`, `Universe-Location-Review`, `Universe-Street-Preview` | Pilih set terpisah atau lokasi tersambung sesuai geografi cerita |

### Checklist satu adegan

- [ ] **Tujuan.** Apa yang harus penonton pahami atau rasakan setelah cut? Pilih satu perhatian utama, misalnya ibu jari berhenti di atas tombol kirim.
- [ ] **Orang.** Pilih pemeran, versi rig, skala, kostum, tangan dominan, ekspresi dan reaksi pendengar. Bedakan karakter canon, figuran dan peran sementara.
- [ ] **Ruang.** Catat set, origin, tinggi lantai, yaw, arah layar, pintu, cahaya dan jalur keluar. Pastikan keadaan awal cocok dengan akhir adegan sebelumnya.
- [ ] **Aksi.** Pilih track, titik tumpu, jarak bebas, pemilik prop dan frame sentuh, genggam, lepas. Tentukan warga, hewan atau kendaraan yang memengaruhi aksi.
- [ ] **Gambar.** Pilih sudut, gerak kamera, fokus, profil dan ruang caption. Periksa reverse, objek di depan wajah dan keterbacaan pada ukuran tayang.
- [ ] **Suara.** Catat slug sumber, take, speaker, delay, jeda, tawa, ambience, cue SFX dan ruang hening. Verifikasi media lokal dan hak pakai.
- [ ] **Bukti.** Simpan ID Studio, frame pembanding, hasil seek, risiko dan alasan bila perlu aset baru. Tandai hal yang baru direncanakan.

Contoh catatan singkat untuk serah terima antar-model

> Mart · Raka ragu menerima teh · Market lokal, Ratih di kanan · StaffedSale f140–144 kedua grip tertutup · tatapan pindah dari label ke kasir · sisakan ruang teks di atas meja · cek bunyi tutup botol hanya jika memang bergerak · keluar dengan botol di tangan kanan Raka.

## Pemeran dan sumber bentuk

[productionCast.ts](../../../src/shared/three/productionCast.ts) memberi empat preset. Gunakan `productionCast("premium")` sekali per adegan baru, lalu spread sebelum override per aktor. Tanpa argumen, fungsi memilih legacy S3. Jangan menyebar preset pria ke Sari atau Mira. [Referensi visual S3](../../../branding/cast-s3) memuat lineup dan enam potret. Untuk detail Premium gunakan preview yang lebih baru.

| Pemeran | Komponen dan kontrol | Referensi dan batas |
|---|---|---|
| Ijal | `IjalCharacter3D.tsx` → `IjalCharacter3D`, `cast.ijal`, hoodie fitted, `headStudy="twoBlock"` | `Shared-Ijal-TwoBlock-V25B2`. `feeling` lengkap memakai smile, surprise, doubt, laugh. Jaga jambul, kacamata amber dan siluet. |
| Lole | `OfficeCharacters3D.tsx` → `LoleCharacter3D`, `cast.lole`, rambut classic dan mata alert | `Shared-Lole-Canon-V25D`. Simpan pilihan B dan B+ untuk pembanding. |
| Raka | Modul yang sama → `RakaCharacter3D`, `cast.raka`, `casual` di luar kantor, `rightWrist` untuk transfer | `Shared-Raka-Premium-V25D`. Saat mengambil alih telapak, cek tangan pengganti. |
| Mas Dimas | Modul yang sama → `MasDimasCharacter3D`, `cast.dimas`, `holdingTumbler` atau `leftWrist` | `Shared-Dimas-Premium-V25E`. Peran kasir pada demo B hanya uji rig. |
| Sari dan Mira | `SariCharacter3D.tsx` dan `MiraCharacter3D.tsx` → fungsi senama. `FemaleClayRig.tsx` memakai `FemaleActing`, `clayEyes.ts` dan `claySpeech.ts` | Sari berikat belakang, tahi lalat kiri, cardigan teal. Mira bob, kacamata dan blus koral. Atur transform pada parent, lalu smile, annoyed, sad, gaze, gesture, mouthOpen. [Catatan rig](V2_6A_FEMALE_CAST.md). |
| Kantor dan pemeran khusus | `OfficeCharacters3D.tsx` juga mengekspor `BuSintaCharacter3D`, `PakHendraCharacter3D`, `OfficeExtraCharacter3D`, `DirekturBackCharacter3D` | Gunakan kontrak masing-masing. Direktur untuk tampak belakang. Untuk gudang lihat [CastSamaran.tsx](../../../src/episodes/sw03-admin-gudang/CastSamaran.tsx). |

Delapan GLB terlacak di [public/shared](../../../public/shared). Ijal memakai `ijal/premium-v2.glb`, studi sebelumnya `ijal/organic-v1.glb`. Pakaian lain ada di `lole/flannel-v1.glb`, `raka/shirt-v1.glb`, `dimas/overshirt-v1.glb`, `female/cardigan-v1.glb` dan `female/blouse-v1.glb`. Rambut Sari dan Mira berbagi `female/locks-v1.glb` dengan mesh bernama sesuai karakter. Pakai wrapper rig agar material, skinning dan ekspresi ikut terpasang. Untuk authoring, telusuri `scripts/author_ijal_organic.py`, `scripts/author_female_hair.py` dan `scripts/export_ijal_glb.py`. Periksa nama mesh dan bind pose sebelum mengganti aset. Blender dipakai saat pembuatan aset.

## Gerak dan kontak

[Motion Library](V2_6C_MOTION_LIBRARY.md) memisahkan gerak dari kamera. Buat track sekali, sampel ulang berdasarkan frame. Waktu `end` setiap cue dihitung dari awal track. +Y ke atas, +Z ke depan, yaw dalam radian. Contoh satu lintasan untuk dua alternatif rig. Render salah satu sesuai pemeran.

```tsx
import { motionTrack } from "../../shared/three/motion";
import { productionCast } from "../../shared/three/productionCast";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { SariCharacter3D } from "../../shared/three/SariCharacter3D";

const cast = productionCast("premium");
const datang = motionTrack({
  start: [0, 0, 0],
  cues: [{ kind: "walk", x: 0, z: 1.2, steps: 6, end: 66 },
         { kind: "stop", end: 90 }],
});
export function Tamu({ f, sari }: { f: number, sari: boolean }) {
  const p = datang(f);
  if (sari) return <group position={p.position} rotation={p.rotation} scale={p.scale}>
    <SariCharacter3D {...p.clay} smile={0.3} />
  </group>;
  return <IjalCharacter3D {...cast.ijal} {...p.rig} acting={p.torso}
    outfit="casual" pose="idle" />;
}
```

- `motion.ts` mendukung walk, stop, turn, sit dan stand. Pilih seat stool, low atau dining sesuai dudukan. Pertahankan motionFeet dan offset root. Jika memakai kontrol lama, periksa interaksi sitProgress, plantFeet dan levelStride pada f pertama, terakhir serta saat melangkah. Lihat [GaitPreview](../../../src/shared/three/GaitPreview.tsx), `gait.ts`, `ijalBlocking.ts`, `sariBlocking.ts` dan `universe/blocking.ts` untuk penyelesaian lutut dan footLock. Jangan menambahkan pergeseran root kedua.
- `carry(p, 1)` memberi tangan sisi positif, `carry(p, -1)` sisi negatif. `reach`, `pickup` dan `handoff` di `motion.ts` menghitung target. `pickup` memakai empat waktu berurutan, `handoff` delapan. Lihat `motionStudy.ts` → `transfer` dan `MotionPreview.tsx` untuk urutan aktual dan pemakaian `MotionProps.tsx` → Palm, Stool, Tumbler. `ijalBlocking.reach` adalah solver siku dengan parameter berbeda.
- Pertahankan satu titik dunia untuk benda. Pakai `point` untuk prop, `target` lokal untuk pergelangan, `wrist` dunia untuk telapak. Uji posisi ketika napas dan torso ikut bergerak. Pindahkan furnitur, prop dan pemeran dalam satu parent saat mengganti lokasi. `gesture`, `reaction` dan `universe/acting.ts` → `beat` memberi aksen, bukan sinkronisasi suara otomatis.

## Kampung, warga dan hewan

Gunakan [Neighborhood.tsx](../../../src/shared/three/sets/lane/Neighborhood.tsx) beserta lampu dan ClayLibrary miliknya. `sets/lane/map.ts` memuat lots, marks dan anchor. Gerbang Ijal di Z 1,83. Teras tetangga di X 6,125. Gang Z 2,40–6 dan warung X 10. Seberangi selokan lewat pelat. `commonsMap.ts` memberi lokasi Mart Melati, pos ronda dan lapangan. `areas={["home","terrace","living"]}` menambah badminton dan Gang Kenanga ke jalur V2.6B. Pilih commons untuk lapangan versi sebelumnya. `Frontage.tsx` dan `Frontages.tsx` adalah dua modul berbeda.

```tsx
import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import { ClayAnimal } from "../../shared/three/sets/lane/ClayAnimal";
import { tabby } from "../../shared/three/sets/lane/livingMap";
import { Population } from "../../shared/three/population/Extra";
import { resident } from "../../shared/three/population/schedule";

const areas = ["home", "terrace", "living"] as const;
const warga = [resident("nini", "gang", [-1.31, 2.91, 0.34],
  { task: "sweep", look: [56, 0.69], level: "sepi" })];
export function Gang({ f }: { f: number }) {
  return <Neighborhood areas={areas} quality="pagi" profile="production">
    <Population site="gang" frame={f} density="sepi" cues={warga} />
    <ClayAnimal species="cat" route={tabby} frame={f} />
  </Neighborhood>;
}
```

| Kebutuhan | Pilihan | Batas |
|---|---|---|
| Bergerak dua arah | `sets/lane/livingMap.ts` → `neighborhoodWalk("gate", "porch")`, baca frames dan pose(f). Urutan gate, warung, corner, mart, court, turn, arch, porch. | Rute berakhir di jalur pejalan kaki. Tambah segmen ke ambang dan sesuaikan elevasi. |
| Kucing atau ayam | `ClayAnimal` dengan cat/tabby atau hen/bantam. `animalPose` memberi posisi dan jejak. AnimalRoute berisi from, yaw, distance, depart, arrive, cycles dan forage. | Ruas lurus, idle, jalan, mengendus atau mematuk. Skala memengaruhi panjang langkah. Periksa lantai dan jarak pakan. [V2.9A](V2_9A_LIVING_KAMPUNG.md). |
| Figuran | `population/schedule.ts` → catalog, resident, morning. Ina dan Bayu anak, Nini dan Joko lansia, Lina pejalan, Damar satpam, Ari kurir, Yuni pedagang, Ratih kasir. | `site` gang/warung memakai dunia, mart lokal toko. Rentang [start, end), look dan wave relatif ke start. Pilih idle, sweep, seat, parcel, sell. [V2.9C](V2_9C_POPULATION.md). |
| Sepi atau horor | `Population` menerima off, sepi, normal, ramai. Cek juga `StreetLife`, `ResidentActivity`, `Bicycle`, hewan, aktor episode, StaffedSale dan suara sekitar. | off berlaku pada Population saja. Demo C mematikan transaksi terpisah. StreetLife sepi masih punya Ijal dan sepeda. Hindari dua versi pemilik atau pembeli. |
| Warga lama dan kendaraan | `sets/lane/Residents.tsx`, `Gardener.tsx`, `StreetLife.tsx`, `mobility.ts` → routePose, ridePose. `Bicycle` menerima cue seperti morningRide dari livingMap. | StreetLife memakai Ijal S3. Gunakan overrides jika Premium sudah hadir. Periksa roda, rem, setang dan jalur papasan. |

## Interior dan perdagangan

Pilih [set interior](../../../src/shared/three/sets/interiors/Rooms.tsx) sebagai panggung lokal. Letakkan RoomLight di luar ClayLibrary seperti contoh. Home dan Market tidak otomatis menggantikan bangunan padat di Neighborhood. Untuk menyambung shot, potong pada aksi yang sama atau singkirkan cangkang yang bertumpuk sebelum menggabungkan set.

| Lokasi | Koordinat dan API | Interaksi dan batas |
|---|---|---|
| Rumah Ijal | `sets/interiors/blocking.ts` → homeOrigin [0, 0.30, -1.59] pada daun pintu. `marks.door` di Z −1,50 adalah titik luar. Ruang tamu ke Z −3,40, kamar X −0,80 dan dapur X +0,80 pada portal. | `Home open={0..1}` menggerakkan pintu. Gunakan `push` bersama `enter`, `throughRoom(-1)` untuk kamar, `throughRoom(1)` untuk dapur. Samakan night pada Home dan RoomLight. Pilih cut roof untuk denah, front, partition atau divider untuk kamera yang terhalang. Jendela memakai panel cahaya. |
| Perabot ruang dan meja | `sets/interiors/Furnishings.tsx` → Lounge, Bedroom, Kitchen, Table, Woven. `Interactions.tsx` → `Meal`. | Home sudah mengisi ruang. Untuk suapan gunakan `<Meal f={f} />` dengan f lokal 0–107. Skewer dan IK disetel untuk Ijal di titik dining. Lihat `evening` dan Stool di `universe/Interiors.tsx`. |
| Mart Melati | `marketLot` dari commonsLots.market [10, 0, 15.94], yaw π/2. `Market` dengan open menggeser pintu. `checkout` lokal [0.87, 0, -2.02]. | `shopEntry` untuk masuk. `front={false}` sesudah cut kasir. `StaffedSale` memakai Ratih dan Raka, `Sale` tanpa clerk memakai Dimas. Saat waiting, tahan f=0. Setelah pelanggan siap, jalankan f 0–199. |
| Warung Pagi | `Neighborhood openShop` dengan area corner. `sets/lane/ServiceBay.tsx` → Tea, Banknote. `trade.ts` → morningSale, salePose, counterTop 0,816. | `<WarungActivity scene={morningSale} />` dari `Warung.tsx` mengatur penjual dan Ijal. Gunakan arrange atau greet untuk penjual saja. Yuni dengan sell memberi pose latar. Untuk uang dan minuman gunakan alur transaksi, hindari menduplikasi penjual. |
| Teras dan kopi | [Terrace finale S4](../../../src/episodes/s4-ep05-tutup-buku/Terrace.tsx), [Props P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Props.tsx), [Cast P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Cast.tsx). | `Patio`, coffee, handset dan Phone mengikuti waktu episode. Meja P1 di X 2, Z 0,956, permukaan Y 0,71. Gunakan jam actionFrame untuk aksi terkait. Pertahankan ketiga kursi, level minuman dan pemilik HP lintas cut. |

Contoh kasir. Komponen ini dipasang di dalam canvas dengan kamera sendiri dari adegan. `StaffedSale` sudah meletakkan aktor dan botol di checkout.

```tsx
import { RoomLight, Market } from "../../shared/three/sets/interiors/Rooms";
import { ClayLibrary } from "../../shared/three/sets/locations/Clay";
import { StaffedSale } from "../../shared/three/population/StaffedSale";

export function Kasir({ f }: { f: number }) {
  return <>
    <RoomLight shop />
    <ClayLibrary>
      <Market front={false}><StaffedSale frame={f} /></Market>
    </ClayLibrary>
  </>;
}
```

## Set lain dan properti

| Cari | Berkas dan ekspor | Hal yang mudah terlewat |
|---|---|---|
| Ruko, halte, halaman | `sets/locations/LocationSet.tsx` → LocationSet dengan location halte, ruko atau rumah. Bakery, TransitShelter, Courtyard dari berkas senama. | Set mandiri menyertakan backdrop, fog, lampu dan ClayLibrary. Ruko adalah bakery. `sets/lane/Commons.tsx` juga punya Courtyard, untuk kavling berbeda. |
| Kota, motor dan parkir | `sets/NeighborhoodStreetSet3D.tsx`, `sets/neighborhood.ts` → streetLayouts, streetAnchors. `sets/OfficeExteriorStreetSet3D.tsx` → OfficeExteriorStreetSet, ClayMotorScooter3D. `sets/ParkingLotSet3D.tsx` → ParkingLotSet. | Pilih residential atau shopfront. Samakan arah kendaraan dan batas trotoar. Helm di ClayCharacterPrimitives, cek computeHelmetPutOnArms dan computeHelmetPutOnTransform bersama. |
| Kantor, rapat, kamar lama | `sets/OfficeDeskSet3D.tsx` → OfficeDeskSet, DesktopMonitor3D. `sets/MeetingRoomSet3D.tsx` → MeetingRoomSet, OfficeRollingChair3D, ClayLaptop3D, ClayBotanicalPlant3D. `sets/BedroomSet3D.tsx` → BedroomSet3D. | Kalibrasi tinggi kursi dan permukaan. Kamar lama memakai cozy_morning, cozy_afternoon atau cozy_evening_dim dan titik berbeda dari rumah B. |
| Gudang, paket dan studio host | [WarehouseSet3D.tsx](../../../src/episodes/sw03-admin-gudang/WarehouseSet3D.tsx) → WarehouseSet3D, CorrugatedBoxForm, HostStudioSet3D, NewWorkplaceSet3D. [Pilot Paket](../../../src/standalone/paket-salah-alamat/Episode.tsx). | Cek `sw03-admin-gudang/blocking.ts` dan properti episode sebelum reuse. Paket kurir C menempel pada tangan, tanpa alur pelepasan. |
| HP, tas, dokumen, makanan | [Items S4](../../../src/episodes/s4-ep02-catatan-tambahan/Items.tsx) → Phone, Notebook, Bag, Worktop. [Props S4](../../../src/episodes/s4-ep03-bukan-keponakan-lagi/Props.tsx) → Document, ChatPhone. [Putu](../../../src/episodes/ep01-kue-putu/props3D.tsx) → SteamerPot3D, BambooTube3D, FinishedPutuPlate3D. | Periksa teks layar, merek, nama, tanggal, grip dan sudut pandang. Beberapa komponen membawa isi atau jam episode. |
| Membangun variasi | `sets/locations/Clay.tsx` → ClayLibrary, Form, Contact, Tree, GardenPot, Glazing. `sets/lane/Commons.tsx` → Row, Roof, Sign. `StudioBase3D.tsx` → RoundedBoxMesh, tekstur, SteamPuffs3D dan PovArmHand3D. | Form di dalam ClayLibrary. Ukuran block adalah dimensi penuh, orb memakai radius, rod memakai radius X/Z dan tinggi Y. Contact memberi bayangan tipis, tanpa fisika. Row untuk pengulangan seragam. |

## Kamera, cahaya dan layar

Pilih framing dari informasi yang perlu disembunyikan atau dibuka. Contoh berikut bergerak dari konteks menuju kontak. Rute kamera bisa dibalik untuk memulai dari wajah atau benda. Sesuaikan untuk rasio tayang karena demo C horizontal.

```tsx
import { ShotCamera, type Shot } from "../../shared/three/universe/ShotCamera";

const shots: [Shot, ...Shot[]] = [
  { start: 0, framing: "wide", target: [0.064, 1.074, -2.037],
    from: [-0.284, 0.579, 3.78], fov: 45 },
  { start: 108, framing: "twoShot", target: [0.89, 1.151, -1.982],
    from: [-0.42, 0.309, 2.334], to: [-0.065, 0.191, 2.104], fov: 42 },
];
export function KameraKasir() {
  return <ShotCamera shots={shots} duration={200} />;
}
```

- `universe/ShotCamera.tsx` menghitung from dan to sebagai offset dunia terhadap target dan endTarget. FOV vertikal dalam derajat. Gunakan wide, medium, closeUp, twoShot, ots atau tracking. Frame start milik shot baru. Kamera dan gerak harus memakai jam Sequence yang sesuai. Pastikan hanya satu rig menulis kamera dalam satu viewport pada satu waktu.
- `StudioBase3D.tsx` → CameraRig menerima position dan target absolut, CinematicCameraRig memakai fromPosition dan fromTarget. Roll pada dua rig ini dalam derajat. `SelfiePovCamera.tsx` memakai baseRollRad dalam radian. Lihat [TripodVlogCamera](../../../src/episodes/reels-ijal-qna/TripodVlogCamera.tsx) untuk alternatif statis. Periksa obstruksi sepanjang gerak, termasuk atap dan barang gantung.
- `sets/lane/Daylight.tsx` menyediakan pagi, siang, sore dan ShadowFocus. Pasang pusat bayangan stabil per cut. `universe/MiniatureLens.tsx` memakai focus sepanjang arah pandang. Samakan profile set dan lensa secara eksplisit. Profil production memakai skala warna dan depth 5/6, cinematic 1. Gunakan cinematic bila detail yang diperlukan benar-benar terbantu. Jangan mengganti profil di tengah take tanpa memeriksa perubahan ketajaman.
- Tempatkan teks di luar canvas. Di [src/shared/components](../../../src/shared/components) lihat FloatingCaptions, Season2Overlays, Season3Overlays, CreamExplainerCard, ThumbnailFrame, SpesialWeekendCover dan TutupBukuThumbnail. Periksa label musim dan pesan bawaan. [fonts.ts](../../../src/shared/lib/fonts.ts) dan [viewport.ts](../../../src/shared/lib/viewport.ts) menyediakan font dan konteks format. Uji pada ponsel dengan area UI platform.

## Suara, subtitle dan lip-sync

**Sumber suara dan waktu.** [kar-voices.json](../../../src/episodes/kar-voices.json) memetakan speaker. [kar-voice-locks.json](../../../src/episodes/kar-voice-locks.json) mengunci Sari (Sulafat) dan Mira (Kore) pada `gemini-3.8-flash-tts`, tanpa fallback model, suara atau clone. Ikuti [persetujuan audisi](../VOICE_LOCK_SARI_MIRA.md) dan style_anchor. `scripts/validate_voice_locks.py` menyimulasikan kegagalan secara offline. [Generator](../../../scripts/generate_audio.py) hanya untuk pekerjaan VO yang ditugaskan. Cache miss bisa memicu sintesis. [V2.7A](V2_7A_LOCAL_TTS.md) membatasi TTS lokal untuk uji tempo. Figuran baru belum mendapat suara canon dari profil visual.

**Sebelum memasang audio.** Baca script.json, timing.json, take yang disetujui serta Sequence di Video.tsx atau Episode.tsx. Verifikasi setiap `public/<audioFile>` dan sumber SFX lintas slug pada mesin produksi. Git pada baseline hanya memuat delapan GLB di public. Kode dan timing tidak membuktikan MP3/WAV tersedia. Jika media hilang, pulihkan salinan yang cocok dengan manifest atau checksum. Jangan menghasilkan ulang take terkunci. Contoh pemeriksaan baca-saja dari root untuk slug yang dipilih

```sh
SLUG=dunia-ijal-mulai-dari-nol-p1
node -e 'const fs=require("node:fs"), t=JSON.parse(fs.readFileSync("src/episodes/"+process.argv[1]+"/timing.json","utf8"))
for (const s of t.scenes) if (s.audioFile && !fs.existsSync("public/"+s.audioFile)) { console.error(s.id,s.audioFile); process.exitCode=1 }' "$SLUG"
```

Pemeriksaan itu hanya menguji keberadaan audioFile. Cek dekode, durasi, kanal dan puncak secara terpisah, termasuk tawa dan foley.

| Lapisan | Referensi nyata | Pemakaian |
|---|---|---|
| Dialog dan caption | [direction.ts](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/direction.ts), [Video.tsx](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Video.tsx) | P1 memakai `local = f - s.start`. Gate speakerTurns pada [startFrame, endFrame). Sampel `mouthEnvelopeBySpeaker[who]?.[local] ?? 0`. Delay sudah masuk di keduanya. Audio dari @remotion/media dan FloatingCaptions berbagi Sequence mulai s.start + s.voDelayFrames selama s.voDurationFrames. Caption relatif audio dalam ms. Koreksi teks di direction khusus P1. |
| Reaksi | [performance.ts](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/performance.ts), laugh.json, audio/sfx_laugh_&lt;speaker&gt;.mp3 | Cocokkan start, levels, volume dan fade. Jangan mendobel dengan track gabungan. `scripts/standalone_laughter.py` membaca laughter.json untuk alur lain dan bisa memanggil TTS. |
| Kontak dan ambience | `scripts/kursi_foley.py`, `scripts/paket_foley.py` | P1 legacy memakai sfx/foley-revisi.wav, Premium memakai sfx/foley-premium.wav. Paket punya audio/foley.wav. Skrip menulis file. Selaraskan ulang cue pada salinan untuk blocking baru, terutama langkah, ketukan dan kursi. |
| SFX lepas dan bed | [Sound S4](../../../src/episodes/s4-ep02-catatan-tambahan/Sound.tsx), [indeks bunyi](V2_9D_ASSET_INDEX.md#nama-bunyi-yang-dirujuk-kode) | Cue S4 menyimpan start, panjang, nama, volume, slug sumber dan rate. Contoh sfx_office_ambience dari s3-ep05-posisi-berbalik dan sfx_phone_ring dari s3-ep03-giliran-lole-pengakuan-raka. Telusuri `scripts/generate_sfx.py` serta generator episode untuk asal efek. Pakai hanya materi yang berhak dipakai. |

Contoh audio dan subtitle dengan satu jam VO. Masukkan komponen ini dalam overlay DOM dan berikan start absolut scene dari timeline, bukan frame cut kamera.

```tsx
import { Audio } from "@remotion/media";
import { Sequence, staticFile } from "remotion";
import { FloatingCaptions, type SpeakerCaptionToken } from "../../shared/components/FloatingCaptions";

type Line = { start: number, voDelayFrames: number, voDurationFrames: number,
  audioFile: string, captions: SpeakerCaptionToken[] };
export function Dialog({ s }: { s: Line }) {
  return <Sequence layout="none" from={s.start + s.voDelayFrames}
    durationInFrames={s.voDurationFrames}>
    <Audio src={staticFile(s.audioFile)} />
    <FloatingCaptions captions={s.captions} showSpeakerLabel />
  </Sequence>;
}
```

Tahan ambience yang sama saat kamera berpindah dalam ruang yang sama. Ubah perspektif saat melewati pintu. Dengarkan dialog terlemah bersama efek, lalu cek mono, clipping, jeda, cut dan ekor suara. Jika episode memakai overlap, periksa perhitungan start di timeline episode tersebut. P1 menjumlah durasi tanpa overlap.

## Kapan membuat aset baru

| Situasi | Keputusan praktis |
|---|---|
| Aktor dan benda sudah cocok, tetapi konflik belum terbaca | Ubah timing, eyeline, posisi kamera, jarak antartokoh, cahaya atau bunyi. Uji reaksi sebelum menambah objek. |
| Aset cocok tetapi terikat episode | Pisahkan isi layar, koordinat, cue atau pemilik grip lewat adapter lokal. Contoh slot clerk di Sale memungkinkan Ratih melayani tanpa mengubah demo Dimas. |
| Adegan membutuhkan fungsi yang belum ada | Buat bagian terkecil yang mengisi celah. Contoh, untuk memperlihatkan dunia di balik tirai perlu bukaan dan latar nyata karena Window interior memakai panel. Untuk hewan berbelok perlu gerak pivot dan uji jejak baru. |
| Tokoh atau tempat akan kembali dan butuh identitas sendiri | Buat profil atau modul dengan skala, origin, pose awal, attachment, material dan batas penggunaan terdokumentasi. Gunakan rig, geometri atau material bersama bila sesuai. Jaga versi lama tetap dapat dipilih. |

Sebelum mempromosikan aset baru, lihat siluet, permukaan dan interaksi paling sulit pada cahaya yang setara. Bandingkan dengan rujukan pada framing produksi. Catat alasan, pemilik sumber, cara reproduksi, biaya, hasil QA dan status persetujuan. Identitas cerita tetap ditentukan PRD dan keputusan Eric.

## Menjaga Turbo dan kontinuitas

1. **Saat menyusun.** Satu viewport produksi untuk pengukuran. Pakai kembali mesh/material, ClayLibrary dan Row. Pertahankan referensi props statis. Pasang area, lampu dan pemeran sesuai shot. Pastikan bayangan dan pantulan yang masih masuk frame tidak hilang saat objek disembunyikan. Hitung pose dari frame, hindari ketergantungan pada urutan playback.
2. **Saat review.** `StudioCanvas3D supportsFastPreview` memberi Alt+P di tab Studio interaktif. [Guard](../../../src/shared/three/useStudioFastPreview.ts) mengecualikan render, client-side rendering dan Player. Kembali ke Full untuk material, rambut, shadow, blur, cahaya dan telapak. Seek langsung sebelum, saat dan sesudah kontak. Bandingkan dengan playback berurutan. Uji awal/akhir frame dan kedua sisi cut dalam rasio output.
3. **Saat membandingkan.** Samakan SHA, ID, props, fps, rentang inklusif, resolusi, profil, codec, audio dan mesin. Jalankan render bergantian, catat startup/bundle, render/encode, RAM/VRAM bila tersedia dan kestabilan. FPS Studio berbeda dari throughput render. `render:gpu` c2 dan `render:turbo` c4 memakai Vulkan + Headless Shell. `render:swangle` memakai c2 sehingga perbandingan default mencakup perbedaan concurrency.
4. **Saat menyerahkan.** Simpan preview yang diminta di folder `out/` proyek utama dengan nama unik, termasuk bila bekerja di worktree lain. Gunakan subfolder QA agar terpisah dari master dan pemindaian Publisher tingkat atas. Catat path aktual. Hindari commit output, cache dan media lokal. Review, ekspor master, merge dan publish adalah keputusan terpisah.

Contoh QA jika sampel video diizinkan dan media P1 tersedia. Dari root checkout yang memuat komposisi, tetapkan `OUT_ROOT` ke direktori out proyek utama bila bekerja dari worktree lain. Contoh merender 12 frame per jalur. Untuk rentang kedua ganti 1370–1381 dengan 2490–2501 dan gunakan direktori baru.

```sh
(
  set -eu
  ID=DuniaIjal-MulaiDariNol-P1
  first=1370
  last=1381
  mkdir -p "${OUT_ROOT:-$PWD/out}"
  qa=$(mktemp -d "${OUT_ROOT:-$PWD/out}/qa-overlay-XXXXXX")
  npm run render:swangle -- src/index.ts "$ID" "$qa/ref.mp4" --frames="$first-$last" --is-production=false --overwrite=false
  npm run render:turbo -- src/index.ts "$ID" "$qa/test.mp4" --frames="$first-$last" --is-production=false --overwrite=false
  node scripts/check-overlay.mjs "$first" "$qa/ref.mp4" "$qa/test.mp4" "$((last-first+1))"
)
```

[check-overlay.mjs](../../../scripts/check-overlay.mjs) membandingkan pasangan 1080×1920, 30 fps dengan AAC, termasuk PTS dan paket audio. Periksa syarat dan ambang di [V2.4D](V2_4D_TURBO_RENDER.md). Demo horizontal senyap A/B/C tidak memenuhi kontrak itu. Untuk demo tersebut gunakan jumlah frame, dekode, sampel visual dan pengujian gerak. Jika Vulkan berbeda, isolasi dengan Swangle dan periksa caption per kata, ghosting, detail clay dan timing sebelum memilih jalur. [V2.4E](V2_4E_PRODUCTION_VALIDATION.md) adalah bukti historis pada mesin uji.

Untuk perubahan implementasi, mulai dari lint, TypeScript dan registry sesuai playbook. Pilih pemeriksaan Node yang relevan di `scripts/` sesuai bagian yang berubah.

| Area | Skrip |
|---|---|
| Pemeran dan gait | check_ijal_blocking.mjs, check_sari_blocking.mjs, check_cast_blocking.mjs, check_clay_speech.mjs, check_motion.mjs |
| Rute dan kontinuitas episode | check_commons.mjs, check_sw03_blocking.mjs, check_p1_premium.mjs |
| Ekspansi V2.9 | check_living.mjs, check_interiors.mjs, check_population.mjs |

Pemeriksaan numerik hanya mencakup lintasan dan titik yang diuji. Untuk regresi visual, bandingkan dengan baseline pada alat yang sama. Titik awal yang berguna adalah `Universe-Kampung-V26B` f335, `Universe-Living-Kampung-V29A` f81, `Universe-Interiors-V29B` f601 dan `Universe-Population-V29C` f100 serta f531.
