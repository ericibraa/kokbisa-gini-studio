import { useCurrentFrame } from "remotion";
import { answer, testimony, voice, flashback } from "../../data/s4_ep3";
import { ChatPhone } from "./Props";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../shared/three/sets/MeetingRoomSet3D";
import { RoundedBoxMesh } from "../../shared/three/StudioBase3D";
import {
  LoleCharacter3D,
  DirekturBackCharacter3D,
  RakaCharacter3D,
  PakHendraCharacter3D,
  BuSintaCharacter3D,
} from "../../shared/three/OfficeCharacters3D";

import {
  ShotCamera,
  type Point,
  type Shot,
} from "../../shared/three/universe/ShotCamera";
import { beat } from "../../shared/three/universe/acting";
import { progress as p } from "../../shared/three/universe/blocking";
import { LaptopCall, Evidence } from "../s4-ep01-delapan-pagi/scenes/Audit";
import { grip, mix } from "../s4-ep02-catatan-tambahan/Items";

// Local coordinates face the witness. The front cover rotates around the spine.
function LogBook({ at, angle }: { at: Point; angle: number }) {
  return (
    <group position={at}>
      <RoundedBoxMesh
        args={[0.212, 0.012, 0.282]}
        radius={0.005}
        position={[0, -0.021, 0]}
        color="#167775"
      />
      <RoundedBoxMesh
        args={[0.198, 0.038, 0.268]}
        radius={0.007}
        color="#ffedc9"
      />
      <RoundedBoxMesh
        args={[0.019, 0.053, 0.282]}
        radius={0.006}
        position={[-0.103, 0, 0]}
        color="#174b52"
      />
      <group position={[-0.104, 0.022, 0]} rotation={[0, 0, angle]}>
        <RoundedBoxMesh
          args={[0.212, 0.012, 0.282]}
          radius={0.005}
          position={[0.104, 0, 0]}
          color="#167775"
        />
        <RoundedBoxMesh
          args={[0.105, 0.003, 0.042]}
          radius={0.001}
          position={[0.091, 0.007, 0.061]}
          color="#fff0c5"
        />
        <RoundedBoxMesh
          args={[0.012, 0.003, 0.282]}
          radius={0.001}
          position={[0.171, 0.007, 0]}
          color="#de9946"
        />
        <RoundedBoxMesh
          args={[0.19, 0.004, 0.264]}
          radius={0.002}
          position={[0.104, -0.007, 0]}
          color="#fff5d7"
        />
      </group>
      {Array.from({ length: 9 }, (_, i) => (
        <RoundedBoxMesh
          key={i}
          position={[-0.012 + (i % 3) * 0.005, 0.02, 0.096 - i * 0.023]}
          args={[0.144 - 0.01 * (i % 3), 0.001, 0.005]}
          radius={0.0004}
          color={i % 3 === 0 ? "#ad5234" : "#526478"}
        />
      ))}
    </group>
  );
}

const raka: Shot = {
  start: 0,
  framing: "closeUp",
  target: [0.41, 1.245, 0.86],
  from: [-0.084, 0.085, -1.96],
  fov: 41,
};
const boss: Shot = {
  start: 202,
  framing: "closeUp",
  target: [-0.7, 1.36, -1.42],
  from: [0.44, 0.1, 2.22],
};
const sinta: Shot = {
  start: 77,
  framing: "medium",
  target: [0.72, 1.26, -1.43],
  from: [-0.46, 0.14, 1.84],
  fov: 39,
};
const laptop: Shot = {
  start: 635,
  framing: "ots",
  target: [0.83, 0.997, -0.31],
  from: [0.021, 0.218, 0.89],
  fov: 59,
};
const pair: Shot = {
  start: 240,
  framing: "twoShot",
  target: [-0.07, 1.185, 0.86],
  from: [0.06, 0.26, -3.1],
  fov: 46,
};
const openingShots: [Shot, ...Shot[]] = [
  raka,
  sinta,
  { ...raka, start: 99, from: [-0.2, 0.1, -2.05], to: [-0.13, 0.075, -1.89] },
  { ...boss, start: 162 },
];
const shots: [Shot, ...Shot[]] = [
  raka,
  {
    start: 30,
    framing: "medium",
    target: [0.37, 1.146, 0.63],
    from: [-0.56, 0.44, -1.86],
    fov: 46,
  },
  {
    start: 62,
    framing: "ots",
    target: [0.231, 0.868, 0.262],
    from: [-0.618, 0.535, -0.502],
    fov: 42,
  },
  {
    start: 91,
    framing: "ots",
    target: [0.15, 0.8, 0.2],
    from: [-0.04, 1.29, -0.065],
    fov: 47,
  },
  boss,
  pair,
  { ...raka, start: 277, from: [-0.32, 0.145, -2.09], to: [-0.22, 0.09, -1.9] },
  { ...sinta, start: 377 },
  { ...raka, start: 418, from: [0.24, 0.135, -2.12] },
  { ...boss, start: 489 },
  { ...raka, start: 552, from: [-0.135, 0.085, -1.854] },
  laptop,
  { ...raka, start: 703, from: [-0.46, 0.16, -2.214] },
  { ...raka, start: 800, from: [-0.104, 0.085, -1.957] },
  { ...pair, start: 882 },
  {
    ...raka,
    start: 934,
    from: [-0.28, 0.134, -2.044],
    to: [-0.16, 0.095, -1.916],
  },
  { ...laptop, start: 1033 },
  { ...sinta, start: 1060 },
  {
    start: 1090,
    framing: "ots",
    target: [0.228, 0.817, 0.11],
    from: [-0.571, 0.616, -0.12],
    endTarget: [0.23, 0.808, -0.152],
    fov: 54,
  },
  {
    start: 1119,
    framing: "ots",
    target: [0.241, 0.804, -0.384],
    from: [0.343, 0.395, 0.546],
    fov: 52,
  },
  {
    start: 1160,
    framing: "closeUp",
    target: [-0.56, 1.245, 0.86],
    from: [0.68, 0.115, -1.75],
    fov: 41,
  },
  { ...boss, start: 1181, from: [0.25, 0.094, 2.05] },
  {
    start: 1200,
    framing: "ots",
    target: [-0.5, 1.345, -1.38],
    from: [2.84, 0.162, 3.32],
    fov: 33,
  },
];
export function Audit({ opening }: { opening: boolean }) {
  const f = useCurrentFrame();
  const scene = opening ? answer : testimony;
  const auditVoice = voice(scene, f, "Audit Pusat");
  const pass = opening ? 0 : beat(f, 1066, 1093, 1105, 1130);
  const check = opening ? 0 : p(f, 1139, 1158);
  const leanIn = opening ? 0 : beat(f, 1095, 1138, 1158, 1184);
  const reach = opening ? 0 : p(f, 38, 83);
  const lean = opening ? 0 : beat(f, 39, 76, 88, 113);
  const lift = opening ? 0 : beat(f, 32, 51, 58, 83);
  const angle = 0.23 + (Math.PI / 2 - 0.23) * reach;
  const phone: Point = [
    0.19 - 0.1 * reach,
    0.435 + 0.216 * reach + 0.31 * lift,
    0.234 + 0.419 * reach,
  ];
  // The phone leaves Raka's grip, coasts over the folder, then Sinta draws it in.
  const glide = 1 - Math.pow(1 - p(f, 1091, 1123), 2);
  const phoneZ = 0.168 - 0.492 * glide - 0.106 * check;
  const hand = mix(
    [phone[0] + 0.05, phone[1] + 0.024, phone[2] - 0.063],
    [0.223, 0.51, 0.176],
    p(f, 84, 113),
  );
  const look = p(f, 1178, 1201);
  const alarm = opening
    ? beat(f, 151, 178, 185, 214)
    : beat(f, 176, 208, 224, 259) + beat(f, 464, 509, 524, 556);
  const turn = opening ? 0 : p(f, 51, 139);
  const tilt =
    0.07 + 0.414 * lean + 0.582 * pass - 0.052 * beat(f, 306, 324, 333, 371);
  const listens =
    beat(f, 204, 241, 293, 349) +
    beat(f, 852, 898, 928, 963) +
    beat(f, 1138, 1168, 1191, 1210);
  const avert = p(f, 1202, 1222);
  return (
    <>
      <ShotCamera
        shots={opening ? openingShots : shots}
        duration={opening ? flashback : testimony.durationInFrames - 45}
      />
      {/* Soft side fill from the edge of the table between the witnesses. */}
      <pointLight
        position={[-0.035, 1.77, 0.25]}
        color="#e4eeff"
        intensity={0.65}
        distance={1.15}
        decay={2}
      />
      <MeetingRoomSet
        preset="hrd_formal"
        boardHighlight="EVALUASI DIVISI"
        season3Quality
      />
      <LaptopCall level={auditVoice.mouthOpen} />
      <Evidence open={1} />
      {/* Closed rear audit room door matching Entrance.tsx */}
      <group position={[1.85, 0, -3.03]}>
        <RoundedBoxMesh
          args={[1.22, 2.36, 0.08]}
          position={[0, 1.18, 0]}
          color="#273346"
          radius={0.02}
        />
        <RoundedBoxMesh
          args={[1.12, 2.29, 0.05]}
          position={[0, 1.145, 0.065]}
          color="#946445"
          radius={0.01}
        />
        <RoundedBoxMesh
          args={[0.68, 0.76, 0.02]}
          position={[0, 1.68, 0.099]}
          color="#b6d5dd"
          radius={0.015}
        />
        <RoundedBoxMesh
          args={[0.21, 0.04, 0.09]}
          position={[0.35, 1.06, 0.14]}
          color="#e4bc76"
          radius={0.015}
        />
      </group>

      {f >= 1200 && (
        <DirekturBackCharacter3D
          season3Quality
          position={[1.735, 0.102, 0.58]}
          rotation={[0, Math.PI + 0.79 - 0.54 * avert, 0]}
          headPitch={0.025 + 0.265 * avert}
          headYaw={0.06 - 0.77 * avert}
        />
      )}
      <PakHendraCharacter3D
        season3Quality
        flatBlink
        position={[-0.73, 0, -1.42]}
        rotation={[0, 0.34, 0]}
        sweating
        expression="neutral"
        headPitch={0.05 + 0.12 * alarm - 0.097 * look}
        headYaw={0.11 + 0.42 * look - 0.09 * alarm}
        torsoPitch={0.05 - 0.077 * alarm + 0.06 * look}
        mouthPreset="neutral"
        mouthOpen={0.22 * alarm}
        rightArmOverride={{
          shoulder: [-0.26 - 0.36 * alarm, 0, 0.21],
          elbowPitch: -0.42 - 0.89 * alarm,
        }}
      />
      <OfficeRollingChair3D
        position={[0.74 - 0.16 * leanIn, 0, -1.5 + 0.28 * leanIn]}
        rotation={[0, -0.21, 0]}
      />
      <group
        position={[
          0.74 - 0.16 * leanIn,
          0.52 + 0.096 * leanIn,
          -1.43 + 0.439 * leanIn,
        ]}
        rotation={[0, -0.24, 0]}
      >
        <group rotation={[0.64 * leanIn, 0, 0]}>
          <BuSintaCharacter3D
            season3Quality
            flatBlink
            position={[0, -0.4, 0]}
            expression="serious"
            pose="reading_doc"
            mouthPreset="neutral"
            headPitch={
              -0.05 +
              (opening
                ? 0.052 * beat(f, 76, 87, 90, 100)
                : 0.344 * beat(f, 62, 87, 190, 258) +
                  0.27 * p(f, 1060, 1095) -
                  0.436 * leanIn) +
              0.061 * beat(f, 305, 318, 321, 340)
            }
            headYaw={0.12 - 0.21 * turn}
            leftArmOverride={
              leanIn
                ? grip(
                    [
                      -0.194,
                      0.24 - 0.026 * leanIn,
                      0.36 + 0.298 * leanIn - 0.102 * check,
                    ],
                    -0.194,
                    0,
                    0.64 * leanIn,
                  )
                : { shoulder: [-1.23, 0, -0.05], elbowPitch: -0.3 }
            }
            rightArmOverride={{ shoulder: [-1.22, 0, 0.04], elbowPitch: -0.31 }}
          />
        </group>
      </group>
      <OfficeRollingChair3D
        position={[-0.56, 0, 0.96]}
        rotation={[0, Math.PI - 0.12, 0]}
      />
      <OfficeRollingChair3D
        position={[0.42, 0, 0.96]}
        rotation={[0, Math.PI + 0.14, 0]}
      />

      {f >= 1091 && (
        <ChatPhone
          at={[0.231, 0.794 + 0.023 * beat(f, 1093, 1097, 1111, 1117), phoneZ]}
          angle={Math.PI / 2}
        />
      )}
      <group position={[-0.56, 0.11, 0.86]} rotation={[0, Math.PI - 0.12, 0]}>
        <LogBook at={[0.11, 0.694, 0.665]} angle={Math.PI} />
        <LoleCharacter3D
          season3Quality
          pose="idle"
          holdingCup={false}
          sitProgress={1}
          expression="flat"
          headYaw={-0.93 - 0.17 * listens}
          headPitch={-0.024 + 0.118 * beat(f, 259, 273, 277, 292)}
          acting={{
            eyeGaze: [-0.76, 0.08],
            browLift: [0.015 * listens, 0.01 * listens],
          }}
        />
      </group>
      <group
        position={[0.42, 0.11, 0.86]}
        rotation={[0, Math.PI + 0.14, 0]}
        scale={1.05}
      >
        <RakaCharacter3D
          season3Quality
          scale={1}
          pose="idle"
          sitProgress={1}
          expression="awkward"
          mouthPreset="neutral"
          headYaw={
            -0.225 +
            0.42 * lean +
            (opening
              ? 0.33 * beat(f, 102, 132, 166, 205)
              : 0.41 * beat(f, 146, 173, 227, 260) +
                0.43 * beat(f, 406, 459, 517, 561) -
                0.184 * beat(f, 634, 673, 1018, 1080) +
                0.3 * pass)
          }
          headPitch={
            0.035 +
            0.052 * beat(f, 38, 48, 53, 66) +
            0.074 * beat(f, 775, 803, 809, 829) +
            0.056 * beat(f, 906, 924, 934, 959) +
            0.119 * beat(f, 640, 694, 778, 816) -
            0.28 * pass +
            0.062 * lean +
            0.075 * beat(f, 276, 289, 292, 315) -
            0.035 * beat(f, 320, 338, 349, 371)
          }
          browLift={
            0.005 -
            0.016 *
              (beat(f, 253, 277, 294, 317) +
                beat(f, 683, 749, 802, 848) +
                beat(f, 10, 42, 69, 118))
          }
          gaze={[-0.006 + 0.011 * lean, -0.016 * lean]}
          torsoPitch={tilt}
          rightArmOverride={
            opening
              ? undefined
              : grip(
                  mix(
                    hand,
                    [0.11, 0.674, 0.572 + 0.136 * p(f, 1091, 1100)],
                    pass,
                  ),
                  0.22,
                  0.4,
                  tilt,
                )
          }
          {...voice(scene, f, "Raka")}
        />
        {!opening && f < 1091 && (
          <group
            position={phone}
            rotation={[0, Math.PI * reach - 0.14 * reach, 0]}
          >
            <ChatPhone at={[0, 0, 0]} angle={angle} />
          </group>
        )}
      </group>
    </>
  );
}
