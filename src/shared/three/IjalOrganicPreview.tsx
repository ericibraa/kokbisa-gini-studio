import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { bodyFont, displayFont } from "../lib/fonts";
import {
  dialogue,
  timeline,
} from "../../episodes/dunia-ijal-mulai-dari-nol-p1/direction";
import { IjalCharacter3D, type IjalCharacterProps } from "./IjalCharacter3D";
import { cupRotation } from "./CharacterDetails";
import {
  type ArmJointConfig,
  useClayIdleMotion,
} from "./ClayCharacterPrimitives";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";

type Variant = "legacy" | "organic" | "premium";
const labels = [
  "Depan",
  "Tiga perempat",
  "Samping",
  "Bicara",
  "Berjalan",
  "Duduk",
  "Pegang mug",
];
const span = 90;
export const organicPreviewFrames = span * labels.length;
const dialog = timeline.find((s) => s.id === "s4b_pilih_jalan_sendiri")!;
const turn = dialog.speakerTurns.find((t) => t.speaker === "Ijal")!;

function Stool() {
  return (
    <group position={[0, 0.425, -0.04]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.247, 0.242, 0.052, 48]} />
        <meshStandardMaterial color="#c38957" />
      </mesh>
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => (
          <mesh
            key={x + "-" + z}
            position={[x * 0.136, -0.213, z * 0.136]}
            rotation={[-z * 0.1, 0, x * 0.1]}
            castShadow
          >
            <cylinderGeometry args={[0.027, 0.022, 0.43, 16]} />
            <meshStandardMaterial color="#754431" />
          </mesh>
        )),
      )}
    </group>
  );
}

function Mug({ arm, pitch }: { arm: ArmJointConfig; pitch: number }) {
  return (
    <group
      position={[0, -0.222, 0.008]}
      rotation={cupRotation([pitch, 0, 0], arm)}
    >
      <group position={[0, 0, 0.093]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.066, 0.056, 0.125, 32]} />
          <meshStandardMaterial color="#147979" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.063, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.059, 32]} />
          <meshStandardMaterial color="#49271c" />
        </mesh>
        <mesh position={[0, 0.063, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.063, 0.004, 8, 32]} />
          <meshStandardMaterial color="#ffebcb" />
        </mesh>
        <mesh
          position={[0, 0, -0.068]}
          rotation={[0, Math.PI / 2, 0]}
          castShadow
        >
          <torusGeometry args={[0.041, 0.009, 12, 32]} />
          <meshStandardMaterial color="#147979" />
        </mesh>
      </group>
    </group>
  );
}

function usePose(shot: number, t: number): IjalCharacterProps {
  const idle = useClayIdleMotion(0, false, false, true);
  const yaw = [0, -0.74, -Math.PI / 2, -0.45, -0.84, -1.05, -0.64][shot];
  const common: IjalCharacterProps = {
    season3Quality: true,
    outfit: "casual",
    fittedHoodie: true,
    rotation: [0, yaw, 0],
  };
  const beat = Math.sin((Math.PI * t) / span) ** 2;
  if (shot === 3) {
    const speech = dialogue(dialog.start + turn.startFrame + t)("Ijal");
    return {
      ...common,
      pose: "talking",
      mouthOpen: speech,
      mouthPreset: "smile",
      headYaw: 0.18 * beat,
      browLift: 0.019 * beat,
      acting: { torsoYaw: 0.09 * beat, headRoll: -0.055 * beat },
      rightArmOverride: {
        shoulder: [-0.38 - 0.81 * beat, 0, 0.22 + 0.28 * beat],
        elbowPitch: -0.53 - 0.82 * beat,
        elbowRoll: 0.15 * beat,
        handOpen: beat,
      },
    };
  }
  if (shot === 4)
    return {
      ...common,
      pose: "walking",
      walkPhaseOverride: Math.sin(t * 0.22),
      walkVelocityOverride: Math.cos(t * 0.22),
    };
  if (shot === 5)
    return {
      ...common,
      pose: "sitting_idle",
      position: [0, 0.13524, 0],
      sitProgress: 1,
      torsoPitch: 0.09 + 0.16 * beat,
      headPitch: 0.08 * beat,
      eyeGaze: [0.3, -0.2],
    };
  if (shot === 6) {
    const arm: ArmJointConfig = {
      shoulder: [-0.41 - 0.32 * beat, 0.05, 0.17],
      elbowPitch: -0.87 - 0.53 * beat,
      handOpen: 0.07,
    };
    return {
      ...common,
      pose: "holding_mug",
      rightArmOverride: arm,
      rightHandProp: <Mug arm={arm} pitch={idle.torsoIdlePitch} />,
      headPitch: 0.09 * beat,
      eyeGaze: [0.28, -0.5],
    };
  }
  return common;
}

function Panel({
  variant,
  pose,
  seated,
}: {
  variant: Variant;
  pose: IjalCharacterProps;
  seated: boolean;
}) {
  const position: [number, number, number] = [0, 1.22, 3.6];
  return (
    <div style={{ position: "relative", width: 800, height: 1080 }}>
      <StudioCanvas3D
        width={800}
        height={1080}
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position, fov: 39 }}
      >
        <CameraRig position={position} target={[0, 0.86, 0]} fov={39} />
        <hemisphereLight args={["#fff5ee", "#ffe3c8", 0.84]} />
        <directionalLight
          position={[-2.1, 3.4, 2.6]}
          intensity={1.65}
          color="#fff1dc"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0005}
          shadow-normalBias={0.012}
          shadow-camera-left={-1.6}
          shadow-camera-right={1.6}
          shadow-camera-top={2.3}
          shadow-camera-bottom={-1}
        />
        <directionalLight
          position={[2.6, 2, 1.8]}
          intensity={0.81}
          color="#dbeafe"
        />
        <directionalLight
          position={[1.4, 2.6, -2]}
          intensity={1.35}
          color="#fff5e0"
        />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <shadowMaterial transparent opacity={0.2} color="#463260" />
        </mesh>
        {seated && <Stool />}
        {/* Preserve the original tall stool and V2.5A poses in benchmark mode. */}
        <IjalCharacter3D {...pose} bodyVariant={variant} plantFeet={false} />
      </StudioCanvas3D>
      <div
        style={{
          position: "absolute",
          top: 26,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          fontFamily: displayFont,
          fontSize: 32,
          fontWeight: 700,
          color: variant === "organic" ? "#6134bc" : "#393448",
        }}
      >
        <span
          style={{
            display: "grid",
            placeItems: "center",
            width: 46,
            height: 46,
            borderRadius: 23,
            background: variant === "organic" ? "#6134bc" : "#393448",
            color: "white",
            fontSize: 26,
          }}
        >
          {variant === "legacy" ? "A" : "B"}
        </span>
        {variant === "premium" ? "Premium" : variant === "organic" ? "Organik" : "Legacy S3"}
      </div>
    </div>
  );
}

export function IjalOrganicPreview({
  view = "both",
}: {
  view?: "both" | Variant;
}) {
  const frame = useCurrentFrame();
  const shot = Math.floor(frame / span);
  const pose = usePose(shot, frame % span);
  const variants: Variant[] = view === "both" ? ["legacy", "organic"] : [view];
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(#eee6de,#faf4ec 68%,#eee3d8)",
        fontFamily: bodyFont,
        color: "#363041",
      }}
    >
      <Sequence
        from={3 * span}
        durationInFrames={turn.endFrame - turn.startFrame}
        layout="none"
      >
        <Audio
          src={staticFile(dialog.audioFile)}
          trimBefore={turn.startFrame - dialog.voDelayFrames}
        />
      </Sequence>
      <div style={{ display: "flex", justifyContent: "center" }}>
        {variants.map((variant) => (
          <Panel
            key={variant}
            variant={variant}
            pose={pose}
            seated={shot === 5}
          />
        ))}
      </div>
      {view === "both" && (
        <div
          style={{
            position: "absolute",
            top: 48,
            bottom: 145,
            left: 799,
            width: 2,
            background: "#d8ccc2",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 108,
          background: "#272139",
          color: "white",
          display: "flex",
          alignItems: "center",
          padding: "0 54px",
          justifyContent: "space-between",
        }}
      >
        <b style={{ fontFamily: displayFont, fontSize: 38 }}>
          Ijal <span style={{ color: "#f6bc65" }}>•</span> 2.5A
        </b>
        {labels.map((name, i) => (
          <div
            key={name}
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: i === shot ? "#ffca7d" : "#c5bfd5",
              borderBottom:
                "4px solid " + (i === shot ? "#ffca7d" : "transparent"),
              padding: "10px 0",
            }}
          >
            {name}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
}
