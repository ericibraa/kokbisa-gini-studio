# MASTER PRD — `@kokbisa.gini` | Spesial Weekend #03: Curhat Anonim

## 1. Metadata & Spesifikasi Produksi

| Parameter | Nilai |
| :--- | :--- |
| **Kode Produksi** | `SW-03` (*Edisi Spesial Weekend #03 • Curhat Anonim*) |
| **Judul Internal** | *Dua Huruf, Satu Titik: "Ok." Saat Istri Mau Operasi* |
| **Tone & Nuansa** | **Satir Getir & Emosional (70% getir, 30% celetukan kering)** |
| **Format Rilis** | **1 Video Utuh** Vertical 3D Animated Story |
| **Resolusi & Frame Rate** | `1080 × 1920` (9:16), **30 fps**, H.264 (`.mp4`), `yuv420p` |
| **Durasi Target** | **75 detik (2.250 frame)** *(rentang aman: 70–80 detik saat audio lock)* |
| **Platform Distribusi** | Instagram Reels (utama), YouTube Shorts, TikTok (+ IG Story) |
| **Pipeline Produksi** | Blender 5.3.1 (`.glb`) → Remotion + `@remotion/three` → Gemini TTS → Linux (24 GB RAM) |
| **Badge Rubrik Permanen** | `★ SPESIAL WEEKEND • #03 \| CURHAT ANONIM` (aksen Teal `#14B8A6`) |
| **Versi Dokumen** | `v1.0 — Production Lock` |

---

## 2. Tujuan Produk, Positioning & Scope

### Objective
1. **Emotional Retention & AWT:** Memanfaatkan tempo agak lambat dengan *dead silence* 0,7–1,0 detik tepat di klimaks balasan `"Ok."` untuk memicu empati mendalam dan komentar panjang dari penonton.
2. **Comment & Share Engine:** Menghadirkan kontras nyata antara beban kepala keluarga (lembur + urus bayi + subuh masak) dengan balasan dua huruf dari atasan nirempati.
3. **Diferensiasi dari SW-02 & Main Series:** Tidak menggunakan *Math/Denda HUD* ala SW-02, melainkan **24-Hour Stress Clock HUD** dan **Simulasi Grup WA Real-Time** yang lebih intim dan getir.

### Batasan Scope
* **In-Scope:** 1 video final `.mp4` (75s), 1 thumbnail cover `.png`, komponen HUD Jam 24 Jam & Grup WA, manifest audio Gemini TTS, serta amunisi publish.
* **Out-of-Scope:** Mengasumsikan/mengubah jenis operasi menjadi "melahirkan" (wajib netral **"operasi"** sesuai fakta DM), menampilkan foto profil asli yang terpotong di *screenshot*, atau menggunakan karakter main series (Ijal/Bayu/Dimas) sebagai korban.

---

## 3. SOP Privasi, Anonimitas & Akurasi Fakta (**P0 Blocker**)

> **Aturan Mutlak:** Render final dilarang rilis sebelum seluruh item berstatus `CLEAN`.

| Elemen Asli (Sensitif) | Aturan Sanitasi Final di Script, Audio & Visual |
| :--- | :--- |
| Identitas pengirim DM | Hapus total foto profil/nama. Ganti menjadi **Rendi** *(hindari nama Dimas agar tidak bentrok dengan main series)*. |
| Identitas atasan / bos | Gunakan tokoh fiktif **Pak Bimo (Manager)** tanpa menyebut divisi, kantor, atau industri spesifik. |
| Detail medis istri | **WAJIB NETRAL: "operasi"**. *Jangan* memunculkan kasur bersalin, tangis bayi baru lahir, atau narasi caesar karena tidak disebutkan di DM asli. |
| Bukti chat / tangkapan layar | 100% direkonstruksi menjadi UI Grup WA 3D/SVG fiktif (`TIM OPERASIONAL`) tanpa foto profil asli. |
| Disclaimer wajib caption | *"Seluruh nama, karakter, dan percakapan telah disamarkan sepenuhnya untuk melindungi privasi pengirim."* |

---

## 4. Desain Visual, Palet Warna & Safe Zone

### Design System (Nuansa Satir Getir)
* **Primary Accent (Rubrik / Ijal):** Teal `#14B8A6`
* **Warm Family Accent (Rendi / Rumah):** Soft Amber `#FBBF24` & Warm Slate `#334155`
* **Cold Corporate / WA Accent (Pak Bimo):** Cold Grey `#64748B` & Danger Red `#EF4444` (hanya untuk notifikasi WA 24 jam & titik `"Ok."`)
* **HUD Surface:** Slate Dark `#0F172A` (`rgba(15, 23, 42, 0.90)` + border tipis `1.5px solid #14B8A6`)
* **Safe Zone (`1080 × 1920`):**
  * Top Exclusion: `0–180 px` → **Badge Permanen di `top: 190 px`**.
  * Bottom Exclusion: `1620–1920 px` (`300 px` bawah untuk caption UI).
  * Right Exclusion: `940–1080 px` (`140 px` kanan untuk tombol interaksi).

### Karakter 3D (Low-Poly / Stylized GLB, < 25K Tris)
| Karakter | File | Visual & Wardrobe | Morph Targets Wajib |
| :--- | :--- | :--- | :--- |
| **Ijal (Host)** | Reuse rig main series | Duduk di `StudioIjalSet`, memegang `phone_dm.glb` glow teal | `neutral`, `empathetic_nod`, `eyebrow_raise`, `talking_a/e/o` |
| **Rendi (Utama)** | `rendi_dad.glb` | Pria akhir 20-an, mata agak lelah, kemeja polos biru muda + lanyard teal polos. *Varian rumah:* kemeja digulung / kaos polos | `neutral`, `tired_smile`, `worried_eyes`, `quiet_shock` |
| **Pak Bimo (Bos)** | `bimo_mgr.glb` | Pria pertengahan 30-an, rambut rapi, kemeja abu tua, ekspresi dingin & merasa berkuasa | `stern_frown`, `smug_chin`, `forgetful_blank` |
| **Rekan Kantor (2–3 org)** | Siluet / avatar 2D | Dipakai sebagai bubble avatar generik di dalam HUD Grup WA | — |

### Set Lingkungan & Properti 3D
1. **`StudioIjalSet`:** Meja kayu minimalis + backdrop `#0F172A` + rim light teal `#14B8A6`.
2. **`RendiHomeSet`:** Meja makan/ruang keluarga hangat temaram, keranjang mainan/boks bayi sederhana di belakang (sebagai latar bayi yang sudah ada di rumah), wajan/gelas kopi di dapur, pencahayaan transisi malam ke subuh.
3. **`OfficeDeskSet`:** Meja kantor polos, laptop, tumpukan map `LAPORAN DIREKSI`, HP menyala merah di samping keyboard.
4. **Properti Kunci:** `hospital_room_silhouette.glb` (latar samar infus/kasur rawat inap generik tanpa detail persalinan), `wall_clock_24h.glb`, `wa_phone_overlay`.

---

## 5. Naskah Final & Frame-by-Frame AV Script (75 Detik / 2.250 Frame)

| Shot | Timing (Frame) | Dur. | Visual & Scene Setting (3D + HUD) | Audio / VO Ijal / Dialog | SFX & Musik |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **S1** Hook | `0:00–0:05`<br>(`0–150`) | 5s | Layar gelap langsung dihantam simulasi **Bubble WA** di tengah layar: balon hijau `"Istri saya masuk RS, besok operasi."` → jeda 0,4s → balon abu besar **`Ok.`** jatuh menghantam layar. **Hook Pill:** `ISTRI OPERASI • DIBALAS: "Ok."` | **VO Ijal** *(pelan, datar)*:<br>"Istri mau operasi besok. Grup kantor hening... dan bos lu cuma balas dua huruf: *Ok.* Pakai titik." | *SFX:* Notif WA *ting* kering + sub-bass pelan.<br>*BGM:* Belum masuk (hening dingin). |
| **S2** Intro & Era | `0:05–0:15`<br>(`150–450`) | 10s | Whip-pan lembut ke `StudioIjalSet` (Ijal pegang HP `DM ANONIM`). Cut ke transisi kartu: `SR. MANAGER (RESIGN)` → kursi kosong diisi `PAK BIMO (MANAGER)`. | **VO Ijal** *(tenang, hangat)*:<br>"Curhat anonim edisi tiga, dari Rendi. Dulu timnya dipimpin manajer senior yang santai. Begitu resign, kursinya diisi Pak Bimo — yang bawa aturan baru." | *SFX:* *Whoosh* pelan + bunyi kursi berputar.<br>*BGM:* Piano lo-fi getir tipis masuk (`-22 dB`). |
| **S3** Ayah Baru & 24 Jam | `0:15–0:30`<br>(`450–900`) | 15s | `RendiHomeSet` + **HUD Jam 24 Jam (Lingkaran)**: jarum berputar cepat: `08–17 Kantor` → `17–19 Lembur` → `19–22 Beres Rumah & Bayi` → `04:30 Masak`. Sepanjang putaran, ikon merah **WA BOS** terus berkedip di atas kepala Rendi. | **VO Ijal** *(hangat, agak berat)*:<br>"Pulang lembur, Rendi masih beberes rumah, main sebentar sama bayinya... terus bangun subuh bantu masak biar istrinya nggak tumbang. Tapi di HP? Grup kantor maunya dia siaga dua puluh empat jam." | *SFX:* Detak jam lembut, suara ketikan notif WA berulang pelan dari kejauhan. |
| **S4** Cuti Senin & Pelupa | `0:30–0:44`<br>(`900–1320`) | 14s | `OfficeDeskSet`. Kalender memblokir hari **SENIN** dengan stempel merah `HARAM CUTI`. Tumpukan map **`LAPORAN DIREKSI (KERJAAN BOS)`** meluncur dari meja Pak Bimo ke meja Rendi. Saat kertas jatuh salah satu, Pak Bimo menoleh cuek (*HUD:* `EGO: 100%` \| `NGAKU SALAH: 0%`). | **VO Ijal** *(menusuk, tenang)*:<br>"Dulu, cuti itu hak. Sekarang? Senin haram cuti—katanya siapin laporan direksi. Padahal, itu kerjaan dia sendiri. Giliran dia yang lupa? Diam. Nggak pernah salah." | *SFX:* Stempel karet berat + *paper slide* + *tick* kering saat indikator `0%` muncul. |
| **S5** Klimaks Grup WA | `0:44–1:02`<br>(`1320–1860`) | 18s | Fullscreen **HUD Grup WA** di atas latar blur kamar rawat inap generik (`infus`). Chat masuk satu per satu:<br>1. `Pak Bimo`: *"Kenapa baru ngajuin skrg? Emang urgent atau emergency?"*<br>2. `Rendi`: *"Iya pak, istri saya harus operasi besok. Baru masuk RS tadi sore."*<br>3. Indikator 3 rekan kerja diam.<br>4. Indikator `Pak Bimo is typing...` (1,0s) → **muncul `Ok.`** (zoom halus ke titik hitam). | **Pak Bimo** *(dingin, meninggi)*: "Kenapa baru ngajuin sekarang? Emang *urgent* atau *emergency*?"<br>**Rendi** *(tertahan)*: "Iya Pak... istri saya harus operasi besok. Baru masuk RS tadi sore."<br>*(DEAD SILENCE 0,8 detik — BGM mati total)*<br>**Pak Bimo**: "Ok."<br>**VO Ijal** *(nyaris berbisik)*: "Nggak ada 'semoga lancar'. Nggak ada 'maaf'. Cuma titik." | *SFX:* Ketikan cepat saat `typing...` → **HENING TOTAL** → bunyi *ting!* notif tunggal yang nyaring saat `Ok.` muncul. |
| **S6** Reaksi & Refleksi | `1:02–1:11`<br>(`1860–2130`) | 9s | Bubble chat samping dari rekan kerja: *"Gila, segitunya kalau nanya..."*. Cut ke Rendi di rumah sakit/ruang tenang, menarik napas pelan dan menutup layar HP. Siluet Pak Bimo di kejauhan tampak kebingungan mencari file yang lupa ia kirim. | **VO Ijal** *(tenang, dalam)*:<br>"Teman sekantornya aja sampai geleng-geleng. Tapi Rendi nggak marah, nggak membentak. Dia cukup diam... dan biarin si bos pelan-pelan ketabrak egonya sendiri." | *BGM:* Nada piano lembut kembali masuk perlahan (resolusi tenang). *SFX:* Helahan napas tipis. |
| **S7** Outro Ijal | `1:11–1:15`<br>(`2130–2250`) | 4s | Close-up Ijal di `StudioIjalSet`, menatap kamera dengan ekspresi empati tenang sambil mengangkat HP `DM ANONIM`. **Banner Bawah:** `CERITA DI KOMEN • DM ANONIM`. | **VO Ijal** *(akrab, pelan)*:<br>"Pernah ngerasain bos kayak gini? Cerita di komen, atau DM anonimmu." | *SFX:* *Pop* lembut + stinger penutup khas Weekend. |

---

## 6. Audio & Gemini TTS Manifest (Total 9 Klip Pendek)

| File Audio | Speaker & Arahan Emosi | Max Dur. | Teks TTS Final |
| :--- | :--- | :--- | :--- |
| `vo_p1/s1_ijal.wav` | Ijal (pelan, datar, menahan emosi) | 4,6s | `"Istri mau operasi besok. Grup kantor hening... dan bos lu cuma balas dua huruf: Ok. Pakai titik."` |
| `vo_p1/s2_ijal.wav` | Ijal (tenang, hangat) | 9,2s | `"Curhat anonim edisi tiga, dari Rendi. Dulu timnya dipimpin manajer senior yang santai. Begitu resign, kursinya diisi Pak Bimo — yang bawa aturan baru."` |
| `vo_p1/s3_ijal.wav` | Ijal (empati, sedikit berat) | 14,0s | `"Pulang lembur, Rendi masih beberes rumah, main sebentar sama bayinya... terus bangun subuh bantu masak biar istrinya nggak tumbang. Tapi di HP? Grup kantor maunya dia siaga dua puluh empat jam."` |
| `vo_p1/s4_ijal.wav` | Ijal (menusuk, datar) | 13,0s | `"Dulu, cuti itu hak. Sekarang? Senin haram cuti—katanya siapin laporan direksi. Padahal, itu kerjaan dia sendiri. Giliran dia yang lupa? Diam. Nggak pernah salah."` |
| `vo_p1/s5_bimo_1.wav` | Pak Bimo (dingin, meninggi) | 4,2s | `"Kenapa baru ngajuin sekarang? Emang urgent atau emergency?"` |
| `vo_p1/s5_rendi.wav` | Rendi (pelan, tertahan) | 4,8s | `"Iya Pak... istri saya harus operasi besok. Baru masuk RS tadi sore."` |
| `vo_p1/s5_bimo_2.wav` | Pak Bimo (sangat datar, singkat) | 0,8s | `"Ok."` |
| `vo_p1/s5_ijal.wav` | Ijal (nyaris berbisik) | 3,8s | `"Nggak ada 'semoga lancar'. Nggak ada 'maaf'. Cuma titik."` |
| `vo_p1/s6_ijal.wav` | Ijal (tenang, dalam) | 8,4s | `"Teman sekantornya aja sampai geleng-geleng. Tapi Rendi nggak marah, nggak membentak. Dia cukup diam... dan biarin si bos pelan-pelan ketabrak egonya sendiri."` |
| `vo_p1/s7_ijal.wav` | Ijal (hangat, akrab) | 3,6s | `"Pernah ngerasain bos kayak gini? Cerita di komen, atau DM anonimmu."` |

---

## 7. Amunisi Publish & Distribusi

### Cover / Thumbnail Copy
* Tag kecil atas: `SPESIAL WEEKEND #03 • CURHAT ANONIM`
* Baris 1 (Putih Tebal): **`ISTRI MAU OPERASI...`**
* Baris 2 (Merah/Teal): **`DIBALAS: "Ok."`**

### Caption Instagram Reels
> "Iya Pak, istri saya harus operasi besok dan baru masuk RS tadi sore."
> Grup hening. Lalu keluar dua huruf: **Ok.** Pakai titik.
>
> Di **Spesial Weekend #03 • Curhat Anonim**, kita angkat cerita Rendi (nama samaran): seorang kepala keluarga yang pulang lembur masih bantu beberes rumah, main sebentar dengan bayinya, dan bangun subuh untuk masak — tapi tetap dituntut siaga 24 jam oleh atasan baru yang melarang cuti hari Senin demi laporan direksi (yang padahal kerjaannya sendiri).
>
> Kadang cara paling tenang buat menang dari atasan nirempati bukan membentak, tapi diam dan membiarkannya ketabrak egonya sendiri.
>
> *(Seluruh nama, karakter, dan percakapan telah disamarkan sepenuhnya untuk melindungi privasi pengirim.)*
> #KokBisaGini #CurhatAnonim #DuniaKerja #ToxicBoss #KaryawanIndonesia #Animasi3D

### Judul YouTube Shorts & Caption TikTok
* **YT Shorts Title:** `Istri Mau Operasi, Bos Cuma Balas "Ok." | Curhat Anonim #03`
* **TikTok Copy:** `Istri masuk RS mau operasi, grup kantor hening, bos cuma balas "Ok." pakai titik. 🥀 Kalian pernah dapet balasan bos sedingin ini? #curhatkerja #duniakerja #toxicboss #animasi3d #kokbisagini`

### Pinned Comment
> `Jujur, balasan bos paling dingin atau nggak ada empatinya yang pernah kalian terima bunyinya gimana? Cerita di bawah ya — siapa tahu bisa jadi pengingat buat yang lagi berjuang di posisi yang sama.`

---

## 8. Checklist QA (Pre-Render Gate)
- [ ] **Akurasi Fakta:** Pastikan tidak ada satu pun kata/visual "melahirkan" atau "caesar" — wajib netral **"operasi"**.
- [ ] **Privasi:** Tidak ada potongan foto profil asli atau nama divisi spesifik.
- [ ] **Pacing Klimaks:** Jeda *dead silence* **0,8 detik** sebelum/sesudah `"Ok."` di `S5` bersih tanpa bocoran BGM.
- [ ] **Safe Zone & Badge:** `WeekendBadge` `#03` konsisten di `top: 190 px` dan seluruh bubble WA berada di dalam area aman `1080×1920`.