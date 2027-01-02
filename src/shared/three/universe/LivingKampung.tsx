import { useCurrentFrame, useVideoConfig } from "remotion";
import { StudioCanvas3D } from "../StudioBase3D";
import { IjalCharacter3D } from "../IjalCharacter3D";
import { LoleCharacter3D, RakaCharacter3D } from "../OfficeCharacters3D";
import { productionCast } from "../productionCast";
import { MiraCharacter3D } from "../MiraCharacter3D";
import { SariCharacter3D } from "../SariCharacter3D";
import { beat, gesture } from "../motion";
import { Neighborhood, type Area } from "../sets/lane/Neighborhood";
import { Bicycle } from "../sets/lane/Bicycle";
import { ridePose } from "../sets/lane/mobility";
import { Residents, ResidentActivity } from "../sets/lane/Residents";
import { ClayAnimal } from "../sets/lane/ClayAnimal";
import {
  animalPose,
  alleyWalk,
  returnWalk,
  tabby,
  bantam,
  morningRide,
  shopping,
} from "../sets/lane/livingMap";
import { ShadowFocus } from "../sets/lane/Daylight";
import { Contact, Form, range } from "../sets/locations/Clay";
import { ShotCamera, type Point } from "./ShotCamera";

const cast = productionCast("premium");
const areas: Area[] = ["home", "terrace", "living"];
const south: Point = [5, 1, 4],
  middle: Point = [15, 1, 18],
  north: Point = [7, 1, 32];
export const livingFrames = 610;

function AtPost({ f }: { f: number }) {
  const a = beat(f, 207, 222, 237, 245),
    b = beat(f, 242, 249, 269, 278);
  const speech = 0.33 + 0.28 * Math.sin(f * 1.03) + 0.11 * Math.sin(f * 0.71);
  return (
    <>
      <Contact x={16.99} z={15.3} w={0.56} d={0.39} />
      <LoleCharacter3D
        {...cast.lole}
        position={[16.99, 0, 15.3]}
        rotation={[0, -0.69, 0]}
        outfit="casual"
        pose="idle"
        expression="relaxed"
        mouthOpen={a * speech}
        headYaw={0.55 - 0.25 * b}
        headPitch={0.11 * b * Math.sin(f * 0.36)}
        leftArmOverride={gesture(f, 200)}
        feeling={{ smile: 0.3 + 0.47 * b }}
      />
      <Contact x={16.99} z={16.72} w={0.56} d={0.39} />
      <RakaCharacter3D
        {...cast.raka}
        casual
        position={[16.99, 0, 16.72]}
        rotation={[0, -2.47, 0]}
        pose="idle"
        headYaw={-0.54 + 0.23 * a}
        headPitch={0.12 * a * Math.sin(f * 0.31)}
        mouthOpen={b * speech}
        feeling={{ smile: 0.16 + 0.52 * b }}
      />
    </>
  );
}

function Life({ f }: { f: number }) {
  const walk = returnWalk(f),
    visit = alleyWalk(f);
  const hello = beat(f, 453, 480, 505, 533);
  return (
    <>
      {f < 164 && (
        <>
          <Residents visible={["gardener"]} />
          <ClayAnimal species="cat" frame={f} route={tabby} />
          <IjalCharacter3D
            {...cast.ijal}
            {...walk.rig}
            acting={walk.torso}
            outfit="casual"
            pose="idle"
            headYaw={0.34}
            headPitch={0.16}
          />
        </>
      )}
      {f >= 112 && f < 350 && (
        <>
          <Bicycle cue={morningRide} look={0.3 * beat(f, 199, 214, 239, 256)} />
          <AtPost f={f} />
          <ResidentActivity
            cue={{
              activity: "errand",
              route: shopping,
            }}
          />
          <ResidentActivity
            cue={{
              activity: "sweep",
              position: [24.03, 0, 22.45],
              yaw: -1.31,
              gazeYaw: 0.14,
              gesture: "none",
              start: 245,
              duration: 125,
            }}
          />
        </>
      )}
      {f >= 350 && (
        <>
          <ClayAnimal species="hen" frame={f} route={bantam} />
          <group
            position={[visit.position[0], 0.001, visit.position[2]]}
            rotation={visit.rotation}
          >
            <Contact x={0} z={0} w={0.55} d={0.38} />
            <SariCharacter3D
              {...visit.clay}
              smile={0.21 + 0.53 * hello}
              headYaw={-0.71 * hello - 0.28 * beat(f, 495, 530, 560, 605)}
              gesture={0.35 * hello}
            />
          </group>
          <group position={[1.95, 0.16, 31.92]} rotation={[0, 0.54, 0]}>
            <Contact x={0} z={0} w={0.54} d={0.41} />
            <MiraCharacter3D
              smile={0.35 + 0.49 * hello}
              gesture={0.65 * beat(f, 472, 496, 515, 538)}
              headYaw={0.17 * hello}
            />
          </group>
          {range(9).map((i) => (
            <Form
              key={i}
              kind="orb"
              at={[
                3.77 + 0.092 * Math.sin(i * 4),
                0.012,
                33.45 + 0.103 * Math.sin(i),
              ]}
              size={[0.017, 0.011, 0.011]}
              color="#ffe396"
            />
          ))}
        </>
      )}
    </>
  );
}

export function LivingKampung({
  droneOpeningFrames,
}: { droneOpeningFrames?: number } = {}) {
  const f = useCurrentFrame(),
    { width, height } = useVideoConfig();
  const [x, , z] = animalPose("cat", tabby, f).position;
  const [u, , v] = animalPose("hen", bantam, f).position;
  const bike = ridePose(f, morningRide);
  return (
    <StudioCanvas3D
      width={width}
      height={height}
      supportsFastPreview
      cinematicToneMapping
      toneMappingExposure={1.08}
    >
      <ShotCamera
        duration={droneOpeningFrames ?? livingFrames}
        shots={
          droneOpeningFrames
            ? [
                {
                  start: 0,
                  framing: "wide",
                  target: [0.4, 1.25, 3.75],
                  from: [13.7, 11, 1.0],
                  to: [8.1, 5.7, 0.8],
                  endTarget: [0.0, 1.1, 3.7],
                  fov: 57,
                  endFov: 50,
                  easing: "easeInOut",
                },
              ]
            : [
                {
                  start: 0,
                  framing: "tracking",
                  target: [x, 0.34, z],
                  from: [1.34, 0.39, 1.12],
                  to: [0.67, 0.18, 1.19],
                  fov: 39,
                },
                {
                  start: 58,
                  framing: "wide",
                  target: [2.42, 1.19, 2.48],
                  from: [4.89, 1.64, 3.24],
                  to: [4.38, 0.63, 3.12],
                  fov: 49,
                },
                {
                  start: 112,
                  framing: "wide",
                  target: [10.65, 1.31, 2.9],
                  from: [5.44, 2.54, 3.9],
                  to: [4.71, 1.37, 3.59],
                  fov: 53,
                },
                {
                  start: 164,
                  framing: "tracking",
                  target: [12.5, 1.34, bike.z + 1.25],
                  from: [3.78, 1.55, 3.8],
                  to: [3.83, 0.94, 3.3],
                  fov: 54,
                },
                {
                  start: 231,
                  framing: "twoShot",
                  target: [17, 1.27, 16],
                  from: [-3.35, 0.27, -1.02],
                  to: [-3.1, 0.13, -0.06],
                  fov: 51,
                },
                {
                  start: 276,
                  framing: "wide",
                  target: [20.77, 0.91, 24],
                  from: [-6.41, 5.84, -3.54],
                  to: [-5.11, 3.36, -4.21],
                  fov: 58,
                },
                {
                  start: 350,
                  framing: "wide",
                  target: [8.4, 1.32, 34.48],
                  from: [6.78, 1.52, 1.14],
                  to: [4.36, 0.14, 1.11],
                  fov: 52,
                },
                {
                  start: 402,
                  framing: "tracking",
                  target: [u, 0.34, v],
                  from: [-1.36, 0.47, 1.05],
                  to: [-0.66, 0.19, 1.07],
                  fov: 38,
                },
                {
                  start: 470,
                  framing: "wide",
                  target: [3.61, 0.92, 34.16],
                  from: [-2.68, 0.41, -0.29],
                  to: [-4.68, 1.62, 0.16],
                  fov: 52,
                },
                {
                  start: 540,
                  framing: "wide",
                  target: [5.5, 0.8, 32.8],
                  from: [-5.4, 8.7, 3.1],
                  to: [-6.3, 13.4, 6.6],
                  fov: 50,
                },
              ]
        }
      />
      <ShadowFocus.Provider value={f < 164 ? south : f < 350 ? middle : north}>
        <Neighborhood areas={areas} quality="pagi" profile="production">
          <Life f={f} />
        </Neighborhood>
      </ShadowFocus.Provider>
    </StudioCanvas3D>
  );
}
