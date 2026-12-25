# Upgrading Visuals & Adding 3D Characters

Use this guide when extending the base POV format with stylized 3D human characters, richer environments, or upgraded lighting/materials while keeping the series cohesive.

## 1. Visual Cohesion Rules for Characters

When introducing characters (e.g., street vendor, home baker, narrator avatar):
- **Match the Matte Clay Aesthetic:** Use smooth rounded primitives (`capsuleGeometry`, `sphereGeometry`, `cylinderGeometry`, `torusGeometry`) with matte `meshStandardMaterial` (`roughness: 0.65–0.85`, `metalness: 0..0.15`), avoiding sharp unchamfered cubes on skin/clothing or photoreal uncanny textures.
- **Keep Brand Palette Continuity:** Anchor character outfits and props to the established palette (e.g., purple `#6d4aff` / `#8b5cf6` sweater, warm tan skin `#d29968`, teal `#1b7a72` apron, cream `#faf3e0` hat/towel) so characters feel native to the POV world.
- **Official Channel Mascot (`IjalCharacter3D`):** Stored in `/home/hotds-eric/Documents/Projects/kokbisa-gini-studio/src/shared/three/IjalCharacter3D.tsx` (reference sheet: `branding/ijal-official-sheet.jpg`).
  - Features: squircle clay head, `?`-shaped curved hair tuft, golden-yellow round glasses (`#fbbf24`), purple knitted sweater (`#6d4aff` / `#8b5cf6`) with cream collar (`#faf3e0`), slate pants, and white-amber sneakers.
  - Use `expression` (`"neutral" | "curious" | "aha" | "sleepy" | "shocked"`) and `pose` (`"idle" | "thinking" | "talking" | "walking" | "holding_mug"`) driven deterministically from `useCurrentFrame()`.
- **No Extra Unnamed Mascots Unless Needed:** Ijal is the consistent host across episodes; supporting side characters should match the same matte clay proportions.

## 2. Deterministic Character Animation in Remotion

`useFrame()` is **forbidden** inside `<ThreeCanvas>`. Drive every character joint and expression cleanly from `useCurrentFrame()`:

```tsx
const blink = frame % 95 >= 91 ? 0.15 : 1; // quick eye-blink scaleY
const bobY = Math.sin(frame * 0.08) * 0.03; // gentle breathing idle
const headNod = interpolate(frame, [40, 52, 64], [0, 0.18, 0], {
  easing: Easing.inOut(Easing.sin),
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
});
```

### Recommended Modular Component Layout (`src/components/three/`)
- `CozyEnvironment3D.tsx`: Lighting rig (`CozyLighting`), `CameraRig`, modular backdrops (day kitchen, night cart street, science lab bench).
- `CharacterParts3D.tsx`: Reusable `StylizedHead3D` (with blink eyes, rounded nose, optional headwear/glasses), `TorsoAndOutfit3D`, and articulated `ArmRig3D` / `PovArmHand3D` accepting rotation angles (`shoulderRot`, `elbowRot`, `headRot`).
- `<Episode>Props3D.tsx`: Episode-specific hero items (steamer, wok, blender, molecules, etc.).

## 3. Safe Framing with Characters

- Keep upper third (`top: 0..240px`) clear for `TopPillBadge` and lower zone (`bottom: 0..380px`) uncluttered for `FloatingCaptions`.
- When switching from a wide character shot (`Scene01` / `Scene05`) into a `CreamExplainerCard` (`Scene02` / `Scene03` / `Scene04` / `Scene06B`), either transition `CameraRig` `target.y` higher (`+0.35`) or fade a soft `backdropFilter: "blur(8px)"` scrim behind the card so the character stays softly visible underneath rather than clashing with card typography.

## 4. Visual Polish Checklist Before Upgrade Renders

- Add three-point / rim lighting (`ambientLight` warm base + key `directionalLight` with `castShadow` + cool/mint rim `directionalLight` + warm `pointLight` accent).
- Render test stills for new character poses across early, mid, and transition frames (`--gl=swangle` via `remotion.config.ts`) and inspect with `read_file` to verify limbs do not clip props or block the camera lens.
