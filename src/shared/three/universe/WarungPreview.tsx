import { useCurrentFrame, useVideoConfig } from "remotion";
import { StudioCanvas3D } from "../StudioBase3D";
import { Neighborhood } from "../sets/lane/Neighborhood";
import { WarungActivity } from "../sets/lane/Warung";
import { morningSale } from "../sets/lane/trade";
import { ShotCamera, type Shot } from "./ShotCamera";

const shops = ["corner", "terrace"] as const;
const reverse = ["corner", "frontage"] as const;
const counter = ["corner"] as const;
const shots: [Shot, ...Shot[]] = [
  {
    start: 0,
    framing: "wide",
    target: [9.86, 1.55, 0.62],
    from: [0.274, 1.05, 6.36],
    to: [0.91, 0.67, 5.22],
    fov: 61,
  },
  {
    start: 55,
    framing: "ots",
    target: [10, 1.33, -0.085],
    from: [1.13, 0.21, 1.92],
    to: [1.07, 0.18, 1.79],
    fov: 42,
  },
  {
    start: 93,
    framing: "twoShot",
    target: [10, 1.15, 0.395],
    from: [1.46, 0.54, -0.13],
    to: [1.48, 0.42, -0.11],
    fov: 98,
  },
  {
    start: 119,
    framing: "closeUp",
    target: [9.78, 1.02, 0.421],
    from: [-0.73, 0.75, 0.148],
    to: [-0.72, 0.76, 0.137],
    fov: 52,
  },
  {
    start: 157,
    framing: "closeUp",
    target: [9.605, 0.94, 0.37],
    endTarget: [9.501, 0.893, 0.33],
    from: [-0.47, 0.88, 0.184],
    to: [-0.38, 0.82, 0.19],
    fov: 49,
  },
  {
    start: 197,
    framing: "medium",
    target: [10.082, 1.287, 0.09],
    from: [0.948, 0.31, 1.31],
    to: [0.886, 0.27, 1.29],
    fov: 51,
  },
  {
    start: 231,
    framing: "closeUp",
    target: [10.26, 1.031, 0.382],
    from: [0.848, 0.29, 0.083],
    to: [0.79, 0.23, 0.156],
    fov: 57,
  },
  {
    start: 277,
    framing: "closeUp",
    target: [10.05, 1.292, 0.89],
    from: [1.044, 0.143, -1.43],
    to: [0.974, 0.121, -1.35],
    fov: 52,
  },
  {
    start: 322,
    framing: "twoShot",
    target: [10, 1.177, 0.408],
    from: [1.482, 0.39, -0.104],
    to: [1.49, 0.43, -0.157],
    fov: 98,
  },
];
export function WarungPreview({ openShop, activity }: { openShop: boolean; activity: boolean }) {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  return (
    <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.17}>
      <ShotCamera shots={shots} duration={durationInFrames} />
      <Neighborhood
        openShop={openShop}
        areas={frame >= 277 && frame < 322 ? reverse : frame < 119 || frame >= 322 ? shops : counter}
      >
        {activity && openShop && <WarungActivity scene={morningSale} />}
      </Neighborhood>
    </StudioCanvas3D>
  );
}
