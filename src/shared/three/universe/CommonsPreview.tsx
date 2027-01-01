import { useCurrentFrame, useVideoConfig } from "remotion";
import { StudioCanvas3D } from "../StudioBase3D";
import { SariCharacter3D } from "../SariCharacter3D";
import { MiraCharacter3D } from "../MiraCharacter3D";
import { lowSeatStance } from "../sariBlocking";
import { Neighborhood, type Area } from "../sets/lane/Neighborhood";
import { Bicycle } from "../sets/lane/Bicycle";
import { ResidentActivity, Residents } from "../sets/lane/Residents";
import {
  travel,
  travelTime,
  worldFrames,
  cuts,
  cycle,
  errand,
} from "../sets/lane/commonsMap";
import { ShotCamera } from "./ShotCamera";
import { Contact } from "../sets/locations/Clay";
import { beat } from "./acting";
const areas: Area[] = ["home", "terrace", "corner", "frontage", "commons"];
export function CommonsPreview() {
  const f = useCurrentFrame(),
    { width, height } = useVideoConfig();
  const t = travelTime(f);
  const sari = travel("sari", t),
    mira = travel("mira", t);
  const { x, z } = sari;
  const greet = beat(t, 568, 599, 626, 642);
  return (
    <StudioCanvas3D
      width={width}
      height={height}
      supportsFastPreview
      cinematicToneMapping
      toneMappingExposure={1.08}
    >
      <ShotCamera
        duration={worldFrames}
        shots={[
          {
            start: 0,
            framing: "wide",
            target: [x, 1.24, z],
            from: [6.2, 2.6, 1.95],
            to: [4.3, 0.8, 1.61],
            fov: 55,
          },
          {
            start: cuts[1][0],
            framing: "tracking",
            target: [x + 0.34, 1.18, z],
            from: [-3.6, 0.62, 1.49],
            to: [-3.24, 0.25, 1.27],
            fov: 51,
          },
          {
            start: cuts[2][0],
            framing: "wide",
            target: [x, 1.08, z],
            from: [0.4, 3.74, 5.38],
            to: [-1.1, 2.05, 4.65],
            fov: 54,
          },
          {
            start: cuts[3][0],
            framing: "tracking",
            target: [x - 0.35, 1.16, z],
            from: [0.49, 0.32, 3.73],
            to: [0.51, 0.57, 3.18],
            fov: 48,
          },
          {
            start: cuts[4][0],
            framing: "wide",
            target: [13.82, 1.32, z + 1.06],
            from: [2.18, 1.23, -4.35],
            to: [2.18, 1.16, -3.63],
            fov: 66,
          },
          {
            start: cuts[5][0],
            framing: "medium",
            target: [16.05, 1.31, z + 0.5],
            from: [-3.68, 0.5, -1.15],
            to: [-3.83, 0.82, -1.15],
            fov: 62,
          },
          {
            start: cuts[6][0],
            framing: "wide",
            target: [x + 1.48, 1, z + 0.74],
            from: [-4.76, 2.66, -0.17],
            to: [-6.18, 7.62, -3.06],
            fov: 59,
          },
        ]}
      />
      <Neighborhood areas={areas} quality="pagi" profile="production">
        <Residents visible={["gardener"]} />
        <ResidentActivity
          cue={{
            activity: "sweep",
            position: [24.04, 0, 22.45],
            yaw: -1.31,
            gazeYaw: 0.14,
            gesture: "none",
            start: 334,
            duration: 153,
          }}
        />
        <ResidentActivity
          cue={{
            activity: "errand",
            route: errand,
          }}
        />
        <Bicycle cue={cycle} />
        {[sari, mira].map((walk, i) => {
          const Actor = i ? MiraCharacter3D : SariCharacter3D;
          return (
            <group
              key={i}
              position={[walk.x, 0, walk.z]}
              rotation={[0, walk.yaw, 0]}
            >
              <Contact x={0} z={0} w={0.64} d={0.4} />
              <Actor
                feet={{ ...lowSeatStance(0), step: walk.step }}
                stride={(walk.step[1].z - walk.step[0].z) / 0.32}
                smile={0.16 + 0.65 * greet}
                headYaw={
                  -0.63 * greet + (i ? 0 : 0.59 * beat(t, 681, 713, 746, 795))
                }
                gesture={i ? 0.52 * greet : 0}
              />
            </group>
          );
        })}
      </Neighborhood>
    </StudioCanvas3D>
  );
}
