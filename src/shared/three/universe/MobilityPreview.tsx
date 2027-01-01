import { z } from "zod";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { StudioCanvas3D } from "../StudioBase3D";
import { Neighborhood } from "../sets/lane/Neighborhood";
import { StreetLife } from "../sets/lane/StreetLife";
import { crossing, ridePose, routePose, schoolRun, type Density } from "../sets/lane/mobility";
import { ShotCamera, type Shot } from "./ShotCamera";

export const mobilitySchema = z.object({ density: z.enum(["sepi", "normal", "ramai"]) });
const areas = ["home", "terrace", "corner", "frontage"] as const;
export function MobilityPreview({ density }: { density: Density }) {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const bike = ridePose(frame, schoolRun);
  const [x, , z] = routePose(frame, crossing).position;
  const shots: [Shot, ...Shot[]] = [
    {
      start: 0,
      framing: "wide",
      target: [1, 1.37, 4.03],
      from: [-14.7, 3.09, 0.26],
      to: [-12.38, 2.45, 0.31],
      fov: 63,
    },
    {
      start: 45,
      framing: "medium",
      target: [x, 1.18, z],
      from: [-1.64, 0.21, 2.37],
      to: [-1.43, 0.18, 2.17],
      fov: 50,
    },
    {
      start: 85,
      framing: "tracking",
      target: [bike.x, 1.35, bike.z],
      from: [1.59, 0.18, -1.58],
      to: [1.45, 0.18, -1.65],
      fov: 53,
    },
    {
      start: 106,
      framing: "twoShot",
      target: [-1.07, 1.03, 4.81],
      from: [1.21, 1.91, -4.49],
      to: [1.14, 1.75, -4.53],
      fov: 63,
    },
    {
      start: 157,
      framing: "wide",
      target: [2.98, 1.21, 4.48],
      from: [11.35, 2.5, 0.08],
      to: [10.75, 1.92, 0.09],
      fov: 66,
    },
    {
      start: 195,
      framing: "tracking",
      target: [bike.x + 0.36, 1.055, bike.z],
      from: [4.47, 0.46, -1.96],
      to: [3.41, 0.29, -1.83],
      fov: 50,
    },
    {
      start: 244,
      framing: "tracking",
      target: [bike.x, 1.02, bike.z],
      from: [6.42 - bike.x, 0.21, -2.34],
      to: [6.43 - bike.x, 0.09, -2.34],
      fov: 79,
    },
    {
      start: 280,
      framing: "wide",
      target: [8.8, 1.55, 3.44],
      from: [-4.78, 2.35, 2.36],
      to: [-5.92, 3.36, 2.51],
      fov: 72,
    },
  ];
  return (
    <StudioCanvas3D supportsFastPreview width={width} height={height} cinematicToneMapping toneMappingExposure={1.17}>
      <ShotCamera shots={shots} duration={durationInFrames} />
      <Neighborhood areas={areas} openShop>
        <StreetLife density={density} />
      </Neighborhood>
    </StudioCanvas3D>
  );
}
