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
  getSw03MouthOpen,
  getSw03SceneTiming,
  isSw03SpeakerActive,
  SW03_EMPHASIS_PHRASES,
  SW03_EMPHASIS_WORDS,
  SW03_SPEAKER_COLORS,
} from "../data";
import { BeatLabelPill } from "../Sw03Overlays";
import { WarehouseLighting3D, WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s3_pelan_rapi");
const SCAN_END = 188;
const ARDI_TURN_START = Math.max(SCAN_END + 60, (SCENE.speakerTurns[1]?.startFrame ?? 340) - 16);

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ardiMouth = getSw03MouthOpen(SCENE, "Ardi", frame);
  const ardiTalking = isSw03SpeakerActive(SCENE, "Ardi", frame);

  // Smoothly transform warehouse from messy (0.12) to neatly organized green tags (1.0)
  const tidiness = interpolate(frame, [0, SCAN_END, ARDI_TURN_START], [0.12, 0.72, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const inScanBeat = frame < SCAN_END;
  const inArdiRelief = frame >= ARDI_TURN_START;

  // Beat 1: Side-3/4 front rack scanning motion (ZERO back-of-head!)
  const scanHeadLook = Math.sin(frame * 0.085) * 0.22;

  // Beat 2: Ardi briskly walking across open aisle carrying a neat carton toward the receiving pallet
  const carryT = interpolate(frame, [SCAN_END, ARDI_TURN_START], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const boxCarryX = interpolate(carryT, [0, 1], [-0.34, 0.34]);
  const carryWalkPhase = (frame - SCAN_END) * 0.25;
  const carryWalkVel = Math.cos(carryWalkPhase);

  const focusDist = inScanBeat ? 1.85 : inArdiRelief ? 2.25 : 3.25;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      backgroundColor="#cfd6dd"
      cinematicToneMapping
      toneMappingExposure={1.08}
      supportsFastPreview
      fullQualityPass={
        <MiniatureLens
          smoothAO
          profile={inArdiRelief || inScanBeat ? "cinematic" : "production"}
          focus={focusDist}
        />
      }
      camera={{ position: [-1.88, 1.48, -0.55], fov: 42 }}
    >
      {inScanBeat ? (
        /* Unoccluded front-3/4 rack-side scanning shot: Ardi's face, clipboard, scanner & red laser hitting carton clearly! */
        <CinematicCameraRig
          fromPosition={[-1.95, 1.48, -0.45]}
          toPosition={[-1.68, 1.44, -0.32]}
          fromTarget={[-0.78, 1.22, -1.94]}
          toTarget={[-0.84, 1.22, -1.98]}
          fromFov={43}
          toFov={41}
          startFrame={0}
          endFrame={SCAN_END}
          easing="easeInOut"
          handheldDrift={0.012}
        />
      ) : inArdiRelief ? (
        /* Warm relieved 3/4 MCU with green-tagged tidy racks behind */
        <CinematicCameraRig
          fromPosition={[0.52, 1.46, 2.95]}
          toPosition={[0.36, 1.44, 2.7]}
          fromTarget={[0.1, 1.26, 0.72]}
          toTarget={[0.08, 1.26, 0.72]}
          fromFov={41}
          toFov={39.5}
          startFrame={ARDI_TURN_START}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
          handheldDrift={0.01}
        />
      ) : (
        /* Dynamic front-diagonal aisle tracking shot keeping Ardi cleanly centered throughout his walk */
        <CinematicCameraRig
          fromPosition={[-0.18, 1.48, 3.85]}
          toPosition={[0.52, 1.45, 3.55]}
          fromTarget={[-0.3, 1.12, 0.74]}
          toTarget={[0.32, 1.12, 0.74]}
          fov={43}
          startFrame={SCAN_END}
          endFrame={ARDI_TURN_START}
          easing="easeOut"
          handheldDrift={0.015}
        />
      )}

      <WarehouseLighting3D mood="day" />
      <WarehouseSet3D
        tidiness={tidiness}
        mood="day"
        clockProgress={0.24}
        deskLayout="side"
        showReceivingBox={inArdiRelief}
        hideSideDesk={inScanBeat}
      />

      {inScanBeat ? (
        <WarehouseWorker3D
          role="ardi"
          position={[-0.58, 0, -1.78]}
          rotation={[0, -2.18, 0]}
          pose="scanning_rack"
          expression="focused"
          feeling={{ focus: 0.92, smile: tidiness * 0.25 }}
          headYaw={scanHeadLook}
          headPitch={0.04}
          eyeGaze={[scanHeadLook * 0.65, 0.04]}
        />
      ) : inArdiRelief ? (
        <WarehouseWorker3D
          role="ardi"
          position={[0.08, 0, 0.72]}
          rotation={[0, 0.22, 0]}
          pose="standing_clipboard"
          expression="relieved"
          feeling={{ smile: 0.76, focus: 0.2 }}
          isTalking={ardiTalking}
          mouthOpen={ardiMouth}
          headYaw={Math.sin((frame - ARDI_TURN_START) * 0.06) * 0.08}
          eyeGaze={[0.06, 0.04]}
        />
      ) : (
        <WarehouseWorker3D
          role="ardi"
          position={[boxCarryX, 0, 0.74]}
          rotation={[0, 0.58, 0]}
          pose="carrying_box"
          expression="focused"
          feeling={{ focus: 0.75, smile: 0.25 }}
          walkPhase={carryWalkPhase}
          walkVelocity={carryWalkVel}
          headYaw={-0.18}
          eyeGaze={[-0.14, 0.0]}
        />
      )}
    </StudioCanvas3D>
  );
};

export const Scene03PelanRapi: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfd6dd" }}>
      <Scene03World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={36} durationInFrames={16}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_barcode_scan.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={110} durationInFrames={16}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_barcode_scan.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={SCAN_END + 14} durationInFrames={18}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_footstep_concrete.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={SCAN_END + 42} durationInFrames={18}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_footstep_concrete.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={ARDI_TURN_START - 12} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_box_thud.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={ARDI_TURN_START - 4} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.3} />
      </Sequence>

      <BeatLabelPill
        enterFrame={ARDI_TURN_START - 8}
        exitFrame={SCENE.durationInFrames - 8}
        title="STOK & ARSIP TERTATA"
        subtitle="Pelan-pelan mulai rapi"
        accent="green"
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
