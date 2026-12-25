import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { S3HookHeadline } from "../../../shared/components/Season3Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  MasDimasCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { MeetingRoomSet, OfficeRollingChair3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getS3Ep01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP01_EMPHASIS_PHRASES,
  S3_EP01_EMPHASIS_WORDS,
  S3_EP01_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep01SceneTiming("s1_ketemu_mantan_bos");
const T_DIMAS = SCENE.speakerTurns[1]?.startFrame ?? 48;
const T_HENDRA1 = SCENE.speakerTurns[2]?.startFrame ?? 170;
const T_IJAL = SCENE.speakerTurns[3]?.startFrame ?? 330;
const T_HENDRA2 = SCENE.speakerTurns[4]?.startFrame ?? 470;
const END_F = SCENE.durationInFrames;

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const dimasMouth = getSceneMouthOpen(SCENE, "Mas Dimas", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);

  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);
  const dimasTalking = isSpeakerTurnActive(SCENE, "Mas Dimas", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Continuity pickup from S2 Ep 5 Post-Credit: doorway -> vendor standing side well clear of table right edge (x=1.375)
  // Hendra stands at [1.78, -0.62] (+10cm arm clearance from table!); Raka stands back-right [2.58, -0.22] so zero overlap.
  const isAtTable = frame >= T_HENDRA1 - 12;
  const hendraPos: [number, number, number] = isAtTable ? [1.78, 0, -0.62] : [1.28, 0, -1.68];
  const hendraRotY = isAtTable ? -0.56 : -0.35;
  const rakaPos: [number, number, number] = isAtTable ? [2.58, 0, -0.22] : [2.06, 0, -1.52];
  const rakaRotY = isAtTable ? -0.62 : -0.4;
  const doorOpenAngle = interpolate(frame, [0, Math.max(20, T_DIMAS + 60)], [1.72, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tight 9:16 S3 camera grammar (single CU W≈0.78–1.05m, 2-shot W≈1.45–1.60m, face off-angle <17°):
  // 1. Tight crash zoom onto shocked Raka's front 3/4 face ("Ja... Jall?")
  // 2. Tight 2-shot Mas Dimas & Ijal welcoming across table (no tiny far-away wide shot)
  // 3. Punchy MCU on Pak Hendra's face with subtle 2.2° Dutch tension
  // 4. Low-angle level MCU on calm Ijal (roll=0°)
  // 5. Tight Vendor 2-shot angled toward both faces
  const shot = (() => {
    if (frame < T_DIMAS - 4) {
      return {
        fromPos: [1.18, 1.4, 0.85] as [number, number, number],
        toPos: [1.36, 1.38, 0.36] as [number, number, number],
        fromTgt: [2.06, 1.2, -1.52] as [number, number, number],
        toTgt: [2.06, 1.22, -1.52] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        fromRoll: 0,
        toRoll: 2.2,
        s: 0,
        e: Math.max(1, T_DIMAS - 5),
        drift: 0,
      };
    }
    if (frame < T_HENDRA1 - 4) {
      return {
        fromPos: [0.02, 1.44, 1.82] as [number, number, number],
        toPos: [-0.02, 1.42, 1.66] as [number, number, number],
        fromTgt: [-0.42, 1.12, -1.24] as [number, number, number],
        toTgt: [-0.42, 1.14, -1.24] as [number, number, number],
        fromFov: 50,
        toFov: 50,
        fromRoll: 0,
        toRoll: 0,
        s: T_DIMAS - 4,
        e: Math.max(T_DIMAS, T_HENDRA1 - 5),
        drift: 0,
      };
    }
    if (frame < T_IJAL - 4) {
      return {
        fromPos: [1.06, 1.42, 1.62] as [number, number, number],
        toPos: [1.18, 1.4, 1.34] as [number, number, number],
        fromTgt: [1.78, 1.22, -0.62] as [number, number, number],
        toTgt: [1.78, 1.26, -0.62] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        fromRoll: 2.2,
        toRoll: 2.2,
        s: T_HENDRA1 - 4,
        e: Math.max(T_HENDRA1, T_IJAL - 5),
        drift: 0.008,
      };
    }
    if (frame < T_HENDRA2 - 4) {
      // Calm low-angle level MCU on composed Ijal's face
      return {
        fromPos: [0.88, 1.26, 1.04] as [number, number, number],
        toPos: [0.74, 1.28, 0.72] as [number, number, number],
        fromTgt: [0.02, 1.16, -1.24] as [number, number, number],
        toTgt: [0.02, 1.18, -1.24] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        fromRoll: 0,
        toRoll: 0,
        s: T_IJAL - 4,
        e: Math.max(T_IJAL, T_HENDRA2 - 5),
        drift: 0,
      };
    }
    // Tight angled vendor 2-shot: Pak Hendra & Raka clearly readable side-by-side with full arms clear of table
    return {
      fromPos: [0.58, 1.44, 2.75] as [number, number, number],
      toPos: [0.74, 1.42, 2.52] as [number, number, number],
      fromTgt: [2.16, 1.16, -0.44] as [number, number, number],
      toTgt: [2.16, 1.18, -0.44] as [number, number, number],
      fromFov: 48,
      toFov: 47,
      fromRoll: 0,
      toRoll: 1.8,
      s: T_HENDRA2 - 4,
      e: END_F,
      drift: 0.006,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: shot.fromPos, fov: shot.fromFov }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        fromFov={shot.fromFov}
        toFov={shot.toFov}
        fromRollDeg={shot.fromRoll}
        toRollDeg={shot.toRoll}
        startFrame={shot.s}
        endFrame={shot.e}
        handheldDrift={shot.drift}
      />

      <ThreePointLighting3D
        mood="morning_bright"
        keyPosition={[-2.4, 4.4, 3.6]}
        rimPosition={[2.2, 3.4, -1.8]}
      />
      <ambientLight intensity={0.26} color="#fff7eb" />

      <MeetingRoomSet
        preset="modern_bright"
        season3Quality
        showResignationLetter={false}
        doorOpenAngle={doorOpenAngle}
      />

      {/* Sage-teal chairs for PT Nusantara side (aligned cleanly with S2 Ep 5 Post-Credit) */}
      <OfficeRollingChair3D position={[-0.86, 0, -1.32]} rotation={[0, 0.24, 0]} seatColor="#334155" backColor="#5c7d78" />
      <OfficeRollingChair3D position={[0.02, 0, -1.32]} rotation={[0, 0.12, 0]} seatColor="#334155" backColor="#5c7d78" />

      <MasDimasCharacter3D
        position={[-0.86, 0.08, -1.24]}
        rotation={[0, 0.42, 0]}
        expression={dimasTalking ? "warm" : "professional"}
        pose={dimasTalking ? "talking" : "sitting_idle"}
        isTalking={dimasTalking}
        mouthOpen={dimasMouth}
        season3Quality
      />
      <IjalCharacter3D
        position={[0.02, 0.08, -1.24]}
        rotation={[0, 0.14, 0]}
        expression={frame < T_DIMAS ? "shocked" : ijalTalking ? "neutral" : "curious"}
        pose="sitting_idle"
        isTalking={ijalTalking}
        mouthOpen={ijalMouth}
        headYaw={frame < T_DIMAS ? 0.28 : 0.22}
        showLanyard
        season3Quality
      />
      <PakHendraCharacter3D
        position={hendraPos}
        rotation={[0, hendraRotY, 0]}
        scale={1.04}
        expression={frame < T_DIMAS ? "shocked" : hendraTalking ? "persuasive" : "warm_smile"}
        pose={frame >= T_HENDRA2 ? "pointing" : hendraTalking ? "persuasive" : "idle"}
        isTalking={hendraTalking}
        mouthOpen={hendraMouth}
        mouthPreset={frame < T_DIMAS && !hendraTalking ? "shock_o" : undefined}
        season3Quality
      />
      <RakaCharacter3D
        position={rakaPos}
        rotation={[0, rakaRotY, 0]}
        scale={0.98}
        expression={frame < T_DIMAS ? "shocked" : "awkward"}
        pose={rakaTalking ? "talking" : "idle"}
        isTalking={rakaTalking}
        mouthOpen={rakaMouth}
        mouthPreset={frame < T_DIMAS && !rakaTalking ? "shock_o" : undefined}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene01KetemuMantanBos: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene01World3D />

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence durationInFrames={36}>
        <Audio src={staticFile("episodes/s3-ep01-salah-meja-pak/sfx/sfx_hook_tension_sting.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={Math.max(1, T_HENDRA2 + 40)} durationInFrames={24}>
        <Audio src={staticFile("episodes/s3-ep01-salah-meja-pak/sfx/sfx_mouse_click.wav")} volume={0.44} />
      </Sequence>

      <S3HookHeadline
        text="MANTAN BOS DATANG SEBAGAI VENDOR?"
        subtext="SALAH MEJA, PAK"
        enterFrame={0}
        exitFrame={Math.max(40, T_DIMAS - 5)}
        top={168}
      />

      <Sequence from={SCENE.voDelayFrames}>
        <FloatingCaptions
          captions={SCENE.captions}
          showSpeakerLabel
          speakerColors={S3_EP01_SPEAKER_COLORS}
          emphasisWords={S3_EP01_EMPHASIS_WORDS}
          emphasisPhrases={S3_EP01_EMPHASIS_PHRASES}
          style={{ bottom: 420, left: 80, right: 140 }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
