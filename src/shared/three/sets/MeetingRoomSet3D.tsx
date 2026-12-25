import React, { useMemo } from "react";
import * as THREE from "three";
import {
  ResignationLetterProp3D,
  RoundedBoxMesh,
  useLaptopUiTexture,
  usePresentationBoardTexture,
  useWoodGrainTexture,
} from "../StudioBase3D";

/**
 * Soft sculpted matte clay indoor plant (replaces stiff cylinder/capsule cones in Season 3).
 */
export const ClayBotanicalPlant3D: React.FC<{
  readonly position?: [number, number, number];
  readonly scale?: number;
  readonly potColor?: string;
}> = ({ position = [0, 0, 0], scale = 1, potColor = "#c26f4c" }) => {
  const leaves: readonly {
    readonly stemRot: [number, number, number];
    readonly stemH: number;
    readonly leafPos: [number, number, number];
    readonly leafRot: [number, number, number];
    readonly leafScale: [number, number, number];
    readonly color: string;
  }[] = [
    { stemRot: [0.18, 0, 0.24], stemH: 0.44, leafPos: [-0.08, 0.72, 0.06], leafRot: [-0.4, 0.35, 0.35], leafScale: [0.16, 0.23, 0.032], color: "#2f6f4f" },
    { stemRot: [-0.15, 0, -0.3], stemH: 0.48, leafPos: [0.14, 0.76, -0.05], leafRot: [0.25, -0.4, -0.42], leafScale: [0.17, 0.24, 0.032], color: "#256144" },
    { stemRot: [0.28, 0, -0.14], stemH: 0.38, leafPos: [0.06, 0.66, 0.14], leafRot: [-0.52, -0.12, -0.15], leafScale: [0.14, 0.19, 0.03], color: "#3d835d" },
    { stemRot: [-0.26, 0, 0.18], stemH: 0.4, leafPos: [-0.11, 0.68, -0.12], leafRot: [0.46, 0.2, 0.24], leafScale: [0.15, 0.2, 0.03], color: "#2a6948" },
    { stemRot: [0.06, 0, -0.06], stemH: 0.56, leafPos: [0.02, 0.88, -0.02], leafRot: [-0.18, 0.1, -0.08], leafScale: [0.18, 0.25, 0.034], color: "#347855" },
    { stemRot: [0.04, 0, 0.46], stemH: 0.34, leafPos: [-0.22, 0.61, 0.02], leafRot: [-0.15, 0.5, 0.62], leafScale: [0.13, 0.18, 0.028], color: "#438c65" },
    { stemRot: [-0.08, 0, -0.48], stemH: 0.35, leafPos: [0.22, 0.62, 0.06], leafRot: [-0.22, -0.5, -0.6], leafScale: [0.13, 0.18, 0.028], color: "#397e59" },
  ];

  return (
    <group position={position} scale={scale}>
      {/* Matte Ceramic Ribbed Planter Pot */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.25, 0.185, 0.48, 28]} />
        <meshStandardMaterial color={potColor} roughness={0.84} />
      </mesh>
      <mesh position={[0, 0.47, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.245, 0.022, 12, 28]} />
        <meshStandardMaterial color={potColor} roughness={0.82} />
      </mesh>
      {/* Rich Soil Disc */}
      <mesh position={[0, 0.455, 0]} receiveShadow>
        <cylinderGeometry args={[0.225, 0.225, 0.025, 22]} />
        <meshStandardMaterial color="#3b2f26" roughness={0.94} />
      </mesh>
      {/* Organic Curved Stems & Plump Clay Botanical Leaves */}
      {leaves.map((l, i) => (
        <group key={i}>
          <mesh position={[l.leafPos[0] * 0.42, 0.45 + l.stemH * 0.4, l.leafPos[2] * 0.42]} rotation={l.stemRot} castShadow>
            <cylinderGeometry args={[0.012, 0.016, l.stemH, 10]} />
            <meshStandardMaterial color="#27533b" roughness={0.86} />
          </mesh>
          <mesh position={l.leafPos} rotation={l.leafRot} scale={l.leafScale} castShadow receiveShadow>
            <sphereGeometry args={[1, 18, 14]} />
            <meshStandardMaterial color={l.color} roughness={0.78} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

function useBossPlaqueTexture(): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 420;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = "#f5edd8";
    ctx.fillRect(0, 0, 768, 420);

    // Formal double gold border
    ctx.strokeStyle = "#8a5a18";
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 720, 372);
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, 684, 336);

    ctx.fillStyle = "#78350f";
    ctx.textAlign = "center";
    ctx.font = "700 24px Georgia, serif";
    ctx.fillText("KOMITMEN DIVISI", 384, 118);

    ctx.fillStyle = "#1c1917";
    ctx.font = "700 44px Georgia, serif";
    ctx.fillText("LOYALITAS & TARGET", 384, 200);

    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(224, 242);
    ctx.lineTo(544, 242);
    ctx.stroke();

    ctx.fillStyle = "#475569";
    ctx.font = "600 22px system-ui, sans-serif";
    ctx.fillText("DISIPLIN • EFFORT 110% • EVALUASI KUARTAL", 384, 298);

    ctx.fillStyle = "#92400e";
    ctx.font = "italic 20px Georgia, serif";
    ctx.fillText("— Manajemen Operasional", 384, 344);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);
}

export const OfficeRollingChair3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly seatColor?: string;
  readonly backColor?: string;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  seatColor = "#1e293b",
  backColor = "#334155",
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Cushion Seat (Top rests around y = 0.48 so seated chars at y = 0.08 fit cleanly) */}
      <RoundedBoxMesh
        args={[0.52, 0.08, 0.5]}
        radius={0.032}
        position={[0, 0.44, 0]}
        color={seatColor}
        roughness={0.84}
      />
      {/* Contoured Backrest Behind Seated Character (-Z local) */}
      <RoundedBoxMesh
        args={[0.46, 0.56, 0.085]}
        radius={0.035}
        position={[0, 0.78, -0.24]}
        color={backColor}
        roughness={0.84}
      />
      {/* Backrest Spine Connector */}
      <mesh position={[0, 0.52, -0.22]} rotation={[0.2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.22, 0.04]} />
        <meshStandardMaterial color="#334155" roughness={0.78} metalness={0.04} />
      </mesh>
      {/* Central Gas Cylinder */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.04, 0.042, 0.39, 16]} />
        <meshStandardMaterial color="#475569" roughness={0.78} metalness={0.05} />
      </mesh>
      {/* 5-Star Rolling Caster Base */}
      {[0, 1.256, 2.513, 3.77, 5.026].map((ang, i) => (
        <group key={i} rotation={[0, ang, 0]}>
          <RoundedBoxMesh
            args={[0.31, 0.04, 0.05]}
            radius={0.014}
            position={[0.15, 0.055, 0]}
            color="#1e293b"
            roughness={0.8}
          />
          <mesh position={[0.27, 0.025, 0]} castShadow>
            <sphereGeometry args={[0.024, 10, 10]} />
            <meshStandardMaterial color="#0f172a" roughness={0.82} metalness={0.02} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export const ClayLaptop3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly variant?:
    | "dashboard"
    | "spreadsheet"
    | "chat"
    | "messy_neon"
    | "excel_ref_error"
    | "excel_version_history";
  readonly glowIntensity?: number;
  readonly lidCloseProgress?: number;
  /** Optional normalized [x, y] (0..1) cursor pointer rendered directly over the 3D laptop display. */
  readonly screenCursor?: { readonly x: number; readonly y: number; readonly clicking?: boolean };
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  variant = "dashboard",
  glowIntensity = 0.65,
  lidCloseProgress = 0,
  screenCursor,
}) => {
  const uiTex = useLaptopUiTexture(variant);
  const clampedClose = Math.max(0, Math.min(1, lidCloseProgress));
  const lidRotX = -0.28 + clampedClose * (Math.PI / 2 + 0.24);
  const screenGlow = glowIntensity * Math.max(0, 1 - clampedClose * 1.35);

  return (
    <group position={position} rotation={rotation}>
      {/* Aluminum Matte Base */}
      <RoundedBoxMesh
        args={[0.48, 0.026, 0.34]}
        radius={0.01}
        color="#64748b"
        roughness={0.78}
        metalness={0.05}
      />
      {/* Matte Dark Keyboard Pad */}
      <mesh position={[0, 0.015, 0.04]} receiveShadow>
        <boxGeometry args={[0.38, 0.006, 0.16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.86} metalness={0.0} />
      </mesh>
      {/* Screen Lid Tilted Back (-Z) Facing User (+Z), animatable cleanly to closed */}
      <group position={[0, 0.012, -0.165]} rotation={[lidRotX, 0, 0]}>
        <RoundedBoxMesh
          args={[0.48, 0.32, 0.022]}
          radius={0.01}
          position={[0, 0.16, 0]}
          color="#334155"
          roughness={0.8}
          metalness={0.04}
        />
        <mesh position={[0, 0.16, 0.013]}>
          <planeGeometry args={[0.43, 0.27]} />
          <meshStandardMaterial
            map={uiTex}
            emissiveMap={uiTex}
            emissive="#ffffff"
            emissiveIntensity={screenGlow}
            roughness={0.65}
          />
        </mesh>
        {screenCursor && clampedClose < 0.1 && (
          <group
            position={[
              (screenCursor.x - 0.5) * 0.43,
              0.16 + (0.5 - screenCursor.y) * 0.27,
              0.017,
            ]}
            scale={screenCursor.clicking ? 0.82 : 1}
          >
            {/* White Crisp 3D Screen Pointer Arrow */}
            <mesh rotation={[0, 0, 0.45]}>
              <coneGeometry args={[0.014, 0.032, 3]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            {screenCursor.clicking && (
              <mesh position={[0, 0.006, -0.001]}>
                <ringGeometry args={[0.016, 0.024, 20]} />
                <meshBasicMaterial color="#38bdf8" transparent opacity={0.85} />
              </mesh>
            )}
          </group>
        )}
      </group>
    </group>
  );
};

function usePtNusantaraBoardTexture(): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 576;
    const ctx = canvas.getContext("2d")!;

    // Clean bright corporate slide background
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 576);
    bgGrad.addColorStop(0, "#ffffff");
    bgGrad.addColorStop(1, "#f0f9ff");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 576);

    // Top corporate header bar
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 1024, 118);

    // PT NUSANTARA geometric logo mark (diamond + stylized gold arch)
    ctx.save();
    ctx.translate(92, 59);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(-28, -28, 56, 56);
    ctx.restore();

    ctx.save();
    ctx.translate(92, 59);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(-13, -13, 26, 26);
    ctx.restore();

    // Header company wordmark
    ctx.fillStyle = "#f8fafc";
    ctx.font = "900 44px system-ui, -apple-system, sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText("PT NUSANTARA", 156, 62);

    ctx.fillStyle = "#38bdf8";
    ctx.font = "800 22px system-ui, -apple-system, sans-serif";
    ctx.fillText("Q4 VENDOR SYNC", 760, 62);

    // Accent divider line
    ctx.fillStyle = "#0ea5e9";
    ctx.fillRect(0, 118, 1024, 8);

    // Center bold title (shifted slightly upward so KPI metric cards sit well above foreground character heads)
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 52px system-ui, -apple-system, sans-serif";
    ctx.fillText("PROJECT PROPOSAL", 68, 184);

    ctx.fillStyle = "#475569";
    ctx.font = "700 25px system-ui, -apple-system, sans-serif";
    ctx.fillText("PARTNERSHIP ROADMAP & SYSTEM ARCHITECTURE", 68, 226);

    // Modern metric cards positioned higher on the 16:9 canvas for unobstructed 9:16 readability
    const cards = [
      { x: 68, title: "DELIVERY", val: "100%", col: "#0f766e" },
      { x: 368, title: "UPTIME SLA", val: "99.9%", col: "#0284c7" },
      { x: 668, title: "PHASE 1", val: "READY", col: "#d97706" },
    ];
    for (const card of cards) {
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(card.x, 266, 268, 174);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(card.x + 3, 269, 262, 168);
      ctx.fillStyle = card.col;
      ctx.fillRect(card.x + 3, 269, 262, 16);

      ctx.fillStyle = "#64748b";
      ctx.font = "800 20px system-ui, -apple-system, sans-serif";
      ctx.fillText(card.title, card.x + 24, 316);

      ctx.fillStyle = card.col;
      ctx.font = "900 56px system-ui, -apple-system, sans-serif";
      ctx.fillText(card.val, card.x + 24, 388);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);
}

export const MeetingRoomSet: React.FC<{
  readonly preset?: "meeting_room" | "boss_office" | "hrd_formal" | "modern_bright";
  readonly showResignationLetter?: boolean;
  readonly showHandoverFolder?: boolean;
  readonly doorOpenAngle?: number;
  readonly boardHighlight?: string;
  readonly boardVariant?: "normal" | "error_red";
  readonly centerLaptopVariant?: "dashboard" | "spreadsheet" | "chat" | "messy_neon";
  /** Enables Season 3 visual contrast & architectural polish (oak wood-slats, pendant bar, clay plants, textured walnut boss plaque & blinds). */
  readonly season3Quality?: boolean;
  /** Optional dark late-night mood override for boss_office (Ep 2 Scene 2 & Ep 5 Post-Credit). */
  readonly nightMode?: boolean;
}> = ({
  preset = "meeting_room",
  showResignationLetter = preset === "boss_office",
  showHandoverFolder = false,
  doorOpenAngle = 0,
  boardHighlight = "EVALUASI Q3",
  boardVariant = "normal",
  centerLaptopVariant = "dashboard",
  season3Quality = false,
  nightMode = false,
}) => {
  const defaultBoardTex = usePresentationBoardTexture(boardHighlight, boardVariant);
  const ptNusantaraTex = usePtNusantaraBoardTexture();
  const bossPlaqueTex = useBossPlaqueTexture();
  const oakDeskTex = useWoodGrainTexture("#d0ab80", "#b2895d", 2, 1);
  const walnutDeskTex = useWoodGrainTexture("#683b22", "#472514", 2, 1);
  const isBossOffice = preset === "boss_office";
  const isHrdFormal = preset === "hrd_formal";
  const isModernBright = preset === "modern_bright";
  const isNightBoss = isBossOffice && nightMode;
  const boardTex = isModernBright ? ptNusantaraTex : defaultBoardTex;

  return (
    <group>
      {/* Warm Conference Carpet Floor + Woven Rug (medium neutral slate so dark shoes & shadows separate cleanly) */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[14.0, 0.1, 10.0]} />
        <meshStandardMaterial
          color={
            isNightBoss
              ? "#2c3648"
              : isModernBright
                ? "#d7d4ce"
                : "#64748b"
          }
          roughness={0.9}
          metalness={0.0}
        />
      </mesh>
      <RoundedBoxMesh
        args={[4.2, 0.02, 3.6]}
        radius={0.01}
        position={[0, 0.01, -0.2]}
        color={
          isNightBoss
            ? "#2d3545"
            : isModernBright
              ? "#a8b2b6"
              : "#475569"
        }
        roughness={0.9}
        castShadow={false}
      />

      {/* Matte Back Wall: punch real open doorway cutout (x: 1.24..2.20, y: 0..2.30) when modern_bright */}
      {isModernBright ? (
        <>
          <mesh position={[-2.93, 2.2, -3.2]} receiveShadow>
            <boxGeometry args={[8.34, 4.6, 0.18]} />
            <meshStandardMaterial color={season3Quality ? "#f5f2ec" : "#f1f5f9"} roughness={0.88} metalness={0.0} />
          </mesh>
          <mesh position={[4.65, 2.2, -3.2]} receiveShadow>
            <boxGeometry args={[4.9, 4.6, 0.18]} />
            <meshStandardMaterial color={season3Quality ? "#f5f2ec" : "#f1f5f9"} roughness={0.88} metalness={0.0} />
          </mesh>
          <mesh position={[1.72, 3.4, -3.2]} receiveShadow>
            <boxGeometry args={[0.98, 2.2, 0.18]} />
            <meshStandardMaterial color={season3Quality ? "#f5f2ec" : "#f1f5f9"} roughness={0.88} metalness={0.0} />
          </mesh>
        </>
      ) : (
        <mesh position={[0, 2.2, -3.2]} receiveShadow>
          <boxGeometry args={[14.2, 4.6, 0.18]} />
          <meshStandardMaterial
            color={isNightBoss ? "#364257" : isHrdFormal ? "#dbe3ec" : "#e5dfd3"}
            roughness={0.86}
            metalness={0.0}
          />
        </mesh>
      )}
      <mesh position={[-3.6, 2.2, 0]} receiveShadow>
        <boxGeometry args={[0.18, 4.6, 10.0]} />
        <meshStandardMaterial
          color={
            isNightBoss
              ? "#222b3a"
              : isModernBright
                ? season3Quality
                  ? "#ebe7df"
                  : "#e2e8f0"
                : isHrdFormal
                  ? "#cfd9e6"
                  : "#ded7c8"
          }
          roughness={0.86}
          metalness={0.0}
        />
      </mesh>
      <mesh position={[5.6, 2.2, 0]} receiveShadow>
        <boxGeometry args={[0.18, 4.6, 10.0]} />
        <meshStandardMaterial
          color={
            isNightBoss
              ? "#222b3a"
              : isModernBright
                ? season3Quality
                  ? "#ebe7df"
                  : "#e2e8f0"
                : isHrdFormal
                  ? "#cfd9e6"
                  : "#ded7c8"
          }
          roughness={0.86}
          metalness={0.0}
        />
      </mesh>

      {/* PT Nusantara Signature Oak Acoustic Wood-Slat Wall + Warm Linear Pendant Bar (Season 3) */}
      {season3Quality && isModernBright && (
        <>
          <group position={[-0.35, 1.9, -3.09]}>
            {/* Warm charcoal acoustic felt backing behind vertical oak slats */}
            <mesh position={[0, 0, -0.015]} receiveShadow>
              <boxGeometry args={[4.1, 3.6, 0.03]} />
              <meshStandardMaterial color="#4a4845" roughness={0.94} />
            </mesh>
            {Array.from({ length: 21 }, (_, idx) => {
              const sx = -2.0 + idx * 0.2;
              return (
                <RoundedBoxMesh
                  key={idx}
                  args={[0.085, 3.6, 0.045]}
                  radius={0.01}
                  position={[sx, 0, 0.012]}
                  color="#cfa87c"
                  roughness={0.78}
                />
              );
            })}
          </group>
          {/* Minimalist Hanging Warm Linear Pendant Light Above Conference Table */}
          <group position={[0, 2.86, -0.35]}>
            {[-0.85, 0.85].map((wx, wi) => (
              <mesh key={wi} position={[wx, 0.55, 0]}>
                <cylinderGeometry args={[0.008, 0.008, 1.1, 8]} />
                <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.4} />
              </mesh>
            ))}
            <RoundedBoxMesh args={[2.1, 0.06, 0.1]} radius={0.018} color="#1e293b" roughness={0.55} metalness={0.25} />
            <mesh position={[0, -0.032, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[1.98, 0.065]} />
              <meshStandardMaterial color="#fffbeb" emissive="#fde68a" emissiveIntensity={1.15} />
            </mesh>
            <pointLight position={[0, -0.22, 0.2]} intensity={0.95} color="#fff7ed" decay={1.6} distance={5.2} />
          </group>
        </>
      )}
      {/* Wainscoting / Wooden or Slate Base Trim (split cleanly around open doorway when modern_bright) */}
      {isModernBright ? (
        <>
          <RoundedBoxMesh args={[8.14, 0.12, 0.06]} radius={0.02} position={[-2.83, 1.08, -3.09]} color="#b89368" roughness={0.82} />
          <RoundedBoxMesh args={[4.7, 0.12, 0.06]} radius={0.02} position={[4.55, 1.08, -3.09]} color="#b89368" roughness={0.82} />
        </>
      ) : (
        <RoundedBoxMesh
          args={[13.8, 0.12, 0.06]}
          radius={0.02}
          position={[0, 1.08, -3.09]}
          color={isHrdFormal ? "#475569" : "#9a6539"}
          roughness={0.82}
        />
      )}
      <RoundedBoxMesh
        args={[0.06, 0.12, 9.4]}
        radius={0.02}
        position={[-3.49, 1.08, 0]}
        color={isModernBright ? "#b89368" : isHrdFormal ? "#475569" : "#9a6539"}
        roughness={0.82}
      />

      {/* Large Bright Office Window on Left Wall (Venetian blinds in S3 boss_office vs panoramic bright in modern_bright) */}
      <group position={[-3.48, 2.05, -0.5]} rotation={[0, Math.PI / 2, 0]}>
        <RoundedBoxMesh
          args={[2.5, 1.75, 0.1]}
          radius={0.025}
          color={isModernBright ? "#64748b" : isHrdFormal ? "#334155" : "#4a2c1a"}
          roughness={0.82}
        />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[2.28, 1.54]} />
          <meshStandardMaterial
            color={isNightBoss ? "#1e3a5f" : isModernBright ? "#f0f9ff" : isHrdFormal ? "#e0f2fe" : "#fef3c7"}
            emissive={isNightBoss ? "#3b82f6" : isModernBright ? "#e0f2fe" : isHrdFormal ? "#bae6fd" : "#fde68a"}
            emissiveIntensity={isNightBoss ? 0.52 : isModernBright ? 0.95 : isHrdFormal ? 0.65 : 0.85}
            roughness={0.8}
          />
        </mesh>
        {/* Window Mullion Bars */}
        <mesh position={[0, 0, 0.068]} castShadow>
          <boxGeometry args={[0.06, 1.58, 0.03]} />
          <meshStandardMaterial color={isModernBright ? "#64748b" : isHrdFormal ? "#334155" : "#4a2c1a"} roughness={0.82} />
        </mesh>
        <mesh position={[0, 0, 0.068]} castShadow>
          <boxGeometry args={[2.32, 0.06, 0.03]} />
          <meshStandardMaterial color={isModernBright ? "#64748b" : isHrdFormal ? "#334155" : "#4a2c1a"} roughness={0.82} />
        </mesh>
        {/* Stuffy Venetian Blinds Slats (Boss Office in Season 3) */}
        {season3Quality && isBossOffice && (
          <>
            {Array.from({ length: 11 }, (_, bi) => (
              <mesh key={bi} position={[0, -0.62 + bi * 0.125, 0.072]} rotation={[0.42, 0, 0]}>
                <boxGeometry args={[2.24, 0.06, 0.008]} />
                <meshStandardMaterial color={isNightBoss ? "#1e293b" : "#475569"} roughness={0.78} />
              </mesh>
            ))}
            {isNightBoss && (
              <pointLight
                position={[0, 0, 0.8]}
                intensity={2.2}
                color="#93c5fd"
                decay={1.4}
                distance={6.8}
              />
            )}
          </>
        )}
      </group>

      {/* Wall-Mounted Presentation Screen (meeting_room / modern_bright) or Executive Bookcase & Plaques */}
      {!isBossOffice ? (
        <group position={[isModernBright ? -0.35 : 0.15, isModernBright ? 2.16 : 2.02, -3.04]}>
          <RoundedBoxMesh
            args={[isModernBright ? 2.52 : 2.35, isModernBright ? 1.46 : 1.38, 0.09]}
            radius={0.025}
            color={isModernBright ? "#0f172a" : "#334155"}
            roughness={0.78}
          />
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[isModernBright ? 2.36 : 2.16, isModernBright ? 1.32 : 1.2]} />
            <meshStandardMaterial
              map={boardTex}
              emissiveMap={boardTex}
              emissive="#ffffff"
              emissiveIntensity={isModernBright ? 0.42 : 0.28}
              roughness={0.82}
            />
          </mesh>
        </group>
      ) : (
        <group position={[0.1, 0, -2.84]}>
          {/* Dark Walnut Executive Credenza / Bookcase */}
          <RoundedBoxMesh args={[2.75, 1.92, 0.42]} radius={0.03} position={[0, 0.96, 0]} color="#4a2c1a" roughness={0.8} />
          <RoundedBoxMesh args={[2.56, 0.06, 0.44]} radius={0.015} position={[0, 1.28, 0.02]} color="#5c3822" roughness={0.78} />
          {/* Colored Executive Binders & Archive Files */}
          {[
            { x: -0.95, h: 0.34, w: 0.09, c: "#1e3a8a" },
            { x: -0.84, h: 0.36, w: 0.09, c: "#991b1b" },
            { x: -0.73, h: 0.32, w: 0.09, c: "#0f766e" },
            { x: -0.62, h: 0.35, w: 0.09, c: "#334155" },
            { x: 0.56, h: 0.33, w: 0.09, c: "#b45309" },
            { x: 0.67, h: 0.36, w: 0.09, c: "#1e293b" },
            { x: 0.78, h: 0.32, w: 0.09, c: "#1e40af" },
          ].map((bk, idx) => (
            <RoundedBoxMesh
              key={idx}
              args={[bk.w, bk.h, 0.28]}
              radius={0.012}
              position={[bk.x, 1.48, 0.06]}
              color={bk.c}
              roughness={0.84}
            />
          ))}
          {/* Framed Leadership Plaque Centered Above Credenza (crisp canvas text in S3!) */}
          <RoundedBoxMesh args={[1.28, 0.72, 0.06]} radius={0.02} position={[0, 2.46, -0.22]} color="#292524" roughness={0.75} />
          {season3Quality ? (
            <mesh position={[0, 2.46, -0.185]}>
              <planeGeometry args={[1.14, 0.58]} />
              <meshStandardMaterial map={bossPlaqueTex} roughness={0.84} />
            </mesh>
          ) : (
            <>
              <RoundedBoxMesh args={[1.14, 0.58, 0.02]} radius={0.01} position={[0, 2.46, -0.19]} color="#faf3e0" roughness={0.88} />
              <RoundedBoxMesh args={[0.72, 0.08, 0.015]} radius={0.005} position={[0, 2.55, -0.175]} color="#b45309" roughness={0.82} />
              <RoundedBoxMesh args={[0.88, 0.045, 0.015]} radius={0.004} position={[0, 2.41, -0.175]} color="#475569" roughness={0.86} />
            </>
          )}
        </group>
      )}

      {/* Modern Glass-Oak Conference Entrance Door (back-right, opens in Ep 5 Scene 5) */}
      {isModernBright && (
        <group position={[1.72, 0, -3.06]}>
          {/* Outer Timber/Slate Door Frame */}
          <RoundedBoxMesh args={[0.09, 2.34, 0.14]} radius={0.015} position={[-0.52, 1.17, 0]} color="#334155" roughness={0.78} />
          <RoundedBoxMesh args={[0.09, 2.34, 0.14]} radius={0.015} position={[0.52, 1.17, 0]} color="#334155" roughness={0.78} />
          <RoundedBoxMesh args={[1.13, 0.1, 0.14]} radius={0.015} position={[0, 2.32, 0]} color="#334155" roughness={0.78} />
          {/* Real Recessed 3D Outer Hallway Alcove Behind Door (z=-3.06..-4.86 — zero flat wall intersection!) */}
          <mesh position={[0, 1.2, -1.78]}>
            <planeGeometry args={[1.4, 2.5]} />
            <meshStandardMaterial color="#f8fafc" emissive="#fef9c3" emissiveIntensity={0.45} roughness={0.88} />
          </mesh>
          <mesh position={[-0.58, 1.2, -0.9]}>
            <boxGeometry args={[0.08, 2.5, 1.85]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.88} />
          </mesh>
          <mesh position={[0.58, 1.2, -0.9]}>
            <boxGeometry args={[0.08, 2.5, 1.85]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.0, -0.9]}>
            <boxGeometry args={[1.25, 0.06, 1.85]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
          </mesh>
          <mesh position={[0, 2.4, -0.9]}>
            <boxGeometry args={[1.25, 0.08, 1.85]} />
            <meshStandardMaterial color="#f8fafc" emissive="#e2e8f0" emissiveIntensity={0.35} roughness={0.88} />
          </mesh>
          {/* Swinging Glass-Framed Conference Door Leaf (pivots from right hinge inward) */}
          <group position={[0.46, 0, 0.03]} rotation={[0, doorOpenAngle, 0]}>
            <group position={[-0.46, 1.13, 0]}>
              <RoundedBoxMesh args={[0.92, 2.22, 0.05]} radius={0.012} color="#b89368" roughness={0.78} />
              <mesh position={[0, 0.06, 0]}>
                <boxGeometry args={[0.72, 1.72, 0.056]} />
                <meshStandardMaterial color="#e0f2fe" roughness={0.35} transparent opacity={0.48} />
              </mesh>
              <RoundedBoxMesh args={[0.04, 0.34, 0.07]} radius={0.01} position={[-0.36, -0.05, 0.05]} color="#1e293b" roughness={0.55} metalness={0.3} />
            </group>
          </group>
        </group>
      )}

      {/* Office Corner Potted Plant (sculpted clay botanical plant in S3!) */}
      {season3Quality ? (
        <ClayBotanicalPlant3D
          position={[isModernBright ? 3.05 : 2.65, 0, -2.45]}
          scale={isModernBright ? 1.15 : 0.96}
          potColor={isModernBright ? "#e5e1d8" : "#9a4d32"}
        />
      ) : (
        <group position={[isModernBright ? 3.05 : 2.65, 0, -2.45]}>
          <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.26, 0.19, 0.56, 22]} />
            <meshStandardMaterial color="#c2623c" roughness={0.86} metalness={0.0} />
          </mesh>
          {[
            { p: [0, 0.72, 0] as [number, number, number], r: [0, 0, 0] as [number, number, number], s: 0.15, h: 0.36, c: "#15803d" },
            { p: [-0.18, 0.66, 0.08] as [number, number, number], r: [0.2, 0, 0.45] as [number, number, number], s: 0.1, h: 0.25, c: "#22c55e" },
            { p: [0.18, 0.68, -0.05] as [number, number, number], r: [-0.15, 0, -0.4] as [number, number, number], s: 0.11, h: 0.26, c: "#16a34a" },
          ].map((leaf, i) => (
            <mesh key={i} position={leaf.p} rotation={leaf.r} castShadow receiveShadow>
              <capsuleGeometry args={[leaf.s, leaf.h, 8, 14]} />
              <meshStandardMaterial color={leaf.c} roughness={0.84} metalness={0.0} />
            </mesh>
          ))}
        </group>
      )}

      {/* Long Rounded Conference / Executive Desk at Center [0, 0, -0.35] */}
      <group position={[0, 0, -0.35]}>
        <RoundedBoxMesh
          args={[2.75, 0.075, 1.38]}
          radius={0.036}
          position={[0, 0.74, 0]}
          color={
            season3Quality && (isModernBright || isBossOffice)
              ? "#ffffff"
              : isBossOffice
                ? "#6b3e26"
                : isHrdFormal
                  ? "#475569"
                  : isModernBright
                    ? "#c49a6c"
                    : "#a87043"
          }
          map={season3Quality ? (isBossOffice ? walnutDeskTex : isModernBright ? oakDeskTex : undefined) : undefined}
          roughness={isBossOffice ? 0.68 : 0.78}
        />
        {/* Matte Slate Table Frame Legs */}
        {[
          [-1.12, -0.48],
          [1.12, -0.48],
          [-1.12, 0.48],
          [1.12, 0.48],
        ].map(([lx, lz], i) => (
          <RoundedBoxMesh
            key={i}
            args={[0.075, 0.72, 0.075]}
            radius={0.015}
            position={[lx, 0.36, lz]}
            color={isModernBright ? "#475569" : "#334155"}
            roughness={0.8}
          />
        ))}

        {/* Table Props */}
        {!isBossOffice ? (
          <>
            <ClayLaptop3D
              position={[-0.08, 0.78, -0.18]}
              rotation={[0, Math.PI, 0]}
              variant={centerLaptopVariant}
              glowIntensity={centerLaptopVariant === "messy_neon" ? 0.92 : 0.62}
            />
            <ClayLaptop3D
              position={[0.78, 0.78, 0.2]}
              rotation={[0, -0.25, 0]}
              variant="spreadsheet"
              glowIntensity={0.55}
            />

            {[
              [-0.48, 0.14],
              [0.42, -0.22],
            ].map(([gx, gz], i) => (
              <group key={i} position={[gx, 0.78, gz]}>
                <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
                  <cylinderGeometry args={[0.044, 0.036, 0.12, 18]} />
                  <meshStandardMaterial color="#e0f2fe" roughness={0.78} metalness={0.04} />
                </mesh>
                <mesh position={[0, 0.045, 0]}>
                  <cylinderGeometry args={[0.036, 0.032, 0.07, 16]} />
                  <meshStandardMaterial color="#7dd3fc" roughness={0.78} />
                </mesh>
              </group>
            ))}

            <RoundedBoxMesh
              args={[0.28, 0.025, 0.36]}
              radius={0.008}
              position={[-0.78, 0.79, 0.22]}
              rotation={[0, 0.18, 0]}
              color="#faf3e0"
              roughness={0.86}
            />
            <RoundedBoxMesh
              args={[0.26, 0.022, 0.34]}
              radius={0.006}
              position={[0.24, 0.79, 0.28]}
              rotation={[0, -0.14, 0]}
              color="#1d4ed8"
              roughness={0.84}
            />
            {showHandoverFolder && (
              <group position={[0.02, 0.795, 0.2]} rotation={[0, 0.08, 0]}>
                <RoundedBoxMesh
                  args={[0.32, 0.032, 0.42]}
                  radius={0.008}
                  color="#0f766e"
                  roughness={0.8}
                />
                <RoundedBoxMesh
                  args={[0.28, 0.014, 0.38]}
                  radius={0.004}
                  position={[0, 0.018, 0]}
                  color="#f8fafc"
                  roughness={0.86}
                />
              </group>
            )}
          </>
        ) : (
          <>
            {/* Executive Boss Desk Props: Angled Laptop, Stacked Files, Nameplate & Warm Desk Lamp */}
            <ClayLaptop3D
              position={[-0.56, 0.78, -0.18]}
              rotation={[0, Math.PI - 0.32, 0]}
              variant="spreadsheet"
              glowIntensity={0.48}
            />
            {/* Stacked Paperwork & Folders on Right Side */}
            <RoundedBoxMesh args={[0.3, 0.035, 0.38]} radius={0.008} position={[0.74, 0.798, -0.12]} rotation={[0, 0.08, 0]} color="#d97706" roughness={0.86} />
            <RoundedBoxMesh args={[0.28, 0.03, 0.36]} radius={0.006} position={[0.72, 0.83, -0.13]} rotation={[0, -0.05, 0]} color="#faf3e0" roughness={0.88} />
            <RoundedBoxMesh args={[0.29, 0.026, 0.37]} radius={0.006} position={[0.73, 0.858, -0.11]} rotation={[0, 0.11, 0]} color="#1e3a8a" roughness={0.84} />
            {/* Desk Nameplate Facing Visitor */}
            <RoundedBoxMesh args={[0.34, 0.085, 0.075]} radius={0.012} position={[-0.12, 0.822, 0.28]} rotation={[-0.18, 0, 0]} color="#1e293b" roughness={0.72} />
            <RoundedBoxMesh args={[0.28, 0.042, 0.012]} radius={0.004} position={[-0.12, 0.825, 0.318]} rotation={[-0.18, 0, 0]} color="#fbbf24" roughness={0.62} />
            {/* Warm Brass/Dark Manager Desk Lamp */}
            <group position={[-1.08, 0.78, -0.34]}>
              <mesh position={[0, 0.02, 0]} castShadow>
                <cylinderGeometry args={[0.1, 0.12, 0.04, 18]} />
                <meshStandardMaterial color="#292524" roughness={0.75} metalness={0.2} />
              </mesh>
              <mesh position={[0, 0.22, 0]} castShadow>
                <cylinderGeometry args={[0.02, 0.02, 0.42, 12]} />
                <meshStandardMaterial color="#b45309" roughness={0.55} metalness={0.4} />
              </mesh>
              <mesh position={[0.06, 0.41, 0.04]} rotation={[0.25, 0, -0.3]} castShadow>
                <coneGeometry args={[0.14, 0.16, 18]} />
                <meshStandardMaterial
                  color="#1e293b"
                  emissive={season3Quality ? "#fbbf24" : "#000000"}
                  emissiveIntensity={season3Quality ? (isNightBoss ? 0.28 : 0.12) : 0}
                  roughness={0.68}
                />
              </mesh>
              {season3Quality && (
                <>
                  <mesh position={[0.08, 0.34, 0.05]}>
                    <sphereGeometry args={[0.038, 12, 10]} />
                    <meshStandardMaterial color="#fef9c3" emissive="#fbbf24" emissiveIntensity={isNightBoss ? 2.2 : 1.0} />
                  </mesh>
                  <pointLight
                    position={[0.32, 0.34, 0.4]}
                    intensity={isNightBoss ? 3.2 : 0.9}
                    color="#fbbf24"
                    decay={1.3}
                    distance={5.6}
                  />
                </>
              )}
            </group>
            {/* Resignation Letter Copy Placed Front & Center on Boss Desk */}
            {showResignationLetter && (
              <ResignationLetterProp3D
                position={[0.16, 0.782, -0.02]}
                rotation={[0, 0.16, 0]}
              />
            )}
          </>
        )}
      </group>
    </group>
  );
};
