import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { CinematicCameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { PakHendraCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { Part2ClockHud, WaNotificationPopup } from "../Part2Overlays";
import {
  getKar02SceneTiming,
  getPhraseStartFrame,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR02_EMPHASIS_PHRASES,
  KAR02_EMPHASIS_WORDS,
  KAR02_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar02SceneTiming("s3_hendra");
const KABAR_BAIK_FRAME = getPhraseStartFrame(SCENE, "kabar") ?? 300;
const HENDRA_END_FRAME = SCENE.speakerTurns[0]?.endFrame ?? 371;

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);

  // Ijal glances down/right at lit phone briefly during WA notif, then turns toward Pak Hendra
  const phoneGlanceYaw = interpolate(frame, [10, 22, 54, 68], [0, -0.4, -0.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneGlancePitch = interpolate(frame, [10, 22, 54, 68], [0, 0.12, 0.12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ijalRotY = interpolate(frame, [66, 94], [2.24, -0.35], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pak Hendra enters softly from left office aisle to stand comfortably beside Ijal
  const walkProgress = interpolate(frame, [30, 82], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hendraX = interpolate(walkProgress, [0, 1], [-1.15, -0.04]);
  const hendraZ = interpolate(walkProgress, [0, 1], [0.58, 0.22]);
  const hendraRotY = interpolate(walkProgress, [0, 1], [1.15, 0.64]);

  const phoneLit = frame >= 6 && frame <= 115;
  const eyesSparkle = frame >= KABAR_BAIK_FRAME;

  const isCam1 = frame < 72;
  const isCam2 = frame >= 72 && frame < 370;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [2.30, 1.46, 0.30], fov: 46 }}
    >
      {isCam1 && (
        <CinematicCameraRig
          fromPosition={[2.30, 1.46, 0.30]}
          toPosition={[2.18, 1.44, 0.26]}
          fromTarget={[0.76, 1.15, 0.10]}
          toTarget={[0.75, 1.16, 0.12]}
          startFrame={0}
          endFrame={71}
          easing="easeInOut"
        />
      )}
      {isCam2 && (
        <CinematicCameraRig
          fromPosition={[0.34, 1.52, 3.88]}
          toPosition={[0.36, 1.50, 3.58]}
          fromTarget={[0.34, 1.14, 0.14]}
          toTarget={[0.36, 1.15, 0.14]}
          startFrame={72}
          endFrame={369}
          easing="easeOut"
        />
      )}
      {!isCam1 && !isCam2 && (
        <CinematicCameraRig
          fromPosition={[0.36, 1.50, 3.58]}
          toPosition={[0.44, 1.42, 2.48]}
          fromTarget={[0.36, 1.15, 0.14]}
          toTarget={[0.64, 1.18, 0.12]}
          startFrame={370}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="night_overtime"
        keyPosition={[2.0, 4.2, 3.0]}
        rimPosition={[-1.4, 3.2, -1.8]}
      />

      {/* Warm amber desk-lamp corridor bounce so expressions stay dramatic yet clear at night */}
      <pointLight
        position={[0.42, 1.72, 1.85]}
        intensity={2.2}
        color="#fed7aa"
        decay={1}
        distance={5.2}
      />

      <OfficeDeskSet
        mood="night_overtime"
        overtimeLevel={2}
        phoneLit={phoneLit}
        loleChairPosition={[-0.95, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={ijalRotY}
      />

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, ijalRotY, 0]}
        expression={eyesSparkle ? "proud" : "curious"}
        pose={frame < 68 ? "sitting_typing" : "sitting_idle"}
        mouthPreset={eyesSparkle ? "smile" : "neutral"}
        tiredEyes={!eyesSparkle}
        headYaw={phoneGlanceYaw}
        headPitch={phoneGlancePitch}
        showLanyard
      />

      <PakHendraCharacter3D
        position={[hendraX, 0, hendraZ]}
        rotation={[0, hendraRotY, 0]}
        expression="warm_smile"
        pose={
          frame < 82
            ? "walking"
            : frame < HENDRA_END_FRAME - 20
              ? "pat_shoulder"
              : "persuasive"
        }
        mouthPreset={hendraTalking ? "open_talk" : "smile"}
        mouthOpen={hendraMouth}
      />
    </StudioCanvas3D>
  );
};

export const Scene03Hendra: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0f1e" }}>
      <Scene03World3D />
      <Part2ClockHud mainText="22:14" subLabel="LEMBUR MALAM" accentColor="#f59e0b" />

      <WaNotificationPopup
        enterFrame={8}
        exitFrame={106}
        sender="Lole"
        message="Balik woii, udah jam 10 malem"
        timeStr="22:14"
      />

      <Audio
        name="SFX WA Notif Lole"
        from={8}
        src={staticFile("episodes/kar02-lembur-janji/sfx/sfx-notif-ting.wav")}
        volume={0.58}
      />

      <Audio
        name="VO Scene 3 Pak Hendra"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR02_SPEAKER_COLORS}
        highlightColor="#a78bfa"
        spokenColor="#cbd5e1"
        emphasisWords={KAR02_EMPHASIS_WORDS}
        emphasisPhrases={KAR02_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
