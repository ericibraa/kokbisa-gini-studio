import { useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";
import { interpolate, useCurrentFrame } from "remotion";
import { cue, voice, type Scene } from "../../../data/s4_ep1";
import {
  BuSintaCharacter3D,
  DirekturBackCharacter3D,
  PakHendraCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import { RoundedBoxMesh } from "../../../shared/three/StudioBase3D";
import { OfficeRollingChair3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  ShotCamera,
  type Shot,
} from "../../../shared/three/universe/ShotCamera";

const ramp = (frame: number, start: number, length: number) =>
  interpolate(frame, [start, start + length], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export function LaptopCall({ level }: { level: number }) {
  const map = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 480;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#0b182b";
    ctx.fillRect(0, 0, 768, 480);
    ctx.fillStyle = "#a5f3fc";
    ctx.textAlign = "center";
    ctx.font = "bold 48px sans-serif";
    ctx.fillText("DIREKSI PUSAT • AUDIT", 384, 150);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    return texture;
  }, []);
  // Match the second laptop lid in MeetingRoomSet.
  return (
    <group position={[0.78, 0.792, -0.15]} rotation={[0, -0.25, 0]}>
      <group position={[0, 0, -0.165]} rotation={[-0.28, 0, 0]}>
        <mesh position={[0, 0.16, 0.014]}>
          <planeGeometry args={[0.432, 0.272]} />
          <meshBasicMaterial map={map} toneMapped={false} />
        </mesh>
        {[0.24, 0.56, 0.88, 0.4, 1, 0.64, 0.33].map((gain, i) => (
          <mesh key={i} position={[(i - 3) * 0.024, 0.126, 0.016]}>
            <boxGeometry args={[0.012, 0.012 + level * 0.074 * gain, 0.002]} />
            <meshBasicMaterial color="#2dd4bf" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export function Evidence({ open }: { open: number }) {
  return (
    <group position={[0.74, 0.788, -0.844]}>
      <RoundedBoxMesh
        args={[0.36, 0.01, 0.32]}
        radius={0.004}
        color="#ad1734"
      />
      <RoundedBoxMesh
        args={[0.336, 0.012, 0.3]}
        position={[0, 0.012, 0]}
        radius={0.003}
        color="#fff5df"
      />
      <group position={[-0.18, 0.023, 0]} rotation={[0, 0, open * 2.8]}>
        <RoundedBoxMesh
          args={[0.36, 0.008, 0.32]}
          position={[0.18, 0, 0]}
          radius={0.003}
          color="#c7213c"
        />
        <RoundedBoxMesh
          args={[0.16, 0.002, 0.05]}
          position={[0.18, 0.005, 0.08]}
          radius={0.001}
          color="#ffe5b1"
        />
      </group>
    </group>
  );
}

const hendra = (start: number, tight = false): Shot => ({
  start,
  framing: "closeUp",
  target: [-0.66, 1.37, -1.42],
  from: [0.46, 0.11, tight ? 1.74 : 2.38],
  to: [0.39, 0.08, tight ? 1.52 : 2.09],
  drift: 0.001,
});
const sinta = (start: number): Shot => ({
  start,
  framing: "medium",
  target: [0.67, 1.24, -1.43],
  from: [-0.48, 0.14, 2.43],
  to: [-0.4, 0.12, 2.15],
});
const panel = (start: number): Shot => ({
  start,
  framing: "ots",
  target: [0, 1.21, -1.36],
  from: [-1.05, 0.38, 5.1],
  to: [-0.95, 0.35, 4.95],
  fov: 43,
});
const speaker = (start: number): Shot => ({
  start,
  framing: "closeUp",
  target: [0.79, 0.92, -0.35],
  from: [-0.33, 0.48, 1.36],
  to: [-0.3, 0.42, 1.23],
});

export function Audit({ scene }: { scene: Scene }) {
  const f = useCurrentFrame(),
    end = scene.durationInFrames,
    final = scene.id === "s3_saksi";
  const [first, reply, record, blame, challenge] = scene.speakerTurns;
  const open = final ? 1 : ramp(f, record.startFrame - 6, 26);
  const reveal = final ? cue(scene, "lole") : end;
  const look = final
    ? ramp(f, reveal - 8, 9)
    : ramp(f, challenge.endFrame - 9, 10);
  const defense = final
    ? 0
    : ramp(f, blame.startFrame - 7, 9) - ramp(f, blame.endFrame, 12);
  const h = voice(scene, f, "Pak Hendra"),
    s = voice(scene, f, "Bu Sinta");
  const shots: [Shot, ...Shot[]] = final
    ? [
        speaker(0),
        panel(cue(scene, "dengar") - 6),
        sinta(reply.startFrame - 9),
        hendra(reveal - 3, true),
      ]
    : [
        hendra(first.endFrame - 3),
        panel(cue(scene, "masalah") - 5),
        {
          start: record.startFrame - 10,
          framing: "closeUp",
          target: [0.65, 0.84, -0.85],
          from: [-0.21, 1.3, 0.55],
          to: [-0.16, 1.21, 0.51],
        },
        sinta(cue(scene, "bulan")),
        hendra(cue(scene, "nusantara")),
        sinta(cue(scene, "proposal")),
        hendra(blame.startFrame - 6),
        sinta(cue(scene, "raka")),
        speaker(challenge.startFrame - 4),
        hendra(cue(scene, "kenapa"), true),
        panel(challenge.endFrame + 15),
      ];
  const wide = shots.filter((a) => a.start <= f).pop()?.framing === "ots";
  return (
    <>
      <ShotCamera shots={shots} duration={end} />
      <LaptopCall level={voice(scene, f, "Audit Pusat").mouthOpen} />
      <Evidence open={open} />
      {wide && (
        <DirekturBackCharacter3D
          position={[1.38, 0.015, 0.7]}
          rotation={[0, Math.PI, 0]}
          season3Quality
        />
      )}
      <PakHendraCharacter3D
        season3Quality
        flatBlink
        mouthPreset="neutral"
        position={[-0.73, 0, -1.42]}
        rotation={[0, 0.34, 0]}
        {...h}
        sweating={final || f >= record.startFrame}
        expression={
          look > 0.5
            ? "neutral"
            : !final && f >= reply.startFrame - 4 && f < reply.endFrame
              ? "persuasive"
              : "neutral"
        }
        headPitch={0.12 - 0.09 * defense - 0.11 * look}
        headYaw={
          final ? 0.04 + 0.48 * look : 0.12 + 0.37 * defense - 0.1 * look
        }
        torsoPitch={0.04 + 0.075 * defense - 0.09 * look}
        rightArmOverride={{
          shoulder: [-0.14 - 0.86 * defense, -0.15, 0.12],
          elbowPitch: -0.32 - 0.7 * defense,
          handOpen: defense,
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
        {...s}
        headPitch={
          final
            ? -0.07
            : 0.36 * (1 - ramp(f, record.startFrame + 36, 18)) - 0.06
        }
        headYaw={final ? -0.54 : -0.52 * ramp(f, record.startFrame + 30, 20)}
        leftArmOverride={{
          shoulder: [-1.23, 0, -0.05],
          elbowPitch: -0.3,
          elbowRoll: -0.32 * Math.sin(open * Math.PI),
        }}
        rightArmOverride={{ shoulder: [-1.22, 0, 0.04], elbowPitch: -0.31 }}
      />
    </>
  );
}
