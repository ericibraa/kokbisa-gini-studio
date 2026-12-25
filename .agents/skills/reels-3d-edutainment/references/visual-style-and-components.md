# Visual Style & Reusable Components

Consistent visual identity established in `/home/hotds-eric/Documents/Projects/animasi-kue-putu`.

## 1. Color Tokens

| Role | Hex | Notes |
| :--- | :--- | :--- |
| Cream Card Surface | `#faf3e0` | Primary explainer card background |
| Active Tile / Highlight Fill | `#ffffff` / `#f5ebd3` | Muted cream when inactive (`opacity: 0.5–0.72`) |
| Pill Badge Yellow | `#fbbf24` (or `#fde047`) | Overlapping tilted header (`rotate(-1.5deg)`) + active caption word |
| Pill 3D Lip Shadow | `#b45309` / `#d97706` | Crisp `boxShadow: "0 6px 0 #b45309"` |
| Dark Comic Ink Border | `#1c1917` / `#292524` | `4px`–`5px` borders + `8px` caption stroke |
| Kitchen Tabletop Teal | `#1b7a72` | Prep surface with `#9a5b2c` wood edge trim |
| Wall Sage / Night Mood | `#3a5a57` / `#33294d` | Warm studio wall with `#b45309` dado rail |
| POV Sleeve Purple / Cuff | `#6d4aff` / `#8b5cf6` | Signature creator sleeve reaching from bottom-right |
| Victory Lime / Warning Red | `#a3e635` / `#fee2e2` + `#dc2626` | Celebration badge & warning callout box |

## 2. Typography (`src/lib/fonts.ts`)

Always load Google Fonts via `@remotion/google-fonts`:
- **Display & Subtitles (`displayFont`):** `Fredoka`, weights `["600", "700"]`
- **Body & Card Subtitles (`bodyFont`):** `Plus Jakarta Sans`, weights `["500", "600", "700", "800"]`
- **Step Badges / Numbers (`monoFont`):** `JetBrains Mono`, weight `["700"]`

## 3. Card & Caption UI Specs

- **`TopPillBadge`:** Centered at `top = 128`, `zIndex: 35`, spring scale `0.76 -> 1`, `4px solid #1c1917`, `borderRadius: 24`, `padding: "12px 34px"`.
- **`CreamExplainerCard`:**
  - Backdrop overlay: `rgba(15, 23, 26, 0.42)` + `backdropFilter: "blur(8px)"`, `zIndex: 30`.
  - Card container: `width: 870`, `top: 250–265`, `#faf3e0`, `5px solid #292524`, `borderRadius: 36`, overlapping top pill badge at `top: -40`, `rotate(-1.5deg)`.
  - Inside `children`, prefer crisp inline `<svg>` cutaway diagrams + numbered rows rather than dense text paragraphs.
- **`FloatingCaptions` (`src/components/FloatingCaptions.tsx`):**
  - Uses `createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: 950, breakOnSilenceAfterMilliseconds: 420 })`.
  - Positioned at `bottom: 290`, `left: 80`, `right: 110`, `maxWidth: 860`, `zIndex: 45`.
  - Style: `fontSize: 54`, `fontWeight: 700`, `lineHeight: 1.2`, `WebkitTextStroke: "8px #1c1917"`, `paintOrder: "stroke fill"`, `textShadow: "0 6px 16px rgba(0, 0, 0, 0.85)"`.
  - Active spoken word window (`currentMs >= token.fromMs && currentMs <= token.toMs + 70`) swaps `#ffffff` → `#fbbf24`.

## 4. 3D Framing & CameraRig Rules (`@remotion/three`)

1. **Always use `CameraRig`** (via `useThree((s) => s.camera)`) calling `.position.set(...)` and `.lookAt(...)` every frame—default R3F `[0, 0, 0]` target crops tall objects under the top badge.
2. **Hero Framing (no center card):** Aim `target` around `[0, 1.05..1.15, -0.35]` with `camera.z ≈ 4.6..5.8`, `fov: 42`.
3. **Blurred Backdrop Framing (under `CreamExplainerCard`):** Raise `target.y` to `1.4..1.55` so tabletop props drop cleanly into the lower-mid window below the card and above captions.
4. **Right-Hand Forearm Orientation (`PovArmHand3D`):** Extend the purple sweater capsule strictly toward `+X` / `-Y` (`[1.06, 0, 0]` inside an angled forearm group) so rotating the hand never swings the sleeve across the center of the camera lens.
5. **Organic Micro-Details:** Represent garnishes/powders/sprinkles as clusters of tilted small geometries (e.g., scattered boxes for `kelapa parut`) rather than large smooth spheres that look like marbles.
