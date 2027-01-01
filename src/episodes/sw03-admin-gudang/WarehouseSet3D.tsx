import React from "react";
import { random } from "remotion";
import { useCanvasTexture } from "../../shared/three/StudioBase3D";
import { MiniatureSet } from "../../shared/three/sets/lane/Surfaces";
import { Contact, Form } from "../../shared/three/sets/locations/Clay";

export type WarehouseLightingMood = "day" | "evening" | "night";

export type WarehouseSetProps = {
  /** 0 = messy skewed folders & red stock tags, 1 = neat organized folders & green tags */
  readonly tidiness?: number;
  readonly mood?: WarehouseLightingMood;
  readonly showEmptyBossChair?: boolean;
  readonly showPurchasingDesk?: boolean;
  readonly dualDeskMode?: boolean;
  /** 0 = afternoon (4:00), 1 = late night (10:30) */
  readonly clockProgress?: number;
  /** 0 = closed exit door, 1 = open door revealing warm glow */
  readonly doorOpenProgress?: number;
  /** "side" clears the center aisle so workers are never occluded by desks/chairs; "classic" preserves legacy layout for untouched scenes. */
  readonly deskLayout?: "side" | "classic";
  /** Places Ardi's set-down carton cleanly on the right receiving pallet (continuity for Shot B). */
  readonly showReceivingBox?: boolean;
};

type BoxSpec = {
  readonly pos: [number, number, number];
  readonly size: [number, number, number];
  readonly color: string;
  readonly rotY?: number;
  readonly tagColor?: string;
};

const RACK_BOXES_BACK: readonly BoxSpec[] = [
  // Left rack bay (3 tiers resting cleanly on wooden pallets)
  { pos: [-2.12, 0.42, -2.55], size: [0.56, 0.4, 0.46], color: "#bc8f5c", tagColor: "#dc2626" },
  { pos: [-1.42, 0.4, -2.58], size: [0.52, 0.36, 0.44], color: "#c99b68", rotY: 0.08 },
  { pos: [-0.74, 0.44, -2.54], size: [0.58, 0.44, 0.47], color: "#b18250", tagColor: "#d97706" },
  { pos: [-2.08, 1.28, -2.56], size: [0.54, 0.38, 0.45], color: "#ca9d6a" },
  { pos: [-1.36, 1.26, -2.54], size: [0.56, 0.36, 0.44], color: "#b68755", tagColor: "#dc2626" },
  { pos: [-0.68, 1.3, -2.56], size: [0.5, 0.42, 0.45], color: "#c29460" },
  { pos: [-2.04, 2.14, -2.55], size: [0.58, 0.38, 0.46], color: "#af804f" },
  { pos: [-1.3, 2.16, -2.56], size: [0.54, 0.42, 0.44], color: "#c79a67" },
  { pos: [-0.66, 2.12, -2.54], size: [0.52, 0.36, 0.45], color: "#b88957" },
  // Right rack bay
  { pos: [1.34, 0.44, -2.55], size: [0.56, 0.42, 0.46], color: "#c1935f", tagColor: "#d97706" },
  { pos: [2.04, 0.42, -2.56], size: [0.56, 0.4, 0.45], color: "#b38452" },
  { pos: [1.38, 1.28, -2.54], size: [0.52, 0.38, 0.45], color: "#c89b69", tagColor: "#dc2626" },
  { pos: [2.08, 1.3, -2.55], size: [0.58, 0.42, 0.46], color: "#b68755" },
  { pos: [1.36, 2.14, -2.56], size: [0.56, 0.38, 0.44], color: "#c19360" },
  { pos: [2.06, 2.16, -2.55], size: [0.54, 0.42, 0.45], color: "#ae7f4e" },
];

/**
 * Natural daylight / evening / night lighting rig for the warehouse with soft shadows
 * and warm bounce (never flat ambient or harsh glare).
 */
export const WarehouseLighting3D: React.FC<{
  readonly mood?: WarehouseLightingMood;
}> = ({ mood = "day" }) => {
  const isDay = mood === "day";
  const isEvening = mood === "evening";

  return (
    <group>
      {/* Sky & concrete floor bounce */}
      <hemisphereLight
        args={[
          isDay ? "#e4eef9" : isEvening ? "#fbd5a5" : "#4b6485",
          isDay ? "#9e8b76" : isEvening ? "#6e5a49" : "#2b3340",
          isDay ? 0.82 : isEvening ? 0.65 : 0.48,
        ]}
      />
      {/* Primary soft sunlight streaming diagonally from upper clerestory */}
      <directionalLight
        position={[3.2, 5.6, 3.8]}
        intensity={isDay ? 2.15 : isEvening ? 1.85 : 1.05}
        color={isDay ? "#fff5e6" : isEvening ? "#ffd099" : "#b8d4f5"}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-5.5}
        shadow-camera-right={5.5}
        shadow-camera-top={5.5}
        shadow-camera-bottom={-3.5}
        shadow-camera-near={0.8}
        shadow-camera-far={18}
        shadow-bias={-0.0004}
        shadow-normalBias={0.028}
        shadow-radius={3.5}
      />
      {/* Gentle cool-neutral front fill so faces and labels read softly */}
      <directionalLight
        position={[-2.6, 2.5, 2.8]}
        intensity={isDay ? 0.48 : isEvening ? 0.38 : 0.34}
        color={isDay ? "#e3eefb" : isEvening ? "#ffe4c4" : "#93c5fd"}
      />
      {/* Subtle architectural hair/rack rim light from upper back */}
      <directionalLight
        position={[-2.2, 4.0, -2.4]}
        intensity={isDay ? 0.56 : isEvening ? 0.64 : 0.52}
        color={isDay ? "#ffe7c7" : isEvening ? "#fdba74" : "#7dd3fc"}
      />
    </group>
  );
};

/**
 * Natural warm studio lighting for Host Ijal V2.5 — soft 45° key from above-left,
 * natural hemisphere bounce, warm hair separation rim, ZERO harsh under-lighting.
 */
export const HostStudioLighting3D: React.FC = () => (
  <group>
    <hemisphereLight args={["#eaf2fc", "#bda284", 0.88]} />
    {/* Soft natural daylight window + studio key from upper-left front */}
    <directionalLight
      position={[-2.3, 4.5, 3.4]}
      intensity={2.05}
      color="#fff4e4"
      castShadow
      shadow-mapSize={[2048, 2048]}
      shadow-camera-left={-3.5}
      shadow-camera-right={3.5}
      shadow-camera-top={3.5}
      shadow-camera-bottom={-2.5}
      shadow-camera-near={0.8}
      shadow-camera-far={14}
      shadow-bias={-0.0004}
      shadow-normalBias={0.024}
      shadow-radius={4}
    />
    {/* Soft bounce fill from right side so glasses and nose shadows stay gentle */}
    <directionalLight position={[2.2, 2.1, 2.8]} intensity={0.44} color="#e5f0fb" />
    {/* Warm hair/shoulder rim light separating Ijal's Two-Block silhouette from studio depth */}
    <directionalLight position={[2.1, 3.4, -1.8]} intensity={0.76} color="#ffe3bc" />
  </group>
);

/**
 * Slatted wooden warehouse pallet built with MiniatureSet wood-grained Forms.
 */
const WoodPallet: React.FC<{
  readonly position: [number, number, number];
  readonly width?: number;
  readonly depth?: number;
}> = ({ position, width = 1.05, depth = 0.56 }) => {
  const plankZ = [-depth * 0.36, 0, depth * 0.36];
  const blockX = [-width * 0.42, 0, width * 0.42];
  return (
    <group position={position}>
      {/* Top deck planks */}
      {plankZ.map((z, i) => (
        <Form
          key={`top-${i}`}
          at={[0, 0.088, z]}
          size={[width, 0.024, depth * 0.24]}
          color="#ae673c"
        />
      ))}
      {/* Spacer blocks */}
      {blockX.map((x, i) => (
        <Form
          key={`blk-${i}`}
          at={[x, 0.045, 0]}
          size={[0.09, 0.064, depth * 0.92]}
          color="#995239"
        />
      ))}
      {/* Bottom runners */}
      {[-depth * 0.36, depth * 0.36].map((z, i) => (
        <Form
          key={`bot-${i}`}
          at={[0, 0.01, z]}
          size={[width, 0.02, depth * 0.22]}
          color="#7c4933"
        />
      ))}
    </group>
  );
};

/**
 * Tactile corrugated warehouse box with beveled MiniatureSet form, tape seam & stock tag.
 */
const CorrugatedBoxForm: React.FC<{
  readonly position: [number, number, number];
  readonly size: [number, number, number];
  readonly color: string;
  readonly rotY?: number;
  readonly tagColor?: string;
}> = ({ position, size, color, rotY = 0, tagColor }) => {
  const [w, h, d] = size;
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <Form at={[0, 0, 0]} size={[w, h, d]} color={color} />
      {/* Kraft packing tape strip across top seam */}
      <mesh position={[0, h / 2 + 0.002, 0]} receiveShadow>
        <boxGeometry args={[w * 0.96, 0.004, Math.min(0.065, d * 0.16)]} />
        <meshStandardMaterial color="#d8ba88" roughness={0.65} />
      </mesh>
      {/* Generic color-coded stock tag */}
      {tagColor ? (
        <group position={[w * 0.22, h * 0.08, d / 2 + 0.003]}>
          <mesh>
            <boxGeometry args={[0.115, 0.072, 0.004]} />
            <meshStandardMaterial color="#f6f1e7" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.018, 0.003]}>
            <boxGeometry args={[0.09, 0.015, 0.002]} />
            <meshStandardMaterial color={tagColor} roughness={0.6} />
          </mesh>
          <mesh position={[-0.01, -0.01, 0.003]}>
            <boxGeometry args={[0.072, 0.008, 0.002]} />
            <meshStandardMaterial color="#475569" roughness={0.7} />
          </mesh>
        </group>
      ) : null}
    </group>
  );
};

const RackUnit: React.FC<{
  readonly position: [number, number, number];
  readonly width?: number;
}> = ({ position, width = 2.2 }) => {
  const halfW = width / 2;
  const palletCount = width > 2.0 ? 2 : 1;
  const palletW = (width - 0.18) / palletCount - 0.04;

  return (
    <group position={position}>
      <Contact x={0} z={0} w={width + 0.35} d={0.95} />
      {/* 4 beveled industrial steel uprights */}
      {[
        [-halfW, 1.5, -0.29],
        [halfW, 1.5, -0.29],
        [-halfW, 1.5, 0.29],
        [halfW, 1.5, 0.29],
      ].map((p, idx) => (
        <Form
          key={idx}
          at={p as [number, number, number]}
          size={[0.075, 3.0, 0.075]}
          color="#2c5270"
        />
      ))}
      {/* Side horizontal end ties */}
      {[-halfW, halfW].map((sx, sIdx) =>
        [0.55, 1.4, 2.25].map((y, yIdx) => (
          <Form
            key={`tie-${sIdx}-${yIdx}`}
            at={[sx, y, 0]}
            size={[0.04, 0.045, 0.56]}
            color="#366284"
          />
        )),
      )}
      {/* 3 safety-orange horizontal beams + wooden pallet decks */}
      {[0.12, 0.98, 1.84].map((y, idx) => (
        <group key={idx} position={[0, y, 0]}>
          <Form at={[0, 0, 0.29]} size={[width + 0.08, 0.085, 0.055]} color="#d97732" />
          <Form at={[0, 0, -0.29]} size={[width + 0.08, 0.085, 0.055]} color="#d97732" />
          {Array.from({ length: palletCount }, (_, pi) => {
            const px =
              palletCount === 1 ? 0 : (pi === 0 ? -0.5 : 0.5) * (palletW + 0.06);
            return <WoodPallet key={pi} position={[px, 0.02, 0]} width={palletW} depth={0.56} />;
          })}
        </group>
      ))}
    </group>
  );
};

const FolderStack: React.FC<{
  readonly position: [number, number, number];
  readonly tidiness: number;
}> = ({ position, tidiness }) => {
  const mess = 1 - Math.max(0, Math.min(1, tidiness));
  const colors = ["#3b719f", "#c94c4c", "#d98c2b", "#2a8c82", "#64748b"];
  return (
    <group position={position}>
      {colors.map((c, i) => (
        <Form
          key={i}
          at={[
            mess * (i % 2 === 0 ? 0.038 : -0.032),
            i * 0.036 + 0.018,
            mess * (i - 2) * 0.018,
          ]}
          turn={[0, mess * (i % 2 === 0 ? 0.26 : -0.2), 0]}
          size={[0.25, 0.032, 0.33]}
          color={c}
        />
      ))}
    </group>
  );
};

const AdminDeskUnit: React.FC<{
  readonly position: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly tidiness: number;
  readonly showChair?: boolean;
  readonly chairLabel?: string;
  readonly monitorOn?: boolean;
}> = ({
  position,
  rotation = [0, 0, 0],
  tidiness,
  showChair = true,
  chairLabel,
  monitorOn = true,
}) => {
  return (
    <group position={position} rotation={rotation}>
      <Contact x={0} z={0.12} w={1.58} d={1.15} />
      {/* Warm wood-top + dark steel-frame industrial workstation */}
      <Form at={[0, 0.76, 0]} size={[1.38, 0.055, 0.72]} color="#995239" />
      {[
        [-0.63, 0.38, -0.3],
        [0.63, 0.38, -0.3],
        [-0.63, 0.38, 0.3],
        [0.63, 0.38, 0.3],
      ].map((lp, idx) => (
        <Form key={idx} at={lp as [number, number, number]} size={[0.052, 0.76, 0.052]} color="#334155" />
      ))}
      {/* Crossbar */}
      <Form at={[0, 0.22, -0.3]} size={[1.24, 0.04, 0.04]} color="#334155" />

      {/* Monitor */}
      <group position={[0.06, 0.79, -0.18]}>
        <Form at={[0, 0.018, 0]} size={[0.19, 0.022, 0.14]} color="#283342" />
        <Form at={[0, 0.12, -0.02]} size={[0.048, 0.18, 0.04]} color="#283342" />
        <Form at={[0, 0.28, 0]} size={[0.56, 0.34, 0.036]} color="#1f2937" />
        <mesh position={[0, 0.28, 0.02]}>
          <planeGeometry args={[0.51, 0.29]} />
          <meshStandardMaterial
            color={monitorOn ? "#263547" : "#111827"}
            emissive={monitorOn ? "#60a5fa" : "#000000"}
            emissiveIntensity={monitorOn ? 0.28 : 0}
          />
        </mesh>
      </group>

      {/* Keyboard + mouse */}
      <Form at={[0.04, 0.8, 0.1]} size={[0.37, 0.018, 0.13]} color="#283342" />
      <Form at={[0.3, 0.8, 0.11]} size={[0.06, 0.02, 0.09]} color="#334155" />

      {/* Folder stack + ceramic mug */}
      <FolderStack position={[-0.46, 0.79, 0.02]} tidiness={tidiness} />
      <Form kind="rod" at={[0.5, 0.835, -0.08]} size={[0.04, 0.095, 0.04]} color="#e7dfd1" />

      {/* Optional plaque for empty supervisor desk */}
      {chairLabel ? (
        <Form at={[0.42, 0.83, 0.2]} turn={[-0.25, 0, 0]} size={[0.34, 0.08, 0.05]} color="#1e293b" />
      ) : null}

      {/* Sculpted rolling office chair */}
      {showChair ? (
        <group position={[0.04, 0, 0.56]} rotation={[0, -0.18, 0]}>
          <Form at={[0, 0.45, 0]} size={[0.46, 0.065, 0.46]} color="#2d3748" />
          <Form at={[0, 0.76, 0.21]} size={[0.44, 0.55, 0.065]} color="#2d3748" />
          <Form kind="rod" at={[0, 0.23, 0]} size={[0.032, 0.42, 0.032]} color="#475569" />
          <Form kind="rod" at={[0, 0.03, 0]} size={[0.24, 0.04, 0.24]} color="#1f2937" />
        </group>
      ) : null}
    </group>
  );
};

/**
 * Compact industrial hand-truck / trolley adding rich warehouse foreground detail.
 */
const HandTruckProp: React.FC<{
  readonly position: [number, number, number];
  readonly rotation?: [number, number, number];
}> = ({ position, rotation = [0, 0.35, 0] }) => (
  <group position={position} rotation={rotation}>
    <Contact x={0} z={0.08} w={0.62} d={0.55} />
    {/* Frame rails */}
    {[-0.2, 0.2].map((x, i) => (
      <Form key={i} at={[x, 0.62, 0]} turn={[-0.12, 0, 0]} size={[0.035, 1.18, 0.035]} color="#c94c38" />
    ))}
    {/* Crossbars */}
    {[0.32, 0.62, 0.92, 1.15].map((y, i) => (
      <Form key={i} at={[0, y, (y - 0.62) * -0.12]} size={[0.42, 0.035, 0.032]} color="#c94c38" />
    ))}
    {/* Bottom toe plate */}
    <Form at={[0, 0.045, 0.22]} size={[0.46, 0.028, 0.36]} color="#334155" />
    {/* Rubber wheels */}
    {[-0.24, 0.24].map((x, i) => (
      <Form
        key={i}
        kind="rod"
        at={[x, 0.11, -0.05]}
        turn={[0, 0, Math.PI / 2]}
        size={[0.11, 0.05, 0.11]}
        color="#1f2937"
      />
    ))}
  </group>
);

/**
 * Procedural worn epoxy concrete floor with subtle expansion joints & soft specular variation.
 */
function paintWarehouseFloor(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  mood: WarehouseLightingMood,
) {
  ctx.fillStyle = mood === "night" ? "#545d68" : mood === "evening" ? "#8b8d8e" : "#9aa1a8";
  ctx.fillRect(0, 0, w, h);

  let seed = mood === "night" ? 911 : mood === "evening" ? 507 : 213;
  const r = () => random(++seed);

  // Concrete aggregate & soft forklift/foot-traffic wear patches
  for (let i = 0; i < 420; i++) {
    const x = r() * w;
    const y = r() * h;
    const rad = 10 + r() * 44;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,248,236,0.045)" : "rgba(38,44,54,0.048)";
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Expansion joint concrete slab grid
  ctx.strokeStyle = mood === "night" ? "rgba(26,32,42,0.42)" : "rgba(68,76,88,0.28)";
  ctx.lineWidth = 3;
  for (const pos of [0, 256]) {
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(w, pos);
    ctx.stroke();
  }
}

/**
 * Upgraded V2.5 MiniatureSet Industrial Warehouse — dimensional beveled clay/wood/steel forms,
 * clerestory natural daylight windows, slatted pallets, unoccluded aisle blocking, and contact AO.
 */
export const WarehouseSet3D: React.FC<WarehouseSetProps> = ({
  tidiness = 0,
  mood = "day",
  showEmptyBossChair = false,
  showPurchasingDesk = false,
  dualDeskMode = false,
  clockProgress = 0.15,
  doorOpenProgress = 0,
  deskLayout = "classic",
  showReceivingBox = false,
}) => {
  const floorMap = useCanvasTexture(
    `sw03-concrete-${mood}`,
    512,
    512,
    (ctx, w, h) => paintWarehouseFloor(ctx, w, h, mood),
    { repeat: [4, 4] },
  );

  const wallUpper = mood === "night" ? "#4e5866" : mood === "evening" ? "#b8afa3" : "#d4d8dc";
  const wallDado = mood === "night" ? "#3b434f" : mood === "evening" ? "#7e7b78" : "#969fa8";
  const windowGlow = mood === "night" ? "#7aa2d4" : mood === "evening" ? "#fcd38d" : "#fff8e7";
  const windowEmissive = mood === "night" ? 0.55 : mood === "evening" ? 1.1 : 1.35;
  const lampIntensity = mood === "night" ? 0.65 : mood === "evening" ? 1.05 : 1.25;
  const lampColor = mood === "night" ? "#b4d4f8" : mood === "evening" ? "#fde68a" : "#fffaf0";

  // Clock hand angles (no digits — visual afternoon -> night sweep)
  const hourAngle = -Math.PI * (0.65 + clockProgress * 1.15);
  const minuteAngle = -Math.PI * (0.2 + clockProgress * 6.0);

  return (
    <MiniatureSet>
      <group>
        {/* Procedural epoxy concrete floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[15, 13]} />
          <meshStandardMaterial
            map={floorMap}
            bumpMap={floorMap}
            bumpScale={0.008}
            roughness={0.86}
          />
        </mesh>

        {/* Matte ochre-yellow warehouse safety aisle markings */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, -1.68]} receiveShadow>
          <planeGeometry args={[10.5, 0.095]} />
          <meshStandardMaterial color="#dca028" roughness={0.72} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 1.92]} receiveShadow>
          <planeGeometry args={[10.5, 0.095]} />
          <meshStandardMaterial color="#dca028" roughness={0.72} />
        </mesh>

        {/* Architectural plastered warehouse back wall + concrete dado wainscot */}
        <Form at={[0, 2.5, -3.5]} size={[14.5, 5.4, 0.22]} color={wallUpper} shadow={false} />
        <Form at={[0, 0.62, -3.38]} size={[14.5, 1.24, 0.06]} color={wallDado} shadow={false} />
        {/* Dado trim stripe */}
        <Form at={[0, 1.25, -3.35]} size={[14.5, 0.055, 0.04]} color="#d98c2b" shadow={false} />

        {/* Left & right architectural walls */}
        <Form at={[-5.1, 2.5, 0.5]} size={[0.24, 5.4, 9.6]} color={wallUpper} shadow={false} />
        <Form at={[5.1, 2.5, 0.5]} size={[0.24, 5.4, 9.6]} color={wallUpper} shadow={false} />

        {/* Structural steel H-columns along back wall */}
        {[-3.4, -0.35, 3.2].map((cx, idx) => (
          <Form key={`col-${idx}`} at={[cx, 2.1, -3.28]} size={[0.22, 4.2, 0.22]} color="#475569" />
        ))}

        {/* High clerestory daylight factory windows along upper back wall */}
        {[-1.85, 1.55].map((wx, idx) => (
          <group key={`win-${idx}`} position={[wx, 3.35, -3.36]}>
            <Form at={[0, 0, 0]} size={[2.35, 0.72, 0.08]} color="#334155" />
            <mesh position={[0, 0, 0.045]}>
              <planeGeometry args={[2.18, 0.56]} />
              <meshStandardMaterial
                color={windowGlow}
                emissive={windowGlow}
                emissiveIntensity={windowEmissive}
                roughness={0.3}
              />
            </mesh>
            {/* Window mullions */}
            {[-0.54, 0, 0.54].map((mx, mi) => (
              <Form key={mi} at={[mx, 0, 0.05]} size={[0.045, 0.62, 0.04]} color="#334155" shadow={false} />
            ))}
          </group>
        ))}

        {/* Industrial steel ceiling trusses & enamel pendant high-bay lights */}
        {[-1.8, 0.6].map((z, idx) => (
          <Form key={`truss-${idx}`} at={[0, 3.92, z]} size={[11.6, 0.16, 0.16]} color="#3b4858" shadow={false} />
        ))}
        {[-2.2, 0, 2.2].map((lx, idx) => (
          <group key={`lamp-${idx}`} position={[lx, 3.62, -0.5]}>
            <Form kind="rod" at={[0, 0.18, 0]} size={[0.022, 0.36, 0.022]} color="#334155" shadow={false} />
            <mesh castShadow>
              <coneGeometry args={[0.27, 0.22, 16]} />
              <meshStandardMaterial color="#2b3746" metalness={0.45} roughness={0.46} />
            </mesh>
            <mesh position={[0, -0.1, 0]}>
              <sphereGeometry args={[0.1, 12, 10]} />
              <meshStandardMaterial
                color={lampColor}
                emissive={lampColor}
                emissiveIntensity={lampIntensity}
              />
            </mesh>
          </group>
        ))}

        {/* Heavy-duty warehouse pallet racks (left & right of center exit door) */}
        <RackUnit position={[-1.4, 0, -2.55]} width={2.35} />
        <RackUnit position={[1.7, 0, -2.55]} width={1.75} />

        {/* Tactile corrugated warehouse boxes on racks */}
        {RACK_BOXES_BACK.map((b, idx) => (
          <CorrugatedBoxForm
            key={idx}
            position={b.pos}
            size={b.size}
            color={b.color}
            rotY={(b.rotY ?? 0) * (1 - tidiness * 0.85)}
            tagColor={b.tagColor ? (tidiness > 0.65 ? "#22c55e" : b.tagColor) : undefined}
          />
        ))}

        {/* Left aisle stacked floor boxes + industrial hand-truck for framing depth */}
        <group position={[-2.78, 0, -0.95]}>
          <Contact x={0} z={0} w={0.95} d={0.85} />
          <WoodPallet position={[0, 0, 0]} width={0.82} depth={0.62} />
          <CorrugatedBoxForm
            position={[0, 0.31, 0]}
            size={[0.56, 0.42, 0.46]}
            color="#ba8b58"
            rotY={0.14 * (1 - tidiness)}
            tagColor={tidiness > 0.65 ? "#22c55e" : "#dc2626"}
          />
          <CorrugatedBoxForm
            position={[0.04, 0.71, -0.02]}
            size={[0.46, 0.38, 0.4]}
            color="#c79966"
            rotY={-0.16 * (1 - tidiness)}
          />
        </group>
        <HandTruckProp position={[-2.18, 0, -1.35]} rotation={[0, 0.48, 0]} />

        {/* Right foreground receiving pallet stack — grounds Shot B box continuity without blocking center */}
        {deskLayout === "side" ? (
          <group position={[1.08, 0, 0.62]} rotation={[0, -0.18, 0]}>
            <Contact x={0} z={0} w={1.15} d={0.82} />
            <WoodPallet position={[0, 0, 0]} width={0.96} depth={0.66} />
            <CorrugatedBoxForm
              position={[0.2, 0.31, -0.04]}
              size={[0.46, 0.42, 0.44]}
              color="#b58654"
              rotY={0.06}
              tagColor="#d97706"
            />
            <CorrugatedBoxForm
              position={[-0.24, 0.28, 0.04]}
              size={[0.38, 0.36, 0.42]}
              color="#c69866"
              rotY={-0.08}
            />
            {showReceivingBox ? (
              <CorrugatedBoxForm
                position={[-0.18, 0.59, 0.05]}
                size={[0.38, 0.26, 0.29]}
                color="#b98a56"
                rotY={0.08}
                tagColor="#dc2626"
              />
            ) : null}
          </group>
        ) : null}

        {/* Warehouse Exit Door (center back wall, between racks) */}
        <group position={[0.25, 0, -3.32]}>
          <Form at={[0, 1.15, 0]} size={[1.12, 2.32, 0.14]} color="#334155" />
          {doorOpenProgress > 0.02 ? (
            <mesh position={[0, 1.12, -0.02]}>
              <planeGeometry args={[0.96, 2.18]} />
              <meshStandardMaterial
                color="#fef3c7"
                emissive="#fbbf24"
                emissiveIntensity={1.6 * doorOpenProgress}
              />
            </mesh>
          ) : null}
          <group position={[-0.48, 0, 0.04]} rotation={[0, -doorOpenProgress * 1.15, 0]}>
            <Form at={[0.48, 1.12, 0]} size={[0.96, 2.2, 0.06]} color="#536274" />
            <Form at={[0.84, 1.05, 0.05]} size={[0.04, 0.16, 0.04]} color="#cbd5e1" />
          </group>
        </group>

        {/* Wall Clock (no digits — visual afternoon -> night sweep) */}
        <group position={[0.25, 2.75, -3.34]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.26, 0.26, 0.05, 28]} />
            <meshStandardMaterial color="#27313d" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <circleGeometry args={[0.22, 28]} />
            <meshStandardMaterial color="#f6f1e7" roughness={0.6} />
          </mesh>
          <group position={[0, 0, 0.038]} rotation={[0, 0, hourAngle]}>
            <mesh position={[0, 0.055, 0]}>
              <boxGeometry args={[0.022, 0.11, 0.006]} />
              <meshStandardMaterial color="#1e293b" />
            </mesh>
          </group>
          <group position={[0, 0, 0.042]} rotation={[0, 0, minuteAngle]}>
            <mesh position={[0, 0.08, 0]}>
              <boxGeometry args={[0.014, 0.16, 0.006]} />
              <meshStandardMaterial color="#dc2626" />
            </mesh>
          </group>
        </group>

        {/* Admin Desk(s) — "side" keeps foreground aisle open & unoccluded */}
        {dualDeskMode ? (
          <>
            <AdminDeskUnit position={[-0.86, 0, 0.12]} tidiness={1} />
            <AdminDeskUnit position={[0.86, 0, 0.12]} tidiness={1} />
          </>
        ) : deskLayout === "side" ? (
          <AdminDeskUnit
            position={[-1.48, 0, -0.78]}
            rotation={[0, 0.26, 0]}
            tidiness={tidiness}
          />
        ) : (
          <AdminDeskUnit position={[-0.35, 0, 0.15]} tidiness={tidiness} />
        )}

        {/* Optional Empty Supervisor Chair/Desk (Scene 4 metaphor) */}
        {showEmptyBossChair && !dualDeskMode ? (
          <AdminDeskUnit
            position={[1.38, 0, 0.15]}
            tidiness={1}
            showChair
            chairLabel="KEPALA GUDANG"
            monitorOn={false}
          />
        ) : null}

        {/* Optional Purchasing Desk on right (Scene 4 tracking shot) */}
        {showPurchasingDesk && !dualDeskMode ? (
          <AdminDeskUnit position={[2.85, 0, -0.45]} tidiness={0.6} showChair />
        ) : null}
      </group>
    </MiniatureSet>
  );
};

/**
 * Warm, bright new workplace for Scene 6 & Scene 8 (clear visual contrast from warehouse).
 */
export const NewWorkplaceSet3D: React.FC = () => {
  return (
    <MiniatureSet>
      <group>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[10, 8]} />
          <meshStandardMaterial color="#c4a682" roughness={0.78} />
        </mesh>
        <Form at={[0, 2.2, -2.2]} size={[10, 4.8, 0.2]} color="#efe8dc" shadow={false} />
        <group position={[1.4, 1.85, -2.08]}>
          <mesh>
            <planeGeometry args={[1.6, 1.4]} />
            <meshStandardMaterial color="#fef9c3" emissive="#fde68a" emissiveIntensity={0.95} />
          </mesh>
          <Form at={[0, 0, 0.02]} size={[1.68, 0.06, 0.05]} color="#995239" />
        </group>
        <Form at={[0, 0.76, 0.05]} size={[1.5, 0.06, 0.74]} color="#ae673c" />
        {[
          [-0.68, 0.38, -0.3],
          [0.68, 0.38, -0.3],
          [-0.68, 0.38, 0.3],
          [0.68, 0.38, 0.3],
        ].map((p, idx) => (
          <Form key={idx} at={p as [number, number, number]} size={[0.05, 0.76, 0.05]} color="#f5f0e6" />
        ))}
        <group position={[0.04, 0.8, -0.06]}>
          <Form at={[0, 0, 0]} size={[0.38, 0.018, 0.25]} color="#cbd5e1" />
          <Form at={[0, 0.13, -0.12]} turn={[-0.18, 0, 0]} size={[0.38, 0.25, 0.016]} color="#94a3b8" />
        </group>
        <group position={[-0.54, 0.79, -0.16]}>
          <Form kind="pot" at={[0, 0.07, 0]} size={[0.08, 0.14, 0.08]} color="#ca5b3a" />
          <Form kind="orb" at={[0, 0.2, 0]} size={[0.12, 0.11, 0.12]} color="#3f8647" />
        </group>
        <group position={[0, 0, 0.56]}>
          <Form at={[0, 0.45, 0]} size={[0.48, 0.07, 0.46]} color="#334155" />
          <Form at={[0, 0.78, 0.21]} size={[0.46, 0.58, 0.07]} color="#334155" />
        </group>
      </group>
    </MiniatureSet>
  );
};

/**
 * Warm, sunlit Indonesian creative studio corner with real foreground/midground/background depth
 * for Host Ijal V2.5 — replaces dark void and under-lit glare with Dunia Ijal Premium craft.
 */
export const HostStudioSet3D: React.FC = () => {
  return (
    <MiniatureSet>
      <group>
        {/* Warm wooden studio floor */}
        <Form at={[0, -0.05, 0]} size={[10, 0.1, 8]} color="#ae673c" shadow={false} />

        {/* Back cream-plaster architectural wall (pushed back to z = -2.35 for shallow DOF depth) */}
        <Form at={[0, 2.2, -2.4]} size={[9.5, 4.8, 0.2]} color="#ece3d4" shadow={false} />
        {/* Lower baseboard trim */}
        <Form at={[0, 0.08, -2.28]} size={[9.5, 0.16, 0.05]} color="#995239" shadow={false} />

        {/* Left return wall with bright sunlit studio window casting warm natural daylight */}
        <Form at={[-2.9, 2.2, -0.2]} size={[0.22, 4.8, 5.2]} color="#e5dccb" shadow={false} />
        <group position={[-2.76, 1.85, -0.55]} rotation={[0, Math.PI / 2, 0]}>
          <Form at={[0, 0, 0]} size={[1.85, 1.55, 0.08]} color="#995239" />
          <mesh position={[0, 0, 0.045]}>
            <planeGeometry args={[1.66, 1.36]} />
            <meshStandardMaterial
              color="#fff9ec"
              emissive="#fff2d6"
              emissiveIntensity={1.25}
              roughness={0.3}
            />
          </mesh>
          <Form at={[0, 0, 0.05]} size={[0.05, 1.42, 0.04]} color="#995239" shadow={false} />
          <Form at={[0, 0.06, 0.05]} size={[1.7, 0.05, 0.04]} color="#995239" shadow={false} />
        </group>

        {/* Vertical teak acoustic wood-slat accent wall (left-center midground) */}
        <group position={[-1.15, 1.85, -2.26]}>
          <Form at={[0, 0, -0.02]} size={[1.62, 3.1, 0.04]} color="#3b312a" shadow={false} />
          {Array.from({ length: 11 }, (_, i) => (
            <Form
              key={`slat-${i}`}
              at={[-0.75 + i * 0.15, 0, 0.02]}
              size={[0.085, 3.06, 0.045]}
              color={i % 2 === 0 ? "#995239" : "#ae673c"}
            />
          ))}
        </group>

        {/* Subtle muted slate-teal Spesial Weekend accent panel (right-center midground) */}
        <Form at={[0.92, 1.82, -2.26]} size={[2.1, 2.75, 0.06]} color="#3c6b70" shadow={false} />
        <Form at={[0.92, 1.82, -2.22]} size={[1.92, 2.56, 0.02]} color="#45787d" shadow={false} />

        {/* Floating teak wall shelves with tactile books & potted clay greenery (soft bokeh layer) */}
        <group position={[0.92, 1.64, -2.04]}>
          <Form at={[0, 0, 0]} size={[1.45, 0.055, 0.28]} color="#995239" />
          {/* Stacked matte books */}
          <Form at={[-0.45, 0.14, -0.02]} size={[0.075, 0.23, 0.18]} color="#d98c2b" />
          <Form at={[-0.36, 0.155, -0.02]} size={[0.08, 0.26, 0.19]} color="#ebe4d6" />
          <Form at={[-0.26, 0.125, -0.02]} turn={[0, 0, -0.14]} size={[0.07, 0.2, 0.18]} color="#c95b3c" />
          {/* Sculpted clay indoor plant in terracotta pot */}
          <group position={[0.38, 0.028, 0.01]}>
            <Form kind="pot" at={[0, 0.09, 0]} size={[0.095, 0.18, 0.095]} color="#ca5b3a" />
            <Form kind="orb" at={[0, 0.24, 0]} size={[0.13, 0.12, 0.12]} color="#468548" />
            <Form kind="orb" at={[-0.08, 0.2, 0.04]} size={[0.08, 0.08, 0.08]} color="#629e4a" />
            <Form kind="orb" at={[0.09, 0.21, -0.03]} size={[0.085, 0.08, 0.085]} color="#3a7542" />
          </group>
        </group>

        {/* Upper shelf with framed minimal geometric clay print */}
        <group position={[0.92, 2.26, -2.08]}>
          <Form at={[0, 0, 0]} size={[1.18, 0.05, 0.24]} color="#995239" />
          <group position={[-0.12, 0.24, -0.04]}>
            <Form at={[0, 0, 0]} size={[0.42, 0.44, 0.035]} color="#7c4933" />
            <Form at={[0, 0, 0.02]} size={[0.36, 0.38, 0.01]} color="#f5efe4" shadow={false} />
            <Form kind="orb" at={[-0.04, 0.03, 0.028]} size={[0.095, 0.095, 0.012]} color="#e09f4c" shadow={false} />
            <Form at={[0.06, -0.06, 0.028]} size={[0.14, 0.1, 0.012]} color="#3c6b70" shadow={false} />
          </group>
        </group>

        {/* Warm background floor lamp (creates cozy bokeh highlight behind Ijal's right shoulder) */}
        <group position={[1.55, 0, -1.55]}>
          <Contact x={0} z={0} w={0.55} d={0.55} />
          <Form kind="rod" at={[0, 0.025, 0]} size={[0.18, 0.04, 0.18]} color="#7c4933" />
          <Form kind="rod" at={[0, 0.96, 0]} size={[0.024, 1.85, 0.024]} color="#7c4933" />
          <mesh position={[0, 1.92, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.24, 0.34, 24]} />
            <meshStandardMaterial
              color="#fff4dd"
              emissive="#ffdca2"
              emissiveIntensity={0.95}
              roughness={0.7}
            />
          </mesh>
        </group>

        {/* Background potted plant on left side for balanced framing depth */}
        <group position={[-1.48, 0, -1.48]}>
          <Contact x={0} z={0} w={0.62} d={0.62} />
          <Form kind="pot" at={[0, 0.22, 0]} size={[0.2, 0.44, 0.2]} color="#ca5b3a" />
          <Form kind="orb" at={[0, 0.62, 0]} size={[0.26, 0.24, 0.25]} color="#438347" />
          <Form kind="orb" at={[-0.14, 0.54, 0.08]} size={[0.16, 0.15, 0.16]} color="#619c49" />
          <Form kind="orb" at={[0.15, 0.58, -0.06]} size={[0.17, 0.15, 0.16]} color="#356e40" />
        </group>

        {/* Ijal's sculpted low-back wooden studio chair (tucked cleanly below shoulders) */}
        <group position={[0, 0, 0.08]}>
          <Contact x={0} z={0} w={0.78} d={0.78} />
          <Form at={[0, 0.43, 0]} size={[0.52, 0.065, 0.5]} color="#7c4933" />
          <Form at={[0, 0.475, 0]} size={[0.46, 0.055, 0.44]} color="#e5dccb" />
          <Form at={[0, 0.68, -0.23]} size={[0.44, 0.34, 0.055]} color="#7c4933" />
        </group>

        {/* Foreground warm teak host desk (low & clear so Ijal's gesturing hands never clip tabletop) */}
        <group position={[0, 0, 0.72]}>
          <Contact x={0} z={0} w={2.15} d={0.86} />
          <Form at={[0, 0.61, 0]} size={[2.0, 0.052, 0.62]} color="#995239" />
          {[
            [-0.88, 0.305, -0.24],
            [0.88, 0.305, -0.24],
            [-0.88, 0.305, 0.24],
            [0.88, 0.305, 0.24],
          ].map((lp, idx) => (
            <Form key={idx} at={lp as [number, number, number]} size={[0.06, 0.61, 0.06]} color="#623936" />
          ))}
          {/* Matte cream ceramic mug on desk left */}
          <Form kind="rod" at={[-0.4, 0.685, -0.04]} size={[0.048, 0.105, 0.048]} color="#f4ede0" />
          <Form kind="rod" at={[-0.4, 0.733, -0.04]} size={[0.041, 0.012, 0.041]} color="#543222" shadow={false} />
          {/* Closed cream notebook + wooden pencil on desk right */}
          <Form at={[0.42, 0.648, -0.05]} turn={[0, -0.18, 0]} size={[0.25, 0.024, 0.32]} color="#f4ede0" />
          <Form at={[0.42, 0.662, -0.05]} turn={[0, -0.18, 0]} size={[0.254, 0.008, 0.045]} color="#3c6b70" />
          <Form
            kind="rod"
            at={[0.25, 0.646, -0.01]}
            turn={[Math.PI / 2, 0, 0.24]}
            size={[0.008, 0.2, 0.008]}
            color="#e09f4c"
          />
        </group>
      </group>
    </MiniatureSet>
  );
};
