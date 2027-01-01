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
import { NewWorkplaceSet3D, WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s6_pintu_baru");
const DOOR_CUT = getSw03KeywordFrame(SCENE, "jabatannya", Math.round(SCENE.durationInFrames * 0.42));

const Scene06World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ardiMouth = getSw03MouthOpen(SCENE, "Ardi", frame);
  const ardiTalking = isSw03SpeakerActive(SCENE, "Ardi", frame);

  // First half: Ardi walks out warehouse exit door (lanyard removed) into warm light
  if (frame < DOOR_CUT) {
    const walkZ = interpolate(frame, [0, DOOR_CUT], [0.4, -2.55], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const doorOpen = interpolate(frame, [Math.max(0, DOOR_CUT - 65), DOOR_CUT - 8], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.04}
        camera={{ position: [0.35, 1.52, 2.3], fov: 46 }}
      >
        <CinematicCameraRig
          fromPosition={[0.45, 1.56, 2.35]}
          toPosition={[0.25, 1.48, 0.35]}
          fromTarget={[0.22, 1.2, -1.2]}
          toTarget={[0.25, 1.18, -3.1]}
          startFrame={0}
          endFrame={DOOR_CUT}
          easing="easeInOut"
        />
        <ThreePointLighting3D mood="office_day" keyPosition={[2.0, 4.4, 3.0]} />
        <WarehouseSet3D tidiness={1} mood="evening" clockProgress={0.55} doorOpenProgress={doorOpen} />
        <WarehouseWorker3D
          role="ardi"
          position={[0.22, 0, walkZ]}
          rotation={[0, Math.PI, 0]}
          pose="walking_out"
          expression="relieved"
          showLanyard={false}
          walkPhase={frame * 0.24}
        />
      </StudioCanvas3D>
    );
  }

  // Second half: Match cut to bright, warm new workplace where Ardi smiles gratefully
  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.12}
      camera={{ position: [0.22, 1.48, 2.48], fov: 44 }}
    >
      <CinematicCameraRig
        fromPosition={[0.35, 1.52, 2.65]}
        toPosition={[0.12, 1.44, 2.18]}
        fromTarget={[0.0, 1.26, 0.45]}
        toTarget={[0.0, 1.28, 0.48]}
        startFrame={DOOR_CUT}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />
      <ThreePointLighting3D
        mood="sunset_orange"
        keyPosition={[2.2, 4.8, 3.4]}
        rimPosition={[-1.8, 3.4, -1.8]}
      />
      <pointLight position={[1.1, 2.1, -1.2]} intensity={1.3} distance={5} color="#fef08a" />
      <NewWorkplaceSet3D />
      <WarehouseWorker3D
        role="ardi"
        position={[0, 0, 0.54]}
        rotation={[0, 0.14, 0]}
        pose="new_office_smile"
        expression="happy"
        showLanyard={false}
        isTalking={ardiTalking}
        mouthOpen={ardiMouth}
      />
    </StudioCanvas3D>
  );
};

export const Scene06PintuBaru: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1b18" }}>
      <Scene06World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={10} durationInFrames={24}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_tape_zip.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={Math.max(0, DOOR_CUT - 18)} durationInFrames={24}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_door_shut.wav")} volume={0.38} />
      </Sequence>

      <BeatLabelPill
        enterFrame={DOOR_CUT + 6}
        exitFrame={SCENE.durationInFrames - 10}
        title="TEMPAT KERJA BARU"
        subtitle="Kesempatan baru • mulai lagi"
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
