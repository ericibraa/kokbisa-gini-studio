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
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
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
import { HostStudioSet3D, WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s7_twist_dua_orang");
const REP1_START = getSw03KeywordFrame(SCENE, "pertama", 130);
const REP2_START = getSw03KeywordFrame(SCENE, "berikutnya", 225);
const DUAL_REVEAL = getSw03KeywordFrame(SCENE, "terakhir", 315);
const PUNCHLINE_START = Math.max(DUAL_REVEAL + 60, (SCENE.speakerTurns[1]?.startFrame ?? 455) - 10);

const Scene07World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSw03MouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSw03SpeakerActive(SCENE, "Ijal", frame);

  // Beat 1: Host Ijal reading phone with amused grin ("Nah, ini bagian yang bikin gue bengong...")
  if (frame < REP1_START) {
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: [0.0, 1.44, 2.38], fov: 44 }}
      >
        <CinematicCameraRig
          fromPosition={[-0.08, 1.46, 2.46]}
          toPosition={[0.04, 1.43, 2.26]}
          fromTarget={[0.0, 1.32, 0.14]}
          toTarget={[0.0, 1.32, 0.14]}
          startFrame={0}
          endFrame={REP1_START}
          easing="easeOut"
        />
        <ThreePointLighting3D mood="tense_dim" tenseMix={0.18} keyPosition={[2.0, 4.2, 3.0]} />
        <pointLight position={[1.0, 1.9, 1.4]} intensity={1.2} distance={4.5} color="#14b8a6" />
        <HostStudioSet3D />
        <IjalHostV25 isTalking={ijalTalking} mouthOpen={ijalMouth} expression="proud" holdingPhone />
      </StudioCanvas3D>
    );
  }

  // Beat 2: Replacement #1 sequentially leaves through exit door (clearly one at a time!)
  if (frame < REP2_START) {
    const walkZ = interpolate(frame, [REP1_START, REP2_START], [0.2, -2.55], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.04}
        camera={{ position: [-0.45, 1.56, 2.7], fov: 46 }}
      >
        <CinematicCameraRig
          fromPosition={[-0.45, 1.56, 2.75]}
          toPosition={[-0.2, 1.52, 2.2]}
          fromTarget={[0.15, 1.2, -0.8]}
          toTarget={[0.25, 1.2, -2.4]}
          startFrame={REP1_START}
          endFrame={REP2_START}
          easing="easeOut"
        />
        <ThreePointLighting3D mood="office_day" keyPosition={[2.0, 4.6, 3.2]} />
        <WarehouseSet3D tidiness={0.5} mood="day" doorOpenProgress={0.75} />
        <WarehouseWorker3D
          role="pengganti1"
          position={[0.22, 0, walkZ]}
          rotation={[0, Math.PI, 0]}
          pose="walking_out"
          expression="neutral"
          showLanyard={false}
          walkPhase={(frame - REP1_START) * 0.28}
        />
      </StudioCanvas3D>
    );
  }

  // Beat 3: Replacement #2 sequentially leaves (different silhouette & outfit)
  if (frame < DUAL_REVEAL) {
    const walkZ = interpolate(frame, [REP2_START, DUAL_REVEAL], [0.2, -2.55], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.04}
        camera={{ position: [0.55, 1.56, 2.7], fov: 46 }}
      >
        <CinematicCameraRig
          fromPosition={[0.55, 1.56, 2.75]}
          toPosition={[0.35, 1.52, 2.2]}
          fromTarget={[0.2, 1.2, -0.8]}
          toTarget={[0.25, 1.2, -2.4]}
          startFrame={REP2_START}
          endFrame={DUAL_REVEAL}
          easing="easeOut"
        />
        <ThreePointLighting3D mood="office_day" keyPosition={[2.0, 4.6, 3.2]} />
        <WarehouseSet3D tidiness={0.45} mood="evening" doorOpenProgress={0.75} />
        <WarehouseWorker3D
          role="pengganti2"
          position={[0.22, 0, walkZ]}
          rotation={[0, Math.PI, 0]}
          pose="walking_out"
          expression="neutral"
          showLanyard={false}
          walkPhase={(frame - REP2_START) * 0.28}
        />
      </StudioCanvas3D>
    );
  }

  // Beat 4: Payoff reveal — TWO desks & TWO workers handling the former single-admin role
  if (frame < PUNCHLINE_START) {
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: [0.0, 1.72, 3.85], fov: 48 }}
      >
        <CinematicCameraRig
          fromPosition={[0.0, 1.78, 4.15]}
          toPosition={[0.0, 1.62, 3.45]}
          fromTarget={[0.0, 1.15, 0.25]}
          toTarget={[0.0, 1.18, 0.25]}
          startFrame={DUAL_REVEAL}
          endFrame={PUNCHLINE_START}
          easing="easeOut"
        />
        <ThreePointLighting3D mood="office_day" keyPosition={[2.4, 4.8, 3.6]} />
        <WarehouseSet3D tidiness={1} mood="day" dualDeskMode />
        <WarehouseWorker3D
          role="pekerjaA"
          position={[-0.86, 0, 0.65]}
          rotation={[0, Math.PI + 0.12, 0]}
          pose="working_desk"
          expression="focused"
        />
        <WarehouseWorker3D
          role="pekerjaB"
          position={[0.86, 0, 0.65]}
          rotation={[0, Math.PI - 0.12, 0]}
          pose="working_desk"
          expression="focused"
        />
      </StudioCanvas3D>
    );
  }

  // Beat 5: Host Ijal V2.5 deadpan punchline ("Dua orang, bro. Dulu, satu admin.")
  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: [0.0, 1.44, 2.22], fov: 42 }}
    >
      <CinematicCameraRig
        fromPosition={[0.0, 1.44, 2.28]}
        toPosition={[0.0, 1.42, 2.08]}
        fromTarget={[0.0, 1.33, 0.14]}
        toTarget={[0.0, 1.33, 0.14]}
        startFrame={PUNCHLINE_START}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />
      <ThreePointLighting3D mood="tense_dim" tenseMix={0.18} keyPosition={[2.0, 4.2, 3.0]} />
      <pointLight position={[-1.0, 1.9, 1.4]} intensity={1.3} distance={4.5} color="#f59e0b" />
      <HostStudioSet3D />
      <IjalHostV25
        isTalking={ijalTalking}
        mouthOpen={ijalMouth}
        expression="curious"
        browLift={0.025}
      />
    </StudioCanvas3D>
  );
};

export const Scene07TwistDuaOrang: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene07World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      {/* Two symbolic walking-out footsteps for the two sequential replacements */}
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
