---
name: kokbisa-platform-algorithm
description: >-
  Applies Instagram Reels, YouTube Shorts/Long-Form, TikTok, and Facebook Reels
  algorithm mechanics, packaging, upload metadata, and performance diagnostics
  for @kokbisa.gini. Use when planning episodes, optimizing hooks/retention,
  writing titles/captions/thumbnails, diagnosing low views, or repurposing
  shorts into long-form compilations.
---

# Platform Algorithm & Packaging Playbook (`@kokbisa.gini`)

Do not treat Instagram Reels, YouTube Shorts, TikTok, and Facebook Reels as identical feeds. Even when exporting one core animation from `kokbisa-gini-studio`, **hooks, packaging, captions, and success metrics differ by platform**.

## Step 0 — Read Studio Baseline & References

1. Check [BRAND_AND_STYLE_GUIDE.md](../../../docs/BRAND_AND_STYLE_GUIDE.md) and [CONTENT_ROADMAP.md](../../../docs/CONTENT_ROADMAP.md) for `@kokbisa.gini`'s 4-platform distribution rules and viral filters.
2. Read [platform-signals-matrix.md](./references/platform-signals-matrix.md) for ranking signals and retention benchmarks per platform.
3. Read [packaging-and-diagnostics.md](./references/packaging-and-diagnostics.md) when preparing upload metadata or diagnosing why a video underperformed.

## Core Principles Across All 4 Platforms

1. **Always export clean raw MP4 from `out/`:** never cross-post a file downloaded from another platform with a watermark (TikTok/CapCut/IG logo triggers distribution suppression at the eligibility gate).
2. **Design frame 0 for mute + motion:** if `vo_delay_frames` > 0 (e.g. `24–36` frames in Season 2), ensure visual motion, Cold Open action, or on-screen UI/hook text appears immediately on frame 0 so swipe-away doesn't trigger before speech starts.
3. **Pattern interrupts every 2–4 seconds:** vertical feeds punish static frames (`30` fps studio camera preset shifts `CloseUp`/`Medium2Shot`/`OverTheShoulder`, pop cards, `PhoneChatOverlay`, `ClockHUD`, reaction cuts, SFX shifts).
4. **Serial retention & Post-Credit protection (`±2 min` dramas):** for `±2 minute` episodes (within TikTok/Reels/Shorts 3-min caps), keep `EndCreditsCard` to **`2–3 seconds` (`60–90` frames)** before a Post-Credit so viewers don't swipe off thinking the video is over, and hold critical WA/UI reveals for **`3.5–4 seconds`** so muted viewers finish reading.
5. **Novelty & Information Gain:** avoid copy-pasting identical templates or recycled hooks across episodes; YouTube's anti-repetitive detection and Meta's originality rules reward distinct environments, lighting moods, and narrative angles per episode.
6. **Shorts and Long-Form are separate engines on YouTube:** do not expect Shorts views to automatically boost long-form `16:9` compilations (`kar-full-movie` / `promo-yt-full-story`); bridge viewers deliberately via pin comments, descriptions, and search-friendly titles.

## Quick Routing by Task

- **Before writing/animating an episode:** run the **3 Viral Filters** (`Universal Relatable 0–2s`, `Visualizable Cutaway / Acting`, `"OHHH PANTESAN!" / Relate` share trigger) and pick the primary growth lever:
  - Want **IG non-follower discovery** -> build a moment people forward via **DM Sends** (*"Ini lu banget"*, mind-blowing everyday fact, or relatable office conflict).
  - Want **YT Shorts scale** -> engineer **Viewed vs Swiped Away (>=75%)** in seconds 0–3 + **>=70% completion / >100% replay loop**.
  - Want **TikTok FYP + Search** -> **~1s hook** + keywords spoken aloud, on-screen, and in caption.
  - Want **FB Reels monetization** -> clean 100% original 3D animation + procedural copyright-free BGM/SFX (`public/shared/sfx/`).
- **Ready to publish:** generate the 3-platform packaging block using `packaging-and-diagnostics.md` (IG & TT hook caption, YT title `<=40` visible chars + description + pin comment, 4:5 cover check via `ThumbnailFrame.tsx`).
- **Post-publish review:** ask the user for native Studio/Insights numbers (*Viewed vs Swiped Away*, *AVD/completion*, *Sends per reach*, *Shares/Saves*) and map the bottleneck using the diagnostic table in `packaging-and-diagnostics.md`.
