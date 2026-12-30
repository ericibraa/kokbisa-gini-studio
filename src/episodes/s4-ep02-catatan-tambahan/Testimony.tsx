import { useCurrentFrame } from "remotion";
import {
  testimony,
  answer,
  record,
  proofStart,
  proofEnd,
  question,
  hesitation,
  voice,
  cliff,
} from "../../data/s4_ep2";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../shared/three/sets/MeetingRoomSet3D";
import { RoundedBoxMesh } from "../../shared/three/StudioBase3D";
import {
  LoleCharacter3D,
  RakaCharacter3D,
  PakHendraCharacter3D,
  BuSintaCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import { useClayIdleMotion } from "../../shared/three/ClayCharacterPrimitives";
import {
  ShotCamera,
  type Point,
  type Shot,
} from "../../shared/three/universe/ShotCamera";
import { beat } from "../../shared/three/universe/acting";
import { progress as p } from "../../shared/three/universe/blocking";
import { LaptopCall, Evidence } from "../s4-ep01-delapan-pagi/scenes/Audit";
import { grip, mix } from "./Items";

const hendra: Shot = {
  start: answer.endFrame - 11,
  framing: "closeUp",
  target: [-0.7, 1.36, -1.42],
  from: [0.44, 0.1, 2.22],
};
const reverse: Shot = {
  start: question.startFrame + 31,
  framing: "ots",
  target: [0.41, 1.245, 0.86],
  from: [-0.145, 0.31, -3.22],
  fov: 40,
};
const shots: [Shot, ...Shot[]] = [
  {
    start: 0,
    framing: "closeUp",
    target: [-0.54, 1.24, 0.86],
    from: [0.1, 0.12, -2.02],
  },
  {
    start: 82,
    framing: "twoShot",
    target: [-0.07, 1.21, 0.86],
    from: [0.06, 0.22, -2.92],
    fov: 46,
  },
  hendra,
  {
    start: record.startFrame - 9,
    framing: "medium",
    target: [-0.534, 1.034, 0.536],
    from: [0.44, 0.71, -1.96],
    fov: 43,
  },
  {
    start: 249,
    framing: "ots",
    target: [-0.56, 0.82, 0.27],
    from: [-0.858, 0.855, 0.594],
    fov: 44,
  },
  {
    start: 292,
    framing: "medium",
    target: [-0.525, 1.116, 0.585],
    from: [-0.64, 0.26, -1.907],
    fov: 44,
  },
  {
    start: proofStart,
    framing: "ots",
    target: [-0.5, 0.81, 0.157],
    from: [0.07, 1.22, 0.294],
    fov: 47,
  },
  {
    start: proofEnd,
    framing: "medium",
    target: [0.72, 1.26, -1.43],
    from: [-0.46, 0.14, 1.84],
    fov: 39,
  },
  reverse,
  {
    ...reverse,
    start: question.endFrame - 10,
    framing: "closeUp",
    from: [-0.107, 0.11, -2.11],
    to: [-0.084, 0.085, -1.96],
    fov: 41,
  },
  { ...hendra, start: hesitation.endFrame + 9, from: [0.25, 0.094, 2.05] },
  {
    ...reverse,
    start: hesitation.endFrame + 28,
    framing: "closeUp",
    from: [-0.084, 0.085, -1.96],
    fov: 41,
  },
];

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
function Witness({ f }: { f: number }) {
  const speech = voice(testimony, f, "Lole");
  const idle = useClayIdleMotion(11, speech.isTalking, false, true);
  const open = p(f, 204, 242),
    angle = Math.PI * open;
  const slide = p(f, 255, 289);
  const lift = p(f, 169, 196);
  const lean = beat(f, 163, 197, 242, 313);
  const forward = 0.238 * lean + 0.337 * beat(f, 238, 285, 289, 319);
  const down = beat(f, 163, 196, 239, 260) + 0.51 * beat(f, 267, 284, 302, 318);
  const glance = 1 - p(f, 30, 46);
  const attend = p(f, 431, 469);
  const at: Point = [
    0.055 + 0.055 * slide,
    0.58 + 0.224 * lift + 0.051 * beat(f, 172, 187, 190, 196),
    0.31 + 0.098 * lift + 0.257 * slide,
  ];
  const palm: Point = [
    at[0] - 0.104 + 0.099 * Math.cos(angle),
    at[1] + 0.055 + 0.099 * Math.sin(angle),
    at[2] - 0.083,
  ];
  const left = mix([-0.213, 0.56, 0.218], palm, beat(f, 178, 204, 242, 269));
  const right = mix(
    [at[0] + 0.086, at[1] + 0.03, at[2] - 0.113],
    [0.231, 0.55, 0.194],
    p(f, 289, 318),
  );
  const arm = (pt: Point, side: number) =>
    grip(pt, 0.224 * side, 0.4 + idle.breathY, forward + idle.torsoIdlePitch);
  return (
    <group position={[-0.56, 0.11, 0.86]} rotation={[0, Math.PI - 0.12, 0]}>
      <LogBook at={[at[0], at[1] - 0.11, at[2]]} angle={angle} />
      <LoleCharacter3D
        season3Quality
        pose="idle"
        sitProgress={1}
        holdingCup={false}
        expression="flat"
        mouthPreset="neutral"
        {...speech}
        leftArmOverride={arm([left[0], left[1] - 0.11, left[2]], -1)}
        rightArmOverride={arm([right[0], right[1] - 0.11, right[2]], 1)}
        torsoPitch={forward}
        headPitch={
          0.149 +
          0.16 * down -
          0.71 * forward -
          0.173 * attend +
          0.059 * beat(f, 49, 55, 58, 67)
        }
        headYaw={
          -0.42 * glance -
          0.61 * (1 - glance) * (1 - down) * (1 - attend) -
          0.93 * attend +
          0.15 * down
        }
        acting={{
          headRoll: -0.036 + 0.057 * down,
          eyeGaze: [-0.72 + 0.96 * down, -0.48 - 0.24 * down + 0.56 * attend],
          browLift: [0.019 * glance, 0.015 * beat(f, 103, 126, 142, 158)],
        }}
      />
    </group>
  );
}

export function Testimony() {
  const f = useCurrentFrame();
  const alarm = beat(f, 146, 165, 177, 204);
  const turn = p(f, 421, 458);
  const look = p(f, question.startFrame, question.startFrame + 26);
  const glanceAtHendra = beat(
    f,
    question.endFrame - 11,
    question.endFrame - 4,
    question.endFrame + 3,
    hesitation.startFrame - 4,
  );
  const inhale = beat(
    f,
    question.endFrame + 2,
    hesitation.startFrame - 5,
    hesitation.startFrame,
    hesitation.startFrame + 12,
  );
  const resolve = p(f, hesitation.startFrame - 4, hesitation.startFrame + 16);
  const browTension = beat(
    f,
    question.endFrame - 10,
    question.endFrame + 4,
    hesitation.startFrame + 2,
    hesitation.startFrame + 19,
  );
  return (
    <>
      <ShotCamera shots={shots} duration={testimony.durationInFrames - cliff} />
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
      <LaptopCall level={0} />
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
      <PakHendraCharacter3D
        season3Quality
        flatBlink
        position={[-0.73, 0, -1.42]}
        rotation={[0, 0.34, 0]}
        sweating
        expression="neutral"
        headPitch={0.05 + 0.12 * alarm - 0.097 * look}
        headYaw={-0.23 + 0.34 * look - 0.09 * alarm}
        torsoPitch={0.05 - 0.077 * alarm + 0.06 * look}
        mouthPreset="neutral"
        mouthOpen={0.265 * beat(f, 157, 166, 174, 184)}
        rightArmOverride={{
          shoulder: [-0.26 - 0.36 * alarm, 0, 0.21],
          elbowPitch: -0.42 - 0.89 * alarm,
        }}
      />
      <OfficeRollingChair3D
        position={[0.74, 0, -1.5]}
        rotation={[0, -0.21, 0]}
      />
      <BuSintaCharacter3D
        season3Quality
        flatBlink
        position={[0.74, 0.12, -1.43]}
        rotation={[0, -0.24, 0]}
        expression="serious"
        pose="reading_doc"
        {...voice(testimony, f, "Bu Sinta")}
        headPitch={
          -0.05 +
          0.344 * beat(f, 247, 314, 427, 454) +
          0.061 * beat(f, 485, 494, 500, 517)
        }
        headYaw={-0.28 + 0.4 * turn}
        leftArmOverride={{ shoulder: [-1.23, 0, -0.05], elbowPitch: -0.3 }}
        rightArmOverride={{ shoulder: [-1.22, 0, 0.04], elbowPitch: -0.31 }}
      />
      <OfficeRollingChair3D
        position={[-0.56, 0, 0.96]}
        rotation={[0, Math.PI - 0.12, 0]}
      />
      <OfficeRollingChair3D
        position={[0.42, 0, 0.96]}
        rotation={[0, Math.PI + 0.14, 0]}
      />
      <Witness f={f} />
      <RakaCharacter3D
        season3Quality
        position={[0.42, 0.11, 0.86]}
        rotation={[0, Math.PI + 0.14, 0]}
        pose="idle"
        sitProgress={1}
        expression="awkward"
        mouthPreset="neutral"
        headYaw={0.32 - 0.545 * look + 0.39 * glanceAtHendra}
        headPitch={
          0.068 +
          0.154 * beat(f, 460, 488, 509, 542) -
          0.066 * inhale -
          0.033 * resolve
        }
        gaze={[0.019 * glanceAtHendra - 0.006 * resolve, -0.006 * browTension]}
        browLift={-0.018 * browTension + 0.005 * resolve}
        headRoll={-0.035 * glanceAtHendra}
        torsoPitch={0.042 - 0.081 * inhale + 0.028 * resolve}
        {...voice(testimony, f, "Raka")}
      />
    </>
  );
}
