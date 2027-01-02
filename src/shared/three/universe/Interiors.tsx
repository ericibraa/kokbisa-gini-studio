import { useCurrentFrame, useVideoConfig } from "remotion";
import { Meal, Sale } from "../sets/interiors/Interactions";
import { StudioCanvas3D } from "../StudioBase3D";
import { ShotCamera, type Shot } from "./ShotCamera";
import { IjalCharacter3D } from "../IjalCharacter3D";
import { RakaCharacter3D } from "../OfficeCharacters3D";
import { productionCast } from "../productionCast";
import { ClayLibrary, Contact } from "../sets/locations/Clay";
import { Home, Market, RoomLight, type Cut } from "../sets/interiors/Rooms";
import {
  enter,
  frames,
  push,
  bedroomExit,
  shopEntry,
  evening,
} from "../sets/interiors/blocking";
import { useClayIdleMotion } from "../ClayCharacterPrimitives";
import { beat } from "../motion";
import { progress } from "./blocking";
import { Stool } from "../MotionProps";

const cast = productionCast("premium");
const shots: [Shot, ...Shot[]] = [
  {
    start: 0,
    framing: "wide",
    target: [0, 1.15, 0.18],
    from: [-0.64, 0.43, 4.57],
    to: [-0.33, 0.22, 3.2],
    fov: 49,
  },
  {
    start: 59,
    framing: "tracking",
    target: [0, 0.98, -0.48],
    endTarget: [0, 0.98, -1.56],
    from: [-1.1, 0.32, -2.744],
    to: [-0.59, 0.13, -2.648],
    fov: 48,
  },
  {
    start: 136,
    framing: "medium",
    target: [-1.247, 0.957, -5.219],
    from: [0.945, 0.363, 2.531],
    endTarget: [-1.09, 1, -3.7],
    to: [0.566, 0.235, 2.424],
    fov: 52,
  },
  {
    start: 201,
    framing: "wide",
    target: [0, 0.27, -3.399],
    from: [1.11, 10.46, 2.574],
    to: [-0.5, 9.62, 2.237],
    fov: 51,
  },
  {
    start: 278,
    framing: "medium",
    target: [1.51, 1.065, -5.048],
    from: [-0.876, 0.301, 2.16],
    to: [-0.668, 0.269, 1.827],
    fov: 51,
  },
  {
    start: 320,
    framing: "closeUp",
    target: [1.644, 1.236, -4.921],
    from: [0.821, 0.155, 1.289],
    to: [0.654, 0.141, 1.272],
    fov: 46,
  },
  {
    start: 386,
    framing: "wide",
    target: [0, 1.44, -0.216],
    from: [-1.168, 0.589, 5.004],
    to: [-0.796, 0.332, 3.45],
    fov: 52,
  },
  {
    start: 460,
    framing: "twoShot",
    target: [0.828, 1.05, -2.04],
    from: [-1.23, 0.569, 3.506],
    to: [-0.97, 0.46, 3.083],
    fov: 46,
  },
  {
    start: 552,
    framing: "twoShot",
    target: [0.869, 1.191, -1.881],
    from: [-0.41, 0.365, 2.174],
    to: [-0.17, 0.28, 2.041],
    fov: 43,
  },
  {
    start: 660,
    framing: "medium",
    target: [-1.294, 0.864, -1.678],
    from: [1.865, 0.425, 2.029],
    to: [1.563, 0.252, 1.88],
    fov: 44,
  },
];
const cutaway: Cut[] = ["roof"];
const reverse: Cut[] = ["partition", "divider"];
const inside: Cut[] = ["partition"];
const nightCut: Cut[] = ["front"];
export function Interiors() {
  const f = useCurrentFrame(),
    { width, height } = useVideoConfig();
  const mart = f >= 386 && f < 660,
    night = f >= 660;
  const p =
    f < 136 ? enter(f) : night ? evening(f - 660) : bedroomExit(f - 136);
  const idle = useClayIdleMotion(0, false, false, true);
  const door = push(f, idle.breathY, idle.torsoIdlePitch),
    shop = shopEntry(f - 386);
  return (
    <StudioCanvas3D
      width={width}
      height={height}
      supportsFastPreview
      cinematicToneMapping
      toneMappingExposure={1.09}
    >
      <ShotCamera shots={shots} duration={frames} />
      <RoomLight night={night} shop={mart} />
      <ClayLibrary>
        {mart ? (
          <Market front={f < 460} open={progress(f, 386, 404)}>
            {f < 460 && (
              <RakaCharacter3D
                {...cast.raka}
                {...shop.rig}
                pose="idle"
                casual
              />
            )}
            <Sale f={Math.max(0, f - 460)} waiting={f < 460} />
          </Market>
        ) : (
          <Home
            night={night}
            cut={
              night
                ? nightCut
                : f >= 201 && f < 278
                  ? cutaway
                  : f >= 59
                    ? f < 136
                      ? reverse
                      : inside
                    : undefined
            }
            open={f < 136 ? door.open : 0}
          >
            {f >= 278 && !night ? (
              <Meal f={f - 278} />
            ) : (
              <>
                <Contact
                  x={p.position[0]}
                  z={p.position[2]}
                  w={0.581}
                  d={0.414}
                />
                <IjalCharacter3D
                  {...cast.ijal}
                  {...p.rig}
                  acting={p.torso}
                  outfit="casual"
                  pose="idle"
                  rightArmOverride={f < 45 ? door.arm : undefined}
                  headYaw={
                    night
                      ? 0.75 * progress(f, 682, 719)
                      : 0.38 * beat(f, 76, 115, 151, 187)
                  }
                  headPitch={
                    night
                      ? 0.169 * Math.sin((f - 660) * 0.061)
                      : 0.19 * beat(f, 0, 12, 27, 62)
                  }
                  feeling={{
                    surprise: 0,
                    doubt: 0,
                    laugh: 0,
                    smile: night ? 0.6 : 0.18,
                  }}
                />
                {night && <Stool actor={p} />}
              </>
            )}
          </Home>
        )}
      </ClayLibrary>
    </StudioCanvas3D>
  );
}
