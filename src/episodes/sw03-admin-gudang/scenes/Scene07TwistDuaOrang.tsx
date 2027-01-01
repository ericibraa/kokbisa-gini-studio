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
import {
  CinematicCameraRig,
  StudioCanvas3D,
} from "../../../shared/three/StudioBase3D";
import { MiniatureLens } from "../../../shared/three/universe/MiniatureLens";
import { IjalHostV25, WarehouseWorker3D } from "../CastSamaran";
import {
  getSw03KeywordFrame,
  getSw03MouthOpen,
  getSw03SceneTiming,
  isSw03SpeakerActive,
  SW03_EMPHASIS_PHRASES,
  SW03_EMPHASIS_WORDS,
  SW03_SPEAKER_COLORS,
} from "../data";
import { BeatLabelPill } from "../Sw03Overlays";
import {
  HostStudioLighting3D,
  HostStudioSet3D,
  WarehouseLighting3D,
  WarehouseSet3D,
} from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s7_twist_dua_orang");
const REP1_START = getSw03KeywordFrame(SCENE, "pertama", 130);
const REP2_START = getSw03KeywordFrame(SCENE, "berikutnya", 225);
const DUAL_REVEAL = getSw03KeywordFrame(SCENE, "terakhir", 315);
const PUNCHLINE_START = Math.max(
  DUAL_REVEAL + 60,
  (SCENE.speakerTurns[1]?.startFrame ?? 455) - 10,
);

const Scene07World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSw03MouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSw03SpeakerActive(SCENE, "Ijal", frame);

  // Beat 1: Host Ijal V2.5 in consistent warm slate-teal studio ("Nah, ini bagian yang bikin gue bengong...")
  if (frame < REP1_START) {
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#e6ddd0"
        cinematicToneMapping
        toneMappingExposure={1.06}
        supportsFastPreview
        fullQualityPass={<MiniatureLens smoothAO profile="cinematic" focus={2.55} />}
        camera={{ position: [-0.1, 1.38, 2.74], fov: 41.5 }}
      >
        <CinematicCameraRig
          fromPosition={[-0.12, 1.38, 2.76]}
          toPosition={[0.04, 1.35, 2.52]}
          fromTarget={[0.0, 1.15, 0.08]}
          toTarget={[0.0, 1.15, 0.08]}
          fromFov={41.5}
          toFov={40}
          startFrame={0}
          endFrame={REP1_START}
          easing="easeOut"
          handheldDrift={0.01}
        />
        <HostStudioLighting3D />
        <HostStudioSet3D />
        <IjalHostV25
          position={[0, 0, 0.08]}
          rotation={[0, -0.04, 0]}
          pose="sitting_qna_talk"
          qnaGesture={frame < 70 ? "explain" : "nod_chuckle"}
          isTalking={ijalTalking}
          mouthOpen={ijalMouth}
          expression="proud"
          feeling={{ smile: 0.56, surprise: 0.24, doubt: 0.14, laugh: 0.08 }}
          browLift={0.018}
          headYaw={Math.sin(frame * 0.08) * 0.07}
          eyeGaze={[0.02, 0.04]}
        />
      </StudioCanvas3D>
    );
  }

  // Beat 2: Replacement #1 leaving — clean open-aisle front-3/4 walk clearly showing curly hair, glasses, bag & tired face!
  if (frame < REP2_START) {
    const t = interpolate(frame, [REP1_START, REP2_START], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });
    const walkX = interpolate(t, [0, 1], [-0.42, 0.44]);
    const walkZ = interpolate(t, [0, 1], [0.58, 0.86]);
    const walkPhase = (frame - REP1_START) * 0.28;

    return (
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#cfd6dd"
        cinematicToneMapping
        toneMappingExposure={1.06}
        supportsFastPreview
        fullQualityPass={<MiniatureLens smoothAO profile="production" focus={2.95} />}
        camera={{ position: [0.06, 1.48, 3.68], fov: 43 }}
      >
        <CinematicCameraRig
          fromPosition={[0.02, 1.48, 3.72]}
          toPosition={[0.42, 1.46, 3.38]}
          fromTarget={[-0.32, 1.15, 0.6]}
          toTarget={[0.36, 1.15, 0.84]}
          fov={43}
          startFrame={REP1_START}
          endFrame={REP2_START}
          easing="easeOut"
          handheldDrift={0.012}
        />
        <WarehouseLighting3D mood="day" />
        <WarehouseSet3D tidiness={0.5} mood="day" doorOpenProgress={0.82} deskLayout="side" />
        <WarehouseWorker3D
          role="pengganti1"
          position={[walkX, 0, walkZ]}
          rotation={[0, 0.62, 0]}
          pose="walking_out"
          expression="tired"
          feeling={{ tired: 0.72, annoyed: 0.35 }}
          showLanyard={false}
          walkPhase={walkPhase}
          walkVelocity={Math.cos(walkPhase)}
          headYaw={-0.18}
          headPitch={0.07}
        />
      </StudioCanvas3D>
    );
  }

  // Beat 3: Replacement #2 leaving — opposite open-aisle front-3/4 walk clearly showing navy shirt & buzz-cut identity!
  if (frame < DUAL_REVEAL) {
    const t = interpolate(frame, [REP2_START, DUAL_REVEAL], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });
    const walkX = interpolate(t, [0, 1], [0.42, -0.44]);
    const walkZ = interpolate(t, [0, 1], [0.58, 0.86]);
    const walkPhase = (frame - REP2_START) * 0.28;

    return (
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#b4a798"
        cinematicToneMapping
        toneMappingExposure={1.06}
        supportsFastPreview
        fullQualityPass={<MiniatureLens smoothAO profile="production" focus={2.95} />}
        camera={{ position: [-0.06, 1.48, 3.68], fov: 43 }}
      >
        <CinematicCameraRig
          fromPosition={[-0.02, 1.48, 3.72]}
          toPosition={[-0.42, 1.46, 3.38]}
          fromTarget={[0.32, 1.15, 0.6]}
          toTarget={[-0.36, 1.15, 0.84]}
          fov={43}
          startFrame={REP2_START}
          endFrame={DUAL_REVEAL}
          easing="easeOut"
          handheldDrift={0.012}
        />
        <WarehouseLighting3D mood="evening" />
        <WarehouseSet3D tidiness={0.45} mood="evening" doorOpenProgress={0.82} deskLayout="side" />
        <WarehouseWorker3D
          role="pengganti2"
          position={[walkX, 0, walkZ]}
          rotation={[0, -0.62, 0]}
          pose="walking_out"
          expression="annoyed"
          feeling={{ tired: 0.52, annoyed: 0.58 }}
          showLanyard={false}
          walkPhase={walkPhase}
          walkVelocity={Math.cos(walkPhase)}
          headYaw={0.18}
          headPitch={0.06}
        />
      </StudioCanvas3D>
    );
  }

  // Beat 4: MAIN CLIMAX PAYOFF — Dramatic dolly-out reveal framing BOTH workers & desks 100% UTUH inside 9:16!
  if (frame < PUNCHLINE_START) {
    const revealEnd = Math.min(PUNCHLINE_START - 20, DUAL_REVEAL + 62);
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#cfd6dd"
        cinematicToneMapping
        toneMappingExposure={1.08}
        supportsFastPreview
        fullQualityPass={<MiniatureLens smoothAO profile="production" focus={4.5} />}
        camera={{ position: [-0.28, 1.54, 3.45], fov: 44 }}
      >
        <CinematicCameraRig
          fromPosition={[-0.3, 1.54, 3.48]}
          toPosition={[0.04, 1.72, 4.98]}
          fromTarget={[-0.26, 1.12, 0.38]}
          toTarget={[0.02, 1.08, 0.1]}
          fromFov={43.5}
          toFov={46.5}
          startFrame={DUAL_REVEAL}
          endFrame={revealEnd}
          easing="easeOut"
          handheldDrift={0.01}
        />
        <WarehouseLighting3D mood="day" />
        <WarehouseSet3D tidiness={1} mood="day" dualDeskMode />

        {/* Worker A (foreground-left station) — front-3/4 unoccluded, actively typing & checking stock */}
        <WarehouseWorker3D
          role="pekerjaA"
          position={[-0.46, 0, 0.4]}
          rotation={[0, 0.16, 0]}
          pose="working_desk"
          expression="focused"
          feeling={{ focus: 0.85 }}
          headYaw={Math.sin((frame - DUAL_REVEAL) * 0.11) * 0.14 - 0.1}
          headPitch={0.06}
          eyeGaze={[-0.24, -0.1]}
        />
        {/* Worker B (midground-right station) — front-3/4 unoccluded, distinctly styled (bob hair + glasses) */}
        <WarehouseWorker3D
          role="pekerjaB"
          position={[0.52, 0, -0.48]}
          rotation={[0, -0.18, 0]}
          pose="working_desk"
          expression="focused"
          feeling={{ focus: 0.82, smile: 0.12 }}
          headYaw={Math.cos((frame - DUAL_REVEAL) * 0.1) * 0.14 + 0.1}
          headPitch={0.05}
          eyeGaze={[0.24, -0.1]}
        />
      </StudioCanvas3D>
    );
  }

  // Beat 5: Host Ijal V2.5 deadpan comedic punchline ("Dua orang, bro. Dulu, satu admin.") in consistent warm slate-teal studio
  const punchBeat = interpolate(frame, [PUNCHLINE_START, PUNCHLINE_START + 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      backgroundColor="#e6ddd0"
      cinematicToneMapping
      toneMappingExposure={1.06}
      supportsFastPreview
      fullQualityPass={<MiniatureLens smoothAO profile="cinematic" focus={2.45} />}
      camera={{ position: [0.06, 1.37, 2.68], fov: 40.5 }}
    >
      <CinematicCameraRig
        fromPosition={[0.06, 1.37, 2.68]}
        toPosition={[0.0, 1.35, 2.42]}
        fromTarget={[0.0, 1.15, 0.08]}
        toTarget={[0.0, 1.16, 0.08]}
        fromFov={40.5}
        toFov={38.5}
        startFrame={PUNCHLINE_START}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
        handheldDrift={0.008}
      />
      <HostStudioLighting3D />
      <HostStudioSet3D />
      <IjalHostV25
        position={[0, 0, 0.08]}
        rotation={[0, -0.04, 0]}
        pose="sitting_qna_talk"
        qnaGesture={frame < PUNCHLINE_START + 48 ? "shrug" : "explain"}
        isTalking={ijalTalking}
        mouthOpen={ijalMouth}
        expression="curious"
        feeling={{
          smile: 0.24,
          surprise: 0.34 * punchBeat,
          doubt: 0.36,
          laugh: 0,
        }}
        browLift={0.024}
        headYaw={interpolate(punchBeat, [0, 1], [-0.08, 0.06])}
        eyeGaze={[0.02, 0.05]}
      />
    </StudioCanvas3D>
  );
};

export const Scene07TwistDuaOrang: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfd6dd" }}>
      <Scene07World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={REP1_START + 4} durationInFrames={54}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_footstep_concrete.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={REP2_START + 4} durationInFrames={54}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_footstep_concrete.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={DUAL_REVEAL} durationInFrames={24}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={PUNCHLINE_START} durationInFrames={24}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ding_ironic.wav")} volume={0.32} />
      </Sequence>

      <BeatLabelPill
        enterFrame={6}
        exitFrame={REP1_START - 6}
        title="KABAR SETELAHNYA"
        subtitle="Berdasarkan cerita yang diterima Ardi"
        accent="amber"
      />
      <BeatLabelPill
        enterFrame={REP1_START}
        exitFrame={REP2_START - 4}
        title="PENGGANTI #1"
        subtitle="Pergi"
        accent="red"
      />
      <BeatLabelPill
        enterFrame={REP2_START}
        exitFrame={DUAL_REVEAL - 4}
        title="PENGGANTI #2"
        subtitle="Juga pergi"
        accent="red"
      />
      <BeatLabelPill
        enterFrame={DUAL_REVEAL}
        exitFrame={PUNCHLINE_START - 4}
        title="SEKARANG: 2 ORANG"
        subtitle="Mengurus posisi yang dulu dipegang 1 admin"
        accent="amber"
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={SW03_SPEAKER_COLORS}
        emphasisWords={SW03_EMPHASIS_WORDS}
        emphasisPhrases={SW03_EMPHASIS_PHRASES}
        style={{ bottom: 350, left: 64, right: 148 }}
      />
    </AbsoluteFill>
  );
};
