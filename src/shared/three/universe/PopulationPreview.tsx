import { useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { Population } from "../population/Extra";
import { type Crowd } from "../population/schedule";
import { StudioCanvas3D } from "../StudioBase3D";
import { ShotCamera, type Shot } from "./ShotCamera";
import { Neighborhood } from "../sets/lane/Neighborhood";
import { Market, RoomLight } from "../sets/interiors/Rooms";
import { StaffedSale } from "../population/StaffedSale";
import { ClayLibrary } from "../sets/locations/Clay";

export const populationSchema = z.object({
  density: z.enum(["off", "sepi", "normal", "ramai"]),
});
const areas = ["home", "terrace", "corner", "frontage"] as const;
const shots: [Shot, ...Shot[]] = [
  {
    start: 0,
    framing: "tracking",
    target: [-1.99, 0.747, 4.13],
    endTarget: [-1.064, 0.774, 4.14],
    from: [2.127, 0.144, 1.56],
    to: [2.459, 0.165, 1.41],
    fov: 42,
  },
  {
    start: 52,
    framing: "medium",
    target: [-1.192, 0.806, 3.01],
    from: [1.418, 0.319, 0.77],
    to: [1.377, 0.24, 0.724],
    fov: 56,
  },
  {
    start: 93,
    framing: "wide",
    target: [0.196, 0.825, 3.504],
    from: [0.753, 3.524, 2.695],
    to: [0.076, 3.062, 2.524],
    fov: 52,
  },
  {
    start: 131,
    framing: "medium",
    target: [1.71, 0.824, 2.91],
    from: [-1.67, 0.135, 0.854],
    to: [-1.537, 0.179, 0.643],
    fov: 53,
  },
  {
    start: 172,
    framing: "tracking",
    target: [0.488, 1.021, 5.36],
    endTarget: [-0.88, 1.03, 5.36],
    from: [-1.929, 0.208, -0.876],
    to: [-1.845, 0.167, -0.807],
    fov: 46,
  },
  {
    start: 215,
    framing: "wide",
    target: [10, 1.452, 0.546],
    from: [-2.25, 1.368, 5.546],
    to: [-1.464, 0.894, 4.823],
    fov: 48,
  },
  {
    start: 257,
    framing: "medium",
    target: [11.03, 1.262, 1.65],
    from: [-0.934, 0.22, 1.673],
    to: [-0.822, 0.21, 1.512],
    fov: 53,
  },
  {
    start: 291,
    framing: "medium",
    target: [10, 1.196, -0.135],
    from: [0.502, 0.157, 1.425],
    to: [0.451, 0.137, 1.282],
    fov: 46,
  },
  {
    start: 337,
    framing: "medium",
    target: [9.84, 1.207, 1.425],
    from: [-0.654, 0.331, -1.511],
    to: [-0.569, 0.226, -1.444],
    fov: 46,
  },
  {
    start: 390,
    framing: "wide",
    target: [0.064, 1.074, -2.037],
    from: [-0.284, 0.579, 3.78],
    to: [-0.217, 0.381, 3.231],
    fov: 45,
  },
  {
    start: 455,
    framing: "medium",
    target: [1.335, 1.204, -2.132],
    from: [-0.693, 0.179, 1.733],
    to: [-0.708, 0.157, 1.601],
    fov: 46,
  },
  {
    start: 498,
    framing: "twoShot",
    target: [0.89, 1.151, -1.982],
    from: [-0.42, 0.309, 2.334],
    to: [-0.065, 0.191, 2.104],
    fov: 42,
  },
];
export function PopulationPreview({ density }: { density: Crowd }) {
  const f = useCurrentFrame(),
    { width, height, durationInFrames } = useVideoConfig();
  const site = f < 215 ? "gang" : f < 390 ? "warung" : "mart";
  const frame = f - (site === "mart" ? 390 : site === "warung" ? 215 : 0);
  const extras = <Population site={site} frame={frame} density={density} />;
  return (
    <StudioCanvas3D
      width={width}
      height={height}
      supportsFastPreview
      cinematicToneMapping
      toneMappingExposure={1.08}
    >
      <ShotCamera shots={shots} duration={durationInFrames} />
      {site === "mart" ? (
        <>
          <RoomLight shop />
          <ClayLibrary>
            <Market front={false}>
              {extras}
              {density !== "off" && <StaffedSale frame={frame} />}
            </Market>
          </ClayLibrary>
        </>
      ) : (
        <Neighborhood
          areas={areas}
          openShop
          quality="pagi"
          profile="production"
        >
          {extras}
        </Neighborhood>
      )}
    </StudioCanvas3D>
  );
}
