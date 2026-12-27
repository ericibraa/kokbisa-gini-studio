import { interpolate, useCurrentFrame } from "remotion";
import { cue, voice, type Scene } from "../../../data/s4_ep1";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { MasDimasCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { ShotCamera } from "../../../shared/three/universe/ShotCamera";

export function Nusantara({ scene }: { scene: Scene }) {
  const frame = useCurrentFrame(),
    start = scene.voDelayFrames,
    answer = scene.speakerTurns[1].startFrame;
  const ease = (offset: number, length: number) =>
    0.5 -
    0.5 *
      Math.cos(
        Math.PI *
          interpolate(frame, [offset, offset + length], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
      );
  const place = ease(start, 19),
    release = ease(start + 20, 22);
  const turn = ease(answer - 22, 16),
    resume = ease(cue(scene, "proyek"), 24);
  // Match ClayArm3D shoulder, elbow and palm lengths through contact.
  const pitch = -1.55 + place * 0.51,
    elbow = -0.49 + 0.175 * place;
  const reach = -0.18 * Math.sin(pitch) - 0.218 * Math.sin(pitch + elbow);
  const y =
    1.04 * (0.942 - 0.18 * Math.cos(pitch) - 0.218 * Math.cos(pitch + elbow));
  const angle = 1.78;
  return (
    <>
      <ShotCamera
        duration={scene.durationInFrames}
        shots={[
          {
            start: 0,
            framing: "closeUp",
            target: [0.015, 0.86, -0.24],
            from: [0.24, 0.39, 1.06],
            to: [0.21, 0.33, 0.97],
          },
          {
            start: start + 25,
            framing: "medium",
            target: [-0.29, 1.28, 0.06],
            from: [0.76, 0.08, 2.34],
            to: [0.68, 0.08, 2.19],
          },
          {
            start: answer - 12,
            framing: "closeUp",
            target: [0.7, 1.19, 0.14],
            from: [-0.54, 0.13, 2.03],
            to: [-0.49, 0.1, 1.93],
          },
          {
            start: cue(scene, "fokus") - 4,
            framing: "twoShot",
            target: [0.19, 1.17, 0.08],
            from: [0, 0.47, 4.58],
            to: [0, 0.39, 4.36],
            fov: 49,
          },
        ]}
      />
      <OfficeDeskSet
        officeVariant="nusantara"
        mood="morning_bright"
        overtimeLevel={0}
        loleChairPosition={[-1.12, 0, -0.02]}
        ijalChairPosition={[0.75, 0, 0.08]}
        ijalChairRotationY={-0.16}
      />
      <MasDimasCharacter3D
        position={[-0.34, 0, 0.06]}
        rotation={[0, angle - 0.95 * release, 0]}
        pose="idle"
        expression="warm"
        season3Quality
        headYaw={-0.54 + 0.25 * release}
        headPitch={0.25 - 0.16 * place}
        {...voice(scene, frame, "Mas Dimas")}
        rightArmOverride={{
          shoulder: [pitch + 0.98 * ease(start + 31, 18), 0, 0],
          elbowPitch: elbow,
          handOpen: release,
        }}
      />
      <group
        position={[
          -0.34 +
            1.04 * (0.218 * Math.cos(angle) + reach * Math.sin(angle)) +
            0.083,
          0.7725 +
            y -
            1.04 * (0.942 - 0.18 * Math.cos(-1.04) - 0.218 * Math.cos(-1.355)),
          0.06 + 1.04 * (-0.218 * Math.sin(angle) + reach * Math.cos(angle)),
        ]}
      >
        <mesh position={[0, 0.066, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.049, 0.132, 32]} />
          <meshStandardMaterial color="#167e80" />
        </mesh>
        <mesh position={[0, 0.133, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.047, 32]} />
          <meshStandardMaterial color="#503023" />
        </mesh>
        <mesh position={[-0.053, 0.068, 0]}>
          <torusGeometry args={[0.029, 0.008, 12, 32]} />
          <meshStandardMaterial color="#167e80" />
        </mesh>
      </group>
      <IjalCharacter3D
        position={[0.75, 0.08, 0.14]}
        rotation={[0, -0.32, 0]}
        pose="sitting_idle"
        expression="proud"
        showLanyard
        season3Quality
        headPitch={0.05 - 0.16 * turn + 0.2 * resume}
        headYaw={-0.16 - 0.4 * turn + 0.43 * resume}
        eyeGaze={[-0.65 + 0.68 * resume, 0.24 - 0.6 * resume]}
        {...voice(scene, frame, "Ijal")}
      />
    </>
  );
}
