---
name: reels-3d-edutainment
description: >-
  Create stylized 3D clay/matte vertical Instagram Reels and TikTok edutainment
  videos inspired by @aeladalah and animasi-kue-putu, using Remotion, Three.js
  (@remotion/three), Gemini natural Indonesian TTS (gemini-3.8-flash-tts),
  word-level caption sync (gemini-3.5-transcribe), and cream explainer cards.
  Use when creating a new episode in this series (e.g., Klepon, Kue Cubit,
  culinary or explainer shorts), maintaining visual/audio consistency across
  episodes, or upgrading visuals with stylized 3D human/character objects.
---

# Reels 3D Edutainment Series Blueprint

Consistent production standard for `1080×1920`, `30` fps vertical animated Reels/TikTok episodes for `@kokbisa.gini`.
Unified studio workspace: `/home/hotds-eric/Documents/Projects/kokbisa-gini-studio` (all episodes live in `src/episodes/epXX-slug/`, sharing `src/shared/`, `node_modules`, `.venv`, `.env`, and `public/shared/`).
Check `/home/hotds-eric/Documents/Projects/kokbisa-gini-studio/docs/CONTENT_ROADMAP.md` before planning new episodes.

## Non-Negotiable Episode Standards

1. **Tone & POV Structure**
   - Casual, friendly `"kamu"` Indonesian storytelling (`voice="id-id-podcaster-1"` via `gemini-3.8-flash-tts`).
   - By default, use **no named protagonist**—use first-person POV hands (`PovArmHand3D`) and cozy kitchen/studio 3D props. When the user requests characters/people, follow [Character & 3D Upgrade Guide](./references/character-and-3d-extension.md) so the matte clay aesthetic stays cohesive.
2. **6-Scene Narrative Arc (~50–65s total)**
   1. `Scene01-Hook`: Relatable sound, mystery, or everyday question + *"Simpel banget!"*
   2. `Scene02-Bahan`: **`X BAHAN UTAMA`** cream explainer card with staggered spring highlights.
   3. `Scene03-Trik`: Cutaway step-by-step diagram card + bold red warning callout (*"Jangan ...!"*).
   4. `Scene04-Sains` (`KOK BISA?`): Visual mechanics/science cross-section explaining *why* it works.
   5. `Scene05-Hasil`: 3D hero action close-up (unmolding, garnishing, texture reveal).
   6. `Scene06-Closing`: Personal celebration (*"Selamat, kamu berhasil ... sendiri!"*) → *"Gampang kan?"* → **`NEXT ... APA?`** 2-option poll card + *"Komen pilihanmu di bawah!"*.
3. **Hard Technical Rules**
   - `remotion.config.ts`: Always set `Config.setChromiumOpenGlRenderer("swangle")` so headless Linux WebGL renders reliably.
   - Inside `<ThreeCanvas>`: **NEVER use `useFrame()`**. Drive all camera, prop, particle, and character motion deterministically from `useCurrentFrame()`. Always include `CameraRig` (`lookAt`) so vertical framing centers props cleanly below top badges/cards.
   - Inside `Interactive.create({ Component, layout: "absolute-fill" })`: do not declare `style`, `width`, or `height` on the component's public prop type if external props fail `Interactive`, or keep `style?: React.CSSProperties` internal-only on the inner component.
   - **No native OS color emojis** (`🎉`, `😋`, `👇`, `✨`) inside canvas/cards—use crisp inline SVG vectors or clean arrows (`↓`, `⚠`, `1.`, `2.`) so Linux headless renders razor-sharp.
   - **Dynamic Episode Themes & Moods:** Adapt the 3D environment, lighting, and color tone to each episode's story (do not lock into Ep 1's kitchen palette), prioritize live unobstructed 3D character acting and varied camera angles (inspired by `@jadi.gini.yaa`), and **never expose internal roadmap tags like `"What-If"`** in on-screen UI, thumbnails, or narration.

## Production Workflow

1. **Add Episode Inside `kokbisa-gini-studio`**
   - Do **not** scaffold a new npm repository per episode. Create `src/episodes/<epXX-slug>/` (`script.json`, `data.ts`, `props3D.tsx`, `Video.tsx`, `Thumbnail.tsx`, `scenes/Scene01..06.tsx`) and `public/episodes/<epXX-slug>/` inside `/home/hotds-eric/Documents/Projects/kokbisa-gini-studio`.
   - Reuse `src/shared/` (`CreamExplainerCard`, `FloatingCaptions`, `ThumbnailFrame`, `StudioBase3D`, `fonts.ts`) and `.env` (`GEMINI_API_KEY`) without ever printing or committing secrets.
2. **Generate Natural Voiceover, Word Timings & SFX**
   - Put the 6-scene script in `src/episodes/<epXX-slug>/script.json` and run `.venv/bin/python scripts/generate_audio.py --episode <epXX-slug>` following [Audio & TTS Pipeline](./references/audio-tts-pipeline.md) to synthesize `public/episodes/<epXX-slug>/audio/scene1.mp3`..`scene6.mp3` and `src/episodes/<epXX-slug>/timing.json`.
   - Read the exact word frame cues from `timing.json` **before** authoring scenes so pops, highlights, and camera cuts land on the exact spoken words.
3. **Implement Visuals & Scenes**
   - Apply exact colors, fonts, card layouts, caption styling, and 3D `CameraRig` rules from [Visual Style & Components](./references/visual-style-and-components.md).
4. **Assemble & Verify Visually**
   - Wire all 6 scenes in `<TransitionSeries>` (`12`-frame `fade()` / `slide({ direction: "from-right" })` transitions) plus `<Track name="Background Music">` with hook ducking and outro fade.
   - Run `npm run lint` (`eslint src && tsc`) and `npx remotion compositions`.
   - Render 10–12 sample PNG frames across all scenes via `@remotion/renderer` (`gl: "swangle"`) and visually inspect **every PNG** with `read_file` to catch any sleeve/prop occlusion, badge overlap, or emoji blur before final render.
5. **Export Final Video & Keep Studio Ready**
   - Clean preview folder, re-run `npm run lint`, start `npx remotion studio --no-open` as a daemon, and render `npx remotion render <MainCompId> out/<slug>.mp4 --concurrency=8`.
   - Report clickable `file://` links to the final MP4 and key files, and remind the user to set the episode folder as their active workspace.

## Detailed References

- Visual tokens, fonts, cards, captions & 3D framing: [visual-style-and-components.md](./references/visual-style-and-components.md)
- Gemini TTS (`gemini-3.8-flash-tts`), `gemini-3.5-transcribe` & SFX mix: [audio-tts-pipeline.md](./references/audio-tts-pipeline.md)
- Future visual upgrades & stylized 3D human/character objects: [character-and-3d-extension.md](./references/character-and-3d-extension.md)
