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
import { RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { BedroomEnvironment3D } from "../../ep02-tidak-tidur-3-hari/props3D";
import { Part3ClockHud, PhoneChatOverlay } from "../Part3Overlays";
import {
  getKar03SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR03_EMPHASIS_PHRASES,
  KAR03_EMPHASIS_WORDS,
  KAR03_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar03SceneTiming("s2_batas_jam");
const CLOCK_FLIP_FRAME = 22;
const IJAL_END = SCENE.speakerTurns[1]?.endFrame ?? 437;
const NARATOR_START = SCENE.speakerTurns[2]?.startFrame ?? 483;
const NIGHT_CUT_FRAME = Math.min(NARATOR_START - 24, IJAL_END + 20);
const WA_HENDRA_FRAME = NIGHT_CUT_FRAME + 4;
const DND_ON_FRAME = WA_HENDRA_FRAME + 24;
const PHONE_DOWN_FRAME = DND_ON_FRAME + 12;

const PAK_HENDRA_NIGHT_MSGS = [
  {
    id: "ph1",
    text: "Jal, bantu Raka revisi sekarang ya. Darurat buat besok!",
    timeStr: "20:45",
    accent: "incoming" as const,
  },
];

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const isNight = frame >= NIGHT_CUT_FRAME;

  // Ijal stands up at 17:00 with bag, then walks off frame cleanly at end of daytime beat
  const standProgress = interpolate(frame, [CLOCK_FLIP_FRAME + 4, CLOCK_FLIP_FRAME + 30], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walkOutProgress = interpolate(frame, [IJAL_END - 14, NIGHT_CUT_FRAME - 4], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ijalX = interpolate(walkOutProgress, [0, 1], [0.92, 2.45]) - (1 - standProgress) * 0.17;
  const ijalY = interpolate(standProgress, [0, 1], [0.08, 0]);
  const ijalZ = interpolate(standProgress, [0, 1], [0.12, 0.48]);
  const ijalRotY =
    walkOutProgress > 0.05
      ? interpolate(walkOutProgress, [0, 0.4, 1], [-0.55, 1.45, 1.55])
      : interpolate(standProgress, [0, 1], [-0.42, -0.55]);

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.38, 1.52, 3.82], fov: 46 }}
    >
      {!isNight ? (
        <CinematicCameraRig
          fromPosition={[0.38, 1.52, 3.82]}
          toPosition={[0.34, 1.5, 3.62]}
          fromTarget={[0.38, 1.12, 0.18]}
          toTarget={[0.38, 1.12, 0.18]}
          startFrame={0}
          endFrame={NIGHT_CUT_FRAME - 1}
          easing="easeOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[0.88, 1.54, 1.12]}
          toPosition={[0.68, 1.48, 0.96]}
          fromTarget={[-1.12, 0.84, -0.84]}
          toTarget={[-1.12, 0.84, -0.84]}
          startFrame={NIGHT_CUT_FRAME}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      {!isNight ? (
        <>
          <ThreePointLighting3D
            mood="office_day"
            keyPosition={[2.4, 4.6, 3.6]}
            rimPosition={[-1.4, 3.2, -1.8]}
          />

          <OfficeDeskSet
            mood="office_day"
            overtimeLevel={0}
            loleChairPosition={[-1.25, 0, 0.12]}
            loleChairRotationY={Math.PI - 0.15}
            ijalChairPosition={[0.75, 0, 0.12]}
            ijalChairRotationY={-0.38}
          />

          <RakaCharacter3D
            position={[-0.14, 0, 0.2]}
            rotation={[0, 0.62, 0]}
            expression="neutral"
            pose={rakaTalking ? "talking" : "idle"}
            mouthPreset={rakaTalking ? "open_talk" : "neutral"}
            mouthOpen={rakaMouth}
          />
          <IjalCharacter3D
            position={[ijalX, ijalY, ijalZ]}
            rotation={[0, ijalRotY, 0]}
            expression="proud"
            pose={
              walkOutProgress > 0.05
                ? "walking"
                : standProgress < 0.85
                  ? "sitting_idle"
                  : "idle"
            }
            mouthPreset={ijalTalking ? "open_talk" : "smile"}
            mouthOpen={ijalMouth}
            carryBag={frame >= CLOCK_FLIP_FRAME}
            showLanyard
          />
        </>
      ) : (
        <>
          {/* Cozy dim bedroom night mood so phone glow strongly highlights Ijal's face */}
          <fog attach="fog" args={["#0b1122", 5.5, 14.5]} />
          <ambientLight
            intensity={frame >= PHONE_DOWN_FRAME ? 0.66 : 0.42}
            color="#94a3b8"
          />
          <directionalLight
            position={[2.2, 4.0, 3.6]}
            intensity={frame >= PHONE_DOWN_FRAME ? 0.72 : 0.46}
            color="#bfdbfe"
            castShadow
          />
          <directionalLight position={[-2.2, 3.0, 1.5]} intensity={0.34} color="#fde68a" />

          <BedroomEnvironment3D mood="midnight" clockText="03:00" />

          <IjalCharacter3D
            position={[-1.12, 0.13, -0.76]}
            rotation={[0, 0.96, 0]}
            expression={frame < DND_ON_FRAME ? "neutral" : "proud"}
            pose={frame < PHONE_DOWN_FRAME ? "sitting_holding_phone" : "sitting_idle"}
            mouthPreset={frame < DND_ON_FRAME ? "neutral" : "smile"}
            glassesReflection={frame >= WA_HENDRA_FRAME && frame < PHONE_DOWN_FRAME}
            phoneScreenLit={frame >= WA_HENDRA_FRAME && frame < PHONE_DOWN_FRAME}
            headPitch={frame < PHONE_DOWN_FRAME ? 0.14 : 0.02}
            showLanyard={false}
          />

          {/* After activating DND, phone rests face-down cleanly on bed quilt beside Ijal */}
          {frame >= PHONE_DOWN_FRAME && (
            <group position={[-1.36, 0.516, -0.46]} rotation={[0, 0.42, Math.PI]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.106, 0.014, 0.196]} />
                <meshStandardMaterial color="#0f172a" roughness={0.6} metalness={0.18} />
              </mesh>
              <mesh position={[0.024, -0.0085, -0.056]} castShadow>
                <boxGeometry args={[0.036, 0.006, 0.04]} />
                <meshStandardMaterial color="#020617" roughness={0.35} metalness={0.4} />
              </mesh>
            </group>
          )}
        </>
      )}
    </StudioCanvas3D>
  );
};

export const Scene02BatasJam: React.FC = () => {
  const frame = useCurrentFrame();
  const isNight = frame >= NIGHT_CUT_FRAME;

  const clockBadge = isNight
    ? { mainText: "20:45", subLabel: "MALAM HARI", accentColor: "#a78bfa" }
    : frame < CLOCK_FLIP_FRAME
      ? { mainText: "16:59", subLabel: "JAM KERJA", accentColor: "#94a3b8" }
      : { mainText: "17:00", subLabel: "PULANG TEPAT", accentColor: "#4ade80" };

  return (
    <AbsoluteFill style={{ backgroundColor: isNight ? "#0a0f1e" : "#dce4ef" }}>
      <Scene02World3D />
      <Part3ClockHud
        mainText={clockBadge.mainText}
        subLabel={clockBadge.subLabel}
        accentColor={clockBadge.accentColor}
      />

      <PhoneChatOverlay
        contactName="Pak Hendra"
        contactInitials="PH"
        statusText="Online • WhatsApp"
        avatarBg="#334155"
        headerTag="WHATSAPP"
        messages={PAK_HENDRA_NIGHT_MSGS}
        enterFrame={WA_HENDRA_FRAME}
        exitFrame={NARATOR_START + 42}
        dndActiveFrame={DND_ON_FRAME}
        positionMode="bottom-safe"
      />

      <Audio
        name="SFX Clock 17:00"
        from={CLOCK_FLIP_FRAME}
        src={staticFile("episodes/kar03-berhenti-rajin/sfx/sfx-clock-1700.wav")}
        volume={0.7}
      />

      <Audio
        name="SFX WA Notif Pak Hendra"
        from={WA_HENDRA_FRAME}
        src={staticFile("episodes/kar02-lembur-janji/sfx/sfx-notif-ting.wav")}
        volume={0.6}
      />

      <Audio
        name="SFX DND Activation"
        from={DND_ON_FRAME}
        src={staticFile("episodes/kar03-berhenti-rajin/sfx/sfx-dnd-toggle.wav")}
        volume={0.75}
      />

      <Audio
        name="VO Scene 2 Batas Jam"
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
        highlightColor="#4ade80"
        spokenColor="#f1f5f9"
        emphasisWords={KAR03_EMPHASIS_WORDS}
        emphasisPhrases={KAR03_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
