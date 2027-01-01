import React from "react";
import { useCurrentFrame } from "remotion";
import { IjalCharacter3D, type IjalExpression } from "../../shared/three/IjalCharacter3D";
import { productionCast } from "../../shared/three/productionCast";

const PREMIUM_IJAL = productionCast("premium").ijal;

export type IjalHostProps = {
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly isTalking: boolean;
  readonly mouthOpen: number;
  readonly expression?: IjalExpression;
  readonly holdingPhone?: boolean;
  readonly browLift?: number;
  readonly headYaw?: number;
};

/**
 * Host Ijal using approved Premium V2.5 (Two-block hair, fitted hoodie, amber glasses).
 */
export const IjalHostV25: React.FC<IjalHostProps> = ({
  position = [0, 0.08, 0.14],
  rotation = [0, -0.18, 0],
  isTalking,
  mouthOpen,
  expression = "curious",
  holdingPhone = false,
  browLift = 0.014,
  headYaw = 0,
}) => {
  return (
    <IjalCharacter3D
      {...PREMIUM_IJAL}
      position={position}
      rotation={rotation}
      pose={holdingPhone ? "sitting_holding_phone" : "sitting_idle"}
      sitProgress={1}
      phoneScreenLit={holdingPhone}
      phoneGlowScale={holdingPhone ? 0.45 : 0}
      expression={expression}
      isTalking={isTalking}
      mouthPreset={isTalking ? "open_talk" : "smile"}
      mouthOpen={mouthOpen}
      browLift={browLift}
      headYaw={headYaw}
      eyeGaze={[0, 0.04]}
      showLanyard={false}
    />
  );
};

export type SamaranRole = "ardi" | "pengganti1" | "pengganti2" | "pekerjaA" | "pekerjaB";

export type WorkerPose =
  | "standing_clipboard"
  | "carrying_box"
  | "scanning_rack"
  | "working_desk"
  | "exhausted_desk"
  | "walking_out"
  | "new_office_smile";

export type WorkerExpression = "focused" | "relieved" | "annoyed" | "tired" | "happy" | "neutral";

type RolePalette = {
  readonly shirt: string;
  readonly pants: string;
  readonly hair: string;
  readonly skin: string;
  readonly hairStyle: "side_part" | "curly" | "buzz" | "center_part" | "bob";
  readonly hasGlasses?: boolean;
  readonly vestColor?: string;
};

const ROLE_PALETTES: Record<SamaranRole, RolePalette> = {
  ardi: {
    shirt: "#5b728a", // abu-biru kerja sederhana sesuai PRD
    pants: "#27313d",
    hair: "#2a201b",
    skin: "#e3b490",
    hairStyle: "side_part",
    vestColor: "#3e4e5e",
  },
  pengganti1: {
    shirt: "#546b57", // hijau zaitun
    pants: "#2d3330",
    hair: "#1f1b18",
    skin: "#ddb08c",
    hairStyle: "curly",
    hasGlasses: true,
  },
  pengganti2: {
    shirt: "#32445e", // polo navy
    pants: "#242a33",
    hair: "#241f1c",
    skin: "#d8a883",
    hairStyle: "buzz",
  },
  pekerjaA: {
    shirt: "#49697d", // kemeja biru slate
    pants: "#252f38",
    hair: "#29211d",
    skin: "#e0b38f",
    hairStyle: "center_part",
  },
  pekerjaB: {
    shirt: "#7a6855", // kemeja khaki hangat
    pants: "#2c2824",
    hair: "#231c18",
    skin: "#e5b896",
    hairStyle: "bob",
    hasGlasses: true,
  },
};

export type WarehouseWorkerProps = {
  readonly role: SamaranRole;
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly pose?: WorkerPose;
  readonly expression?: WorkerExpression;
  readonly mouthOpen?: number;
  readonly isTalking?: boolean;
  readonly showLanyard?: boolean;
  readonly walkPhase?: number;
  readonly headYaw?: number;
  readonly headPitch?: number;
  readonly scale?: number;
};

/**
 * Unique anonymized clay-style worker character (distinct from canon cast).
 * Ensures solid hand-to-prop contact for boxes, clipboard, barcode scanner, and bag.
 */
export const WarehouseWorker3D: React.FC<WarehouseWorkerProps> = ({
  role,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  pose = "standing_clipboard",
  expression = "focused",
  mouthOpen = 0,
  isTalking = false,
  showLanyard = true,
  walkPhase = 0,
  headYaw = 0,
  headPitch = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const pal = ROLE_PALETTES[role];

  const breath = Math.sin(frame * 0.085 + (role === "pekerjaB" ? 1.8 : 0)) * 0.008;
  const isSitting = pose === "working_desk" || pose === "exhausted_desk" || pose === "new_office_smile";
  const isWalking = pose === "walking_out";

  // Leg angles for walking vs sitting vs standing
  const legSwing = isWalking ? Math.sin(walkPhase) * 0.42 : 0;
  const hipY = isSitting ? 0.56 : 0.72 + Math.abs(Math.sin(walkPhase)) * (isWalking ? 0.018 : 0);

  // Torso slump when tired/exhausted
  const torsoPitch =
    pose === "exhausted_desk"
      ? 0.22
      : pose === "working_desk"
        ? 0.08
        : pose === "carrying_box"
          ? -0.05
          : 0.02;

  // Arm poses tailored so hands physically grip props
  let leftArmRot: [number, number, number] = [0.15, 0, 0.14];
  let rightArmRot: [number, number, number] = [0.15, 0, -0.14];

  if (pose === "carrying_box") {
    leftArmRot = [-1.02, 0.22, 0.08];
    rightArmRot = [-1.02, -0.22, -0.08];
  } else if (pose === "standing_clipboard") {
    leftArmRot = [-0.88, 0.26, 0.06];
    rightArmRot = [-0.72 + Math.sin(frame * 0.16) * 0.06, -0.22, -0.08];
  } else if (pose === "scanning_rack") {
    leftArmRot = [-0.75, 0.22, 0.08];
    rightArmRot = [-1.25 + Math.sin(frame * 0.14) * 0.08, -0.1, -0.06];
  } else if (pose === "working_desk") {
    const typeWave = Math.sin(frame * 0.35) * 0.04;
    leftArmRot = [-0.95 + typeWave, 0.16, 0.08];
    rightArmRot = [-0.95 - typeWave, -0.16, -0.08];
  } else if (pose === "exhausted_desk") {
    leftArmRot = [-0.78, 0.18, 0.12];
    rightArmRot = [-0.78, -0.18, -0.12];
  } else if (pose === "new_office_smile") {
    leftArmRot = [-0.82, 0.14, 0.1];
    rightArmRot = [-0.82, -0.14, -0.1];
  } else if (pose === "walking_out") {
    leftArmRot = [legSwing * 0.65, 0, 0.12];
    rightArmRot = [-0.28, 0, -0.12]; // right hand grips work bag
  }

  // Eyebrow and mouth expressive cues
  const browTilt =
    expression === "annoyed"
      ? 0.18
      : expression === "tired"
        ? -0.16
        : expression === "relieved" || expression === "happy"
          ? -0.06
          : 0.04;
  const browY =
    expression === "happy" || expression === "relieved"
      ? 0.072
      : expression === "tired"
        ? 0.056
        : 0.064;

  const talkOpen = isTalking ? Math.max(0.18, mouthOpen) : 0;
  const mouthScaleY = isTalking ? 0.45 + talkOpen * 1.45 : expression === "happy" || expression === "relieved" ? 0.55 : 0.35;
  const mouthWidth = expression === "happy" || expression === "relieved" ? 0.075 : 0.058;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Legs */}
      <group position={[-0.095, hipY, 0]} rotation={[isSitting ? -1.48 : legSwing, 0, 0]}>
        <mesh position={[0, -0.26, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.068, 0.38, 8, 14]} />
          <meshStandardMaterial color={pal.pants} roughness={0.82} />
        </mesh>
        {/* Lower shin when sitting */}
        <group position={[0, -0.44, 0]} rotation={[isSitting ? 1.45 : 0, 0, 0]}>
          <mesh position={[0, -0.14, 0]} castShadow>
            <capsuleGeometry args={[0.058, 0.22, 8, 12]} />
            <meshStandardMaterial color={pal.pants} roughness={0.82} />
          </mesh>
          {/* Shoe */}
          <mesh position={[0, -0.27, 0.045]} castShadow receiveShadow>
            <boxGeometry args={[0.11, 0.075, 0.21]} />
            <meshStandardMaterial color="#1e242b" roughness={0.75} />
          </mesh>
        </group>
      </group>

      <group position={[0.095, hipY, 0]} rotation={[isSitting ? -1.48 : -legSwing, 0, 0]}>
        <mesh position={[0, -0.26, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.068, 0.38, 8, 14]} />
          <meshStandardMaterial color={pal.pants} roughness={0.82} />
        </mesh>
        <group position={[0, -0.44, 0]} rotation={[isSitting ? 1.45 : 0, 0, 0]}>
          <mesh position={[0, -0.14, 0]} castShadow>
            <capsuleGeometry args={[0.058, 0.22, 8, 12]} />
            <meshStandardMaterial color={pal.pants} roughness={0.82} />
          </mesh>
          <mesh position={[0, -0.27, 0.045]} castShadow receiveShadow>
            <boxGeometry args={[0.11, 0.075, 0.21]} />
            <meshStandardMaterial color="#1e242b" roughness={0.75} />
          </mesh>
        </group>
      </group>

      {/* Upper body / Torso */}
      <group position={[0, hipY + 0.04 + breath, 0]} rotation={[torsoPitch, 0, 0]}>
        {/* Main shirt torso */}
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.165, 0.3, 10, 18]} />
          <meshStandardMaterial color={pal.shirt} roughness={0.78} />
        </mesh>

        {/* Optional work vest trim for Ardi */}
        {pal.vestColor ? (
          <mesh position={[0, 0.24, 0.008]} castShadow>
            <cylinderGeometry args={[0.168, 0.166, 0.38, 16, 1, true, -2.55, 5.1]} />
            <meshStandardMaterial color={pal.vestColor} roughness={0.85} side={2} />
          </mesh>
        ) : null}

        {/* Shirt collar */}
        <mesh position={[0, 0.455, 0.01]}>
          <cylinderGeometry args={[0.088, 0.112, 0.06, 14]} />
          <meshStandardMaterial color={pal.shirt} roughness={0.76} />
        </mesh>

        {/* Generic lanyard (no real logo/text) */}
        {showLanyard ? (
          <group position={[0, 0.31, 0.168]}>
            <mesh position={[0, 0.08, -0.004]} rotation={[0.06, 0, 0]}>
              <boxGeometry args={[0.022, 0.17, 0.006]} />
              <meshStandardMaterial color="#14b8a6" roughness={0.6} />
            </mesh>
            <mesh position={[0, -0.015, 0.004]}>
              <boxGeometry args={[0.064, 0.09, 0.008]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
            </mesh>
            <mesh position={[0, -0.002, 0.009]}>
              <boxGeometry args={[0.044, 0.024, 0.002]} />
              <meshStandardMaterial color="#0f766e" roughness={0.5} />
            </mesh>
          </group>
        ) : null}

        {/* Neck */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.056, 0.062, 0.1, 12]} />
          <meshStandardMaterial color={pal.skin} roughness={0.68} />
        </mesh>

        {/* Head */}
        <group
          position={[0, 0.67, 0.01]}
          rotation={[
            headPitch + (pose === "exhausted_desk" ? 0.18 : 0),
            headYaw,
            expression === "tired" ? 0.05 : 0,
          ]}
        >
          {/* Cranium */}
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.172, 24, 24]} />
            <meshStandardMaterial color={pal.skin} roughness={0.64} />
          </mesh>

          {/* Ears */}
          <mesh position={[-0.168, -0.01, 0]} castShadow>
            <sphereGeometry args={[0.036, 12, 12]} />
            <meshStandardMaterial color={pal.skin} roughness={0.66} />
          </mesh>
          <mesh position={[0.168, -0.01, 0]} castShadow>
            <sphereGeometry args={[0.036, 12, 12]} />
            <meshStandardMaterial color={pal.skin} roughness={0.66} />
          </mesh>

          {/* Hair by role style */}
          {pal.hairStyle === "side_part" ? (
            <group>
              <mesh position={[0, 0.045, -0.018]} castShadow>
                <sphereGeometry args={[0.182, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
                <meshStandardMaterial color={pal.hair} roughness={0.78} />
              </mesh>
              <mesh position={[0.04, 0.115, 0.09]} rotation={[0.2, 0.18, -0.22]} castShadow>
                <capsuleGeometry args={[0.042, 0.12, 6, 10]} />
                <meshStandardMaterial color={pal.hair} roughness={0.78} />
              </mesh>
            </group>
          ) : pal.hairStyle === "curly" ? (
            <group>
              <mesh position={[0, 0.06, -0.02]} castShadow>
                <sphereGeometry args={[0.19, 18, 18, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
                <meshStandardMaterial color={pal.hair} roughness={0.88} />
              </mesh>
              {[-0.09, -0.03, 0.04, 0.1].map((hx, idx) => (
                <mesh key={idx} position={[hx, 0.135 + (idx % 2) * 0.015, 0.085]} castShadow>
                  <sphereGeometry args={[0.052, 10, 10]} />
                  <meshStandardMaterial color={pal.hair} roughness={0.88} />
                </mesh>
              ))}
            </group>
          ) : pal.hairStyle === "buzz" ? (
            <mesh position={[0, 0.032, -0.012]} castShadow>
              <sphereGeometry args={[0.177, 18, 18, 0, Math.PI * 2, 0, Math.PI * 0.53]} />
              <meshStandardMaterial color={pal.hair} roughness={0.9} />
            </mesh>
          ) : pal.hairStyle === "bob" ? (
            <group>
              <mesh position={[0, 0.04, -0.02]} castShadow>
                <sphereGeometry args={[0.188, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.68]} />
                <meshStandardMaterial color={pal.hair} roughness={0.75} />
              </mesh>
              <mesh position={[-0.15, -0.05, -0.01]} castShadow>
                <capsuleGeometry args={[0.045, 0.14, 6, 10]} />
                <meshStandardMaterial color={pal.hair} roughness={0.75} />
              </mesh>
              <mesh position={[0.15, -0.05, -0.01]} castShadow>
                <capsuleGeometry args={[0.045, 0.14, 6, 10]} />
                <meshStandardMaterial color={pal.hair} roughness={0.75} />
              </mesh>
            </group>
          ) : (
            <group>
              <mesh position={[0, 0.05, -0.015]} castShadow>
                <sphereGeometry args={[0.183, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
                <meshStandardMaterial color={pal.hair} roughness={0.78} />
              </mesh>
              <mesh position={[-0.06, 0.11, 0.095]} rotation={[0.18, -0.2, 0.25]} castShadow>
                <capsuleGeometry args={[0.036, 0.09, 6, 10]} />
                <meshStandardMaterial color={pal.hair} roughness={0.78} />
              </mesh>
              <mesh position={[0.06, 0.11, 0.095]} rotation={[0.18, 0.2, -0.25]} castShadow>
                <capsuleGeometry args={[0.036, 0.09, 6, 10]} />
                <meshStandardMaterial color={pal.hair} roughness={0.78} />
              </mesh>
            </group>
          )}

          {/* Eyes */}
          {[-0.055, 0.055].map((ex, i) => (
            <group key={i} position={[ex, 0.018, 0.152]}>
              <mesh>
                <sphereGeometry args={[0.022, 12, 12]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.25} />
              </mesh>
              <mesh position={[0, 0, 0.014]}>
                <sphereGeometry args={[0.012, 10, 10]} />
                <meshStandardMaterial color="#18181b" roughness={0.15} />
              </mesh>
              {/* Tired lower-lid / upper-lid shading */}
              {expression === "tired" ? (
                <mesh position={[0, 0.013, 0.008]} rotation={[0.2, 0, 0]}>
                  <boxGeometry args={[0.048, 0.014, 0.022]} />
                  <meshStandardMaterial color={pal.skin} roughness={0.68} />
                </mesh>
              ) : null}
            </group>
          ))}

          {/* Optional glasses */}
          {pal.hasGlasses ? (
            <group position={[0, 0.018, 0.172]}>
              {[-0.056, 0.056].map((gx, idx) => (
                <mesh key={idx} position={[gx, 0, 0]}>
                  <torusGeometry args={[0.034, 0.0045, 8, 20]} />
                  <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.3} />
                </mesh>
              ))}
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[0.042, 0.005, 0.005]} />
                <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.3} />
              </mesh>
            </group>
          ) : null}

          {/* Eyebrows */}
          <mesh position={[-0.056, browY, 0.156]} rotation={[0, 0, browTilt]}>
            <boxGeometry args={[0.046, 0.012, 0.012]} />
            <meshStandardMaterial color={pal.hair} roughness={0.8} />
          </mesh>
          <mesh position={[0.056, browY, 0.156]} rotation={[0, 0, -browTilt]}>
            <boxGeometry args={[0.046, 0.012, 0.012]} />
            <meshStandardMaterial color={pal.hair} roughness={0.8} />
          </mesh>

          {/* Nose */}
          <mesh position={[0, -0.015, 0.168]}>
            <sphereGeometry args={[0.018, 10, 10]} />
            <meshStandardMaterial color={pal.skin} roughness={0.66} />
          </mesh>

          {/* Mouth (lip-sync driven) */}
          <mesh position={[0, -0.068, 0.155]} scale={[1, mouthScaleY, 1]}>
            <boxGeometry args={[mouthWidth, 0.022, 0.016]} />
            <meshStandardMaterial
              color={isTalking ? "#521c1c" : "#8c4a3e"}
              roughness={0.5}
            />
          </mesh>
        </group>

        {/* Left Arm */}
        <group position={[-0.205, 0.39, 0]} rotation={leftArmRot}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.052, 0.3, 8, 12]} />
            <meshStandardMaterial color={pal.shirt} roughness={0.78} />
          </mesh>
          <mesh position={[0, -0.36, 0.01]} castShadow>
            <sphereGeometry args={[0.046, 10, 10]} />
            <meshStandardMaterial color={pal.skin} roughness={0.66} />
          </mesh>
          {/* Clipboard gripped in left hand */}
          {(pose === "standing_clipboard" || pose === "scanning_rack") ? (
            <group position={[0.04, -0.37, 0.06]} rotation={[0.45, 0.18, -0.12]}>
              <mesh castShadow>
                <boxGeometry args={[0.2, 0.27, 0.016]} />
                <meshStandardMaterial color="#7c5333" roughness={0.8} />
              </mesh>
              <mesh position={[0, 0, 0.01]}>
                <boxGeometry args={[0.17, 0.23, 0.004]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.12, 0.014]}>
                <boxGeometry args={[0.07, 0.024, 0.01]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.3} />
              </mesh>
            </group>
          ) : null}
        </group>

        {/* Right Arm */}
        <group position={[0.205, 0.39, 0]} rotation={rightArmRot}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.052, 0.3, 8, 12]} />
            <meshStandardMaterial color={pal.shirt} roughness={0.78} />
          </mesh>
          <mesh position={[0, -0.36, 0.01]} castShadow>
            <sphereGeometry args={[0.046, 10, 10]} />
            <meshStandardMaterial color={pal.skin} roughness={0.66} />
          </mesh>
          {/* Handheld barcode scanner gripped in right hand */}
          {pose === "scanning_rack" ? (
            <group position={[0, -0.37, 0.06]} rotation={[0.3, 0, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.042, 0.11, 0.045]} />
                <meshStandardMaterial color="#1e293b" roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.045, 0.045]} rotation={[0.2, 0, 0]}>
                <boxGeometry args={[0.05, 0.042, 0.09]} />
                <meshStandardMaterial color="#334155" roughness={0.4} />
              </mesh>
              {/* Soft red scan beam dot */}
              <mesh position={[0, 0.045, 0.18]}>
                <boxGeometry args={[0.008, 0.008, 0.18]} />
                <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1.6} transparent opacity={0.65} />
              </mesh>
            </group>
          ) : null}
          {/* Work bag gripped in right hand when leaving */}
          {pose === "walking_out" ? (
            <group position={[0.02, -0.46, 0.02]}>
              <mesh castShadow>
                <boxGeometry args={[0.14, 0.24, 0.3]} />
                <meshStandardMaterial color="#1e293b" roughness={0.75} />
              </mesh>
              <mesh position={[0, 0.14, 0]}>
                <torusGeometry args={[0.05, 0.012, 8, 14, Math.PI]} />
                <meshStandardMaterial color="#0f172a" roughness={0.7} />
              </mesh>
            </group>
          ) : null}
        </group>

        {/* Cardboard box physically held between both hands */}
        {pose === "carrying_box" ? (
          <group position={[0, 0.16, 0.34]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.36, 0.26, 0.28]} />
              <meshStandardMaterial color="#b98a56" roughness={0.86} />
            </mesh>
            {/* Packing tape strip */}
            <mesh position={[0, 0.132, 0]}>
              <boxGeometry args={[0.362, 0.006, 0.055]} />
              <meshStandardMaterial color="#d4b483" roughness={0.5} />
            </mesh>
            {/* Generic color-coded stock tag (no brand/numbers) */}
            <mesh position={[0.09, 0.03, 0.142]}>
              <boxGeometry args={[0.08, 0.05, 0.003]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.5} />
            </mesh>
          </group>
        ) : null}
      </group>
    </group>
  );
};
