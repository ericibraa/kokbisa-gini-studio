import { useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";
import { useCurrentFrame } from "remotion";
import { voice, corridor, newYear } from "../../data/s4_ep5";
import {
  ShotCamera,
  type Shot,
  type Point,
} from "../../shared/three/universe/ShotCamera";
import { beat } from "../../shared/three/universe/acting";
import {
  progress as p,
  walkToStop,
} from "../../shared/three/universe/blocking";
import {
  LoleCharacter3D,
  RakaCharacter3D,
  PakHendraCharacter3D,
  BuSintaCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import { MeetingRoomSet } from "../../shared/three/sets/MeetingRoomSet3D";
import { OfficeDeskSet } from "../../shared/three/sets/OfficeDeskSet3D";
import { RoundedBoxMesh as Box } from "../../shared/three/StudioBase3D";
import { grip, mix } from "../s4-ep02-catatan-tambahan/Items";

const pair: Shot = {
  start: 0,
  framing: "twoShot",
  target: [0.304, 1.163, -1.13],
  from: [0.14, 0.46, 2.99],
  fov: 52,
};
const boss: Shot = {
  start: 243,
  framing: "closeUp",
  target: [-0.075, 1.383, -1.19],
  from: [0.576, 0.049, 1.82],
  fov: 44,
};
const sinta: Shot = {
  start: 140,
  framing: "medium",
  target: [0.746, 1.29, -1.16],
  from: [-0.708, 0.16, 1.833],
  fov: 44,
};
const roomShots: [Shot, ...Shot[]] = [
  pair,
  {
    start: 83,
    framing: "ots",
    target: [0.47, 0.799, -0.882],
    from: [-0.061, 0.707, 0.343],
    fov: 51,
  },
  sinta,
  boss,
  { ...pair, start: 347, from: [-0.6, 0.195, 2.85] },
  { ...boss, start: 404, from: [0.699, 0.087, 1.962] },
  { ...sinta, start: 470, from: [-0.47, 0.086, 1.786] },
  { ...boss, start: 528, from: [0.828, 0.15, 2.159] },
  {
    ...sinta,
    start: 585,
    target: [0.754, 1.366, -1.141],
    from: [-0.628, 0.034, 1.751],
  },
  { ...pair, start: 692, from: [0.65, 0.23, 2.87], to: [0.8, 0.54, 3.59] },
];

function Access({ at }: { at: Point }) {
  return (
    <group position={at}>
      <Box args={[0.173, 0.008, 0.111]} radius={0.004} color="#f9f4df" />
      <Box
        position={[0, 0.005, 0.022]}
        args={[0.171, 0.002, 0.025]}
        radius={0.001}
        color="#233958"
      />
      <Box
        position={[-0.054, 0.005, -0.018]}
        args={[0.028, 0.002, 0.022]}
        radius={0.001}
        color="#dbab53"
      />
      <group position={[0.053, 0.011, -0.06]} rotation={[0, 0.31, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.023, 0.004, 10, 32]} />
          <meshStandardMaterial color="#b28b42" />
        </mesh>
        <Box
          position={[-0.063, 0, 0]}
          args={[0.084, 0.009, 0.011]}
          radius={0.003}
          color="#f2bc5b"
        />
        {[-0.096, -0.08].map((x) => (
          <Box
            key={x}
            position={[x, 0, -0.007]}
            args={[0.009, 0.009, 0.017]}
            radius={0.002}
            color="#cf9e44"
          />
        ))}
      </group>
    </group>
  );
}
export function Office() {
  const f = useCurrentFrame();
  const drop = p(f, 5, 32),
    pass = p(f, 36, 64),
    take = p(f, 88, 125);
  const card: Point = [
    0.19 + 0.218 * pass + 0.122 * take,
    1.014 - 0.231 * drop,
    -0.892 + 0.051 * drop - 0.096 * take,
  ];
  const release = p(f, 60, 88);
  const slump =
    0.036 + 0.122 * beat(f, 12, 44, 67, 113) + 0.137 * p(f, 700, 805);
  const hand = mix(
    [card[0] - 0.063, card[1] + 0.044, card[2] - 0.02],
    [0.119, 0.823, -0.946],
    release,
  );
  const accept = beat(f, 48, 80, 127, 174);
  const checking = beat(f, 22, 66, 128, 154);
  const dx = card[0] + 0.055 - 0.76,
    dz = card[2] - 0.032 + 1.174;
  const receive = mix(
    [-0.213, 0.61, -0.02],
    [0.868 * dx + 0.497 * dz, 0.826, -0.497 * dx + 0.868 * dz],
    accept,
  );
  const asks = beat(f, 266, 313, 451, 489);
  return (
    <>
      <ShotCamera shots={roomShots} duration={corridor} />
      <MeetingRoomSet
        preset="boss_office"
        season3Quality
        showResignationLetter={false}
      />
      <Access at={card} />
      <PakHendraCharacter3D
        season3Quality
        flatBlink
        position={[-0.072, 0, -1.19]}
        scale={1.1}
        expression="neutral"
        mouthPreset="neutral"
        {...voice(f, "Pak Hendra")}
        headYaw={0.205 + 0.697 * p(f, 97, 164) - 0.655 * p(f, 656, 742)}
        headPitch={
          0.19 -
          0.276 * p(f, 108, 172) +
          0.087 * beat(f, 294, 320, 335, 364) +
          0.28 * p(f, 682, 777)
        }
        torsoPitch={slump - 0.097 * asks}
        rightArmOverride={grip(
          [(hand[0] + 0.072) / 1.1, hand[1] / 1.1, (hand[2] + 1.19) / 1.1],
          0.236,
          0.52,
          slump - 0.097 * asks,
        )}
        leftArmOverride={{
          shoulder: [-0.07 - 0.45 * asks, 0, -0.088],
          elbowPitch: -0.14 - 0.95 * beat(f, 341, 386, 417, 483),
        }}
      />
      <BuSintaCharacter3D
        season3Quality
        flatBlink
        standing
        pose="standing_idle"
        position={[0.76, 0, -1.174]}
        rotation={[0, -0.52, 0]}
        expression="serious"
        mouthPreset="neutral"
        headYaw={-0.51 + 0.353 * checking}
        headPitch={
          -0.052 +
          0.409 * checking +
          0.08 * beat(f, 481, 497, 503, 524) +
          0.057 * beat(f, 638, 653, 659, 676)
        }
        leftArmOverride={grip(receive, -0.194, 0.52, 0)}
        {...voice(f, "Bu Sinta")}
      />
    </>
  );
}

function Folder() {
  const label = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 254;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#faf1d9";
    ctx.fillRect(0, 0, 768, 254);
    ctx.fillStyle = "#133046";
    ctx.textAlign = "center";
    ctx.font = "900 74px sans-serif";
    ctx.fillText("SURAT", 384, 101);
    ctx.font = "900 61px sans-serif";
    ctx.fillText("PENGUNDURAN DIRI", 384, 191);
    const map = new CanvasTexture(c);
    map.colorSpace = SRGBColorSpace;
    return map;
  }, []);
  return (
    <group>
      <Box args={[0.341, 0.435, 0.02]} color="#156467" radius={0.009} />
      <Box
        args={[0.31, 0.416, 0.014]}
        position={[0, 0.014, 0.016]}
        color="#fff2d1"
        radius={0.006}
      />
      <Box
        args={[0.341, 0.391, 0.012]}
        position={[0, -0.021, 0.027]}
        color="#1c827f"
        radius={0.006}
      />
      <mesh position={[0, 0.069, 0.034]}>
        <planeGeometry args={[0.308, 0.102]} />
        <meshBasicMaterial map={label} toneMapped={false} />
      </mesh>
      <Box
        args={[0.335, 0.016, 0.004]}
        position={[0, -0.157, 0.035]}
        color="#e2b14f"
        radius={0.002}
      />
    </group>
  );
}
const friends: Shot = {
  start: 0,
  framing: "twoShot",
  target: [0, 1.185, 1.12],
  from: [0.09, 0.22, 3.36],
  fov: 51,
};
const raka: Shot = {
  start: 58,
  framing: "medium",
  target: [0.46, 1.216, 1.099],
  from: [-0.67, 0.14, 1.9],
  fov: 45,
};
const lole: Shot = {
  start: 199,
  framing: "closeUp",
  target: [-0.51, 1.31, 1.09],
  from: [0.512, 0.059, 1.934],
  fov: 43,
};
const hallShots: [Shot, ...Shot[]] = [
  {
    ...friends,
    target: [0.35, 1.185, 1.12],
    endTarget: friends.target,
    from: [0.1, 0.22, 4.52],
    to: friends.from,
  },
  raka,
  {
    start: 128,
    framing: "ots",
    target: [0.405, 0.909, 1.372],
    from: [-0.291, 0.153, 1.27],
    fov: 43,
  },
  lole,
  { ...raka, start: 263, from: [-0.46, 0.092, 1.936] },
  { ...friends, start: 361, from: [-0.23, 0.13, 3.05] },
  {
    ...raka,
    start: 436,
    target: [0.49, 1.378, 1.107],
    from: [-0.525, 0.061, 1.761],
  },
  { ...lole, start: 547, from: [0.72, 0.103, 1.908] },
  {
    ...friends,
    start: 609,
    from: [0.313, 0.156, 3.14],
    to: [0.446, 0.32, 3.521],
  },
];
export function Hall() {
  const f = useCurrentFrame(),
    t = f - corridor;
  const walk = walkToStop(t, {
    from: [1.385, 0.972],
    to: [0.51, 1.113],
    start: 0,
    stop: 54,
  });
  const lower = p(t, 159, 221);
  const at: Point = [0, 0.888 - 0.166 * lower, 0.302 - 0.052 * lower];
  const nod = beat(t, 579, 605, 610, 631);
  const pitch = 0.013 + 0.069 * nod + 0.04 * beat(t, 327, 349, 391, 412);
  const hand = (side: number) =>
    grip(
      [side * 0.161, at[1] - 0.092, at[2] + 0.036],
      side * 0.22,
      0.52,
      pitch,
    );
  const support = beat(t, 528, 563, 600, 642);
  return (
    <>
      <ShotCamera
        shots={
          hallShots.map((shot) => ({
            ...shot,
            start: shot.start + corridor,
          })) as [Shot, ...Shot[]]
        }
        duration={newYear}
      />
      <OfficeDeskSet
        mood="office_day"
        officeVariant="legacy"
        hideLoleNotebook
      />
      <group
        position={walk.position}
        rotation={[0, -0.344 - 0.97 * (1 - p(t, 12, 56)), 0]}
        scale={1.05}
      >
        <RakaCharacter3D
          season3Quality
          casual
          scale={1}
          pose="walking"
          walkPhaseOverride={walk.walkPhaseOverride}
          walkVelocityOverride={walk.walkVelocityOverride}
          expression="awkward"
          mouthPreset={t > 572 ? "smile" : "neutral"}
          {...voice(f, "Raka")}
          headYaw={-0.611 * p(t, 46, 98) + 0.47 * beat(t, 277, 309, 373, 415)}
          headPitch={
            0.075 +
            0.203 * beat(t, 274, 317, 367, 417) +
            0.067 * nod -
            0.099 * p(t, 434, 481)
          }
          browLift={-0.016 * beat(t, 270, 301, 360, 418)}
          gaze={[-0.012, -0.006 * lower]}
          torsoPitch={pitch}
          leftArmOverride={hand(-1)}
          rightArmOverride={hand(1)}
        />
        <group position={at}>
          <Folder />
        </group>
      </group>
      <LoleCharacter3D
        season3Quality
        position={[-0.51, 0, 1.08]}
        rotation={[0, 0.58, 0]}
        pose="idle"
        holdingCup={false}
        expression={t < 482 ? "flat" : "relaxed"}
        mouthPreset={t < 510 ? "neutral" : "smile"}
        {...voice(f, "Lole")}
        headYaw={0.376 + 0.112 * support}
        headPitch={
          0.131 * beat(t, 82, 127, 165, 221) +
          0.087 * beat(t, 500, 524, 530, 555)
        }
        acting={{
          eyeGaze: [0.69, -0.155],
          headRoll: -0.051 * support,
          browLift: [0.008 * support, 0.018 * support],
        }}
        rightArmOverride={{
          shoulder: [-0.16 - 0.84 * support, 0, 0.117],
          elbowPitch: -0.23 - 0.74 * support,
        }}
      />
    </>
  );
}
