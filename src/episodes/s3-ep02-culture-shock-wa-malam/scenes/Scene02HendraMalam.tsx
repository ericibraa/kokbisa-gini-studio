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
import { displayFont, monoFont } from "../../../shared/lib/fonts";
import { PakHendraCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { MeetingRoomSet } from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getS3Ep02SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP02_EMPHASIS_PHRASES,
  S3_EP02_EMPHASIS_WORDS,
  S3_EP02_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep02SceneTiming("s2_hendra_malam");
const END_F = SCENE.durationInFrames;

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [0.06, 1.44, 1.46], fov: 42 }}
    >
      <CinematicCameraRig
        fromPosition={[0.06, 1.44, 1.46]}
        toPosition={[0.14, 1.38, 1.08]}
        fromTarget={[0.16, 1.24, -1.28]}
        toTarget={[0.16, 1.24, -1.28]}
        fromFov={42}
        toFov={36}
        fromRollDeg={-2.0}
        toRollDeg={-3.2}
        startFrame={0}
        endFrame={END_F}
        handheldDrift={0.008}
      />

      <ThreePointLighting3D
        mood="night_overtime"
        keyPosition={[-1.8, 3.4, 2.2]}
        rimPosition={[2.0, 2.8, -1.6]}
      />
      <ambientLight intensity={0.34} color="#cbd5e1" />
      {/* Dedicated cool fill/rim on Pak Hendra's left sleeve so arm & hand stay visibly connected */}
      <pointLight position={[1.95, 1.85, 0.85]} intensity={2.2} distance={5.2} color="#93c5fd" />

      <MeetingRoomSet
        preset="boss_office"
        season3Quality
        nightMode
        showResignationLetter={false}
      />

      <PakHendraCharacter3D
        position={[0.16, 0, -1.28]}
        rotation={[0, 0.08, 0]}
        scale={1.04}
        expression="neutral"
        pose="idle"
        holdingPhone
        sweating
        headPitch={0.08}
        isTalking={hendraTalking}
        mouthOpen={hendraMouth}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene02HendraMalam: React.FC = () => {
  const frame = useCurrentFrame();
  const alertOpacity = interpolate(frame, [6, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene02World3D />

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence from={8} durationInFrames={28}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_hook_tension_sting.wav")} volume={0.34} />
      </Sequence>

      {/* Crisp Foreshadowing #2 status badge docked cleanly on dark desk below captions (zero plaque collision!) */}
      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: alertOpacity,
          zIndex: 40,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(127, 29, 29, 0.92)",
            border: "3px solid #ef4444",
            borderRadius: 14,
            padding: "10px 20px",
            boxShadow: "0 12px 28px rgba(0, 0, 0, 0.52)",
          }}
        >
          <div style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 800, color: "#fca5a5", letterSpacing: "0.08em" }}>
            STATUS LAPORAN • Q3
          </div>
          <div style={{ fontFamily: displayFont, fontSize: 28, fontWeight: 700, color: "#ffffff", marginTop: 2 }}>
            TARGET KUARTAL: KRITIS
          </div>
        </div>
      </div>

      <Sequence from={SCENE.voDelayFrames}>
        <FloatingCaptions
          captions={SCENE.captions}
          showSpeakerLabel
          speakerColors={S3_EP02_SPEAKER_COLORS}
          emphasisWords={S3_EP02_EMPHASIS_WORDS}
          emphasisPhrases={S3_EP02_EMPHASIS_PHRASES}
          style={{ bottom: 420, left: 80, right: 140 }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
