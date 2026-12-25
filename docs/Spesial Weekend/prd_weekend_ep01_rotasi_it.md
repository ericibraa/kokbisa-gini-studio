# PRD: Spesial Weekend #01 — "Anak IT Dirotasi, Sekantor Mati Total!"

**Target Channel:** `@kokbisa.gini` (IG Reels, TikTok, YouTube Shorts, Facebook Reels)  
**Episode Slug:** `s2-weekend-ep01-rotasi-it`  
**Format:** Spesial Weekend (Adaptasi DM Anonim Penonton — Nama & Kantor Disamarkan)  
**Spesifikasi Teknis:** `1080 x 1920` (9:16), `30 FPS`, Target Durasi `~75–85 detik`

---

## 1. Strict Reuse Aset 3D & Komponen

* **Karakter 3D (Strict Reuse):**
  * **Ijal** (`IjalCharacter3D`, `voice_8mhh7inxn16e`) — Host pembuka, narator, dan penutup.
  * **Bayu** *(samaran staf IT)* (`MasDimasCharacter3D`, `voice_n7za1a7s4hqu`) — Tenang, rapi, kompeten dari jaringan, WiFi, web, hingga server/homelab.
  * **Doni** *(samaran rekan rese)* (`RakaCharacter3D`, `voice_e48gckywmef2`) — Sok tahu mengusulkan rotasi, lalu panik sendiri saat kantor mati total.
  * **Pak Bima** *(samaran kepala kantor)* (`PakHendraCharacter3D`, `voice_r2coi3z0snvd`) — Mudah terbujuk usul rotasi, lalu buru-buru menarik balik Bayu saat darurat.
* **Set 3D:**
  * `OfficeDeskSet` (`sunset_orange`, `tense_dim`, `morning_bright`, `office_day`, `night_overtime`)
  * `MeetingRoomSet` (`boss_office`, `showResignationLetter={false}`)
* **UI Overlay (`src/shared/` + Custom Weekend):**
  * `HookBannerOverlay`: `"ANAK IT DIROTASI = KANTOR MATI TOTAL"` (`0..105f`, Hook Opsi A).
  * `PhoneChatOverlay`: IG DM masuk dari `@anonim_it` di Scene 1.
  * `HandoverChecklistOverlay` (`title="STATUS SISTEM IT"`): Checklist 3 langkah pembenahan Bayu (`Jaringan Lancar`, `WiFi Aman`, `Web App Live`).
  * `TimeSkipCard`: **`MINGGU KE-1`** & **`BULAN KE-3`** (dipakai untuk transisi cepat eskalasi error -> blackout total).
  * **Custom Weekend Overlays:** `WeekendSeriesBadge` (`SPESIAL WEEKEND • #01`), `ItOutageOverlay` (`WIFI: MATI TOTAL`, `WEB: DOWN`, `CCTV: OFFLINE`), `DeploySuccessBadge` (`DEPLOY PROD: 0 ERROR`), dan **`CensorBarOverlay`** (`[SENSOR]`) sinkron dengan beep pada `"di-ko—"`.

---

## 2. Alur Scene & Aturan Sensor Aman Platform (Opsi 1)

1. **Scene 1 (`s1_hook_kondisi_awal`):**
   * Hook Opsi A (Ijal langsung di `OfficeDeskSet` `sunset_orange` + `HookBannerOverlay` + `PhoneChatOverlay` DM `@anonim_it`).
   * Flashback kantor awal berantakan (`tense_dim`, `messy_neon`) → transisi ke Bayu membereskan satu per satu (`morning_bright`, `HandoverChecklistOverlay` centang hijau bertahap).
2. **Scene 2 (`s2_usul_rotasi`):**
   * `MeetingRoomSet` (`boss_office`): Doni mengusulkan rotasi divisi ke Pak Bima, Pak Bima setuju enteng, Bayu mengingatkan bahwa IT butuh spesialisasi, lalu Ijal nyeletuk soal hobi & homelab Bayu.
3. **Scene 3 (`s3_efek_domino`):**
   * Diawali `TimeSkipCard` (`MINGGU KE-1` -> `SISTEM MULAI ERROR`), eskalasi di `OfficeDeskSet` (`tense_dim`) sampai lampu padam ke `night_overtime` (`BULAN KE-3` blackout banner), WiFi/Web/CCTV mati semua, dan Doni panik sendirian.
4. **Scene 4 (`s4_ditarik_balik_dan_punchline`):**
   * Pak Bima salah tingkah meminta Bayu fokus balik ke IT -> Bayu menjawab tenang -> layar `DEPLOY PROD: 0 ERROR` -> Ijal menjatuhkan punchline terakhir:
     * **Aturan Opsi 1 (Platform Safe):** Audio TTS dipotong tepat di akhir suku kata `"di-ko"` sebelum suku kata terakhir, langsung ditimpa `sfx_censor_beep.wav` (`1000Hz`) + bar merah **`[SENSOR]`** di mulut Ijal. Subtitle dan teks layar hanya menampilkan `"orang duitnya di-ko—"`.
5. **Scene 5 (`s5_closing_cta`):**
   * Ijal closing santai + kartu **`NEXT CERITA SIAPA?`** mengajak penonton kirim DM ke `@kokbisa.gini` untuk episode Spesial Weekend berikutnya.
