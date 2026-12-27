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
import { RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeExteriorStreetSet } from "../../../shared/three/sets/OfficeExteriorStreetSet3D";
import {
  getKeywordStartFrame,
  getSw02SceneTiming,
  SW02_EMPHASIS_PHRASES,
  SW02_EMPHASIS_WORDS,
  SW02_SPEAKER_COLORS,
} from "../data";
import { ContractTimelineCard } from "../Sw02Overlays";

const SCENE = getSw02SceneTiming("s4_resign_pulang");
const PULANG_FRAME = getKeywordStartFrame(SCENE, "oktober", Math.round(SCENE.durationInFrames * 0.66));

const Scene04World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const inReturn = frame >= PULANG_FRAME;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: [0.0, 1.54, 3.9], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={[0.18, 1.56, 4.15]}
        toPosition={[-0.1, 1.48, 3.55]}
        fromTarget={[0.0, 1.28, 0.2]}
        toTarget={[0.0, 1.3, 0.2]}
        startFrame={0}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />
      <ThreePointLighting3D
        mood={inReturn ? "sunset_orange" : "morning_bright"}
        keyPosition={[1.6, 5.6, 4.8]}
        rimPosition={[-2.0, 3.6, -2.0]}
      />
      <OfficeExteriorStreetSet
        enhancedLook
        lightingPreset={inReturn ? "sunset_orange" : "daylight"}
        doorOpenProgress={0.85}
      />
      <RakaCharacter3D
        position={[-0.18, 0, 0.36]}
        rotation={[0, 0.12, 0]}
        pose="idle"
        expression="friendly"
        headset={false}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene04ResignPulang: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene04World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={4} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.4} />
      </Sequence>
      <Sequence durationInFrames={SCENE.durationInFrames}>
        <Audio
          loop
          src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_outdoor_breeze_city.wav")}
          volume={0.18}
        />
      </Sequence>
      <Sequence from={PULANG_FRAME} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.42} />
      </Sequence>

      <ContractTimelineCard
        enterFrame={4}
        exitFrame={PULANG_FRAME - 4}
        mode="odp"
        headline="PERTENGAHAN 2024 • SISA ~1 THN"
        bigValue="CABUT KE LUAR NEGERI"
        subtext="Nekat resign buat lanjut kuliah meski ijazah masih nyangkut"
      />

      <ContractTimelineCard
        enterFrame={PULANG_FRAME}
        exitFrame={SCENE.durationInFrames - 4}
        mode="odp"
        headline="OKTOBER 2025 • LULUS & KERJA"
        bigValue="PULANG AMBIL IJAZAH"
        subtext="Urus paklaring & ambil ijazah asli di ruang HRD"
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={SW02_SPEAKER_COLORS}
        emphasisWords={SW02_EMPHASIS_WORDS}
        emphasisPhrases={SW02_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 64, right: 148 }}
      />
    </AbsoluteFill>
  );
};
