# Season 2 Drama & Q&A Story Blueprint (`Cerita Ijal`)

Distilled from [master_prd_season_2_susahnya_jadi_mantan_anak_rajin_ep_1_5.md](../../../../docs/Susahnya%20Jadi%20Mantan%20Anak%20Rajin/master_prd_season_2_susahnya_jadi_mantan_anak_rajin_ep_1_5.md), [prd_reels_ijal_qna.md](../../../../docs/qna/prd_reels_ijal_qna.md), [prd_story_ijal_qna.md](../../../../docs/Story/prd_story_ijal_qna.md), and actual `s2-ep01`..`s2-ep05` `script.json` files.

## 1. Core Narrative Architecture (Season 2 Format)

- **Target duration:** `±2 minutes` (`~108–140s` / `~3.240–4.350 frames` @ `30 FPS`). Finale episodes can add `~25–30s` for `EndCreditsCard` + `Post-Credit`.
- **Dialog vs Narration ratio:** **`85% Dialog / 15% VO`** (some conflict/comedy episodes use **0% VO / 100% dialog**, such as Ep 2 and Ep 4).
- **Golden rule for Serial Narrator (`id-id-podcaster-1`):**
  - Calm, warm, slightly wry/satirical, never preachy and never like a news anchor.
  - **Never describe what is already visible on screen.** Deliver *meaning, irony, or inner reflection* (e.g., *"Setelah sekian lama bertahan, akhirnya Ijal memutuskan untuk pergi..."* [WA HRD interrupts] *"...sayangnya, di kantor lama, bahkan untuk pergi pun ada prosesnya."*).

## 2. Character Register & Dynamics

| Character | Personality & Dramatic Function | Register & Speech Habit |
|---|---|---|
| **Ijal** | Calm, mature, learning to set boundaries while still respectful and human (can still feel nervous inside) | `"gua/lu"` with Lole & Raka; polite `"saya/Pak/Bu/Mas"` with Pak Hendra, Bu Sinta, Mas Dimas |
| **Lole** | Relaxed, sarcastic/funny office buddy, secretly wants out too (reflective foil for Ijal) | Casual `"gua/lu"`, dry jokes (*"Cuti tapi disuruh standby, itu mah bukan cuti, Jal. Kerja tanpa uang transport."*) |
| **Raka** | Clueless/dependent on Ijal early on, panics under pressure (`#REF!`), turns sincere & humbled by finale | `"gua/lu"` with Ijal, awkward/nervous when admitting mistakes |
| **Pak Hendra** | Passive-aggressive, manipulative boss who guilt-trips loyalty and withholds rights | Formal/controlling `"saya/kamu"`, subtle guilt (*"Dulu kamu nggak pernah hitung-hitungan begini..."*) |
| **Bu Sinta (HRD)** | Neutral/procedural gatekeeper — responds to written rules & documented handover proof | Crisp formal Indonesian (`"Pak/Jal/Bu"`) |
| **Mas Dimas** | Supportive modern team lead from new company (contrast to toxic old office) | Warm, concise professional (`"Jal/Mas/Kamu"`) |

## 3. Season 2 Retention Mechanics (Adapted WATCH)

1. **Cold Open / Hook Options (First 0–3s & 12–15s opening):**
   - **Cold Open Twist (Ep 1 style):** Start seamlessly in relief/victory, then shatter the mood mid-sentence with a diegetic interruption (`sfx_phone_vibrate` + `sfx_wa_ting` + BGM audio drop + `PhoneChatOverlay`). Do not repeat the Cold Open VO in Scene 1.
   - **Visual Proof Hook (Ep 3 style):** Open tight on a high-stakes UI screen (`ExcelErrorOverlay` `#REF!` + cursor clicking `Version History`) before cutting to the confrontation.
   - **Time/Action Pressure Hook:** Start on `ClockHUD` (`17:55`) or rapid chat spam montage (`BedroomSet` lighting shifting `cozy_morning` -> `cozy_afternoon` -> `cozy_evening_dim`).
2. **UI & Diegetic Storytelling (Keep 2-minute pace snappy):**
   - Use `PhoneChatOverlay` (WA Dark Mode), `TimeSkipCard` (`DAY 1 / 30`, `DAY 5 / 30 — HARI CUTI`), `ClockHUD`, and `ExcelErrorOverlay` to advance plot without bloated exposition dialogue.
   - For crucial cliffhanger WA messages, hold the screen **minimum `3.5–4 seconds`** with a subtle `SlowPushIn` so muted viewers finish reading before the hard cut.
   - Switch camera presets across dialogue (`CloseUp`, `Medium2Shot`, `OverTheShoulder`, `WideShot`, `SlowPushIn`) and break static parking-lot/corridor shots with physical actions (`HelmProp` buckle, `MotorProp`, placing handover folder).
3. **Hard-Cut Cliffhanger Ending (Ep 1–4, final `8–10s` / `~240–300 frames`):**
   - End on a gut-punch line or incoming WA bomb -> **BGM hard cut** + `sfx_bass_drop` + tight reaction `CloseUp` -> black screen **`BERSAMBUNG...`** (do **not** use edutainment `NEXT BAHAS APA?` poll cards in serial drama episodes).
4. **Season Finale End Credits & Post-Credit (`Ep 5` style):**
   - Keep `EndCreditsCard` ultra-compact (**`2–3 seconds` / `60–90 frames`** + `1s` dark gap) specifically so Reels/TikTok viewers don't swipe away before the **Post-Credit**.
   - Cut the Post-Credit **instantaneously** on the cliffhanger word (`"Ja... Jall?"`) with BGM stop + `sfx_bass_drop` -> **`SEASON X — COMING SOON`**.

## 4. Q&A & Story Spin-off Formats

- **IG Story Selfie POV (`15s` / `450 frames`, `prd_story_ijal_qna.md`):** Casual `"guys/gua/lu"` or `"ges/gue"`, direct to front camera, keep right-top area open (`x: 500–1020px, y: 400–1050px`) for native IG Question Box sticker, captions at `y: 1380px`.
- **Reels Tripod Q&A (`±60s` / `1800 frames`, `prd_reels_ijal_qna.md`):** Silent physical camera setup (`0–135f` tap record -> walk to bench) and tap stop at the end (`1725–1800f`), keep upper-middle open (`y: 260–760px`) for Q&A stickers, weave callbacks (`sfx_ding_ironic` on `"evaluasi"`), end by asking viewers for next story ideas.
