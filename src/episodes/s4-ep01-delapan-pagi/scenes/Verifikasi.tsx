import { Easing, interpolate, useCurrentFrame } from "remotion";
import { cliffFrames, voice, type Scene } from "../../../data/s4_ep1";
import {
  BuSintaCharacter3D,
  LoleCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import { RoundedBoxMesh } from "../../../shared/three/StudioBase3D";
import { OfficeRollingChair3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  ShotCamera,
  type Shot,
} from "../../../shared/three/universe/ShotCamera";
import { beat } from "../../../shared/three/universe/acting";
import { progress, walkToStop } from "../../../shared/three/universe/blocking";
import { Evidence, LaptopCall } from "./Audit";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const VERIFIKASI_TIMESKIP_FRAMES = 30;

function eyelids(frame: number, ...starts: number[]) {
  return (
    1 -
    0.96 *
      Math.max(
        ...starts.map((start) => beat(frame, start, start + 2, start + 3, start + 7)),
      )
  );
}

export function Verifikasi({ scene }: { scene: Scene }) {
  const f = useCurrentFrame();
  const end = scene.durationInFrames;
  const cutFrame = end - cliffFrames;

  const [sintaTurn, auditTurn] = scene.speakerTurns;
  const sintaVoice = voice(scene, f, "Bu Sinta");
  const auditLevel = voice(scene, f, "Audit Pusat").mouthOpen;

  // Distance-synced walk along the clear corridor between table (z=+0.34) and chairs (z=+0.96),
  // then turn & sit cleanly onto the witness chairs without clipping chair backrests.
  const loleWalk = walkToStop(f, {
    from: [1.35, 0.56],
    to: [-0.56, 0.56],
    start: 30,
    stop: 80,
    minimumSteps: 6,
  });
  const loleSitP = progress(f, 80, 98);
  const loleTurnP = progress(f, 72, 86);
  const loleWalking = f >= 30 && f < 80;
  const loleX = loleWalk.position[0];
  const loleY =
    loleWalk.position[1] * (1 - loleSitP) + 0.11 * loleSitP;
  const loleZ = loleWalk.position[2] + (0.86 - loleWalk.position[2]) * loleSitP;
  const loleRotY =
    loleWalk.yaw + (Math.PI - 0.12 - loleWalk.yaw) * loleTurnP;

  const rakaWalk = walkToStop(f, {
    from: [1.75, 0.56],
    to: [0.42, 0.56],
    start: 34,
    stop: 86,
    minimumSteps: 5,
  });
  const rakaSitP = progress(f, 86, 104);
  const rakaTurnP = progress(f, 78, 92);
  const rakaWalking = f >= 34 && f < 86;
  const rakaX = rakaWalk.position[0];
  const rakaY =
    rakaWalk.position[1] * (1 - rakaSitP) + 0.11 * rakaSitP;
  const rakaZ = rakaWalk.position[2] + (0.86 - rakaWalk.position[2]) * rakaSitP;
  const rakaRotY =
    rakaWalk.yaw + (Math.PI + 0.14 - rakaWalk.yaw) * rakaTurnP;

  // Beat markers after Audit Pusat finishes the verification question
  const hendraBeatStart = Math.min(cutFrame - 66, auditTurn.endFrame + 4);
  const loleBeatStart = hendraBeatStart + 28;

  // Phase 4 acting for Lole: eyes lead sideways to Raka, then head & torso follow,
  // blink on return, then lift brows & chest as she inhales right before hard cut.
  const loleGlanceEyes = beat(
    f,
    loleBeatStart,
    loleBeatStart + 5,
    loleBeatStart + 15,
    loleBeatStart + 23,
  );
  const loleGlanceHead = beat(
    f,
    loleBeatStart + 4,
    loleBeatStart + 13,
    loleBeatStart + 17,
    loleBeatStart + 27,
  );
  const loleInhale = interpolate(
    f,
    [loleBeatStart + 26, cutFrame - 1],
    [0, 1],
    {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    },
  );
  const rakaAckPitch =
    interpolate(
      f,
      [loleBeatStart + 10, loleBeatStart + 16, loleBeatStart + 22],
      [0, 0.09, 0.02],
      clamp,
    );

  // Hendra watches them sit tensely, then freezes stiff during his close-up
  const hendraTrackYaw = interpolate(
    f,
    [30, 88, auditTurn.startFrame],
    [-0.22, 0.12, 0.24],
    clamp,
  );

  const shots: [Shot, ...Shot[]] = [
    // 1) Wide-medium audit room as Lole & Raka walk in cleanly and sit down
    {
      start: VERIFIKASI_TIMESKIP_FRAMES,
      framing: "ots",
      target: [0.12, 1.18, -0.25],
      from: [-1.58, 0.72, 3.85],
      to: [-1.36, 0.64, 3.55],
      fov: 46,
    },
    // 2) Medium close-up on Bu Sinta speaking (framed cleanly above the table, no wall/head occlusion)
    {
      start: Math.max(VERIFIKASI_TIMESKIP_FRAMES + 68, sintaTurn.endFrame - 46),
      framing: "medium",
      target: [0.72, 1.26, -1.43],
      from: [-0.46, 0.14, 1.84],
      to: [-0.38, 0.12, 1.68],
      fov: 39,
    },
    // 3) Seated two-shot of Lole & Raka listening to Audit Pusat's pointed question
    {
      start: auditTurn.startFrame - 6,
      framing: "twoShot",
      target: [-0.07, 1.21, 0.86],
      from: [0.1, 0.26, -3.14],
      to: [0.06, 0.22, -2.92],
      fov: 46,
    },
    // 4) Close-up Pak Hendra tense & sweating
    {
      start: hendraBeatStart,
      framing: "closeUp",
      target: [-0.7, 1.36, -1.42],
      from: [0.44, 0.1, 2.22],
      to: [0.38, 0.08, 2.02],
      drift: 0.001,
    },
    // 5) Close-up Lole glancing at Raka (eyes -> head -> inhale) right before hard cut
    {
      start: loleBeatStart,
      framing: "closeUp",
      target: [-0.54, 1.24, 0.86],
      from: [0.16, 0.14, -2.24],
      to: [0.1, 0.12, -2.02],
      drift: 0.001,
    },
  ];

  return (
    <>
      <ShotCamera shots={shots} duration={cutFrame} />
      <LaptopCall level={auditLevel} />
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

      {/* Panel side (far side of table, z=-1.42) */}
      <PakHendraCharacter3D
        season3Quality
        flatBlink
        mouthPreset="neutral"
        position={[-0.73, 0, -1.42]}
        rotation={[0, 0.34, 0]}
        sweating
        expression="neutral"
        headPitch={0.05}
        headYaw={hendraTrackYaw}
        torsoPitch={0.05}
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
        {...sintaVoice}
        headPitch={-0.05}
        headYaw={-0.22}
        leftArmOverride={{ shoulder: [-1.23, 0, -0.05], elbowPitch: -0.3 }}
        rightArmOverride={{ shoulder: [-1.22, 0, 0.04], elbowPitch: -0.31 }}
      />

      {/* Witness chairs (front side of table, z=+0.96 facing -z so corridor at z=+0.56 is clear) */}
      <OfficeRollingChair3D
        position={[-0.56, 0, 0.96]}
        rotation={[0, Math.PI - 0.12, 0]}
      />
      <OfficeRollingChair3D
        position={[0.42, 0, 0.96]}
        rotation={[0, Math.PI + 0.14, 0]}
      />

      {/* Lole walking in with distance-synced blocking, sitting cleanly, then Phase 4 acting */}
      <LoleCharacter3D
        season3Quality
        holdingCup={false}
        position={[loleX, loleY, loleZ]}
        rotation={[0, loleRotY, 0]}
        pose={loleWalking ? "walking" : "idle"}
        sitProgress={loleSitP}
        walkPhaseOverride={loleWalking ? loleWalk.walkPhaseOverride : 0}
        walkVelocityOverride={loleWalking ? loleWalk.walkVelocityOverride : 0}
        expression="flat"
        headYaw={-0.42 * loleGlanceHead}
        headPitch={-0.05 * loleInhale}
        torsoPitch={-0.06 * loleInhale}
        mouthPreset={loleInhale > 0.25 ? "open_talk" : "neutral"}
        mouthOpen={0.34 * loleInhale}
        acting={{
          torsoYaw: -0.14 * loleGlanceHead,
          torsoRoll: 0.03 * loleGlanceHead - 0.025 * loleInhale,
          headRoll: 0.055 * loleGlanceHead - 0.03 * loleInhale,
          eyeOpen: eyelids(f, 185, 255, loleBeatStart + 20),
          eyeGaze: [-0.88 * loleGlanceEyes, 0.08 * loleInhale],
          browLift: [0.026 * loleInhale, 0.018 * loleInhale],
        }}
      />

      {/* Raka walking in half a step behind Lole, sitting tensely beside her */}
      <RakaCharacter3D
        season3Quality
        headset={false}
        position={[rakaX, rakaY, rakaZ]}
        rotation={[0, rakaRotY, 0]}
        pose={rakaWalking ? "walking" : "idle"}
        sitProgress={rakaSitP}
        walkPhaseOverride={rakaWalking ? rakaWalk.walkPhaseOverride : 0}
        walkVelocityOverride={rakaWalking ? rakaWalk.walkVelocityOverride : 0}
        expression="awkward"
        mouthPreset="neutral"
        headYaw={f >= loleBeatStart ? 0.32 : -0.08}
        headPitch={rakaAckPitch}
      />
    </>
  );
}
