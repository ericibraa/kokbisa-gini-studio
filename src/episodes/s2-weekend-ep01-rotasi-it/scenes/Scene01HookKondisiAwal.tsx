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
import {
  HookBannerOverlay,
  PhoneChatOverlay,
} from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { MasDimasCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getKeywordStartFrame,
  getS2WeekendEp01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_WEEKEND_EP01_EMPHASIS_PHRASES,
  S2_WEEKEND_EP01_EMPHASIS_WORDS,
  S2_WEEKEND_EP01_SPEAKER_COLORS,
} from "../data";
import { ItSystemStatusHud } from "../WeekendEp01Overlays";

const SCENE = getS2WeekendEp01SceneTiming("s1_hook_kondisi_awal");
const B2_START = SCENE.beatTurns[1]?.startFrame ?? 316;
const B3_START = SCENE.beatTurns[2]?.startFrame ?? 572;

const JAR_CHECK_FRAME = getKeywordStartFrame(SCENE, "jaringan", B3_START + 85);
const WIFI_CHECK_FRAME = getKeywordStartFrame(SCENE, "wifi", JAR_CHECK_FRAME + 24);
const WEB_CHECK_FRAME = getKeywordStartFrame(SCENE, "web", WIFI_CHECK_FRAME + 20);

const HOOK_BANNER_END = 105;
const DM_ENTER_FRAME = 108;
const DM_EXIT_FRAME = B2_START - 6;

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const inHook = frame < B2_START;
  const inChaos = frame >= B2_START && frame < B3_START;
  const inFixed = frame >= B3_START;

  const mood = inChaos ? "tense_dim" : inFixed ? "morning_bright" : "sunset_orange";

  const shot = (() => {
    if (inHook) {
      // Beat 1: Ijal talking to camera holding DM phone with generous top clearance below Hook/DM cards
      return {
        fromPos: [0.44, 1.44, 2.74] as [number, number, number],
        toPos: [0.38, 1.42, 2.52] as [number, number, number],
        fromTgt: [0.74, 1.32, 0.14] as [number, number, number],
        toTgt: [0.74, 1.32, 0.14] as [number, number, number],
        s: 0,
        e: Math.max(1, B2_START - 1),
      };
    }
    if (inChaos) {
      // Beat 2: Flashback chaotic legacy IT cubicle (dimmed, messy neon monitor, frantic coworker)
      return {
        fromPos: [-0.28, 1.46, 2.98] as [number, number, number],
        toPos: [-0.34, 1.42, 2.66] as [number, number, number],
        fromTgt: [-0.74, 1.24, 0.16] as [number, number, number],
        toTgt: [-0.78, 1.24, 0.2] as [number, number, number],
        s: B2_START,
        e: Math.max(B2_START + 1, B3_START - 1),
      };
    }
    // Beat 3: Clean morning light on Bayu calmly fixing IT step-by-step
    return {
      fromPos: [0.22, 1.44, 2.66] as [number, number, number],
      toPos: [0.34, 1.4, 2.34] as [number, number, number],
      fromTgt: [0.72, 1.26, 0.14] as [number, number, number],
      toTgt: [0.74, 1.26, 0.14] as [number, number, number],
      s: B3_START,
      e: SCENE.durationInFrames,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={inChaos ? 1.06 : 1.08}
      camera={{ position: [0.46, 1.38, 2.26], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        startFrame={shot.s}
        endFrame={shot.e}
        easing="easeOut"
      />

      <ThreePointLighting3D
        mood={mood}
        tenseMix={inChaos ? 0.35 : 0}
        keyPosition={[2.4, 4.8, 3.2]}
        rimPosition={[-1.8, 3.6, -2.2]}
      />
      {inChaos && (
        <>
          <pointLight position={[-0.35, 1.85, 1.65]} intensity={1.05} distance={3.8} decay={1.1} color="#f1f5f9" />
          <pointLight position={[-1.35, 1.55, 0.35]} intensity={0.9} distance={2.8} decay={1.2} color="#ef4444" />
        </>
      )}

      <OfficeDeskSet
        mood={mood}
        overtimeLevel={inChaos ? 2 : 0}
        leftMonitorVariant={inChaos ? "messy_neon" : "dashboard"}
        phoneLit={inHook}
        loleChairPosition={[-1.42, 0, 0.16]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.14]}
        ijalChairRotationY={inFixed ? -0.32 : -0.22}
      />

      {/* Beat 1: Ijal introducing the DM */}
      {inHook && (
        <IjalCharacter3D
          position={[0.75, 0.08, 0.14]}
          rotation={[0, -0.22, 0]}
          pose={frame < 110 ? "sitting_holding_phone" : "sitting_idle"}
          sitProgress={1}
          phoneScreenLit
          phoneGlowScale={0.75}
          expression="curious"
          isTalking={ijalTalking}
          mouthPreset={ijalTalking ? "open_talk" : "smile"}
          mouthOpen={ijalMouth}
          browLift={0.012}
          eyeGaze={[0, 0.06]}
          showLanyard
          season2Quality
        />
      )}

      {/* Beat 2: Bayu (teal shirt + black lanyard) reacting stressed/dizzy to chaotic legacy IT */}
      {inChaos && (
        <MasDimasCharacter3D
          position={[-0.86, 0, 0.24]}
          rotation={[0, 0.34, 0]}
          pose="scratching_head"
          expression="stressed"
          mouthPreset="neutral"
          headPitch={0.08 + Math.sin((frame - B2_START) * 0.14) * 0.03}
          headYaw={Math.sin((frame - B2_START) * 0.09) * 0.09}
        />
      )}

      {/* Beat 3: Bayu (competent IT specialist) seated calmly bringing systems online */}
      {inFixed && (
        <MasDimasCharacter3D
          position={[0.75, 0.08, 0.14]}
          rotation={[0, -0.32, 0]}
          pose="sitting_idle"
          expression="proud"
          mouthPreset="smile"
          headYaw={-0.06}
        />
      )}
    </StudioCanvas3D>
  );
};

export const Scene01HookKondisiAwal: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene01World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      {/* Frame 0-3.5s Hook Opsi A banner strictly below WeekendSeriesBadge */}
      <HookBannerOverlay
        text="ANAK IT DIROTASI = KANTOR MATI TOTAL"
        endFrame={HOOK_BANNER_END}
        top={238}
        fontSize={42}
      />

      {/* DM ping & IG DM snippet card */}
      <Sequence from={DM_ENTER_FRAME} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_wa_incoming.wav")} volume={0.5} />
      </Sequence>
      <PhoneChatOverlay
        contactName="@anonim_it"
        contactInitials="IT"
        statusText="DM Instagram • Disamarkan"
        avatarBg="#6d4aff"
        headerTag="SPESIAL WEEKEND"
        messages={[
          {
            id: "dm1",
            text: "Min, gua di IT udah beresin semua sistem... eh ada yg rese usul gua dipindah divisi biar rotasi!",
            timeStr: "21:14",
            accent: "incoming",
            enterFrame: DM_ENTER_FRAME + 4,
          },
        ]}
        enterFrame={DM_ENTER_FRAME}
        exitFrame={DM_EXIT_FRAME}
        positionMode="upper-mid"
      />

      {/* Beat 2 red IT chaos status card */}
      <Sequence from={B2_START + 6} durationInFrames={22}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_error_beep.wav")} volume={0.42} />
      </Sequence>
      <ItSystemStatusHud
        title="KONDISI IT AWAL"
        accent="red"
        enterFrame={B2_START + 4}
        exitFrame={B3_START - 4}
        rows={[
          { label: "Jaringan", stateText: "BERANTAKAN", level: "down" },
          { label: "WiFi Kantor", stateText: "SERING PUTUS", level: "down" },
          { label: "Web & Sistem", stateText: "ERROR", level: "warn" },
        ]}
      />

      {/* Beat 3 green progressive checklist as Bayu fixes everything */}
      <Sequence from={JAR_CHECK_FRAME} durationInFrames={16}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_ui_pop.wav")} volume={0.36} />
      </Sequence>
      <Sequence from={WIFI_CHECK_FRAME} durationInFrames={16}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_ui_pop.wav")} volume={0.36} />
      </Sequence>
      <Sequence from={WEB_CHECK_FRAME} durationInFrames={16}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_ui_pop.wav")} volume={0.36} />
      </Sequence>
      <ItSystemStatusHud
        title="PEMBENAHAN BAYU"
        accent="green"
        top={238}
        enterFrame={B3_START + 6}
        exitFrame={SCENE.durationInFrames - 4}
        rows={[
          { label: "Jaringan", stateText: "LANCAR", level: "ok", unlockFrame: JAR_CHECK_FRAME },
          { label: "WiFi Kantor", stateText: "AMAN", level: "ok", unlockFrame: WIFI_CHECK_FRAME },
          { label: "Web & Sistem", stateText: "LIVE", level: "ok", unlockFrame: WEB_CHECK_FRAME },
        ]}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_WEEKEND_EP01_SPEAKER_COLORS}
        emphasisWords={S2_WEEKEND_EP01_EMPHASIS_WORDS}
        emphasisPhrases={S2_WEEKEND_EP01_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
