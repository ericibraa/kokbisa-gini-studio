import { useLayoutEffect, useRef } from "react";
import { Group, Quaternion, Vector3 } from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import { ShotCamera, type Shot } from "../../shared/three/universe/ShotCamera";
import { beat } from "../../shared/three/universe/acting";
import { progress, walkToStop } from "../../shared/three/universe/blocking";
import { Parcel } from "./Parcel";
import { delivery, counterArrival } from "./staging";

export const landing = 510;
export const reveal = 672;
const edge = new Vector3(9.755, 0.9505, 0.767);
function onTable(frame: number) {
  const slide = 1 - (1 - progress(frame, landing, landing + 13)) ** 2;
  return new Vector3(edge.x - 0.05 * slide, edge.y, edge.z - 0.155 * slide);
}
const shopAreas = ["corner", "terrace"] as const;
const up = new Vector3(0, 1, 0);

// Follow the animated palm, then resolve the last part of the placement in
// counter space. At release the local matrix reproduces the table pose exactly.
function CarriedParcel({ frame }: { frame: number }) {
  const box = useRef<Group>(null);
  useLayoutEffect(() => {
    const node = box.current;
    const hand = node?.parent;
    if (!node || !hand) return;
    hand.updateWorldMatrix(true, false);
    const grip = hand.localToWorld(new Vector3(0, -0.226, 0.163));
    const level = hand
      .getWorldQuaternion(new Quaternion())
      .multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), Math.PI / 2));
    const rotate = progress(frame, 431, 486);
    const place = progress(frame, 472, landing);
    level.slerp(new Quaternion().setFromAxisAngle(up, 0), rotate);
    grip.y += 0.055 * Math.sin(Math.PI * place);
    grip.lerp(edge, place);
    node.position.copy(hand.worldToLocal(grip));
    node.quaternion.copy(hand.getWorldQuaternion(new Quaternion()).invert().multiply(level));
  }, [frame]);
  return (
    <group ref={box}>
      <Parcel recipient="WARUNG PAGI" />
    </group>
  );
}

const counterShots: [Shot, ...Shot[]] = [
  {
    start: 390,
    framing: "medium",
    target: [9.78, 1.08, 1.94],
    endTarget: [10, 1.04, 1.38],
    from: [3.6, 0.7, 2.2],
    to: [3.15, 0.48, 1.82],
    fov: 46,
  },
  {
    start: 430,
    framing: "closeUp",
    target: [9.91, 1.25, 1.32],
    from: [0.28, 0.22, -1.22],
    to: [0.18, 0.15, -1.21],
    fov: 78,
  },
  {
    start: 470,
    framing: "medium",
    target: [9.84, 1.09, 1.06],
    from: [-2.75, 0.66, 0.52],
    to: [-2.59, 0.55, 0.37],
    fov: 47,
  },
  {
    start: 535,
    framing: "medium",
    target: [9.97, 1.19, 1.34],
    endTarget: [9.24, 1.25, 1.39],
    from: [1.62, 0.25, -1.15],
    to: [1.75, 0.17, -1.17],
    fov: 53,
  },
  {
    start: 610,
    framing: "closeUp",
    target: [9.25, 1.33, 1.39],
    from: [1.46, 0.04, -0.78],
    to: [1.35, 0.08, -0.73],
    fov: 58,
  },
  {
    start: reveal,
    framing: "closeUp",
    target: [10.238, 0.97, 0.61],
    from: [0.13, 0.52, 1.48],
    to: [0.03, 0.23, 1.49],
    fov: 45,
  },
  {
    start: 713,
    framing: "medium",
    target: [10.035, 0.98, 0.61],
    from: [0.42, 0.72, 2.85],
    to: [0.35, 0.57, 2.75],
    fov: 48,
  },
  {
    start: 755,
    framing: "medium",
    target: [9.8, 1.1, 0.91],
    from: [-0.75, 0.47, 4.65],
    to: [-0.48, 0.39, 4.4],
    fov: 43,
  },
  {
    start: 827,
    framing: "closeUp",
    target: [9.24, 1.29, 1.39],
    from: [1.99, 0.17, -0.36],
    to: [1.8, 0.09, -0.32],
    fov: 49,
  },
  {
    start: 938,
    framing: "medium",
    target: [9.8, 1.1, 0.91],
    from: [-0.75, 0.47, 4.65],
    to: [-0.61, 0.43, 4.83],
    fov: 43,
  },
];

export function Counter({ mouth, laugh }: { mouth: number; laugh: number }) {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const approach = delivery(frame);
  const step = walkToStop(frame, {
    start: 536,
    stop: 568,
    from: [10, 1.38],
    to: [9.24, 1.39],
    minimumSteps: 3,
  });
  const shift = progress(frame, 535, 568);
  const gait = frame < 536 ? approach : step;
  const reach = beat(frame, 452, 494, 510, 538);
  const release = progress(frame, 510, 540);
  const glance = beat(frame, 453, 480, 512, 542) + beat(frame, 643, 667, 779, 823);
  const joke = beat(frame, 765, 801, 851, 914);
  const amused = progress(frame, 726, 768);
  const bob = laugh * (0.28 + mouth) * Math.sin((frame - 920) * 0.58);
  const yaw =
    approach.yaw - 1.12 * shift - 1.2 * beat(frame, 705, 750, 802, 845) - 1.25 * progress(frame, 929, 956);
  return (
    <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.17}>
      <ShotCamera duration={durationInFrames} shots={counterShots} />
      <Neighborhood clearCounter areas={shopAreas}>
        {frame >= landing && (
          <group position={onTable(frame)}>
            <Parcel recipient="WARUNG PAGI" />
          </group>
        )}
        {frame >= reveal && (
          <group position={[10.205, 0.9505, 0.25 + 0.362 * progress(frame, reveal, reveal + 21)]}>
            <Parcel recipient="IJAL" />
          </group>
        )}
        <IjalCharacter3D
          season3Quality
          fittedHoodie
          outfit="casual"
          position={gait.position}
          rotation={[0, yaw, 0]}
          pose={frame < counterArrival || (frame >= 536 && frame < 568) ? "walking" : "idle"}
          walkPhaseOverride={gait.walkPhaseOverride}
          walkVelocityOverride={gait.walkVelocityOverride}
          torsoPitch={0.215 * reach + 0.04 * glance + 0.047 * bob}
          acting={{
            torsoRoll: -0.042 * joke,
            headRoll: 0.083 * beat(frame, 575, 595, 621, 647) - 0.08 * amused,
            eyeOpen:
              1 -
              0.92 *
                (beat(frame, 546, 548, 549, 553) +
                  beat(frame, 698, 700, 701, 706) +
                  beat(frame, 901, 903, 904, 908)) -
              0.48 * laugh,
          }}
          headPitch={-0.07 + 0.31 * glance - 0.08 * laugh + 0.07 * bob}
          headYaw={
            -0.19 * beat(frame, 413, 429, 451, 475) +
            0.18 * beat(frame, 470, 491, 530, 549) +
            0.23 * beat(frame, 636, 659, 702, 723) -
            0.15 * beat(frame, 727, 737, 770, 802) +
            0.08 * joke
          }
          eyeGaze={[
            0.69 * beat(frame, 637, 656, 705, 721) - 0.55 * beat(frame, 722, 730, 739, 753),
            -0.72 * glance,
          ]}
          browLift={0.027 * beat(frame, 581, 593, 732, 769) + 0.016 * joke}
          mouthPreset={amused > 0.2 ? "smile" : "neutral"}
          mouthOpen={Math.max(mouth, 0.2 * beat(frame, 639, 659, 714, 742), laugh * 0.055)}
          rightArmOverride={{
            shoulder: [-0.87 - 0.36 * reach + 0.65 * release, 0, 0.13 * release],
            elbowPitch: -0.7 + 0.11 * reach + 0.45 * release,
            handOpen: reach,
          }}
          rightHandProp={frame < landing ? <CarriedParcel frame={frame} /> : undefined}
          leftArmOverride={{
            shoulder: [
              -0.18 - 0.31 * gait.walkPhaseOverride - 0.55 * joke - 0.33 * laugh,
              0,
              -0.14 - 0.44 * joke,
            ],
            elbowPitch: -0.23 - 0.84 * joke - 0.9 * laugh,
            handOpen: joke,
          }}
        />
      </Neighborhood>
    </StudioCanvas3D>
  );
}
