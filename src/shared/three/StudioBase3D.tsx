import React, { useEffect, useLayoutEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { useStudioFastPreview } from "./useStudioFastPreview";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type CameraPresetName =
  | "CloseUp"
  | "MediumWide"
  | "OverTheShoulder"
  | "Tracking"
  | "Medium2Shot"
  | "SlowPushIn";

export type LightingMood =
  | "warm_bright"
  | "day_neutral"
  | "tense_dim"
  | "office_day"
  | "sunset_orange"
  | "night_overtime"
  | "morning_bright"
  | "outdoor_daylight";

const SceneToneMapping3D: React.FC<{ readonly exposure?: number }> = ({ exposure = 1.06 }) => {
  const gl = useThree((state) => state.gl);
  gl.toneMapping = THREE.ACESFilmicToneMapping;
  gl.toneMappingExposure = exposure;
  gl.outputColorSpace = THREE.SRGBColorSpace;
  return null;
};

// A camera can move imperatively without changing a mesh prop. Schedule a
// draw after the R3F commit, including paused seeks and backward jumps.
function PreviewFrame() {
  const frame = useCurrentFrame();
  const invalidate = useThree((state) => state.invalidate);
  useLayoutEffect(() => invalidate(), [frame, invalidate]);
  return null;
}

export const StudioCanvas3D: React.FC<{
  readonly width: number;
  readonly height: number;
  readonly camera?: { readonly position: [number, number, number]; readonly fov?: number };
  readonly backgroundColor?: string;
  readonly supportsFastPreview?: boolean;
  readonly fullQualityPass?: React.ReactNode;
  readonly cinematicToneMapping?: boolean;
  readonly toneMappingExposure?: number;
  readonly children: React.ReactNode;
}> = ({
  width,
  height,
  camera = { position: [0, 1.5, 3], fov: 44 },
  backgroundColor,
  supportsFastPreview = false,
  fullQualityPass,
  cinematicToneMapping = false,
  toneMappingExposure = 1.06,
  children,
}) => {
  const { fast, interactive } = useStudioFastPreview(supportsFastPreview);
  return (
    <ThreeCanvas
      key={fast ? "fast" : "full"}
      dpr={fast ? 0.5 : undefined}
      frameloop={interactive ? "demand" : undefined}
      width={width}
      height={height}
      shadows={fast ? false : "soft"}
      gl={{ antialias: !fast }}
      camera={camera}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {cinematicToneMapping && <SceneToneMapping3D exposure={toneMappingExposure} />}
      {interactive && <PreviewFrame />}
      {!fast && fullQualityPass}
      {children}
    </ThreeCanvas>
  );
};

export const CameraRig: React.FC<{
  readonly position: [number, number, number];
  readonly target: [number, number, number];
  readonly fov?: number;
  /** Optional Dutch-angle roll in degrees around optical axis (0 = level tripod). */
  readonly rollDeg?: number;
}> = ({ position, target, fov, rollDeg = 0 }) => {
  const camera = useThree((state) => state.camera);
  camera.position.set(position[0], position[1], position[2]);
  if (fov !== undefined && camera instanceof THREE.PerspectiveCamera && camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.up.set(0, 1, 0);
  camera.lookAt(target[0], target[1], target[2]);
  if (Math.abs(rollDeg) > 0.001) {
    camera.rotateZ(THREE.MathUtils.degToRad(rollDeg));
  }
  return null;
};

export const CinematicCameraRig: React.FC<{
  readonly fromPosition: [number, number, number];
  readonly toPosition?: [number, number, number];
  readonly fromTarget: [number, number, number];
  readonly toTarget?: [number, number, number];
  readonly startFrame?: number;
  readonly endFrame?: number;
  readonly fov?: number;
  /** Optional animated FOV (crash zoom / dolly-zoom Vertigo effect). */
  readonly fromFov?: number;
  readonly toFov?: number;
  /** Optional animated Dutch-angle roll in degrees (e.g. 3..5 for tense office moments; 0 at PT Nusantara). */
  readonly fromRollDeg?: number;
  readonly toRollDeg?: number;
  readonly easing?: "linear" | "easeInOut" | "easeOut";
  readonly handheldDrift?: number;
  readonly shakeAmount?: number;
}> = ({
  fromPosition,
  toPosition = fromPosition,
  fromTarget,
  toTarget = fromTarget,
  startFrame = 0,
  endFrame = 90,
  fov,
  fromFov,
  toFov,
  fromRollDeg = 0,
  toRollDeg = fromRollDeg,
  easing = "easeInOut",
  handheldDrift = 0,
  shakeAmount = 0,
}) => {
  const frame = useCurrentFrame();
  const safeEnd = Math.max(startFrame + 1, endFrame);
  const easeFn =
    easing === "linear"
      ? undefined
      : easing === "easeOut"
        ? Easing.out(Easing.cubic)
        : Easing.inOut(Easing.cubic);

  const progress = interpolate(frame, [startFrame, safeEnd], [0, 1], {
    easing: easeFn,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const driftX = handheldDrift > 0 ? Math.sin(frame * 0.045) * handheldDrift : 0;
  const driftY = handheldDrift > 0 ? Math.cos(frame * 0.035) * handheldDrift * 0.6 : 0;
  const shakeX = shakeAmount > 0 ? (Math.sin(frame * 2.9) * 0.65 + Math.cos(frame * 4.7) * 0.35) * shakeAmount : 0;
  const shakeY = shakeAmount > 0 ? (Math.cos(frame * 3.4) * 0.7 + Math.sin(frame * 5.3) * 0.3) * shakeAmount : 0;

  const pos: [number, number, number] = [
    fromPosition[0] + (toPosition[0] - fromPosition[0]) * progress + driftX + shakeX,
    fromPosition[1] + (toPosition[1] - fromPosition[1]) * progress + driftY + shakeY,
    fromPosition[2] + (toPosition[2] - fromPosition[2]) * progress,
  ];
  const tgt: [number, number, number] = [
    fromTarget[0] + (toTarget[0] - fromTarget[0]) * progress + shakeX * 0.6,
    fromTarget[1] + (toTarget[1] - fromTarget[1]) * progress + shakeY * 0.6,
    fromTarget[2] + (toTarget[2] - fromTarget[2]) * progress,
  ];

  const startFovVal = fromFov ?? fov;
  const endFovVal = toFov ?? startFovVal;
  const resolvedFov =
    startFovVal !== undefined && endFovVal !== undefined
      ? startFovVal + (endFovVal - startFovVal) * progress
      : undefined;
  const resolvedRoll = fromRollDeg + (toRollDeg - fromRollDeg) * progress;

  return <CameraRig position={pos} target={tgt} fov={resolvedFov} rollDeg={resolvedRoll} />;
};

const lerpColorHex = (hexA: string, hexB: string, t: number): string => {
  const cA = new THREE.Color(hexA);
  const cB = new THREE.Color(hexB);
  cA.lerp(cB, Math.max(0, Math.min(1, t)));
  return `#${cA.getHexString()}`;
};

type MoodLightingSpec = {
  readonly fogColor: string;
  readonly keyColor: string;
  readonly fillColor: string;
  readonly rimColor: string;
  readonly ambientColor: string;
  readonly hemiGround: string;
  readonly ambientIntensity: number;
  readonly keyIntensity: number;
  readonly fillIntensity: number;
  readonly rimIntensity: number;
};

const MOOD_PRESETS: Record<LightingMood, MoodLightingSpec> = {
  warm_bright: {
    fogColor: "#f7ead5",
    keyColor: "#ffdfad",
    fillColor: "#cfe0ff",
    rimColor: "#fde68a",
    ambientColor: "#fff2db",
    hemiGround: "#78716c",
    ambientIntensity: 0.34,
    keyIntensity: 1.85,
    fillIntensity: 0.4,
    rimIntensity: 1.35,
  },
  day_neutral: {
    fogColor: "#dce6f2",
    keyColor: "#fffbf2",
    fillColor: "#b8d0ff",
    rimColor: "#e0f2fe",
    ambientColor: "#e2ecff",
    hemiGround: "#78716c",
    ambientIntensity: 0.32,
    keyIntensity: 1.65,
    fillIntensity: 0.38,
    rimIntensity: 1.3,
  },
  office_day: {
    fogColor: "#dce6f2",
    keyColor: "#fffbf2",
    fillColor: "#b8d0ff",
    rimColor: "#e0f2fe",
    ambientColor: "#e2ecff",
    hemiGround: "#78716c",
    ambientIntensity: 0.32,
    keyIntensity: 1.65,
    fillIntensity: 0.38,
    rimIntensity: 1.3,
  },
  sunset_orange: {
    fogColor: "#f2d2b6",
    keyColor: "#ff9e5e",
    fillColor: "#9cb5f0",
    rimColor: "#fdba74",
    ambientColor: "#fed7aa",
    hemiGround: "#6b4f4b",
    ambientIntensity: 0.28,
    keyIntensity: 1.82,
    fillIntensity: 0.35,
    rimIntensity: 1.48,
  },
  night_overtime: {
    fogColor: "#0c1426",
    keyColor: "#3b6fc2",
    fillColor: "#2e4b7d",
    rimColor: "#38bdf8",
    ambientColor: "#60a5fa",
    hemiGround: "#172033",
    // Explicit PRD spec: very low cool blue ambient (~0.15) so desk lamp & monitor glow carry the scene
    ambientIntensity: 0.15,
    keyIntensity: 0.48,
    fillIntensity: 0.24,
    rimIntensity: 1.75,
  },
  tense_dim: {
    fogColor: "#162038",
    keyColor: "#7aa2e3",
    fillColor: "#6b93d6",
    rimColor: "#38bdf8",
    ambientColor: "#cbd5e1",
    hemiGround: "#334155",
    ambientIntensity: 0.28,
    keyIntensity: 1.05,
    fillIntensity: 0.36,
    rimIntensity: 2.2,
  },
  morning_bright: {
    fogColor: "#edf5ff",
    keyColor: "#fffbeb",
    fillColor: "#dbeafe",
    rimColor: "#fef08a",
    ambientColor: "#ffffff",
    hemiGround: "#94a3b8",
    ambientIntensity: 0.35,
    keyIntensity: 2.1,
    fillIntensity: 0.44,
    rimIntensity: 1.55,
  },
  outdoor_daylight: {
    fogColor: "#dff1ff",
    keyColor: "#fffdf4",
    fillColor: "#bae6fd",
    rimColor: "#fde68a",
    ambientColor: "#f8fafc",
    hemiGround: "#94a3b8",
    ambientIntensity: 0.44,
    keyIntensity: 2.35,
    fillIntensity: 0.54,
    rimIntensity: 1.65,
  },
};

export const ThreePointLighting3D: React.FC<{
  readonly mood?: LightingMood;
  /** Optional target mood to interpolate smoothly toward via blendMix (0..1). */
  readonly blendToMood?: LightingMood;
  readonly blendMix?: number;
  /** Legacy shorthand 0..1 mix toward tense_dim. */
  readonly tenseMix?: number;
  readonly keyPosition?: [number, number, number];
  readonly rimPosition?: [number, number, number];
  readonly fogNear?: number;
  readonly fogFar?: number;
}> = ({
  mood = "day_neutral",
  blendToMood,
  blendMix = 0,
  tenseMix = 0,
  keyPosition = [3.2, 5.2, 3.6],
  rimPosition = [-1.4, 3.6, -3.2],
  fogNear = 5.5,
  fogFar = 16,
}) => {
  const fromSpec = MOOD_PRESETS[mood];
  const targetMood = blendToMood ?? (tenseMix > 0 ? "tense_dim" : mood);
  const toSpec = MOOD_PRESETS[targetMood];
  const mix = blendToMood ? Math.max(0, Math.min(1, blendMix)) : Math.max(0, Math.min(1, tenseMix));

  const fogColor = lerpColorHex(fromSpec.fogColor, toSpec.fogColor, mix);
  const keyColor = lerpColorHex(fromSpec.keyColor, toSpec.keyColor, mix);
  const fillColor = lerpColorHex(fromSpec.fillColor, toSpec.fillColor, mix);
  const rimColor = lerpColorHex(fromSpec.rimColor, toSpec.rimColor, mix);
  const ambientColor = lerpColorHex(fromSpec.ambientColor, toSpec.ambientColor, mix);
  const hemiGround = lerpColorHex(fromSpec.hemiGround, toSpec.hemiGround, mix);

  const ambientIntensity =
    fromSpec.ambientIntensity * (1 - mix) + toSpec.ambientIntensity * mix;
  const keyIntensity = fromSpec.keyIntensity * (1 - mix) + toSpec.keyIntensity * mix;
  const fillIntensity = fromSpec.fillIntensity * (1 - mix) + toSpec.fillIntensity * mix;
  const rimIntensity = fromSpec.rimIntensity * (1 - mix) + toSpec.rimIntensity * mix;

  return (
    <>
      <fog attach="fog" args={[fogColor, fogNear, fogFar]} />
      <ambientLight intensity={ambientIntensity} color={ambientColor} />

      {/* 1. Key Light with Crisp PCFSoftShadowMap */}
      <directionalLight
        position={keyPosition}
        intensity={keyIntensity}
        color={keyColor}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-camera-near={0.5}
        shadow-camera-far={18}
      />

      {/* 2. Complementary Cool Fill Light (softens shadow crush without flattening) */}
      <hemisphereLight args={[fillColor, hemiGround, fillIntensity]} />
      <pointLight
        position={[-2.4, 2.0, 2.8]}
        intensity={fillIntensity * (1.05 + mix * 0.25)}
        color={fillColor}
        decay={1}
        distance={11}
      />

      {/* 3. Back Rim Light to carve silhouettes cleanly from background */}
      <spotLight
        position={rimPosition}
        intensity={rimIntensity}
        angle={0.85}
        penumbra={0.85}
        color={rimColor}
        decay={1}
        distance={13}
      />
    </>
  );
};

export const RoundedBoxMesh: React.FC<{
  readonly args: [number, number, number];
  readonly radius?: number;
  readonly smoothness?: number;
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly color: string;
  readonly map?: THREE.Texture;
  readonly bumpMap?: THREE.Texture;
  readonly bumpScale?: number;
  readonly roughness?: number;
  readonly metalness?: number;
  readonly emissive?: string;
  readonly emissiveIntensity?: number;
  readonly castShadow?: boolean;
  readonly receiveShadow?: boolean;
}> = ({
  args,
  radius = 0.03,
  smoothness = 3,
  position,
  rotation,
  color,
  map,
  bumpMap,
  bumpScale = 0.008,
  roughness = 0.84,
  metalness = 0.02,
  emissive,
  emissiveIntensity = 0,
  castShadow = true,
  receiveShadow = true,
}) => {
  const [w, h, d] = args;
  const clampedRadius = Math.min(radius, w * 0.45, h * 0.45, d * 0.45);
  const geometry = useMemo(
    () => new RoundedBoxGeometry(w, h, d, smoothness, clampedRadius),
    [w, h, d, smoothness, clampedRadius],
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return (
    <mesh
      geometry={geometry}
      position={position}
      rotation={rotation}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    >
      <meshStandardMaterial
        color={color}
        map={map}
        bumpMap={bumpMap}
        bumpScale={bumpMap ? bumpScale : undefined}
        roughness={roughness}
        metalness={metalness}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
      />
    </mesh>
  );
};

export function useCanvasTexture(
  key: string,
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  options?: { readonly repeat?: readonly [number, number]; readonly isColor?: boolean },
): THREE.CanvasTexture {
  const rx = options?.repeat?.[0] ?? 1;
  const ry = options?.repeat?.[1] ?? 1;
  const isColor = options?.isColor ?? true;
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      draw(ctx, width, height);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    if (rx !== 1 || ry !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(rx, ry);
    }
    tex.needsUpdate = true;
    return tex;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, width, height, rx, ry, isColor]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return texture;
}

/** Tactile knitted wool chevron bump texture for Season 2 character sweaters. */
export function useKnitFabricBumpTexture(repeatX = 6, repeatY = 6): THREE.CanvasTexture {
  return useCanvasTexture(
    "s2-knit-bump",
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      const cellW = 16;
      const cellH = 16;
      for (let y = 0; y < h; y += cellH) {
        for (let x = 0; x < w; x += cellW) {
          ctx.strokeStyle = "#b8b8b8";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x + 2, y + 3);
          ctx.lineTo(x + cellW / 2, y + cellH - 3);
          ctx.lineTo(x + cellW - 2, y + 3);
          ctx.stroke();

          ctx.strokeStyle = "#525252";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x + 2, y + 7);
          ctx.lineTo(x + cellW / 2, y + cellH + 1);
          ctx.lineTo(x + cellW - 2, y + 7);
          ctx.stroke();
        }
      }
    },
    { repeat: [repeatX, repeatY], isColor: false },
  );
}

/** Organic warm matte wood grain color + texture for Season 2 benches and desks. */
export function useWoodGrainTexture(
  baseHex = "#b17748",
  grainHex = "#8c562c",
  repeatX = 2,
  repeatY = 1,
): THREE.CanvasTexture {
  return useCanvasTexture(
    `s2-wood-${baseHex}-${grainHex}`,
    256,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = grainHex;
      for (let i = 0; i < 24; i++) {
        const yBase = (i / 24) * h;
        ctx.lineWidth = 1.2 + (i % 3) * 0.8;
        ctx.globalAlpha = 0.16 + (i % 4) * 0.06;
        ctx.beginPath();
        ctx.moveTo(0, yBase);
        for (let x = 0; x <= w; x += 24) {
          const wave = Math.sin((x / w) * Math.PI * 2 + i * 0.7) * 3.5;
          ctx.lineTo(x, yBase + wave);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
    { repeat: [repeatX, repeatY], isColor: true },
  );
}

/** Fine mineral stone speckle bump map for sidewalks, curbs, and building walls. */
export function useStonePavingBumpTexture(repeatX = 8, repeatY = 8): THREE.CanvasTexture {
  return useCanvasTexture(
    "s2-stone-bump",
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      let seed = 1337;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 900; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = 0.8 + rand() * 2.2;
        const lum = Math.floor(95 + rand() * 75);
        ctx.fillStyle = `rgb(${lum},${lum},${lum})`;
        ctx.fillRect(x, y, r, r);
      }
    },
    { repeat: [repeatX, repeatY], isColor: false },
  );
}

/** Warm serene outdoor afternoon sky dome gradient texture. */
export function useSkyGradientTexture(): THREE.CanvasTexture {
  return useCanvasTexture("s2-sky-gradient", 64, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#7dd3fc");
    grad.addColorStop(0.55, "#bae6fd");
    grad.addColorStop(0.84, "#e0f2fe");
    grad.addColorStop(1, "#fef3c7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  });
}

export function useSunsetSkyGradientTexture(): THREE.CanvasTexture {
  return useCanvasTexture("s2-sunset-sky-gradient", 64, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#334173");
    grad.addColorStop(0.4, "#8b5e7c");
    grad.addColorStop(0.75, "#f97316");
    grad.addColorStop(0.92, "#fdba74");
    grad.addColorStop(1, "#fef08a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  });
}

export function useParkingSignTexture(): THREE.CanvasTexture {
  return useCanvasTexture("s2-parking-motor-sign", 256, 320, (ctx, w, h) => {
    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#eff6ff";
    ctx.lineWidth = 14;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 132px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("P", w / 2, 162);

    ctx.fillStyle = "#fde047";
    ctx.font = "800 32px sans-serif";
    ctx.fillText("PARKIR", w / 2, 224);
    ctx.fillStyle = "#eff6ff";
    ctx.font = "800 30px sans-serif";
    ctx.fillText("MOTOR", w / 2, 266);
  });
}

export function useLaptopUiTexture(
  variant:
    | "dashboard"
    | "spreadsheet"
    | "chat"
    | "messy_neon"
    | "excel_ref_error"
    | "excel_version_history" = "dashboard",
): THREE.CanvasTexture {
  const isHiResExcel = variant === "excel_ref_error" || variant === "excel_version_history";
  const texW = isHiResExcel ? 1024 : 512;
  const texH = isHiResExcel ? 640 : 320;

  return useCanvasTexture(`laptop-ui-${variant}`, texW, texH, (ctx, w, h) => {
    if (variant === "excel_ref_error" || variant === "excel_version_history") {
      const isHistory = variant === "excel_version_history";
      ctx.fillStyle = "#0b1220";
      ctx.fillRect(0, 0, w, h);

      // Window / Excel Header Bar
      ctx.fillStyle = isHistory ? "#0c4a6e" : "#450a0a";
      ctx.fillRect(0, 0, w, 92);

      // Mac/App Traffic dots
      ["#ef4444", "#fbbf24", "#22c55e"].forEach((dot, i) => {
        ctx.fillStyle = dot;
        ctx.beginPath();
        ctx.arc(36 + i * 28, 46, 9, 0, Math.PI * 2);
        ctx.fill();
      });

      // XLS green badge + filename
      ctx.fillStyle = isHistory ? "#38bdf8" : "#ef4444";
      ctx.fillRect(128, 24, 72, 44);
      ctx.fillStyle = "#0f172a";
      ctx.font = "900 24px monospace";
      ctx.fillText("XLS", 142, 54);

      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 28px monospace";
      ctx.fillText("Master_Laporan_Q3.xlsx", 218, 55);

      // Version History Button (top-right inside Excel ribbon)
      ctx.fillStyle = isHistory ? "#38bdf8" : "#1e293b";
      ctx.fillRect(688, 20, 298, 52);
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.strokeRect(688, 20, 298, 52);
      ctx.fillStyle = isHistory ? "#0f172a" : "#7dd3fc";
      ctx.font = "800 24px monospace";
      ctx.fillText("Version History", 726, 54);

      // Formula Bar
      ctx.fillStyle = "#111827";
      ctx.fillRect(0, 92, w, 74);
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 92, w, 74);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "italic 700 28px serif";
      ctx.fillText("fx", 34, 139);

      ctx.fillStyle = isHistory ? "#7dd3fc" : "#fca5a5";
      ctx.font = "700 26px monospace";
      ctx.fillText(
        isHistory
          ? "Version History • Snapshot Sebelum Cuti"
          : "=VLOOKUP(#REF!, Master_Q3!A:F, 4, FALSE)",
        92,
        139,
      );

      if (!isHistory) {
        // Error #REF! Spreadsheet Grid
        const rows = [
          { col: "B4", label: "Revenue Q3", val: "#REF!" },
          { col: "B5", label: "Margin Net", val: "#REF!" },
          { col: "B6", label: "Total Unit", val: "#REF!" },
        ];
        rows.forEach((r, idx) => {
          const ry = 198 + idx * 130;
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(36, ry, 540, 106);
          ctx.fillStyle = "#3f1d28";
          ctx.fillRect(584, ry, 404, 106);
          ctx.strokeStyle = "#ef4444";
          ctx.lineWidth = 3;
          ctx.strokeRect(584, ry, 404, 106);

          ctx.fillStyle = "#64748b";
          ctx.font = "700 24px monospace";
          ctx.fillText(r.col, 58, ry + 62);
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "700 32px sans-serif";
          ctx.fillText(r.label, 126, ry + 64);

          ctx.fillStyle = "#f87171";
          ctx.font = "900 38px monospace";
          ctx.fillText(r.val, 725, ry + 66);
        });
      } else {
        // Version History Panel Showing Ijal Valid vs Raka #REF!
        ctx.fillStyle = "#064e3b";
        ctx.fillRect(36, 204, w - 72, 168);
        ctx.strokeStyle = "#34d399";
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 204, w - 72, 168);
        ctx.fillStyle = "#a7f3d0";
        ctx.font = "800 30px monospace";
        ctx.fillText("15:10 • Last Saved: IJAL", 68, 272);
        ctx.fillStyle = "#34d399";
        ctx.font = "800 34px monospace";
        ctx.fillText("STATUS: RUMUS VALID (UTUH)", 68, 330);

        ctx.fillStyle = "#450a0a";
        ctx.fillRect(36, 404, w - 72, 186);
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 404, w - 72, 186);
        ctx.fillStyle = "#fecaca";
        ctx.font = "800 30px monospace";
        ctx.fillText("15:42 • Last Edited by: RAKA", 68, 474);
        ctx.fillStyle = "#f87171";
        ctx.font = "900 36px monospace";
        ctx.fillText("CHANGED -> ERROR #REF!", 68, 536);
      }
      return;
    }

    if (variant === "messy_neon") {
      // Garish clashing neon slide mockup matching PRD ("STRATEGI PT NUSANTARA Q4")
      ctx.fillStyle = "#4c0519";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#ff00ff";
      ctx.fillRect(14, 14, w - 28, 44);
      ctx.fillStyle = "#00ff00";
      ctx.font = "bold 20px sans-serif";
      ctx.fillText("STRATEGI PT NUSANTARA Q4", 26, 43);

      // Misaligned neon rectangles & jagged broken bars
      ctx.save();
      ctx.translate(22, 82);
      ctx.rotate(-0.08);
      ctx.fillStyle = "#00ff00";
      ctx.fillRect(0, 0, 195, 76);
      ctx.fillStyle = "#111827";
      ctx.font = "bold 17px monospace";
      ctx.fillText("[ISI DATA DI SINI]", 12, 44);
      ctx.restore();

      const messyBars = [
        { x: 245, y: 120, bh: 135, c: "#ff00ff" },
        { x: 295, y: 165, bh: 95, c: "#ffff00" },
        { x: 350, y: 92, bh: 170, c: "#00ff00" },
        { x: 405, y: 185, bh: 65, c: "#00ffff" },
      ];
      messyBars.forEach((b) => {
        ctx.fillStyle = b.c;
        ctx.fillRect(b.x, b.y, 40, b.bh);
      });

      ctx.fillStyle = "#facc15";
      ctx.fillRect(28, 224, 185, 58);
      ctx.fillStyle = "#dc2626";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText("SLIDE DRAFT FINAL?", 40, 259);
      return;
    }

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, h);

    // Top bar
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 0, w, 36);
    ["#ef4444", "#fbbf24", "#22c55e"].forEach((dot, i) => {
      ctx.fillStyle = dot;
      ctx.beginPath();
      ctx.arc(20 + i * 18, 18, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Left sidebar
    ctx.fillStyle = "#172033";
    ctx.fillRect(0, 36, 112, h - 36);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i === 1 ? "#6d4aff" : "#334155";
      ctx.fillRect(14, 56 + i * 34, 84, 18);
    }

    // Main content cards
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(130, 52, 170, 90);
    ctx.fillRect(316, 52, 178, 90);
    ctx.fillRect(130, 158, 364, 144);

    // Chart bars inside lower panel
    const barColors = ["#38bdf8", "#818cf8", "#fbbf24", "#22c55e", "#f97316", "#6d4aff"];
    const barHeights = [52, 74, 64, 96, 84, 108];
    barHeights.forEach((bh, i) => {
      ctx.fillStyle = barColors[i % barColors.length];
      ctx.fillRect(156 + i * 54, 282 - bh, 32, bh);
    });

    // Accent pill badges
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(146, 68, 92, 14);
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(146, 94, 128, 10);
    ctx.fillStyle = "#fbbf24";
    ctx.fillRect(332, 68, 116, 14);
    ctx.fillStyle = "#475569";
    ctx.fillRect(332, 94, 140, 10);
  });
}

export function usePresentationBoardTexture(
  highlightWord = "TARGET Q3",
  variant: "normal" | "error_red" = "normal",
): THREE.CanvasTexture {
  return useCanvasTexture(`board-ui-${highlightWord}-${variant}`, 640, 400, (ctx, w, h) => {
    const isErr = variant === "error_red";
    ctx.fillStyle = isErr ? "#fef2f2" : "#f8fafc";
    ctx.fillRect(0, 0, w, h);

    // Subtle corporate header bar
    ctx.fillStyle = isErr ? "#7f1d1d" : "#1e3a5f";
    ctx.fillRect(0, 0, w, 58);
    ctx.fillStyle = isErr ? "#ef4444" : "#fbbf24";
    ctx.fillRect(28, 19, 130, 20);
    ctx.fillStyle = isErr ? "#fca5a5" : "#94a3b8";
    ctx.fillRect(176, 23, 180, 12);

    // Clean chart frame
    ctx.strokeStyle = isErr ? "#fecaca" : "#cbd5e1";
    ctx.lineWidth = 3;
    ctx.strokeRect(32, 82, 350, 275);

    if (isErr) {
      // Mismatched plummeting crimson bars + dashed discrepancy line
      const heights = [190, 145, 72, 225];
      heights.forEach((bh, i) => {
        ctx.fillStyle = i >= 2 ? "#dc2626" : "#f87171";
        ctx.fillRect(68 + i * 74, 336 - bh, 44, bh);
      });
      ctx.strokeStyle = "#991b1b";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(64, 140);
      ctx.lineTo(185, 220);
      ctx.lineTo(260, 295);
      ctx.lineTo(355, 118);
      ctx.stroke();
    } else {
      const heights = [75, 115, 145, 205];
      heights.forEach((bh, i) => {
        ctx.fillStyle = i === 3 ? "#6d4aff" : "#38bdf8";
        ctx.fillRect(68 + i * 74, 336 - bh, 44, bh);
      });
    }

    // Side summary panel
    ctx.fillStyle = isErr ? "#fee2e2" : "#eff6ff";
    ctx.fillRect(408, 82, 200, 275);
    ctx.fillStyle = isErr ? "#991b1b" : "#1e3a5f";
    ctx.fillRect(428, 106, 130, 18);
    ctx.fillStyle = isErr ? "#f87171" : "#94a3b8";
    ctx.fillRect(428, 144, 155, 12);
    ctx.fillRect(428, 168, 125, 12);
    ctx.fillRect(428, 192, 148, 12);
    ctx.fillStyle = isErr ? "#dc2626" : "#fbbf24";
    ctx.fillRect(420, 236, 174, 44);
    ctx.fillStyle = isErr ? "#ffffff" : "#1c1917";
    ctx.font = highlightWord.length > 10 ? "bold 18px sans-serif" : "bold 22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(highlightWord, 507, 265, 162);
    ctx.textAlign = "left";
  });
}

export function useResignationLetterTexture(): THREE.CanvasTexture {
  return useCanvasTexture("resignation-letter-part5", 512, 700, (ctx, w, h) => {
    ctx.fillStyle = "#faf8f5";
    ctx.fillRect(0, 0, w, h);

    // Subtle crisp dark top letterhead accent bar
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, 26);

    // Clean framed border
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 4;
    ctx.strokeRect(26, 48, w - 52, h - 76);

    // Date & recipient block
    ctx.fillStyle = "#64748b";
    ctx.fillRect(54, 88, 175, 14);
    ctx.fillStyle = "#475569";
    ctx.fillRect(54, 122, 235, 14);
    ctx.fillRect(54, 148, 195, 12);

    // Bold readable center header pill: SURAT PENGUNDURAN DIRI
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(46, 198, w - 92, 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 30px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SURAT PENGUNDURAN", w / 2, 238);
    ctx.fillStyle = "#facc15";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText("DIRI", w / 2, 276);
    ctx.textAlign = "left";

    // Formal body lines
    const lineWidths = [356, 396, 382, 342, 388, 312, 370, 290];
    lineWidths.forEach((lw, idx) => {
      ctx.fillStyle = idx % 3 === 0 ? "#475569" : "#94a3b8";
      ctx.fillRect(54, 326 + idx * 28, lw, 12);
    });

    // Signature seal & "Ijal" sign-off at lower right
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(276, 606);
    ctx.quadraticCurveTo(324, 566, 362, 602);
    ctx.quadraticCurveTo(395, 578, 434, 594);
    ctx.stroke();

    ctx.fillStyle = "#1e293b";
    ctx.fillRect(272, 622, 168, 4);
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("Ijal", 336, 648);
  });
}

export const ResignationLetterProp3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const tex = useResignationLetterTexture();
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.22, 0.004, 0.3]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.86} metalness={0.0} />
      </mesh>
      <mesh position={[0, 0.0025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.214, 0.292]} />
        <meshStandardMaterial map={tex} roughness={0.85} metalness={0.0} />
      </mesh>
    </group>
  );
};

export const FlannelPlaidStubCheck = null;

export function useFlannelPlaidTexture(): THREE.CanvasTexture {
  return useCanvasTexture("flannel-red-black-plaid", 256, 256, (ctx, w, h) => {
    // Rich matte crimson flannel base matching Lole's character sheet
    ctx.fillStyle = "#9e1c1c";
    ctx.fillRect(0, 0, w, h);

    // Vertical dark stripes
    const grid = 64;
    for (let x = 0; x < w; x += grid) {
      ctx.fillStyle = "rgba(17, 24, 39, 0.78)";
      ctx.fillRect(x, 0, 22, h);
      ctx.fillStyle = "rgba(220, 38, 38, 0.45)";
      ctx.fillRect(x + 28, 0, 8, h);
    }

    // Horizontal dark crosshatch stripes
    for (let y = 0; y < h; y += grid) {
      ctx.fillStyle = "rgba(17, 24, 39, 0.72)";
      ctx.fillRect(0, y, w, 20);
      ctx.fillStyle = "rgba(220, 38, 38, 0.35)";
      ctx.fillRect(0, y + 28, w, 8);
    }
  });
}

export const CozyLighting: React.FC<{ readonly warmNight?: boolean }> = ({
  warmNight = false,
}) => {
  return (
    <>
      <ambientLight intensity={warmNight ? 0.72 : 0.95} color={warmNight ? "#fde68a" : "#fff7ed"} />
      <directionalLight
        position={[3.5, 6.5, 4.5]}
        intensity={warmNight ? 1.35 : 1.5}
        color="#fffbeb"
        castShadow
      />
      <directionalLight position={[-4, 3, 2]} intensity={0.45} color="#a7f3d0" />
      <pointLight position={[0, 2.8, 3.2]} intensity={warmNight ? 0.85 : 0.45} color="#fed7aa" />
    </>
  );
};

export const CozyRoomBackdrop3D: React.FC<{
  readonly warmNight?: boolean;
}> = ({ warmNight = false }) => {
  const wallColor = warmNight ? "#33294d" : "#3a5a57";
  const tableColor = "#1b7a72";
  const woodTrim = "#9a5b2c";

  return (
    <group>
      {/* Back Wall */}
      <mesh position={[0, 2.4, -3.4]}>
        <boxGeometry args={[12, 9, 0.3]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>

      {/* Warm Wainscoting Dado Rail */}
      <mesh position={[0, 1.35, -3.22]}>
        <boxGeometry args={[11, 0.14, 0.12]} />
        <meshStandardMaterial color="#b45309" roughness={0.78} />
      </mesh>

      {/* Cozy Night Window / Warm Studio Shelf Decor */}
      {warmNight ? (
        <group position={[1.2, 2.45, -3.18]}>
          <mesh>
            <boxGeometry args={[1.35, 1.65, 0.12]} />
            <meshStandardMaterial color="#78350f" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[1.12, 1.42, 0.06]} />
            <meshStandardMaterial color="#1e1b4b" emissive="#312e81" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0.22, 0.32, 0.09]}>
            <sphereGeometry args={[0.18, 20, 20]} />
            <meshStandardMaterial color="#fde047" emissive="#fbbf24" emissiveIntensity={0.9} />
          </mesh>
        </group>
      ) : (
        <group position={[1.25, 2.35, -3.1]}>
          <mesh>
            <boxGeometry args={[1.6, 0.12, 0.45]} />
            <meshStandardMaterial color={woodTrim} roughness={0.75} />
          </mesh>
          <mesh position={[-0.4, 0.24, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.34, 20]} />
            <meshStandardMaterial color="#fbbf24" roughness={0.6} />
          </mesh>
          <mesh position={[0.05, 0.28, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.42, 20]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.6} />
          </mesh>
          <mesh position={[0.48, 0.22, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.3, 20]} />
            <meshStandardMaterial color="#4ade80" roughness={0.6} />
          </mesh>
        </group>
      )}

      {/* Cute Framed Art on Left Wall */}
      <group position={[-1.3, 2.35, -3.18]}>
        <mesh>
          <boxGeometry args={[1.05, 1.25, 0.1]} />
          <meshStandardMaterial color="#b45309" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <boxGeometry args={[0.84, 1.04, 0.05]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.06, 0.08]}>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial color="#16a34a" roughness={0.7} />
        </mesh>
      </group>

      {/* Cute Potted Plant on Right Table Corner */}
      <group position={[1.45, 0.12, -1.75]}>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.28, 0.2, 0.44, 24]} />
          <meshStandardMaterial color="#c2410c" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.64, 0]}>
          <capsuleGeometry args={[0.16, 0.34, 8, 16]} />
          <meshStandardMaterial color="#22c55e" roughness={0.75} />
        </mesh>
        <mesh position={[-0.18, 0.58, 0.04]} rotation={[0, 0, 0.45]}>
          <capsuleGeometry args={[0.09, 0.2, 8, 12]} />
          <meshStandardMaterial color="#16a34a" roughness={0.75} />
        </mesh>
        <mesh position={[0.18, 0.66, -0.02]} rotation={[0, 0, -0.4]}>
          <capsuleGeometry args={[0.09, 0.22, 8, 12]} />
          <meshStandardMaterial color="#4ade80" roughness={0.75} />
        </mesh>
      </group>

      {/* Teal-Green Prep Table & Warm Wooden Trim */}
      <mesh position={[0, -0.1, 0.2]} receiveShadow>
        <boxGeometry args={[7.4, 0.4, 5.4]} />
        <meshStandardMaterial color={tableColor} roughness={0.78} />
      </mesh>
      <mesh position={[0, -0.08, 2.95]}>
        <boxGeometry args={[7.6, 0.46, 0.28]} />
        <meshStandardMaterial color={woodTrim} roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.02, -2.5]}>
        <boxGeometry args={[7.6, 0.26, 0.22]} />
        <meshStandardMaterial color={woodTrim} roughness={0.75} />
      </mesh>
    </group>
  );
};

export const SteamPuffs3D: React.FC<{
  readonly origin?: [number, number, number];
  readonly count?: number;
  readonly spread?: number;
  readonly speed?: number;
}> = ({ origin = [0, 1.35, 0], count = 7, spread = 0.28, speed = 0.032 }) => {
  const frame = useCurrentFrame();

  return (
    <group position={origin}>
      {Array.from({ length: count }).map((_, i) => {
        const phase = ((frame * speed + i / count) % 1 + 1) % 1;
        const y = interpolate(phase, [0, 1], [0, 2.1]);
        const x = Math.sin(phase * 5 + i * 1.4) * spread;
        const z = Math.cos(phase * 4 + i * 1.1) * (spread * 0.6);
        const radius = interpolate(phase, [0, 0.35, 1], [0.08, 0.22, 0.34]);
        const opacity = interpolate(phase, [0, 0.15, 0.75, 1], [0, 0.68, 0.42, 0]);
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[radius, 18, 18]} />
            <meshStandardMaterial
              color="#f8fafc"
              transparent
              opacity={opacity}
              roughness={0.95}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export const WhistleRings3D: React.FC<{
  readonly origin?: [number, number, number];
  readonly active: boolean;
}> = ({ origin = [0, 1.65, 0], active }) => {
  const frame = useCurrentFrame();
  if (!active) return null;

  return (
    <group position={origin}>
      {[0, 1, 2].map((idx) => {
        const phase = ((frame * 0.055 + idx * 0.33) % 1 + 1) % 1;
        const y = interpolate(phase, [0, 1], [0, 1.45]);
        const scale = interpolate(phase, [0, 1], [0.45, 2.2]);
        const opacity = interpolate(phase, [0, 0.2, 1], [0.85, 0.65, 0]);
        return (
          <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[scale, scale, 1]}>
            <torusGeometry args={[0.28, 0.03, 12, 32]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={0.6}
              transparent
              opacity={opacity}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export const PovArmHand3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly holdingStick?: boolean;
}> = ({ position = [0.2, 0.25, 1.3], rotation = [0, 0, 0], holdingStick = false }) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Forearm extending toward bottom-right (+X, -Y) so sleeve stays clear of center focus */}
      <group position={[0.14, -0.02, 0.06]} rotation={[0.08, -0.25, -0.38]}>
        <mesh position={[0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.18, 0.2, 0.16, 24]} />
          <meshStandardMaterial color="#8b5cf6" roughness={0.85} />
        </mesh>
        <mesh position={[1.06, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.21, 1.55, 14, 24]} />
          <meshStandardMaterial color="#6d4aff" roughness={0.82} />
        </mesh>
      </group>
      {/* Rounded Clay Palm */}
      <mesh position={[0, 0, 0]} scale={[1.22, 0.56, 1.18]}>
        <sphereGeometry args={[0.18, 24, 20]} />
        <meshStandardMaterial color="#d29968" roughness={0.68} />
      </mesh>
      {/* Smooth Curved Fingers */}
      {[-0.1, -0.03, 0.04, 0.11].map((fx, i) => (
        <mesh
          key={i}
          position={[-0.18 - (i === 1 || i === 2 ? 0.025 : 0), -0.02, fx]}
          rotation={[0, 0, Math.PI / 2.2]}
        >
          <capsuleGeometry args={[0.042, 0.15, 10, 14]} />
          <meshStandardMaterial color="#d29968" roughness={0.68} />
        </mesh>
      ))}
      {/* Rounded Thumb */}
      <mesh position={[-0.08, 0.06, 0.18]} rotation={[0.35, -0.2, 0.7]}>
        <capsuleGeometry args={[0.05, 0.13, 10, 14]} />
        <meshStandardMaterial color="#d29968" roughness={0.68} />
      </mesh>
      {/* Wooden Push Stick */}
      {holdingStick && (
        <mesh position={[-0.12, -0.42, 0]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.065, 0.065, 0.85, 20]} />
          <meshStandardMaterial color="#92400e" roughness={0.78} />
        </mesh>
      )}
    </group>
  );
};
