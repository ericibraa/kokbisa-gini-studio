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
import { WarehouseWorker3D } from "../CastSamaran";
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
import { WarehouseLighting3D, WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s4_beban_bertambah");
const CUT_CARRY_HUSTLE = getSw03KeywordFrame(SCENE, "urusan", 150);
const CUT_PURCHASING = getSw03KeywordFrame(SCENE, "pembelian", 232);
const ARDI_TURN_START = Math.max(
  CUT_PURCHASING + 36,
  (SCENE.speakerTurns[1]?.startFrame ?? 310) - 16,
);

const Scene04World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ardiMouth = getSw03MouthOpen(SCENE, "Ardi", frame);
  const ardiTalking = isSw03SpeakerActive(SCENE, "Ardi", frame);

  const inBossChairTwoZone = frame < CUT_CARRY_HUSTLE;
  const inCarryHustle = frame >= CUT_CARRY_HUSTLE && frame < CUT_PURCHASING;
  const inPurchasingOverload = frame >= CUT_PURCHASING && frame < ARDI_TURN_START;
  const inArdiAnnoyed = frame >= ARDI_TURN_START;

  // Beat 1: Ardi actively typing while glancing over at the empty Kepala Gudang desk beside him
  const glanceBoss = interpolate(frame, [52, 82, 132, 148], [0, 1, 1, 0.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Beat 2a: Ardi hustling across aisle carrying heavy stock carton
  const hustleT = interpolate(frame, [CUT_CARRY_HUSTLE, CUT_PURCHASING], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hustleX = interpolate(hustleT, [0, 1], [0.65, -0.35]);
  const hustleWalk = (frame - CUT_CARRY_HUSTLE) * 0.3;

  // Beat 3: Ardi looks down at the dropped workload stack, then up with dry exasperated disbelief
  const sighUp = interpolate(frame, [ARDI_TURN_START, ARDI_TURN_START + 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const focusDist = inArdiAnnoyed ? 2.15 : inPurchasingOverload ? 2.45 : 3.25;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      backgroundColor="#a99e90"
      cinematicToneMapping
      toneMappingExposure={1.06}
      supportsFastPreview
      fullQualityPass={
        <MiniatureLens
          smoothAO
          profile={inArdiAnnoyed || inPurchasingOverload ? "cinematic" : "production"}
          focus={focusDist}
        />
      }
      camera={{ position: [0.18, 1.56, 3.85], fov: 44 }}
    >
      {inBossChairTwoZone ? (
        /* Two-zone composition: Ardi actively typing foreground-left + empty Kepala Gudang desk staggered right-back (both 100% inside 9:16 margins!) */
        <CinematicCameraRig
          fromPosition={[0.02, 1.62, 4.38]}
          toPosition={[0.16, 1.56, 4.05]}
          fromTarget={[0.1, 1.12, 0.1]}
          toTarget={[0.18, 1.1, 0.02]}
          fov={45.5}
          startFrame={0}
          endFrame={CUT_CARRY_HUSTLE}
          easing="easeInOut"
          handheldDrift={0.012}
        />
      ) : inCarryHustle ? (
        /* Energetic aisle hustle shot showing physical stock & storage workload */
        <CinematicCameraRig
          fromPosition={[0.48, 1.48, 3.72]}
          toPosition={[-0.18, 1.44, 3.28]}
          fromTarget={[0.32, 1.12, 0.72]}
          toTarget={[-0.18, 1.12, 0.72]}
          fov={42.5}
          startFrame={CUT_CARRY_HUSTLE}
          endFrame={CUT_PURCHASING}
          easing="easeOut"
          handheldDrift={0.018}
        />
      ) : inPurchasingOverload ? (
        /* Front-3/4 shot of Ardi juggling purchasing paperwork & towering folder stacks */
        <CinematicCameraRig
          fromPosition={[0.46, 1.48, 2.95]}
          toPosition={[0.22, 1.44, 2.65]}
          fromTarget={[-0.24, 1.14, 0.25]}
          toTarget={[-0.28, 1.14, 0.2]}
          fromFov={41.5}
          toFov={40}
          startFrame={CUT_PURCHASING}
          endFrame={ARDI_TURN_START}
          easing="easeOut"
          handheldDrift={0.014}
        />
      ) : (
        /* Tight front-3/4 MCU on "Lah, balik lagi ke gue semua?" — completely unoccluded! */
        <CinematicCameraRig
          fromPosition={[0.26, 1.44, 2.64]}
          toPosition={[0.14, 1.42, 2.42]}
          fromTarget={[-0.32, 1.22, 0.14]}
          toTarget={[-0.32, 1.24, 0.14]}
          fromFov={40.5}
          toFov={39}
          startFrame={ARDI_TURN_START}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
          handheldDrift={0.012}
        />
      )}

      <WarehouseLighting3D mood="evening" />

      <WarehouseSet3D
        tidiness={inArdiAnnoyed || inPurchasingOverload ? 0.28 : 0.55}
        mood="evening"
        showEmptyBossChair={inBossChairTwoZone}
        deskLayout={inCarryHustle ? "side" : "scene4_overload"}
        extraWorkloadStack={inPurchasingOverload || inArdiAnnoyed}
        clockProgress={0.48}
      />

      {inCarryHustle ? (
        <WarehouseWorker3D
          role="ardi"
          position={[hustleX, 0, 0.76]}
          rotation={[0, -0.58, 0]}
          pose="carrying_box"
          expression="annoyed"
          feeling={{ focus: 0.5, annoyed: 0.55, tired: 0.22 }}
          walkPhase={hustleWalk}
          walkVelocity={Math.cos(hustleWalk)}
          headYaw={0.22}
          eyeGaze={[0.18, -0.04]}
        />
      ) : (
        <WarehouseWorker3D
          role="ardi"
          position={[-0.36, 0, 0.1]}
          rotation={[0, 0.1, 0]}
          pose={inArdiAnnoyed ? "exhausted_desk" : "working_desk"}
          expression={inArdiAnnoyed || inPurchasingOverload ? "annoyed" : "focused"}
          feeling={
            inArdiAnnoyed
              ? { annoyed: 0.85, tired: 0.34 }
              : inPurchasingOverload
                ? { focus: 0.65, annoyed: 0.58, tired: 0.25 }
                : { focus: 0.72, annoyed: 0.32 * glanceBoss }
          }
          isTalking={ardiTalking}
          mouthOpen={ardiMouth}
          headYaw={
            inBossChairTwoZone
              ? interpolate(glanceBoss, [0, 1], [-0.14, 0.42])
              : inArdiAnnoyed
                ? interpolate(sighUp, [0, 1], [0.22, 0.08])
                : Math.sin((frame - CUT_PURCHASING) * 0.16) * 0.18
          }
          headPitch={
            inArdiAnnoyed
              ? interpolate(sighUp, [0, 1], [0.16, -0.02])
              : 0.07
          }
          eyeGaze={
            inBossChairTwoZone
              ? [glanceBoss * 0.45, 0.02]
              : inArdiAnnoyed
                ? [0.1, 0.06]
                : [-0.2, -0.14]
          }
        />
      )}
    </StudioCanvas3D>
  );
};

export const Scene04BebanBertambah: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#a99e90" }}>
      <Scene04World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={CUT_CARRY_HUSTLE + 8} durationInFrames={18}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_footstep_concrete.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={CUT_PURCHASING - 6} durationInFrames={22}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_wa_incoming.wav")} volume={0.36} />
      </Sequence>
      <Sequence from={ARDI_TURN_START - 10} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_box_thud.wav")} volume={0.44} />
      </Sequence>

      <BeatLabelPill
        enterFrame={18}
        exitFrame={CUT_CARRY_HUSTLE - 6}
        title="KURSI KEPALA GUDANG KOSONG"
        subtitle="Stok • Penyimpanan • Pembelian"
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
