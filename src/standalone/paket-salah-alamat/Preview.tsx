import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import { Gardener } from "../../shared/three/sets/lane/Gardener";
import { marks } from "../../shared/three/sets/lane/map";
import { ShotCamera } from "../../shared/three/universe/ShotCamera";
import { beat } from "../../shared/three/universe/acting";
import { progress } from "../../shared/three/universe/blocking";
import { Parcel } from "./Parcel";
import { delivery, isWalking, lines, shots, speech } from "./staging";

export function ParcelDraft() {
  return <Opening />;
}

export function Opening({ voice }: { voice?: { ijal: number; ibu: number } }) {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const { position, yaw, walkPhaseOverride: phase, walkVelocityOverride: velocity } = delivery(frame);
  const reading = 1 - progress(frame, 39, 58);
  const ask = beat(frame, 174, 195, 224, 243);
  const turn = beat(frame, 147, 178, 283, 306);
  const look = Math.atan2(marks.gardener[0] - position[0], marks.gardener[2] - position[2]) - yaw;
  const nod = beat(frame, 287, 296, 298, 306);
  const line = lines.find((l) => frame >= l.start && frame < l.end);
  const talking = line ? speech(frame, line.start, line.end) : 0;
  return (
    <AbsoluteFill>
      <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.17}>
        <ShotCamera duration={voice ? 390 : durationInFrames} shots={shots(position)} />
        <Neighborhood clearCounter>
          <Gardener
            cue={{
              frame: Math.max(0, frame - 41),
              direction: beat(frame, 251, 267, 278, 299),
              speech: voice?.ibu ?? (line?.speaker === "ibu" ? talking : 0),
            }}
          />
          <IjalCharacter3D
            season3Quality
            outfit="casual"
            fittedHoodie
            position={position}
            rotation={[0, yaw, 0]}
            pose={isWalking(frame) ? "walking" : "idle"}
            walkPhaseOverride={phase}
            walkVelocityOverride={velocity}
            torsoPitch={0.052 * nod}
            headPitch={0.35 * reading + 0.16 * nod - 0.045 * turn}
            headYaw={
              0.29 * reading +
              0.32 * beat(frame, 48, 67, 89, 118) +
              look * turn * 0.69 -
              0.23 * beat(frame, 282, 298, 322, 344)
            }
            eyeGaze={[0.54 * reading + 0.58 * turn, -0.8 * reading]}
            browLift={0.025 * beat(frame, 34, 48, 76, 91) + 0.018 * ask}
            acting={{
              torsoRoll: 0.034 * velocity,
              torsoYaw: -0.04 * phase + 0.18 * turn,
              headRoll: -0.085 * beat(frame, 41, 54, 77, 96),
            }}
            expression="neutral"
            mouthPreset={frame < 244 ? "neutral" : "smile"}
            mouthOpen={voice?.ijal ?? (line?.speaker === "ijal" ? talking : 0)}
            leftArmOverride={{
              shoulder: [-0.36 * Math.sin((phase * Math.PI) / 2) - 0.43 * ask, 0, -0.16 - 0.36 * ask],
              elbowPitch: -0.24 - 0.83 * ask,
            }}
            rightArmOverride={{ shoulder: [-0.87, 0, 0], elbowPitch: -0.7 }}
            rightHandProp={
              <group position={[0, -0.216, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <group position={[0, 0.163, 0.01]}>
                  <Parcel recipient="WARUNG PAGI" />
                </group>
              </group>
            }
          />
        </Neighborhood>
      </StudioCanvas3D>
      {!voice && line && (
        <div
          style={{
            position: "absolute",
            bottom: "23%",
            alignSelf: "center",
            background: "#21162ce6",
            color: line.speaker === "ibu" ? "#ffdb86" : "white",
            font: "bold 47px sans-serif",
            padding: "13px 30px",
            borderRadius: 28,
          }}
        >
          {line.text}
        </div>
      )}
    </AbsoluteFill>
  );
}

export function ParcelPayoff() {
  const { width, height } = useVideoConfig();
  return (
    <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.17}>
      <ShotCamera
        duration={1}
        shots={[
          { start: 0, framing: "medium", target: [9.8, 1.1, 0.91], from: [-0.75, 0.47, 4.65], fov: 43 },
        ]}
      />
      <Neighborhood clearCounter>
        <group position={[9.705, 0.95, 0.612]}>
          <Parcel recipient="WARUNG PAGI" />
        </group>
        <group position={[10.205, 0.95, 0.612]}>
          <Parcel recipient="IJAL" />
        </group>
        <IjalCharacter3D
          season3Quality
          outfit="casual"
          fittedHoodie
          position={[9.24, 0.00876, 1.39]}
          rotation={[0, 0.63, 0]}
          headPitch={0.09}
          headYaw={0.02}
          acting={{ headRoll: -0.105, eyeOpen: 0.68 }}
          eyeGaze={[0.53, -0.54]}
          browLift={0.018}
          mouthPreset="smile"
          mouthOpen={0}
          leftArmOverride={{ shoulder: [-0.72, 0, -0.26], elbowPitch: -1.31 }}
        />
      </Neighborhood>
    </StudioCanvas3D>
  );
}
