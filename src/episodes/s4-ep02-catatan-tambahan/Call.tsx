import { useCurrentFrame } from "remotion";
import { call, voice } from "../../data/s4_ep2";
import { LoleCharacter3D } from "../../shared/three/OfficeCharacters3D";
import { Porch } from "./Porch";
import { OfficeExteriorStreetSet } from "../../shared/three/sets/OfficeExteriorStreetSet3D";
import {
  ShotCamera,
  type Shot,
  type Point,
} from "../../shared/three/universe/ShotCamera";
import { beat } from "../../shared/three/universe/acting";
import { progress as p } from "../../shared/three/universe/blocking";
import { useClayIdleMotion } from "../../shared/three/ClayCharacterPrimitives";
import { Phone, Notebook, grip } from "./Items";

const [, ask, read, joke, advice, decide] = call.speakerTurns;
const l: Shot = {
  start: 0,
  framing: "medium",
  target: [1.05, 1.173, 1.22],
  from: [-0.32, 0.21, 2.32],
  fov: 46,
};
const i: Shot = {
  start: ask.startFrame - 6,
  framing: "closeUp",
  target: [1.89, 1.115, 0.61],
  from: [0.43, 0.32, 3.77],
  fov: 45,
};
const cuts: [Shot, ...Shot[]] = [
  l,
  i,
  { ...l, start: read.startFrame - 4, from: [0.19, 0.254, 2.6] },
  { ...l, start: joke.startFrame + 20, from: [-0.39, 0.163, 2.09], fov: 42 },
  { ...i, start: joke.endFrame - 44, from: [0.15, 0.23, 2.59], fov: 45 },
  {
    ...i,
    start: advice.startFrame + 135,
    target: [1.89, 1.28, 0.61],
    from: [-0.14, 0.087, 2.09],
    fov: 40,
  },
  { ...l, start: decide.startFrame - 31, from: [0.19, 0.16, 2.18], fov: 42 },
];
export function atHome(f: number) {
  return (
    (f >= i.start && f < read.startFrame - 4) ||
    (f >= joke.endFrame - 44 && f < decide.startFrame - 31)
  );
}
export function Call() {
  const f = useCurrentFrame();
  return (
    <>
      <ShotCamera shots={cuts} duration={call.durationInFrames} />
      {atHome(f) ? <Porch /> : <Outside />}
    </>
  );
}
function Outside() {
  const f = useCurrentFrame();
  const speaker = voice(call, f, "Lole");
  const idle = useClayIdleMotion(11, speaker.isTalking, false, true);
  const grin = beat(f, joke.startFrame + 6, 363, 455, 484);
  const nod =
    beat(f, 143, 157, 161, 172) +
    beat(f, 512, 523, 529, 546) +
    beat(f, 646, 665, 671, 688);
  const lift = beat(f, 177, 221, 318, 376);
  const settle = p(f, 642, 701);
  const pitch = 0.014 + 0.039 * nod + 0.043 * lift - 0.023 * settle;
  const hip = 0.4 + idle.breathY;
  const side = -1;
  const phone: Point = [side * 0.368, hip + 0.712, 0.084 + pitch * 0.63];
  const ear = grip(
    [side * 0.388, phone[1] - 0.068, phone[2] + 0.041],
    -0.224,
    hip,
    pitch + idle.torsoIdlePitch,
  );
  const book: Point = [0.192, 0.63 + 0.305 * lift, 0.344 + 0.023 * lift];
  return (
    <>
      <OfficeExteriorStreetSet
        wideBench
        lightingPreset="sunset_orange"
        doorOpenProgress={0.18}
      />
      <group position={[1.05, 0.094, 1.22]} rotation={[0, 0.26, 0]}>
        <Phone at={phone} rotation={[0.07, side * 1.47, 0]} lit={false} />
        <Notebook at={book} angle={-1.09 + 0.89 * lift} />
        <LoleCharacter3D
          season3Quality
          pose="sitting_coffee"
          holdingCup={false}
          sitProgress={1}
          {...speaker}
          leftArmOverride={ear}
          rightArmOverride={grip(
            [book[0] + 0.047, book[1] - 0.021, book[2] - 0.061],
            0.224,
            hip,
            pitch + idle.torsoIdlePitch,
          )}
          expression={grin > 0.43 ? "relaxed" : "serious"}
          mouthPreset={grin > 0.43 ? "smile" : "neutral"}
          torsoPitch={pitch}
          headPitch={
            0.186 * lift + 0.114 * nod + 0.085 * (1 - settle) - 0.052 * grin
          }
          headYaw={0.13 * lift + 0.089 * settle}
          acting={{
            headRoll: 0.064 + 0.043 * grin,
            eyeGaze: [0.42, -0.56 * lift],
            browLift: [-0.008 + 0.018 * grin, -0.012 + 0.026 * nod],
          }}
        />
      </group>
    </>
  );
}
