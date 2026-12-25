# Platform Signals & Benchmarks Matrix

Distilled from `@kokbisa.gini`'s brand strategy (`BRAND_AND_STYLE_GUIDE.md`) and verified platform playbooks (`reels-script`, `instagram-growth`, `tiktok-script`, `youtube-shorts`, `claude-youtube`). Re-verify volatile platform caps quarterly.

## 1. Instagram Reels (Discovery + DM Sends Engine)

- **Core truth:** Distribution is primarily AI recommendation to **non-followers** (~94% discovery-driven); follower count does not guarantee reach on a bad Reel.
- **Ranking hierarchy:**
  1. **Watch time / watch-through** (first ~3s decide push vs throttle; rewatches amplify).
  2. **Sends per reach (DM shares)** — weighted roughly **3–5× higher than likes** for reaching new non-follower audiences.
  3. **Saves, comments, likes** — saves signal practical/reference value; comments reinforce engagement.
- **Eligibility gates:** original content, **zero watermarks** from TikTok/CapCut, audio present, clear niche categorization.
- **Packaging rules for `@kokbisa.gini`:**
  - Safe-zone `4:5` cover frame (`ThumbnailFrame.tsx`) — the cover cannot be edited cleanly across grid/feed after publish without planning it up front.
  - Use **Add Topics** (3 relevant topics) and **Upload at highest quality**.
  - Consider **Trial Reels** to test risky new hooks/topics on non-followers before pushing to followers.

## 2. YouTube Shorts & Long-Form (Dual-Engine Architecture)

- **Decoupled engines:** YouTube separated Shorts and long-form recommendation systems. Shorts no longer directly boost long-form recommendations, and a flopped Short does not drag down long-form.
- **Shorts Explore & Exploit (first ~30–60 minutes):**
  - Tested on a small interest-based seed cohort; expands progressively if swipe-away stays low.
  - **Primary metric = Viewed vs Swiped Away** (aim **>=75% Viewed**; `<50%` at 10–15s = broken opening hook).
  - **Completion / Average Percentage Viewed:** aim **>=70%** (`>100%` means replays/loops, a major boost).
  - **Healthy swipe-away rate:** `10–30%`; `>40%` signals a first-frame/hook problem.
  - **Content decay & novelty:** older Shorts (~28–30+ days) decay in feed; YouTube's anti-repetitive detection suppresses recycled templates without new information gain.
  - **View counting (post March 2025):** raw plays count immediately, so track **Engaged Views** in Studio (drives YPP and Shorts revenue sharing).
- **Shorts Search & Long-Form Bridge:**
  - Shorts rank in YouTube Search and Google mobile results; captions and spoken words are indexed.
  - Keep Shorts title **20–40 characters (4–6 words)** so the punch isn't cut off on mobile, while including searchable keywords.
  - Long-form compilations (`16:9`, 8+ minutes for mid-roll eligibility) follow **Browse + Suggested + Search** rules: thumbnail + title **CTR** (4–6% average, 7–10% good, 10%+ exceptional) and **AVD** (aim >50%, <40% loses priority; first 30s retention >=70%).

## 3. TikTok (Brutal 1-Second Hook + Search SEO)

- **Ranking hierarchy:** Completion rate / watch time -> Rewatches / loops -> Shares -> Comments (especially reply chains) -> Saves & follows.
- **Hook window:** **~1 second** to stop scroll (first 3s decide the batch test). Zero logo/warmup; start in motion + visual contrast + text.
- **Native feel vs ad feel:** overly polished corporate ad aesthetics get scrolled; relatable, slightly raw, punchy storytelling (like Ijal's everyday office/life problems) fits TikTok natively.
- **TikTok Search SEO:** TikTok indexes **spoken words**, **on-screen text**, and **caption + niche hashtags**. Say the core topic keyword out loud early and include it in `FloatingCaptions` / card header.
- **Monetization fit:** pair relevant everyday/food/office episodes with **TikTok Affiliate** or series hooks where natural.

## 4. Facebook Reels (Originality & Completion)

- **Key advantage for `@kokbisa.gini`:** 100% original 3D animation + procedural copyright-free BGM/SFX (`public/shared/sfx/`) protects eligibility for **Facebook Content Monetization**.
- **Focus signals:** watch-through, shares to Groups/Friends, and clean native MP4 uploads without third-party watermarks or recycled cross-platform UI overlays.
