import { useCurrentFrame, useVideoConfig } from "remotion";
import { IjalCharacter3D } from "../IjalCharacter3D";
import { StudioCanvas3D } from "../StudioBase3D";
import { Neighborhood, type Area } from "../sets/lane/Neighborhood";
import { Gardener } from "../sets/lane/Gardener";
import { marks, views } from "../sets/lane/map";
import { ShotCamera, type Point, type Shot } from "./ShotCamera";
import { progress } from "./blocking";
import { beat, greetingArm } from "./acting";
import { leaveHome } from "./leaveHome";

const residential: readonly Area[] = ["home", "terrace"];

type View = "walk" | "west" | "east";
function shots(position: Point, view: View): [Shot, ...Shot[]] {
  if (view !== "walk") return [views[view]];
  const [x, , z] = position;
  const [gx, , gz] = marks.gardener;
  return [
    {
      start: 0,
      framing: "wide",
      target: [2.92, 1.94, 0.66],
      from: [-6.25, 3.45, 14.45],
      to: [-5.98, 2.72, 14.52],
      endTarget: [2.96, 1.85, 0.75],
    },
    {
      start: 26,
      framing: "tracking",
      target: [x + 0.09, 1.09, z + 0.09],
      from: [-0.56, 0.32, 4.66],
      to: [1.21, 0.18, 4.04],
    },
    {
      start: 86,
      framing: "medium",
      target: [gx - 0.34, 0.96, gz - 0.19],
      from: [-1.03, 0.48, 3.94],
      endTarget: [gx - 0.32, 0.97, gz - 0.12],
      to: [-1.13, 0.34, 3.83],
    },
    {
      start: 116,
      framing: "twoShot",
      target: [(x + gx) / 2 - 0.11, 1.05, 2.59],
      from: [0.68, 1.42, 9.72],
      to: [0.5, 0.63, 6.59],
      endFov: 44,
    },
    {
      start: 163,
      framing: "closeUp",
      target: [x + 0.06, 1.24, z],
      from: [2.23, 0.12, 2.16],
      to: [2.19, 0.11, 2.09],
    },
    {
      start: 190,
      framing: "medium",
      target: [gx - 0.105, 1.06, gz],
      from: [-0.74, 0.2, 3.63],
      to: [-0.95, 0.16, 3.37],
    },
    { ...views.east, start: 222, from: [10.56, 5.62, 8.89], to: views.east.from },
  ];
}

export function LanePreview({ view }: { view: View }) {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const { position, yaw, walkPhaseOverride, walkVelocityOverride } = leaveHome(frame);
  const phase = walkPhaseOverride;
  const swing = Math.sin((phase * Math.PI) / 2) * 0.39;
  const look = Math.atan2(marks.gardener[0] - position[0], marks.gardener[2] - position[2]);
  const turn = progress(frame, 96, 132);
  const stop = progress(frame, 139, 164);
  const nod = beat(frame, 164, 173, 174, 187);
  return (
    <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.17}>
      <ShotCamera duration={durationInFrames} shots={shots(position, view)} />
      <Neighborhood areas={view === "walk" && frame >= 26 && frame < 222 ? residential : undefined}>
        <Gardener />
        <IjalCharacter3D
          season3Quality
          outfit="casual"
          position={position}
          rotation={[0, yaw, 0]}
          pose={frame < 164 ? "walking" : "idle"}
          walkPhaseOverride={phase}
          walkVelocityOverride={walkVelocityOverride}
          torsoPitch={-0.045 * stop + 0.051 * nod}
          headYaw={
            0.23 * beat(frame, 25, 40, 54, 83) -
            0.22 * beat(frame, 78, 91, 98, 110) +
            (look - yaw) * turn * 0.33
          }
          headPitch={0.075 + 0.13 * nod - 0.101 * turn}
          browLift={0.021 * beat(frame, 99, 116, 144, 161)}
          eyeGaze={[turn * 0.7, 0.13 * turn]}
          expression="neutral"
          mouthPreset={frame < 123 ? "neutral" : "smile"}
          acting={{
            torsoRoll: walkVelocityOverride * 0.038 - 0.047 * nod,
            torsoYaw: -0.05 * phase - 0.12 * stop,
            headRoll: 0.06 * beat(frame, 102, 117, 125, 145),
          }}
          leftArmOverride={greetingArm(frame, 153, swing)}
          rightArmOverride={{ shoulder: [swing, 0, 0.13], elbowPitch: -0.25 }}
        />
      </Neighborhood>
    </StudioCanvas3D>
  );
}
