---
name: kokbisa-indonesian-scriptwriter
description: >-
  Writes, rewrites, and humanizes natural spoken Indonesian video scripts and
  captions for @kokbisa.gini (edutainment, data/chart explainers, Season 2
  multi-character Ijal dramas, and Q&A Story/Reels) without AI-slop, formatted
  directly for Remotion and generate_audio.py (script.json). Use when drafting,
  fixing, or polishing scripts, hooks, dialogue, or captions for kokbisa-gini-studio.
---

# Indonesian Scriptwriter for `@kokbisa.gini`

Write scripts meant to be **heard out loud via TTS and read in Kinetic/Floating Captions**, never like translated essays or generic marketing copy. Match the studio's active series format while keeping dialogue alive, concise, and free of AI-slop.

## Step 0 — Read Studio Context & Rules

Before writing or editing any script:
1. Check [BRAND_AND_STYLE_GUIDE.md](../../../docs/BRAND_AND_STYLE_GUIDE.md) and [CONTENT_ROADMAP.md](../../../docs/CONTENT_ROADMAP.md).
2. For **Ijal multi-character serial dramas or Q&A spin-offs**, load [season2-drama-blueprint.md](./references/season2-drama-blueprint.md) (distilled from Season 2 & Q&A PRDs).
3. Load [anti-slop-indonesia.md](./references/anti-slop-indonesia.md) to eliminate robotic phrasing without over-sterilizing character voices.
4. Load [tts-and-script-schema.md](./references/tts-and-script-schema.md) when outputting `script.json` for `scripts/generate_audio.py`.

## Step 1 — Pick the Active Format Mode

| Mode | Duration & Structure | Ratio & POV | Closing Format |
|---|---|---|---|
| **1. Edutainment / Baca Grafik** (`ep01–ep06`) | `~50–65s`, 6-Scene arc (`Hook -> Bahan -> Trik -> Sains -> Hasil -> Closing`) | 100% Narrator (`id-id-podcaster-1`), sapaan `"kamu"` | `"Gampang kan?"` + poll `NEXT BAHAS APA?` (2 opsi) |
| **2. Drama Serial Multi-Karakter** (`Cerita Ijal • S2+`) | `±2 min` (`~108–140s`), Cold Open / Visual Hook -> Scene 1..3/5 | **`85% Dialog / 15% VO`** (atau 0% VO penuh dialog); `"gua/lu"` (rekan) vs `"saya/Pak/Bu/Mas"` (atasan); voices in `kar-voices.json` | **Hard-cut cliffhanger (`8–10s`)** -> `sfx_bass_drop` + `BERSAMBUNG...` (atau `2–3s` EndCredits + Post-Credit di finale) |
| **3. Q&A Story / Reels Selingan** (`story-ijal-qna`, `reels-ijal-qna`) | `15s` (IG Story POV) atau `±60s` (Tripod Vlog) | `Ijal` bicara langsung (`"guys/gua/lu"` atau `"ges/gue"`) | Tanya ide cerita berikutnya + ruang kosong stiker IG |

## Step 2 — Engineer Retention with the WATCH Flow (Per Mode)

1. **W — Win the first 3 seconds (3 Hook Variants):**
   - Never open with *"Halo guys"*, *"Selamat datang"*, or *"Di era modern ini..."*.
   - **Edutainment / Baca Grafik:** layer **Visual action/chart + On-screen headline + Spoken hook** on frame 1; draft 3 hook variants (contrast/mistake, curiosity gap, direct stakes).
   - **Drama Serial:** use a **Cold Open Twist** (calm moment shattered mid-sentence by WA audio drop), **Visual Proof Hook** (tight shot on `#REF!` / `Version History` or `ClockHUD` `17:55`), or **Direct Stakes Line**. Draft 3 opening/cold-open variants when planning a new episode.
2. **A — Arc with escalation & visual pacing:**
   - **Edutainment / Baca Grafik:** bridge quickly into mechanics; cite exact verified numbers (no hallucinated stats) translated into human scale (*"naik tiga kali lipat"*).
   - **Drama Serial:** keep narrator VO minimal (`15%` or `0%`) and **never have the narrator describe what is already on screen**—VO delivers irony or inner meaning only. Let `PhoneChatOverlay`, `TimeSkipCard`, `ClockHUD`, `ExcelErrorOverlay`, and camera preset shifts (`CloseUp`, `Medium2Shot`, `OverTheShoulder`) carry momentum.
3. **T — Two tracks (Sound-off + Sound-on):**
   - Respect `9:16` safe zones (`SeriesBadge` `y: 150–210px`, captions above `y: 1480px`, right margin `>= 140px`).
   - Hold critical `PhoneChatOverlay` messages for **`3.5–4 seconds`** (with subtle push-in) so muted viewers finish reading before cuts.
4. **C — Cash the promise / earn the escalation:**
   - Pay off the hook directly. In drama, give the protagonist an active, grounded counter-move (showing `Version History`, bringing complete handover documentation, asking for written policy) instead of passive whining.
5. **H — Hold the loop, cliffhanger, or comment driver:**
   - **Edutainment:** circular hook tie-back or `NEXT BAHAS APA?` 2-choice poll.
   - **Drama Serial:** `8–10s` hard-cut cliffhanger (`BGM hard cut + sfx_bass_drop`) -> `BERSAMBUNG...`. For season finales, keep `EndCreditsCard` to **`2–3s`** before the **Post-Credit** so viewers don't swipe off early.

## Step 3 — Run the Anti-Slop & TTS Gate

Run these checks before finalizing (details in [anti-slop-indonesia.md](./references/anti-slop-indonesia.md)):
1. **No AI-slop tells:** strip *"bukan hanya X, melainkan Y"*, *"mari kita selami"*, *"hal ini menjadi pengingat bahwa..."*, forced 3-item moral lessons, and formal loanwords (*krusial, fundamental, esensial*) in casual speech.
2. **Do not over-sterilize:** preserve natural particles (*sih, deh, kok, tuh, lho, eh*), pauses (`...`), and character voices (Pak Hendra's subtle corporate guilt-tripping vs Lole's dry humor vs Bu Sinta's procedural clarity).
3. **TTS pronunciation safety:** spell `"gua/lu"` (not `"gw"`), `"tiga D"`, `"dua puluh empat jam"`, `"seratus persen"` inside `text` read by `generate_audio.py`, avoid `%`/`&`/`/` symbols in spoken text, and write `style` acting notes in descriptive English.
4. **No OS color emojis** inside video cards or Remotion strings (`🎉`, `👇`); keep emojis only for social captions if needed.

## Output Checklist

Deliver only what the user asked for:
- **Planning / draft:** 3 hook or cold-open variants + scene-by-scene script with VO/dialog ratio & visual/UI/SFX cues.
- **Production (`src/episodes/<slug>/script.json`):** valid JSON per `tts-and-script-schema.md`, verified `kar-voices.json` IDs, realistic `pause_after_ms` and `vo_delay_frames`.
- **Upload package (when requested):** IG/TT hook caption, YT Shorts title (`<=40` visible chars) + description, and episode-specific pin comment.
