import { useCurrentFrame, useVideoConfig } from "remotion";
import { StudioCanvas3D } from "../StudioBase3D";
import { LocationSet } from "../sets/locations/LocationSet";
import { PilotPerformers } from "./PilotPerformers";
import { ShotCamera, type Point, type Shot } from "./ShotCamera";
import { approach, pilotAnchors } from "./pilotMotion";

type LocationPilotProps = { preset: "halte-pagi" | "ruko-sore" };

export function locationShots(morning: boolean, position: Point): [Shot, Shot, Shot, Shot, Shot] {
  const [x, , z] = position;
  const [sx, , sz] = pilotAnchors.standing.position;
  return [
    {
      start: 0,
      framing: "wide",
      fov: morning ? 50 : 48,
      target: morning ? [-1.62, 1.63, 0.2] : [-1.12, 2.49, -0.38],
      endTarget: morning ? [-0.92, 1.5, 0.22] : [-0.82, 2.13, -0.4],
      from: morning ? [3.36, 1.1, 10.3] : [-2.45, 0.7, 12.15],
      to: morning ? [2.64, 1, 9.55] : [-2, 0.45, 10.53],
      easing: "linear",
    },
    {
      start: 40,
      framing: "tracking",
      target: [x + 0.16, 0.97, z - 0.1],
      from: morning ? [2.1, 0.18, 2.92] : [2.6, 0.28, 2.55],
    },
    {
      start: 82,
      framing: "twoShot",
      target: [-0.22, 1.26, 0.36],
      endTarget: [-0.04, 1.18, 0.32],
      from: morning ? [-0.47, 0.14, 6.3] : [0.72, 0.16, 6.45],
      to: morning ? [-0.31, 0.15, 5.18] : [0.62, 0.17, 5.23],
      easing: "easeOut",
    },
    {
      start: 120,
      framing: "closeUp",
      target: [sx + 0.07, 1.36, sz - 0.045],
      from: morning ? [1.82, 0.18, 2.64] : [1.63, 0.34, 2.56],
      to: morning ? [1.72, 0.18, 2.52] : [1.53, 0.34, 2.45],
    },
    {
      start: 159,
      framing: "closeUp",
      target: [0.44, 1.26, 0.02],
      from: morning ? [-0.52, 0.13, 2.65] : [-0.63, 0.22, 2.76],
      to: morning ? [-0.47, 0.13, 2.56] : [-0.57, 0.22, 2.67],
    },
  ];
}

export function LocationPilot({ preset }: LocationPilotProps) {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const morning = preset === "halte-pagi";
  return (
    <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.12}>
      <ShotCamera duration={durationInFrames} shots={locationShots(morning, approach(frame).position)} />
      <LocationSet location={morning ? "halte" : "ruko"} />
      <PilotPerformers frame={frame} settledFacing />
    </StudioCanvas3D>
  );
}
