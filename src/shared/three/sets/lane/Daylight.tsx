import { profiles, type QualityProfile } from "./quality";
import { createContext, useContext, useMemo } from "react";
import { Object3D } from "three";
import type { Point } from "../../universe/ShotCamera";

export const daylight = {
  pagi: {
    sun: "#ffe1ac",
    key: 4.25,
    sky: "#b9dfff",
    earth: "#ffc39e",
    fill: 1.28,
    fog: "#e4cbac",
    range: [14, 56],
    offset: [-12, 11, 7],
    zenith: "#5298cf",
    horizon: "#ffdfac",
  },
  siang: {
    sun: "#fff4df",
    key: 3.55,
    sky: "#c9e7ff",
    earth: "#ffdfbf",
    fill: 1.37,
    fog: "#abcce1",
    range: [15, 58],
    offset: [-3, 17, 5],
    zenith: "#3686ce",
    horizon: "#c6ebff",
  },
  sore: {
    sun: "#ffb26b",
    key: 4.95,
    sky: "#bcd0f8",
    earth: "#ffb888",
    fill: 1.48,
    fog: "#ffc597",
    range: [10, 39],
    offset: [15, 7, 5],
    zenith: "#756ca8",
    horizon: "#ffb673",
  },
} satisfies Record<string, { offset: Point } & Record<string, unknown>>;
export type Daytime = keyof typeof daylight;

export const ShadowFocus = createContext<Point | null>(null);

export function Sunlight({
  commons,
  time,
  shop,
  close,
  profile = "cinematic",
}: {
  commons?: boolean;
  profile?: QualityProfile;
  time: Daytime;
  shop: boolean;
  close: boolean;
}) {
  const p = daylight[time];
  const focus = useContext(ShadowFocus);
  const target = useMemo(() => {
    const obj = new Object3D();
    obj.position.set(...(focus ?? (commons ? [13, 1, 13] : close ? [10, 1, 0.3] : [1, 1, 3]) as Point));
    return obj;
  }, [close, commons, focus]);
  const config = profiles[profile];
  const resolution = close ? config.counterMap : config.streetMap;
  const span = commons ? 20 : close ? 4.6 : 16;
  return (
    <>
      <primitive object={target} />
      <fog attach="fog" args={[p.fog, p.range[0], p.range[1]]} />
      <hemisphereLight args={[p.sky, p.earth, p.fill]} />
      <directionalLight
        key={resolution + "-" + span}
        target={target}
        position={p.offset.map((v, i) => v + target.position.toArray()[i]) as Point}
        color={p.sun}
        intensity={p.key}
        castShadow
        shadow-mapSize={[resolution, resolution]}
        shadow-bias={-0.00016}
        shadow-normalBias={close ? 0.005 : 0.015}
        shadow-camera-left={-span}
        shadow-camera-right={span}
        shadow-camera-top={span}
        shadow-camera-bottom={-span}
        shadow-camera-far={42}
      />
      <directionalLight position={[1, 3, -6]} intensity={0.59} color="#d1e6ff" />
      {shop && (
        <pointLight
          position={[10, 2.25, 0.75]}
          color="#ffe9ca"
          intensity={time === "sore" ? 2.65 : 2.15}
          distance={3.5}
          decay={1.6}
        />
      )}
    </>
  );
}
