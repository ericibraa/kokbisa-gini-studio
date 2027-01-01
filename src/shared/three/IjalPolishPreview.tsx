import { AbsoluteFill, useCurrentFrame } from "remotion";
import { displayFont, bodyFont } from "../lib/fonts";
import { IjalCharacter3D, type IjalCharacterProps } from "./IjalCharacter3D";
import { IjalOrganicPreview } from "./IjalOrganicPreview";
import { Pebble } from "./IjalFinish";
import { blocking, tableY } from "./ijalBlocking";
import { TaperedClayCurve3D as Curve } from "./ClaySculptHelpers";
import { useClayIdleMotion } from "./ClayCharacterPrimitives";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";

type Point = [number, number, number];
type Variant = "organic" | "premium";
const labels = [
  "Senang",
  "Kaget",
  "Ragu",
  "Sedih",
  "Tertawa",
  "Duduk",
  "Berdiri",
  "Raih",
  "Angkat",
  "Kembali",
];
const stageStart = 300;
export const polishFrames = stageStart + 360;

function SetPiece({ handle }: { handle: Point }) {
  return (
    <>
      {[
        [0, 0.172, -0.293, 0.178],
        [0.57, tableY, 0.335, 0.181],
      ].map(([x, y, z, r], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, -0.021, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[r, r * 0.97, 0.042, 48]} />
            <meshStandardMaterial color={i ? "#bb7044" : "#457e77"} />
          </mesh>
          <mesh position={[0, -0.045, 0]} castShadow>
            <cylinderGeometry args={[r * 0.91, r * 0.87, 0.018, 48]} />
            <meshStandardMaterial color="#743f31" />
          </mesh>
          {[0, 1, 2, 3].map((k) => (
            <group key={k} rotation={[0, (k * Math.PI) / 2 + 0.6, 0]}>
              <mesh
                position={[r * 0.64, -y * 0.51, 0]}
                rotation={[0, 0, 0.09]}
                castShadow
              >
                <cylinderGeometry args={[0.025, 0.019, y * 0.96, 16]} />
                <meshStandardMaterial color="#82472e" />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      <group position={handle}>
        <mesh position={[0.049, 0, 0]} castShadow>
          <torusGeometry args={[0.049, 0.012, 12, 40]} />
          <meshStandardMaterial color="#128583" />
        </mesh>
        <group position={[0.121, 0, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.079, 0.064, 0.164, 48]} />
            <meshStandardMaterial color="#128583" roughness={0.38} />
          </mesh>
          <mesh position={[0, 0.0825, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.077, 48]} />
            <meshStandardMaterial color="#522f23" />
          </mesh>
          <mesh position={[0, 0.082, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.077, 0.005, 10, 48]} />
            <meshStandardMaterial color="#ffdfac" />
          </mesh>
          <Pebble
            at={[0, 0.006, 0.074]}
            size={[0.021, 0.021, 0.004]}
            color="#ffc66d"
          />
        </group>
      </group>
    </>
  );
}

// Palm origin is the wrist solved by reach(). Curl from behind the handle,
// threading fingertips through the loop before the thumb opposes them.
function Grip({ curl }: { curl: number }) {
  const skin = "#d29968";
  return (
    <>
      <Pebble
        at={[-0.014, 0, 0.025]}
        size={[0.032, 0.042, 0.042]}
        color={skin}
      />
      {[-1, 0, 1].map((i) => {
        const x = 0.006 * i * i,
          y = i * 0.022;
        return (
          <Curve
            key={i}
            points={[
              [-0.032, y, 0.033],
              [-0.022 + x, y, 0.059],
              [-0.008 + x, y, 0.086 - 0.006 * curl],
              [0.012 + x, y, 0.102 - 0.03 * curl],
              [0.023 + x, y, 0.108 - 0.055 * curl],
            ]}
            radii={[0.014, 0.014, 0.013, 0.012, 0.011]}
            color={skin}
            tubularSegments={16}
          />
        );
      })}
      <Curve
        points={[
          [-0.012, 0.025, 0.015],
          [0.009, 0.032, 0.033],
          [0.032, 0.047 - 0.023 * curl, 0.051],
          [0.052 - 0.031 * curl, 0.057 - 0.042 * curl, 0.069],
        ]}
        radii={[0.02, 0.019, 0.016, 0.012]}
        color="#d89d6d"
      />
    </>
  );
}
function usePerformance(frame: number) {
  const idle = useClayIdleMotion(0, false, false, true);
  const t = frame - stageStart;
  const shot = Math.floor(frame / 60);
  const u = (frame % 60) / 60;
  const beat = Math.sin(Math.PI * u) ** 2;
  const happy = shot === 0 ? beat : 0,
    surprise = shot === 1 ? Math.sin(Math.PI * u) ** 0.7 : 0;
  const doubt = shot === 2 ? beat : 0,
    sad = shot === 3 ? beat : 0,
    laugh = shot === 4 ? beat : 0;
  const chuckle = Math.sin(frame * 0.49) * laugh;
  const common: IjalCharacterProps = {
    season3Quality: true,
    fittedHoodie: true,
    outfit: "casual",
  };
  const action = blocking(t, idle.breathY, idle.torsoIdlePitch);
  const { feet, arm, contact, sit, pitch, load, lift } = action;
  const gaze = Math.sin(Math.PI * Math.max(0, Math.min(1, (t - 6) / 76))) ** 2;
  const portrait: IjalCharacterProps = {
    ...common,
    expression:
      shot === 1
        ? "shocked"
        : shot === 2
          ? "curious"
          : shot === 3
            ? "shy"
            : "neutral",
    headPitch: 0.15 * sad - 0.11 * surprise - 0.12 * laugh + 0.063 * chuckle,
    headYaw: -0.16 * happy + 0.15 * doubt + 0.07 * laugh,
    eyeGaze: [-0.47 * doubt + 0.22 * happy, -0.6 * sad + 0.29 * surprise],
    browLift: 0.004 * happy + 0.005 * surprise + 0.007 * sad,
    feeling: { smile: happy - sad + laugh, surprise, doubt, laugh },
    mouthPreset:
      shot === 1 ? "shock_o" : shot === 0 || shot === 4 ? "smile" : "neutral",
    mouthOpen:
      0.39 * happy +
      0.63 * surprise +
      0.1 * doubt +
      0.76 * laugh +
      0.21 * chuckle,
    torsoPitch: -0.11 * surprise + 0.08 * sad + 0.064 * chuckle,
    acting: {
      headRoll: -0.12 * doubt + 0.055 * happy - 0.083 * sad,
      torsoRoll: 0.035 * happy - 0.036 * doubt,
      eyeOpen: Math.min(idle.blink, 1 - 0.77 * laugh - 0.2 * sad),
    },
    rightArmOverride: {
      shoulder: [
        -0.23 - 0.77 * happy - 0.83 * surprise - 0.66 * doubt - 0.52 * laugh,
        0,
        0.24 + 0.36 * happy + 0.5 * surprise,
      ],
      elbowPitch:
        -0.47 - 1.19 * happy - 1.24 * surprise - 1.36 * doubt - 1.42 * laugh,
      handOpen: happy + surprise + 0.34 * laugh,
    },
    leftArmOverride: {
      shoulder: [
        -0.21 - 0.67 * surprise - 0.35 * laugh,
        0,
        -0.23 - 0.55 * surprise,
      ],
      elbowPitch: -0.44 - 1.41 * surprise - 0.9 * laugh,
      handOpen: surprise,
    },
  };
  const body: IjalCharacterProps = {
    ...common,
    weightShift: feet.shift,
    sitProgress: sit,
    plantFeet: true,
    torsoPitch: pitch - idle.torsoIdlePitch,
    headPitch: 0.07 + 0.09 * gaze + 0.12 * contact - 0.11 * lift - 0.14 * load,
    headYaw: 0.22 * gaze + 0.31 * contact,
    eyeGaze: [0.32 + 0.37 * contact, -0.54 + 0.23 * lift],
    feeling: { smile: 0.24 + 0.61 * lift, surprise: 0, laugh: 0, doubt: 0 },
    mouthPreset: "smile",
    rightArmOverride: arm,
    customRightHand: true,
    leftArmOverride: {
      shoulder: [-0.1 - 0.37 * sit + 0.27 * load, 0, -0.22 - 0.12 * load],
      elbowPitch: -0.35 - 0.29 * sit,
      handOpen: 0.28 + 0.33 * load,
    },
  };
  return {
    pose: t < 0 ? portrait : body,
    action,

    shot:
      t < 0 ? shot : t < 42 ? 5 : t < 116 ? 6 : t < 181 ? 7 : t < 243 ? 8 : 9,
  };
}
function Panel({
  variant,
  frame,
  performance,
}: {
  variant: Variant;
  frame: number;
  performance: ReturnType<typeof usePerformance>;
}) {
  const { pose, action } = performance;
  const close = frame < stageStart;
  const camera: Point = close ? [0.23, 1.43, 1.72] : [1.21, 1.36, 3.63];
  const target: Point = close ? [0, 1.36, 0] : [0.115, 0.804, 0];
  const b = variant === "premium";
  return (
    <div style={{ position: "relative", width: 800, height: 1080 }}>
      <StudioCanvas3D
        width={800}
        height={1080}
        cinematicToneMapping
        toneMappingExposure={1.15}
        camera={{ position: camera, fov: 39 }}
      >
        <CameraRig position={camera} target={target} fov={39} />
        <hemisphereLight args={["#ffefe3", "#ffcfb9", 1.09]} />
        <directionalLight
          position={[-2, 3.3, 3]}
          intensity={1.8}
          color="#fff2d9"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0004}
          shadow-normalBias={0.005}
          shadow-camera-left={-1.44}
          shadow-camera-right={1.44}
          shadow-camera-top={2.2}
          shadow-camera-bottom={-0.84}
        />
        <directionalLight
          position={[2.5, 1.6, 2]}
          intensity={0.94}
          color="#dbeaff"
        />
        <directionalLight
          position={[1.2, 2, -1.7]}
          intensity={2.73}
          color="#ffdbac"
        />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <shadowMaterial transparent opacity={0.19} color="#483058" />
        </mesh>
        {!close && (
          <>
            <SetPiece handle={action.handle} />
            <group
              position={action.wrist}
              rotation={[1.15 * (1 - action.contact) ** 2, 0, 0]}
            >
              <Grip curl={action.grip + 0.42 * (1 - action.contact)} />
            </group>
          </>
        )}
        <IjalCharacter3D {...pose} bodyVariant={variant} />
      </StudioCanvas3D>
      <div
        style={{
          position: "absolute",
          left: 36,
          top: 36,
          borderRadius: 32,
          padding: "9px 23px",
          color: "white",
          fontFamily: displayFont,
          fontSize: 25,
          background: b ? "#6842be" : "#3b3048",
        }}
      >
        {b ? "B   /   Premium" : "A   /   Organik"}
      </div>
    </div>
  );
}
export function IjalPolishPreview({
  view = "both",
  benchmark = false,
}: {
  view?: Variant | "both";
  benchmark?: boolean;
}) {
  const frame = useCurrentFrame();
  const variants: Variant[] = view === "both" ? ["organic", "premium"] : [view];
  const performance = usePerformance(frame);
  const { shot } = performance;
  if (benchmark) return <IjalOrganicPreview view={view} />;
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 42%,#fff8eb,#efe2d4 85%)",
        fontFamily: bodyFont,
      }}
    >
      <div style={{ display: "flex", justifyContent: "center" }}>
        {variants.map((v) => (
          <Panel performance={performance} key={v} variant={v} frame={frame} />
        ))}
      </div>
      {view === "both" && (
        <div
          style={{
            position: "absolute",
            left: 799,
            top: 0,
            bottom: 0,
            width: 2,
            background: "#ded0c7",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 95,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 40px",
          background: "#2b223d",
          color: "#fff8ed",
          fontSize: 26,
        }}
      >
        <b style={{ fontFamily: displayFont, fontSize: 34 }}>
          Ijal <span style={{ color: "#ffbe72" }}>• 2.5B</span>
        </b>
        {labels.slice(shot < 5 ? 0 : 5, shot < 5 ? 5 : 10).map((label, i) => (
          <span
            key={label}
            style={{
              color: shot % 5 === i ? "#ffcc86" : "#c6bace",
              fontWeight: 700,
            }}
          >
            {label}
          </span>
        ))}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            height: 5,
            width: ((frame + 1) / polishFrames) * 100 + "%",
            background: "#ffbb69",
          }}
        />
      </div>
    </AbsoluteFill>
  );
}
