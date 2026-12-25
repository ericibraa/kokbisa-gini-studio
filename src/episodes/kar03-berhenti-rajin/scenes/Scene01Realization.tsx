import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { CinematicCameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { HookBannerOverlay, PartBadgeHud, PhoneChatOverlay } from "../Part3Overlays";
import {
  getKar03SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR03_EMPHASIS_PHRASES,
  KAR03_EMPHASIS_WORDS,
  KAR03_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar03SceneTiming("s1_realization");
const HOOK_END_FRAME = 105; // 00:00..00:03.5 Hook ("SAAT ANAK RAJIN BERHENTI RAJIN")
const RAKA_START = SCENE.speakerTurns[0]?.startFrame ?? 128;
const IJAL_START = SCENE.speakerTurns[1]?.startFrame ?? 200;
const NARATOR_START = SCENE.speakerTurns[2]?.startFrame ?? 265;
const LAPTOP_CLOSE_FRAME = Math.max(HOOK_END_FRAME + 20, IJAL_START - 6);

const OM_HENDRA_CONTINUITY_MSGS = [
  {
    id: "b1",
    text: "“Aman hari pertama, Ka? Santai aja, teknis lempar ke Ijal semua.”",
    timeStr: "09:18",
    accent: "incoming" as const,
  },
  {
    id: "b2",
    text: "“Dia gak bakal naik kok. Rugi kita kalau anak paling rajinnya pindah posisi.”",
    timeStr: "09:19",
    accent: "alert" as const,
  },
];

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const inHook = frame < HOOK_END_FRAME;
  const inLaptopHold = frame >= HOOK_END_FRAME && frame < RAKA_START + 25;
  const inClosingTwoShot = frame >= RAKA_START + 25 && frame < NARATOR_START;

  // Raka walks smoothly back to Ijal's desk at end of continuity beat
  const rakaWalk = interpolate(frame, [HOOK_END_FRAME + 6, RAKA_START + 12], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rakaX = interpolate(rakaWalk, [0, 1], [-1.35, -0.14]);
  const rakaZ = interpolate(rakaWalk, [0, 1], [0.35, 0.2]);
  const rakaRotY = interpolate(rakaWalk, [0, 0.85, 1], [1.2, 0.68, 0.62]);

  // Smooth calm closing of Raka's laptop lid when Ijal answers
  const lidClose = interpolate(frame, [LAPTOP_CLOSE_FRAME, LAPTOP_CLOSE_FRAME + 20], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ijalRotY = interpolate(frame, [HOOK_END_FRAME, RAKA_START + 10], [-0.28, -0.46], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.26, 1.44, 1.98], fov: 46 }}
    >
      {inHook && (
        <CinematicCameraRig
          fromPosition={[0.26, 1.44, 2.02]}
          toPosition={[0.3, 1.42, 1.92]}
          fromTarget={[0.72, 1.32, 0.12]}
          toTarget={[0.72, 1.32, 0.12]}
          startFrame={0}
          endFrame={HOOK_END_FRAME - 1}
          easing="easeOut"
        />
      )}
      {inLaptopHold && (
        <CinematicCameraRig
          fromPosition={[0.34, 1.2, 0.54]}
          toPosition={[0.42, 1.18, 0.44]}
          fromTarget={[0.39, 0.68, -0.36]}
          toTarget={[0.39, 0.64, -0.36]}
          startFrame={HOOK_END_FRAME}
          endFrame={RAKA_START + 24}
          easing="easeOut"
        />
      )}
      {inClosingTwoShot && (
        <CinematicCameraRig
          fromPosition={[0.34, 1.48, 3.68]}
          toPosition={[0.32, 1.46, 3.38]}
          fromTarget={[0.3, 1.14, 0.14]}
          toTarget={[0.3, 1.14, 0.14]}
          startFrame={RAKA_START + 25}
          endFrame={NARATOR_START - 1}
          easing="easeOut"
        />
      )}
      {!inHook && !inLaptopHold && !inClosingTwoShot && (
        <CinematicCameraRig
          fromPosition={[0.24, 1.36, 1.98]}
          toPosition={[0.3, 1.35, 1.82]}
          fromTarget={[0.72, 1.18, 0.12]}
          toTarget={[0.72, 1.18, 0.12]}
          startFrame={NARATOR_START}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="office_day"
        tenseMix={inHook ? 0.35 : 0.18}
        keyPosition={[2.4, 4.6, 3.6]}
        rimPosition={[-1.4, 3.4, -2.0]}
      />
      <directionalLight position={[1.0, 3.2, 3.4]} intensity={0.65} color="#e0f2fe" />

      <OfficeDeskSet
        mood="office_day"
        overtimeLevel={0}
        showRakaLaptop
        rakaLaptopClose={lidClose}
        tenseMix={inHook ? 0.35 : 0.18}
        loleChairPosition={[-1.25, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={ijalRotY}
      />

      {frame >= HOOK_END_FRAME + 4 && (
        <RakaCharacter3D
          position={[rakaX, 0, rakaZ]}
          rotation={[0, rakaRotY, 0]}
          expression={frame >= IJAL_START + 20 ? "neutral" : "polite"}
          pose={frame < RAKA_START + 12 ? "walking" : frame < IJAL_START ? "leaning_desk" : "idle"}
          mouthPreset={rakaTalking ? "open_talk" : "neutral"}
          mouthOpen={rakaMouth}
        />
      )}

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, ijalRotY, 0]}
        expression="proud"
        pose="sitting_idle"
        mouthPreset={ijalTalking ? "open_talk" : inHook ? "smile" : "neutral"}
        mouthOpen={ijalMouth}
        headPitch={inHook ? 0.02 : 0}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene01Realization: React.FC = () => {
  const frame = useCurrentFrame();
  const badgeOpacity = interpolate(frame, [0, 6, 110, 140], [1, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene01World3D />

      <PartBadgeHud label="PART 3" opacity={badgeOpacity} />
      <HookBannerOverlay text="SAAT ANAK RAJIN BERHENTI RAJIN" endFrame={HOOK_END_FRAME} />

      <PhoneChatOverlay
        contactName="Om Hendra"
        contactInitials="OH"
        statusText="Online • Desktop Chat"
        avatarBg="#1d4ed8"
        headerTag="CHAT"
        messages={OM_HENDRA_CONTINUITY_MSGS}
        enterFrame={HOOK_END_FRAME}
        exitFrame={RAKA_START + 25}
        positionMode="bottom-safe"
      />

      <Sequence durationInFrames={55}>
        <Audio
          name="SFX Hook Bass Impact"
          src={staticFile("episodes/kar03-berhenti-rajin/sfx/sfx-hook-bass.wav")}
          volume={0.72}
        />
      </Sequence>

      <Audio
        name="SFX Laptop Close"
        from={LAPTOP_CLOSE_FRAME + 8}
        src={staticFile("episodes/kar03-berhenti-rajin/sfx/sfx-laptop-close.wav")}
        volume={0.75}
      />

      <Audio
        name="VO Scene 1 Realization"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR03_SPEAKER_COLORS}
        highlightColor="#38bdf8"
        spokenColor="#f1f5f9"
        emphasisWords={KAR03_EMPHASIS_WORDS}
        emphasisPhrases={KAR03_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
