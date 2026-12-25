import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { ClockHUD } from "../../../shared/components/Season2Overlays";
import { monoFont } from "../../../shared/lib/fonts";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { BedroomSet3D } from "../../../shared/three/sets/BedroomSet3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS3Ep03SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP03_EMPHASIS_PHRASES,
  S3_EP03_EMPHASIS_WORDS,
  S3_EP03_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep03SceneTiming("s2_lole_curhat_ijal");
const T_IJAL1 = SCENE.speakerTurns[1]?.startFrame ?? 95;
const T_LOLE2 = SCENE.speakerTurns[2]?.startFrame ?? 165;
const T_IJAL2 = SCENE.speakerTurns[3]?.startFrame ?? 420;
const T_LOLE3 = SCENE.speakerTurns[4]?.startFrame ?? 495;
const T_IJAL3 = SCENE.speakerTurns[5]?.startFrame ?? 580;
const T_LOLE4 = SCENE.speakerTurns[6]?.startFrame ?? 800;
const END_F = SCENE.durationInFrames;

const isShowingIjal = (frame: number) =>
  (frame >= T_IJAL1 - 4 && frame < T_LOLE2 - 4) ||
  (frame >= T_IJAL2 - 4 && frame < T_LOLE3 - 4) ||
  (frame >= T_IJAL3 - 4 && frame < T_LOLE4 - 4);

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Alternate cleanly between Lole (draining legacy night desk + coffee cup + phone video call) & Ijal (calm cozy bedroom!)
  const showIjal = isShowingIjal(frame);

  const shot = showIjal
    ? {
        fromPos: [-0.08, 1.34, 1.66] as [number, number, number],
        toPos: [-0.02, 1.32, 1.48] as [number, number, number],
        fromTgt: [0.0, 1.18, -0.66] as [number, number, number],
        toTgt: [0.0, 1.2, -0.66] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        s: frame >= T_IJAL3 - 4 ? T_IJAL3 - 4 : frame >= T_IJAL2 - 4 ? T_IJAL2 - 4 : T_IJAL1 - 4,
        e: frame >= T_IJAL3 - 4 ? T_LOLE4 - 5 : frame >= T_IJAL2 - 4 ? T_LOLE3 - 5 : T_LOLE2 - 5,
      }
    : {
        fromPos: [-0.5, 1.38, 2.48] as [number, number, number],
        toPos: [-0.56, 1.36, 2.26] as [number, number, number],
        fromTgt: [-0.84, 1.18, 0.14] as [number, number, number],
        toTgt: [-0.84, 1.2, 0.14] as [number, number, number],
        fromFov: 44,
        toFov: 41,
        s: frame >= T_LOLE4 - 4 ? T_LOLE4 - 4 : frame >= T_LOLE3 - 4 ? T_LOLE3 - 4 : frame >= T_LOLE2 - 4 ? T_LOLE2 - 4 : 0,
        e: frame >= T_LOLE4 - 4 ? END_F : frame >= T_LOLE3 - 4 ? T_IJAL3 - 5 : frame >= T_LOLE2 - 4 ? T_IJAL2 - 5 : T_IJAL1 - 5,
      };

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={showIjal ? 1.0 : 1.06}
      camera={{ position: shot.fromPos, fov: shot.fromFov }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        fromFov={shot.fromFov}
        toFov={shot.toFov}
        fromRollDeg={0}
        toRollDeg={0}
        startFrame={shot.s}
        endFrame={shot.e}
      />

      {showIjal ? (
        <>
          <BedroomSet3D preset="cozy_evening_dim" />
          <IjalCharacter3D
            position={[0, 0.14, -0.66]}
            rotation={[0, 0.04, 0]}
            onBed
            pose="sitting_holding_phone"
            phoneScreenLit
            phoneGlowScale={0.22}
            expression={frame >= T_IJAL3 ? "proud" : "curious"}
            isTalking={ijalTalking}
            mouthOpen={ijalMouth}
            eyeGaze={[0, -0.14]}
            season3Quality
          />
        </>
      ) : (
        <>
          <ThreePointLighting3D
            mood="night_overtime"
            keyPosition={[-2.0, 3.6, 2.8]}
            rimPosition={[2.0, 3.0, -1.6]}
          />
          <ambientLight intensity={0.36} color="#94a3b8" />
          <pointLight position={[-1.4, 2.0, 1.4]} intensity={1.6} distance={4.8} color="#fde68a" />
          <pointLight position={[-0.25, 1.25, 1.4]} intensity={1.15} distance={3.4} color="#cbd5e1" />

          <OfficeDeskSet
            officeVariant="legacy"
            mood="night_overtime"
            overtimeLevel={2}
            coffeeSleeveLabel="BELUM DI-SPONSOR"
            hideLoleNotebook
            loleChairPosition={[-0.95, 0, 0.08]}
            loleChairRotationY={0.22}
            ijalChairPosition={[0.98, 0, -0.02]}
          />

          <LoleCharacter3D
            position={[-0.95, 0.08, 0.14]}
            rotation={[0, 0.24, 0]}
            pose="sitting_coffee"
            holdingCup
            coffeeSleeveLabel="BELUM DI-SPONSOR"
            holdingPhoneRight
            phoneScreenLit
            expression={frame >= T_LOLE4 ? "relaxed" : "flat"}
            isTalking={loleTalking}
            mouthOpen={loleMouth}
            tiredEyes
            season3Quality
          />
        </>
      )}
    </StudioCanvas3D>
  );
};

export const Scene02LoleCurhatIjal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const callSec = Math.max(0, Math.floor(frame / fps));
  const callTimer = `00:${String(callSec).padStart(2, "0")}`;
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene02World3D />

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence durationInFrames={28}>
        <Audio src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_phone_ring.wav")} volume={0.38} />
      </Sequence>

      <ClockHUD timeText="22:10" subLabel="MALAM • VIDEO CALL" accentColor="#4ade80" />

      <div
        style={{
          position: "absolute",
          top: 228,
          right: 64,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: "rgba(6, 78, 59, 0.94)",
          border: "2.5px solid #4ade80",
          borderRadius: 999,
          padding: "8px 20px",
          boxShadow: "0 10px 24px rgba(0, 0, 0, 0.42)",
          zIndex: 42,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: "#4ade80",
            opacity: pulse,
            boxShadow: "0 0 10px #4ade80",
          }}
        />
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 20,
            fontWeight: 900,
            color: "#f8fafc",
            letterSpacing: "0.06em",
          }}
        >
          VIDEO CALL • {callTimer}
        </span>
      </div>

      <Sequence from={SCENE.voDelayFrames}>
        <FloatingCaptions
          captions={SCENE.captions}
          showSpeakerLabel
          speakerColors={S3_EP03_SPEAKER_COLORS}
          emphasisWords={S3_EP03_EMPHASIS_WORDS}
          emphasisPhrases={S3_EP03_EMPHASIS_PHRASES}
          style={{
            bottom: 320,
            left: 60,
            right: 60,
            filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.96))",
          }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
