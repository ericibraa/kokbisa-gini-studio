# Upload Packaging & Performance Diagnostics (`@kokbisa.gini`)

## 1. Per-Episode Upload Package Template

Use this layout (matching `docs/caption/pre post`) whenever preparing copy for `publisher/` or manual upload:

```text
IG & TT Caption:
<1–2 kalimat hook konflik/penasaran yang nyambung ke frame awal; bukan spoiler ending>

#<SeriesTag> #<TopicTag1> #<TopicTag2> #<NicheTag>

YT Shorts:
Title (<=40 chars ideal, keyword + curiosity): <Judul Singkat>
Description:
<2–3 kalimat konteks cerita/edukasi berisi kata kunci pencarian alami>

<Pertanyaan pemantik komentar / cliffhanger episode lanjut>

Tonton seri lengkapnya di channel @kokbisa.gini!
#Shorts #<SeriesTag> #<TopicTag1> #<TopicTag2>

Pin Comment (IG / TT / YT):
<Pertanyaan spesifik berisiko rendah yang gampang dijawab penonton di komentar>
```

### Packaging & Safe-Zone Guardrails
- **Never expose internal roadmap tags** like `"What-If"` in titles, captions, cards, or thumbnails (`BRAND_AND_STYLE_GUIDE.md`).
- **Respect `9:16` UI safe zones:** keep top `SeriesBadge` around `y: 150–210px`, kinetic subtitles above `y: 1480px` (`y: 1380px` on IG Story Q&A), and right margin `>= 140px` so TikTok/Reels/Shorts action buttons never cover text or stickers.
- **Keep IG/TT hook captions concise:** feeds truncate quickly; front-load the tension or relatable situation in the first ~100 characters without spoiling the episode ending.
- **Avoid generic comment bait** (*"Comment YES!"* / *"Setuju gak?"*). Ask specific questions tied to the episode (*"Kalian pernah ngerasain begadang paling parah berapa jam?"* or *"Menurut kalian Raka mau ngakuin apa?"*).

## 2. Diagnostic Table (Read Native Studio / Insights Metrics)

| Symptom in Analytics | Likely Root Cause | Actionable Fix for Next Episode |
|---|---|---|
| **YT Shorts: Viewed < 55% (Swipe-away > 45%)**, yet stayers watch >75% | **First-frame / 0–3s hook problem**, not a story problem | Cut `vo_delay_frames` before motion, start mid-action or on a striking visual contrast, make Scene 1 card/text readable on mute within 1s |
| **Good 3s hold, sharp drop at 10–25s** | Slow bridge, over-explaining setup, or static camera >4s | Trim setup lines, add a camera cut / cutaway / SFX pattern interrupt every 2–4s, open a curiosity loop earlier |
| **High completion (70%+), low DM Sends / Shares (IG)** | Interesting enough to finish, not "send-worthy" | Add a sharper **"Ini lu banget"** relatable twist, surprising comparison, or practical takeaway someone wants to forward to a friend/coworker |
| **High Reach on Reels, almost zero Profile Visits / Follows** | Standalone curiosity without series/brand identity | Strengthen Ijal / `@kokbisa.gini` visual continuity, tease the recurring series payoff or next poll (`NEXT BAHAS APA?`) |
| **Views flat after strong opening week across multiple posts** | Format fatigue / Anti-Repetitive suppression | Vary environment palette, camera staging, and narrative angle (`CONTENT_ROADMAP.md` theme flexibility rule) instead of reusing the same visual setup |
| **Strong Shorts, weak `16:9` long-form CTR (<4%)** | Packaging mismatch or weak thumbnail contrast | Redesign dedicated `16:9` thumbnail (max 2–3 visual elements + bold curiosity contrast) and title for Browse/Search rather than Shorts style |
