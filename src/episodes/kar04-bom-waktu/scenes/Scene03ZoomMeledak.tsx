import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import {
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../../shared/three/sets/MeetingRoomSet3D";
import { TimeSkipCard, ZoomMeetingOverlay } from "../Part4Overlays";
import {
  getKar04SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR04_EMPHASIS_PHRASES,
  KAR04_EMPHASIS_WORDS,
  KAR04_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar04SceneTiming("s3_zoom_meledak");
const TIMESKIP_END = 45;
const KLIEN_END = SCENE.speakerTurns[0]?.endFrame ?? 373;
const RAKA_START = SCENE.speakerTurns[1]?.startFrame ?? 415;
const LEAVE_FRAME = KLIEN_END + 10;

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const klienAmp = getSceneMouthOpen(SCENE, "Klien", frame);
  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);

  const inReactionShot = frame >= RAKA_START - 14;
  const screenGlowIntensity = interpolate(klienAmp, [0, 1], [1.65, 2.55]);

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.02, 1.56, -1.98], fov: 46 }}
    >
      {!inReactionShot ? (
        <CinematicCameraRig
          fromPosition={[-0.02, 1.56, -1.98]}
          toPosition={[0.02, 1.52, -1.86]}
          fromTarget={[0.0, 0.96, -0.45]}
          toTarget={[0.0, 0.96, -0.45]}
          startFrame={TIMESKIP_END}
          endFrame={RAKA_START - 15}
          easing="easeOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[0.04, 1.64, 2.15]}
          toPosition={[0.0, 1.6, 1.98]}
          fromTarget={[-0.01, 1.18, -1.18]}
          toTarget={[-0.01, 1.18, -1.18]}
          startFrame={RAKA_START - 14}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="tense_dim"
        tenseMix={0.32}
        keyPosition={[2.2, 4.4, 3.2]}
        rimPosition={[-1.6, 3.2, -2.2]}
      />
      {/* Eerie cool laptop screen light reflecting on Pak Hendra & Raka */}
      <pointLight
        position={[-0.08, 1.04, -0.78]}
        intensity={screenGlowIntensity}
        distance={3.0}
        color="#60a5fa"
      />

      <MeetingRoomSet
        boardHighlight="PT NUSANTARA"
        boardVariant="normal"
        centerLaptopVariant="messy_neon"
      />

      <OfficeRollingChair3D position={[-0.5, 0, -1.18]} rotation={[0, 0.22, 0]} />
      <PakHendraCharacter3D
        position={[-0.5, 0.08, -1.18]}
        rotation={[0, 0.22, 0]}
        expression={inReactionShot ? "shocked" : "neutral"}
        pose="idle"
        sweating={frame >= KLIEN_END - 45}
        headYaw={inReactionShot ? -0.18 : 0.1}
        mouthPreset={inReactionShot ? "shock_o" : "neutral"}
      />

      <OfficeRollingChair3D position={[0.48, 0, -1.18]} rotation={[0, -0.22, 0]} />
      <RakaCharacter3D
        position={[0.48, 0.08, -1.18]}
        rotation={[0, -0.22, 0]}
        expression="polite"
        pose={inReactionShot ? "scratching_head" : "idle"}
        headYaw={inReactionShot ? 0.24 : -0.1}
        mouthPreset={rakaTalking ? "open_talk" : "neutral"}
        mouthOpen={rakaMouth}
      />
    </StudioCanvas3D>
  );
};

export const Scene03ZoomMeledak: React.FC = () => {
  const frame = useCurrentFrame();
  const klienAmp = getSceneMouthOpen(SCENE, "Klien", frame);
  const klienActive = isSpeakerTurnActive(SCENE, "Klien", frame);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene03World3D />

      <TimeSkipCard
        subLabel="DUA HARI KEMUDIAN"
        label="HARI H — PRESENTASI KLIEN"
        enterFrame={0}
        exitFrame={TIMESKIP_END}
        accentColor="#ef4444"
      />

      <ZoomMeetingOverlay
        enterFrame={TIMESKIP_END}
        leaveFrame={LEAVE_FRAME}
        exitFrame={RAKA_START + 22}
        klienAmplitude={klienAmp}
      />

      <Audio
        name="SFX Scene 3 Whoosh"
        from={0}
        src={staticFile("episodes/kar04-bom-waktu/sfx/sfx_whoosh_cut.wav")}
        volume={0.78}
      />

      <Audio
        name="VO Scene 3 Zoom Meledak"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <Audio
        name="SFX Zoom Leave"
        from={LEAVE_FRAME}
        src={staticFile("episodes/kar04-bom-waktu/sfx/sfx_zoom_leave.wav")}
        volume={0.9}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR04_SPEAKER_COLORS}
        highlightColor={klienActive ? "#ef4444" : "#facc15"}
        spokenColor="#f8fafc"
        emphasisWords={KAR04_EMPHASIS_WORDS}
        emphasisPhrases={KAR04_EMPHASIS_PHRASES}
        emphasisPhraseColor={klienActive ? "#ef4444" : "#facc15"}
      />
    </AbsoluteFill>
  );
};
