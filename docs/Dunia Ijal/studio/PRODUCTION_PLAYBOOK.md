# Dunia Ijal · Playbook produksi V2.9D

Mulai dari [brief episode](PRODUCTION_BRIEF.md), satu PRD pilihan Eric di [bank naskah](../README.md), lalu bagian yang relevan di sini. Prinsip ini sama untuk Astra, Sol, Neon, Carbon, Helium dan tim manusia. Sutradara bebas memilih POV, ritme, teknik dan akhir cerita. Ukur hasilnya dari apa yang penonton pahami, rasakan dan lihat di ponsel.

## Pilih aset sebelum membuat yang baru

Berlaku untuk semua model dan tim produksi. Mulai dengan [katalog produksi V2.9D](V2_9D_PRODUCTION_CATALOG.md) dan [indeks ekspor serta bunyi](V2_9D_ASSET_INDEX.md). Gunakan kembali aset yang sesuai sebagai pilihan pertama. Perlakukan komposisi demo sebagai referensi kemampuan dan titik uji. Sutradara tetap menentukan kamera, sudut pandang, tempo, kemunculan karakter dan cara menyampaikan cerita.

1. Tulis maksud adegan dan keadaan yang berubah. Catat posisi, prop, pose, arah layar, cahaya dan suara pada masuk serta keluar adegan.
2. Pilih set, rig, interaksi dan bunyi terdekat dengan [checklist per scene](V2_9D_PRODUCTION_CATALOG.md#checklist-satu-adegan). Buka ID dan frame rujukan. Verifikasi ekspor serta media lokal di checkout aktif. Cek apakah contoh memasang kamera, lampu, pembeli atau pemilik sendiri.
3. Coba atur ulang blocking, cue, isi layar atau adapter. Buat aset baru untuk celah fungsi, identitas, geografi atau keterbacaan yang masih tersisa. Catat alasan dan uji interaksi berisiko tinggi. Pertahankan default legacy dan master yang disetujui.
4. Saat pindah model, teruskan pilihan lewat [checkpoint brief](PRODUCTION_BRIEF.md#checkpoint-lintas-model). Sertakan path, ekspor, versi, ID dan frame acuan, perubahan lokal serta hasil yang belum terverifikasi. Perbarui katalog bila aset bersama atau kontraknya berubah.

## Dari cerita ke master

1. **Audit dahulu.** Jalankan `git status -sb`, `git log -1 --oneline` dan cocokkan dengan brief. Lindungi pekerjaan lokal. Cari ID di [Root](../../../src/Root.tsx), periksa hanya folder slug, aset yang diperlukan dan [checkpoint terbaru](IMPLEMENTATION_STATUS.md). [Fase V2](IMPLEMENTATION_PHASES.md) dan [rencana V2.1](V2_1_NEIGHBORHOOD_LIFE.md) menyimpan maksud desain. Untuk ketersediaan dan tipe props, periksa kode aktual.
2. **Kunci maksud cerita.** Untuk cerita baru, target 90–120 detik, ideal 105–115. Dalam 3–5 detik pertama tunjukkan masalah yang membuat penonton ingin tahu. Apa yang bisa hilang, pilihan siapa yang mengubah keadaan, dan tindakan apa yang membayar janji pembuka? Baca dialog keras-keras, potong pengulangan. Bila durasi kurang, perkuat konsekuensi atau pilihan saat review naskah. Hindari filler. Narator opsional bila memberi sudut pandang yang tidak terlihat. Hormati durasi karya terdahulu yang disetujui.
3. **VO Gemini lalu timing.** Ikuti bagian berikut. Setelah Eric menyetujui take, pasang gerak, cut, subtitle dan bunyi pada waktu rekaman. Untuk VO terkunci, langsung gunakan berkas lokal.
4. **Review.** Jalankan `npm run dev`, buka ID di Studio, periksa gerak kontinu dan scrub dua arah. Kirim link, frame yang perlu dinilai dan keterbatasan. Tunggu persetujuan Eric atas versi dan cakupan ekspor. Patuhi batas PRD termasuk larangan still bila ada.
5. **Final.** Sesudah persetujuan, ikuti [workflow repo](../../PRODUCTION_WORKFLOW.md) dengan ID dan output episode yang benar, misalnya `npm run render -- "$ID"` (Turbo, nama output MP4 otomatis dan unik). Cek ulang sinkronisasi, batas akhir, artefak dan mix master. Izin render terpisah dari keputusan publikasi atau merge.

### Ekspor lokal cepat

Setelah Eric menyetujui ekspor penuh, gunakan ID komposisi yang sudah diverifikasi.

```sh
npm run render -- "$ID"
npm run render:safe -- "$ID"
```

Pilih salah satu. [Wrapper lokal](../../../scripts/render-local.mjs) memberi nama unik di `out/` atau menerima path MP4 baru setelah ID. Wrapper menolak overwrite. Jalur pertama memakai Vulkan Headless Shell c4. Jalur aman memakai Swangle Headless Shell c2. Untuk P1 Premium, verifikasi take lokal dan `foley-premium.wav` sebelum ekspor.

**Untuk sampel pendek**, ikuti [contoh rentang eksplisit](V2_9D_PRODUCTION_CATALOG.md#menjaga-turbo-dan-kontinuitas). Flag `--qa` pada wrapper hanya meneruskan `--is-production=false`. Tanpa pembatas frame, seluruh komposisi tetap dirender. Gunakan Alt+P hanya untuk iterasi di Studio yang mendukungnya. Review akhir menggunakan Full Quality. Simpan hasil QA di subfolder unik dalam `out/` proyek utama agar Eric mudah menemukannya. Jangan menimpa master.

## Canon yang dibawa antarepisode

[Rujukan hubungan dan fase karier](WORLD_AND_ASSET_ROADMAP.md#cast-canon-yang-dikunci) · [panduan visual](../../BRAND_AND_STYLE_GUIDE.md) · [single source of truth gender & suara](../../../src/episodes/kar-voice-canon.json) · [sumber ID suara](../../../src/episodes/kar-voices.json) · [voice lock](../../../src/episodes/kar-voice-locks.json). Gunakan kunci speaker persis. **Jangan menebak gender tokoh lain dari nama** — verifikasi di `kar-voice-canon.json` dan audio canon aktif.

| Speaker | Gender canon | Kontinuitas dan arahan | ID suara |
| --- | --- | --- | --- |
| Ijal | Laki-laki | Analis PT Nusantara, hangat, punya batas. Kacamata amber, jambul tanda tanya, sweater ungu. Gua/lu dengan teman, sopan sesuai lawan bicara. | `voice_8mhh7inxn16e` |
| Lole | Laki-laki | Teman lama, suara laki-laki canon, humor kering dan peka. Diterima di tempat baru, mulai Senin setelah tahun baru. | `id-id-assistant-1` |
| Raka | Laki-laki | Mengajukan resign sukarela. Pekerjaan berikutnya belum pasti. Beri ruang bagi ragu dan inisiatifnya. | `voice_e48gckywmef2` |
| Mas Dimas | Laki-laki | Team lead PT Nusantara, mentor santai. | `voice_n7za1a7s4hqu` |
| Bu Sinta | Perempuan | HRD kantor lama, profesional. | `voice_hrda1aespbf7` |
| Pak Hendra | Laki-laki | Wewenang dinonaktifkan sementara. Status PHK belum ditetapkan. | `voice_r2coi3z0snvd` |
| Sari | Perempuan | Hangat, lembut dan tegas. Ikat belakang, satu tahi lalat kiri, cardigan teal. Strict `gemini-3.8-flash-tts`. | `Sulafat` |
| Mira | Perempuan | Respons cepat dan percaya diri. Bob, kacamata dan blus koral. Strict `gemini-3.8-flash-tts`. | `Kore` |
| Narator | Laki-laki | Hangat / observasional bila dibutuhkan. | `id-id-podcaster-1` |

Gunakan [IjalCharacter3D](../../../src/shared/three/IjalCharacter3D.tsx) dan ekspor [OfficeCharacters3D](../../../src/shared/three/OfficeCharacters3D.tsx) seperti `LoleCharacter3D` dan `RakaCharacter3D`. Ikuti [Cast P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Cast.tsx) untuk `season3Quality`, outfit dan ekspresi per rig. Jaga geometri wajah, mata, proporsi dan siluet saat mengganti pakaian. Bandingkan frontal serta tiga perempat dengan referensi di cahaya setara. Tokoh dan relasi usulan tetap kandidat. Preset suara Ibu/Bapak pada pilot Paket tidak menetapkan identitas pemilik Warung Pagi.

### Memilih cast produksi V2.5F

Eric telah menyetujui keempat desain. Untuk adegan baru, pilih [preset bersama](../../../src/shared/three/productionCast.ts) sekali di tingkat adegan. Berikan posisi, rotasi, kostum, pose dan acting setelah spread. Lihat [adegan lengkap dan QA](V2_5F_PRODUCTION_CAST.md).

```tsx
const cast = productionCast("premium");
return <>
  <IjalCharacter3D {...cast.ijal} position={[-1.5,0,0]} outfit="casual" />
  <RakaCharacter3D {...cast.raka} position={[-0.5,0,0]} casual />
  <MasDimasCharacter3D {...cast.dimas} position={[0.5,0,0]} pose="idle" />
  <LoleCharacter3D {...cast.lole} position={[1.5,0,0]} outfit="casual" pose="idle" />
</>;
```

`productionCast()` memilih legacy S3. Untuk membandingkan satu tokoh, ganti seluruh spread tokoh itu dengan misalnya `{...productionCast("legacy").ijal}` agar opsi hoodie dan kepala juga kembali ke versi lama. Komponen yang sudah dipakai episode lama mempertahankan default masing-masing.

### Standar Ijal V2.5 untuk produksi baru

Eric menyetujui [C Two-block](V2_5B_2_CLASSIC_TWO_BLOCK.md). Pilih `bodyVariant="premium" headStudy="twoBlock"` secara eksplisit. Contoh untuk kostum kasual di gang

```tsx
<IjalCharacter3D season3Quality outfit="casual" fittedHoodie bodyVariant="premium" headStudy="twoBlock" />
```

Pertahankan props dan default episode lama, termasuk master P1.

### Standar Lole V2.5 untuk produksi baru

Eric memilih rambut B asli V2.5C.1 dan kelopak netral B+ V2.5C.2. Gunakan kedua pilihan secara eksplisit pada tubuh Premium.

```tsx
<LoleCharacter3D season3Quality outfit="casual" bodyVariant="premium"
  hairStyle="classic" eyeStyle="alert" />
```

Pilih `outfit` sesuai adegan. `hairStyle` dan `eyeStyle` independen. Untuk regresi, tubuh Premium tanpa kedua pilihan memakai B. Tambahkan `headStudy="fringe"` untuk B+ lama. Pilihan eksplisit lebih diutamakan per fitur. Lihat [still Lole dan QA V2.5D](V2_5D_RAKA_PREMIUM.md).

### Standar Raka V2.5 untuk produksi baru

Eric menyetujui Raka Premium V2.5D. Pilih tubuh Premium secara eksplisit dan gunakan `casual` untuk melepas tanda pengenal di luar kantor.

```tsx
<RakaCharacter3D season3Quality bodyVariant="premium" expression="neutral" pose="idle" />
```

Jaga skala dan blocking sesuai shot. Untuk pose duduk di bangku rendah, uji `plantFeet` dengan `sitProgress={1}` dan periksa jarak tangan ke properti. Jangan mengubah props episode lama.

### Standar Mas Dimas V2.5 untuk produksi baru

Eric menyetujui [Mas Dimas Premium V2.5E](V2_5E_DIMAS_PREMIUM.md). Pilih `cast.dimas` atau `season3Quality bodyVariant="premium"`. Untuk bangku rendah, pakai `plantFeet` dan animasikan `sitProgress` dari 0 ke 1 lalu kembali ke 0. Jaga posisi pangkal rig tetap di titik kaki. Pilih `holdingTumbler` untuk genggaman biasa. Untuk serah terima dengan Raka, lihat kontrak target pergelangan di laporan V2.5F.

### Sari, Mira dan figuran

`SariCharacter3D` dan `MiraCharacter3D` memakai FemaleClayRig dengan profil independen, di luar empat preset productionCast. Gunakan parent untuk transform dan spread `p.clay` untuk gerak. [Contoh dua rig](V2_9D_PRODUCTION_CATALOG.md#gerak-dan-kontak). [Suara pilihan Eric](../VOICE_LOCK_SARI_MIRA.md) terkunci ke `gemini-3.8-flash-tts` tanpa fallback model, suara atau clone. Ikuti manifest terkini walaupun laporan studi lama masih mencatat audisi tertunda. Nama figuran V2.9C tidak memberi izin memakai suara cast utama.

## Audio, subtitle dan acting

- Cocokkan `src/episodes/<slug>/{script,timing}.json` dengan `public/<audioFile>`, SFX dan status persetujuan. Cek file dapat didekode, scene ID, speaker, kata, durasi dan jeda. Audio bisa ada hanya di mesin produksi. Jika hilang, cari salinan take yang disetujui dan catat gap. Teruskan blocking yang independen dengan timing berlabel sementara.
- **Hanya VO baru yang ditugaskan.** Ikuti [skema dialog](../../../.agents/skills/kokbisa-indonesian-scriptwriter/references/tts-and-script-schema.md), [single source of truth canon](../../../src/episodes/kar-voice-canon.json) dan [generator aktif](../../../scripts/generate_audio.py). Isi `speaker`, `voice`, `text`, `style` Inggris berisi **niat, emosi, intonasi dan akting** (jangan menulis ulang/menebak gender — generator otomatis menyusun anchor gender dari `kar-voice-canon.json` untuk cast canon dan membiarkan tokoh baru non-canon tetap netral). Pisahkan chat/aksi dari ucapan.
- **Preflight wajib sebelum API call (0 kuota):** Jalankan `.venv/bin/python scripts/generate_audio.py --episode "$SLUG" --preflight-only` dan `.venv/bin/python scripts/validate_voice_locks.py`. Generator juga otomatis memblokir sebelum API call bila ada konflik gender pada `style` (mis. `Lole` dengan `'woman'`), mismatch voice ID, pelanggaran model lock (`Sari`/`Mira` wajib `gemini-3.8-flash-tts`), atau fallback diam-diam.
- **Isolasi episode legacy:** Jangan ubah atau regenerate VO, manifest, hash, atau cache episode existing yang sudah disetujui. Aturan preflight/komposisi canon baru berlaku untuk produksi berikutnya (arsip legacy hanya diakses eksplisit dengan `--legacy-metadata` bila perlu inspeksi). Perintah untuk slug baru: `.venv/bin/python scripts/generate_audio.py --episode "$SLUG" --use-cache`. Generator memproses seluruh slug; `--only` memaksa regenerasi ID. Catat take, model dan suara efektif yang terverifikasi.
- **Dua jam lokal.** Di [direction P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/direction.ts), `local = f - scene.start`. Untuk speaker aktif pada `startFrame <= local < endFrame`, pakai `mouthEnvelopeBySpeaker[speaker]?.[local] ?? 0` sebagai `mouthOpen`. Di luar giliran, tutup mulut atau arahkan reaksi sengaja. Turn dan envelope sudah mencakup delay. Caption dalam ms relatif ke audio. [Video P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Video.tsx) menempatkan `Audio` dan [FloatingCaptions](../../../src/shared/components/FloatingCaptions.tsx) bersama dalam `Sequence` dari `scene.start + scene.voDelayFrames` sepanjang `voDurationFrames`. Jangan tambahkan delay dua kali. Contoh P1 S1 mulai f0, audio f8, kata pertama 55 ms sekitar f10.
- Hitung awal scene berikut dari durasi dikurangi overlap `transitionAfterFrames` bila digunakan. Pertahankan adegan hening. Periksa timeline master karena [pilot Paket](../../../src/standalone/paket-salah-alamat/Episode.tsx) menempatkan klip dengan cue terpisah. Saat memotong kamera, pertahankan jam aksi agar langkah dan grip berlanjut.
- [Foley dan ambience V2.10A](V2_10A_FOLEY_AMBIENCE.md) menyediakan langkah dari footLock, properti dan lima suasana. Buat stem terpisah, beri ruang dialog dengan speakerTurns dan cek kembali sesudah AAC.
- **Mix.** Mulai dengan VO, lalu ambience yang berlanjut melewati cut. Bedakan jarak gang, teras dan ruang tertutup. Tempel langkah pada sol yang mendarat, ketukan mug pada kontak, derit kursi saat beban berpindah. Sisakan jeda untuk respons. Tawa mengikuti niat dan napas, boleh hanya senyum. Lihat [foley pilot](../../../scripts/paket_foley.py) dan [reaksi pilot](../../../src/episodes/paket-salah-alamat/reactions.json) sebagai referensi. Turunkan latar saat suku kata tertutup, cek puncak, clipping dan kejelasan mono di speaker HP. Pertahankan sumber VO.

## Peta dan pilihan aset

Untuk produksi baru, pilih [gang dan warga](V2_9D_PRODUCTION_CATALOG.md#kampung-warga-dan-hewan) atau [interior dan perdagangan](V2_9D_PRODUCTION_CATALOG.md#interior-dan-perdagangan) sesuai kebutuhan. Area living menyertakan perluasan kampung. Home dan Market memakai koordinat lokal. StaffedSale memasang Ratih dan Raka. Saat butuh jalan kosong, nonaktifkan juga aktivitas di luar Population. Detail fondasi dan alur lama tetap tersedia di bawah.

| Kebutuhan | Titik mulai dan kontrak |
| --- | --- |
| Dua sisi gang | [Neighborhood](../../../src/shared/three/sets/lane/Neighborhood.tsx) memiliki ground, lighting dan fog. Pilih `areas={["home","terrace","corner","frontage"]}` untuk kedua sisi. [Peta](../../../src/shared/three/sets/lane/map.ts) memakai [X,Y,Z], Y=0 di jalan, +Z keluar rumah Ijal, +X menuju simpang X=11,75. Gunakan `anchor(lot, point)` untuk rotasi kavling seberang. |
| Teras rumah Ijal | `lots.home` di origin, pintu Z=−1,5, gerbang Z=1,83. `lots.terrace` di X=6,125 milik tetangga. [CourtyardHouse](../../../src/shared/three/sets/locations/Courtyard.tsx) menggeser pot kanan dengan `patio`. `insideGate` menyembunyikan pagar kanan untuk kamera dalam. Pastikan reverse tetap masuk akal. |
| Kopi dan kursi | [Patio P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Props.tsx) lokal episode, dipasang sebagai anak `Neighborhood patio`. Meja bulat berpusat X=2, Z=0,956, permukaan Y=0,71. [seats](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/direction.ts) berurutan Raka, Ijal, Lole. Jaga akses dari pagar serta posisi tiga mug dan termos. `<Patio f={0} />` memberi keadaan awal P1. `coffee(f)` sudah mengandung aksi tuang, geser dan angkat khusus P1. Untuk cerita baru pisahkan cue lokal dari furnitur jika diperlukan agar kopi tidak bergerak sendiri. |
| Pejalan dan kendaraan | [StreetLife](../../../src/shared/three/sets/lane/StreetLife.tsx) mengatur pemeran melalui [mobility](../../../src/shared/three/sets/lane/mobility.ts). `sepi` masih memuat Ijal dan sepeda. `normal` menambah pembeli dan penyiram. `ramai` menambah penyapu dan pemilik. Pakai `overrides={{ ijal:false, owner:false }}` bila keduanya sudah dimainkan di warung. Periksa jalur pembeli lain sebelum digabung. |
| Aktivitas terarah | [ResidentActivity](../../../src/shared/three/sets/lane/Residents.tsx) menerima `cue={{activity:"errand",route:marketWalk}}` atau `water`, `carry`, `sweep` dengan cue posisi, waktu dan reaksi. `legs` memakai XZ, `depart` dan `arrive`. Jeda memberi waktu berhenti. Cek `visible`, arah pandang dan tujuan. Seberangi selokan Z=2,076–2,40 lewat pelat dekat X=0, depan teras/warung atau akses barat saat diperluas. Gang Z=2,40–6. Periksa roda, pedal, genggaman setang dan respons saat papasan. |
| Warung Pagi | `lots.shop` di X=10. Area `corner` dan `openShop` memuat [CornerShop](../../../src/shared/three/sets/lane/Frontages.tsx) dan [ServiceBay](../../../src/shared/three/sets/lane/ServiceBay.tsx) termasuk `Banknote` dan `Tea`. [WarungActivity](../../../src/shared/three/sets/lane/Warung.tsx) dengan [morningSale](../../../src/shared/three/sets/lane/trade.ts) memasang penjual dan Ijal pada `serve`. `arrange` atau `greet` untuk penjual saja. Referensi [preview B](../../../src/shared/three/universe/WarungPreview.tsx). |
| Set terpisah | [LocationSet](../../../src/shared/three/sets/locations/LocationSet.tsx) menerima `location="halte"`, `"ruko"` (bakery) atau `"rumah"`. Set ini punya lampu dan latar sendiri. Untuk kontinuitas gang pilih Neighborhood. |

### Contoh adegan dan keputusan kamera

Di dalam [StudioCanvas3D](../../../src/shared/three/StudioBase3D.tsx) gunakan `cinematicToneMapping` dan `toneMappingExposure={1.08}` untuk acuan V2.2. Contoh dari berkas di `src/episodes/<slug>/` untuk timeline lokal 360 frame, 30 fps. Sudut pembuka berasal dari preview B. Tambahkan cut sesuai cerita.

```tsx
import { ShotCamera, type Shot } from "../../shared/three/universe/ShotCamera";
import { MiniatureLens } from "../../shared/three/universe/MiniatureLens";
import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import { WarungActivity } from "../../shared/three/sets/lane/Warung";
import { morningSale } from "../../shared/three/sets/lane/trade";
import type { QualityProfile } from "../../shared/three/sets/lane/quality";

const shots: [Shot, ...Shot[]] = [
  {start: 0, framing: "wide", target: [9.86, 1.55, 0.62],
   from: [0.274, 1.05, 6.36], to: [0.91, 0.67, 5.22], fov: 61},
];
export function Kunjungan({profile = "production"}: {profile?: QualityProfile}) {
  return (
    <>
      <ShotCamera shots={shots} duration={360} />
      <MiniatureLens profile={profile} focus={5.9} />
      <Neighborhood openShop areas={["corner", "terrace"]} quality="pagi" profile={profile}>
        <WarungActivity scene={morningSale} />
      </Neighborhood>
    </>
  );
}
```

- [ShotCamera](../../../src/shared/three/universe/ShotCamera.tsx) menghitung `from` dan `to` relatif terhadap target dalam sumbu dunia. FOV vertikal. Urutkan `start`. Potong ketika perhatian berpindah. Jika harga membuat Ijal ragu, tahan tatapannya, beri insert uang saat penonton ingin tahu alasannya, lalu kembali ke respons penjual. Bila dua ekspresi terbaca bersama, pertahankan two-shot. Jaga arah layar, eyeline dan garis aksi. Cek tiang, atap, near plane dan latar reverse saat kamera bergerak.
- Gunakan [beat](../../../src/shared/three/universe/acting.ts) untuk aksen yang punya awal, puncak, tahan dan lepas. Arahkan mata ke lawan bicara atau benda, susulkan kepala dan badan. Pakai `eyeGaze`, `headYaw`, `headPitch`, `browLift` sesuai rig. Beri pendengar reaksi. Untuk langkah dengan tumpuan terkunci pilih [motionTrack](V2_6C_MOTION_LIBRARY.md). Untuk [walkToStop](../../../src/shared/three/universe/blocking.ts), teruskan posisi, yaw ke rotasi Y, `walkPhaseOverride` dan `walkVelocityOverride` bersama. Periksa kaki tumpu saat berhenti atau duduk.
- Saat handoff, simpan satu benda. Ikuti titik telapak lewat transform dunia, alihkan ke grip penerima atau permukaan, cek satu frame sebelum, saat dan sesudah lepas. Di `salePose`, uang berpindah pada 39–42% durasi dan teh pada 71–74%. Konter lokal Y=0,816. Cek tangan, baki, arah mata dan isi meja lintas cut.
- [Profil](../../../src/shared/three/sets/lane/quality.ts) `production` untuk kerja umum, `cinematic` untuk detail penting. Pilih setelah melihat hasil di HP. Wide dengan ekspresi jauh bisa membutuhkan cinematic. Pertahankan profil yang sama pada set dan [lensa](../../../src/shared/three/universe/MiniatureLens.tsx). Fokus adalah jarak sepanjang arah kamera. Uji `pagi`, `siang` atau `sore` sesuai waktu cerita. Tanpa `quality` aset legacy tetap aktif. [Perbandingan V2.2 dan biaya](IMPLEMENTATION_STATUS.md#v22--revisi-cahaya-dan-profil-produksi).

## Standar directing dan self-review Neon (acuan P2 Astra)

Untuk produksi visual baru oleh Neon, terapkan prinsip dan gate verifikasi dari [standar directing Neon](NEON_DIRECTING_STANDARD.md) (hasil perbandingan benchmark P2 Astra `ab63fbf` vs Neon `938b4c7`). Ikuti kontrak teknis dan alasan directing-nya—bukan menyalin daftar shot—agar kreativitas tetap bebas namun hasil setara standar Astra:

- **Single source of truth:** Pusatkan `planSteps`/`footLock`/`diningStance`, koordinat prop dinamis, dan array event `taps` di satu modul `blocking.ts` yang dibaca bersama oleh prop, IK karakter, kamera, dan skrip Foley.
- **Kontrak rig & IK tanpa snap:** Cek satuan eyeline per rig (`RakaCharacter3D.gaze` = offset meter `±0.01`; `IjalCharacter3D.eyeGaze` = normalized `-1..1`), isi `headRoll`/`browLift` + reaksi pendengar, dan jangan memutus `leftArmOverride`/`rightArmOverride` ke `undefined` di tengah adegan.
- **Kamera & insert layar HP:** Jaga konsistensi `profile`, aturan sumbu 180° (pindah sisi lewat insert lurus), `drift` halus pada close-up, serta UI layar mobile-first (4–5 baris besar kontras tinggi dengan kursor/sorotan tersinkron `taps` dan `camera.near` yang aman).
- **Foley + QA deterministik (`--check`):** Gabungkan verifikasi SHA-256 manifest VO, `landings()`, zero foot-sliding (`< 0.0001m`), prop clearance, dan sintesis stem Foley (ambience dinamis + kontak tersinkron `taps`) dalam satu skrip yang mendukung `--check`.

## Gate review dan latihan

- [ ] Cerita utuh, hook dan payoff jelas, dialog terdengar wajar, durasi sesuai brief. Periksa sekali tanpa audio untuk melihat apakah pilihan tokoh terbaca.
- [ ] Di Studio dan layar HP 9:16, cek hook, subtitle per kata dan speaker, waktu baca, kontras, ruang UI, wajah, tangan dan properti. Putar dengan VO untuk memeriksa sinkronisasi mulut, jeda, tawa, ambience, transisi ruang dan mix.
- [ ] Scrub maju dan mundur melalui cut dan kontak. Periksa clipping, kaki, grip, arah pandang, jalur, posisi kursi, status benda, eksposur kulit, bayangan dan flicker. Cocokkan titik awal dan akhir antarshot.
- [ ] Jalankan `npm run lint`, `npx tsc --noEmit`, `npx remotion compositions --is-production=false`. Bandingkan registry dan still acuan yang diizinkan dengan konfigurasi sama. Catat yang belum diuji, persetujuan dan tugas berikut di [checkpoint brief](PRODUCTION_BRIEF.md).

**Latihan tanpa TTS.** Buka [Visual Polish](http://localhost:3000/Universe-Visual-Polish-V22), set `view=profil`, `light=pagi`, lensa dan label aktif. Cari f232 → 304 → 420 → 492 lalu kembali ke 420 dan 304. Urutan ini memilih wide dan OTS production serta insert cinematic dari [timeline perbandingan](../../../src/shared/three/universe/VisualPolish.tsx) yang mengulang aksi. Untuk kontinuitas tanpa pengulangan, putar [Life B](http://localhost:3000/Universe-Neighborhood-Life-B) dari awal. Cek uang di baki f194 dan reaksi Ijal f314. Gunakan [pilot Paket](http://localhost:3000/Paket-Salah-Alamat) untuk caption dan suara karena preview warung senyap. [Bukti latihan V2.3](IMPLEMENTATION_STATUS.md#v23--playbook-produksi).
