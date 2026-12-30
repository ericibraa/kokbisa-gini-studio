import { useCurrentFrame, useVideoConfig } from "remotion";
import { IjalCharacter3D } from "../IjalCharacter3D";
import { StudioCanvas3D } from "../StudioBase3D";
import { Neighborhood, type Area } from "../sets/lane/Neighborhood";
import { Residents } from "../sets/lane/Residents";
import { Contact } from "../sets/locations/Clay";
import { lifeMarks } from "../sets/lane/map";
import { ShotCamera, type Shot } from "./ShotCamera";
import { walkToStop } from "./blocking";
import { beat, greetingArm } from "./acting";

const areas: readonly Area[] = ["home", "terrace", "corner", "frontage"];
export function LifePreview({ expanded, residents }: { expanded: boolean; residents: boolean }) {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const gait =
    frame >= 353
      ? walkToStop(frame, { from: [3.31, 3.69], to: [8.83, 3.69], start: 353, stop: 506, minimumSteps: 20 })
      : walkToStop(frame, { from: [-5.25, 3.69], to: [3.31, 3.69], start: 0, stop: 225, minimumSteps: 30 });
  const [x, , z] = gait.position;
  const [sx, , sz] = lifeMarks.sweep;
  const turn = beat(frame, 177, 224, 327, 354);
  const look = Math.atan2(sx - x, sz - z) - gait.yaw;
  const nod = beat(frame, 237, 245, 247, 257);
  const swing = 0.36 * Math.sin((gait.walkPhaseOverride * Math.PI) / 2);
  const shots: [Shot, ...Shot[]] = [
    {
      start: 0,
      framing: "wide",
      target: [0.3, 1.84, 4.38],
      from: [-11.88, 3.1, -0.85],
      to: [-10.35, 2.27, -0.59],
      fov: 58,
    },
    {
      start: 40,
      framing: "medium",
      target: [2.8 - frame * 0.04, 1.06, 5.09],
      from: [-3.56, 0.38, -0.44],
      to: [-3.13, 0.12, -0.49],
      fov: 43,
    },
    {
      start: 76,
      framing: "tracking",
      target: [x + 0.13, 1.21, z + 0.06],
      from: [2.16, 0.55, -1.52],
      to: [-0.86, 0.21, -3.58],
      easing: "linear",
      fov: 53,
    },
    {
      start: 138,
      framing: "wide",
      target: [1.2, 1.58, 4.96],
      from: [10.42, 2.55, -1.13],
      to: [9.47, 1.91, -0.83],
      fov: 55,
    },
    {
      start: 185,
      framing: "ots",
      target: [sx - 0.28, 1.21, sz],
      from: [x - sx + 0.31, 0.35, -5.15],
      to: [x - sx + 0.58, 0.32, -5],
      fov: 43,
    },
    {
      start: 228,
      framing: "closeUp",
      target: [x - 0.12, 1.29, z],
      from: [1.24, 0.14, 2.32],
      to: [1.12, 0.1, 2.18],
    },
    {
      start: 265,
      framing: "medium",
      target: [sx + 0.05, 1.01, sz],
      from: [-0.48, 0.13, -3.75],
      to: [-0.59, 0.12, -3.55],
    },
    {
      start: 317,
      framing: "wide",
      target: [3.4, 1.32, 5.02],
      from: [-5.99, 1.33, -3.09],
      to: [-7.68, 2.45, -2.8],
      fov: 55,
    },
    {
      start: 366,
      framing: "wide",
      target: [1.12, 1.65, 7],
      from: [-5.4, 10, -15.4],
      to: [0.6, 13.1, -17.4],
      fov: 67,
    },
  ];
  return (
    <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.17}>
      <ShotCamera duration={durationInFrames} shots={shots} />
      <Neighborhood areas={expanded ? areas : undefined}>
        {residents && <Residents />}
        <Contact x={x} z={z} w={0.56} d={0.44} />
        <IjalCharacter3D
          season3Quality
          outfit="casual"
          position={gait.position}
          rotation={[0, gait.yaw + look * 0.68 * turn, 0]}
          pose={frame < 225 || frame >= 353 ? "walking" : "idle"}
          walkPhaseOverride={gait.walkPhaseOverride}
          walkVelocityOverride={gait.walkVelocityOverride}
          headYaw={look * 0.32 * turn - 0.47 * beat(frame, 43, 69, 86, 103)}
          headPitch={0.04 + 0.14 * nod}
          browLift={0.024 * beat(frame, 202, 223, 240, 262)}
          mouthPreset={frame > 202 ? "smile" : "neutral"}
          expression="neutral"
          torsoPitch={0.05 * nod}
          leftArmOverride={greetingArm(frame, 215, swing)}
          rightArmOverride={{ shoulder: [swing, 0, 0.13], elbowPitch: -0.25 }}
        />
      </Neighborhood>
    </StudioCanvas3D>
  );
}
