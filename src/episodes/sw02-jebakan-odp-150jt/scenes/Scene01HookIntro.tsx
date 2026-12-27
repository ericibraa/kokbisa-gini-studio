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
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { PakHendraCharacter3D, RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { MeetingRoomSet } from "../../../shared/three/sets/MeetingRoomSet3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getKeywordStartFrame,
  getSceneMouthOpen,
  getSw02SceneTiming,
  isSpeakerTurnActive,
  SW02_EMPHASIS_PHRASES,
  SW02_EMPHASIS_WORDS,
  SW02_SPEAKER_COLORS,
} from "../data";
import { HookPill, SenderTagPill } from "../Sw02Overlays";

const SCENE = getSw02SceneTiming("s1_hook_intro");
const CUT_TO_IJAL = getKeywordStartFrame(SCENE, "spesial", Math.round(SCENE.durationInFrames * 0.56));

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const inHostIntro = frame >= CUT_TO_IJAL;

  // Brief impact shake on frame 6..12 when HookPill slams down
  const shakeX =
    frame >= 6 && frame <= 13
      ? Math.sin(frame * 3.1) * interpolate(frame, [6, 13], [0.06, 0], { extrapolateRight: "clamp" })
      : 0;

  if (!inHostIntro) {
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: [0.0, 1.54, 4.15], fov: 46 }}
      >
        <CinematicCameraRig
          fromPosition={[shakeX, 1.56, 4.32]}
          toPosition={[shakeX * 0.25, 1.5, 3.72]}
          fromTarget={[0.0, 1.32, 0.08]}
          toTarget={[0.0, 1.32, 0.08]}
          startFrame={0}
          endFrame={Math.max(1, CUT_TO_IJAL)}
          easing="easeOut"
        />
        <ThreePointLighting3D
          mood="tense_dim"
          tenseMix={0.58}
          keyPosition={[2.4, 4.8, 3.2]}
          rimPosition={[-2.2, 3.6, -2.4]}
        />
        <pointLight position={[-1.05, 1.85, 1.45]} intensity={1.45} distance={4.4} decay={1.2} color="#14b8a6" />
        <pointLight position={[1.05, 1.72, 1.4]} intensity={1.55} distance={4.4} decay={1.2} color="#ef4444" />
        <MeetingRoomSet preset="hrd_formal" season3Quality showResignationLetter={false} />
        <RakaCharacter3D
          position={[-0.7, 0, 0.3]}
          rotation={[0, 0.38, 0]}
          pose="scratching_head"
          expression="shocked"
          mouthPreset="shock_o"
          headset={false}
          season3Quality
        />
        <PakHendraCharacter3D
          position={[0.72, 0, 0.16]}
          rotation={[0, -0.4, 0]}
          carryingPapers
          expression="neutral"
          headYaw={-0.12}
          season3Quality
        />
      </StudioCanvas3D>
    );
  }

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: [0.46, 1.44, 2.66], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={[0.46, 1.44, 2.72]}
        toPosition={[0.4, 1.42, 2.48]}
        fromTarget={[0.74, 1.32, 0.14]}
        toTarget={[0.74, 1.32, 0.14]}
        startFrame={CUT_TO_IJAL}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />
      <ThreePointLighting3D
        mood="tense_dim"
        tenseMix={0.25}
        keyPosition={[2.4, 4.8, 3.2]}
        rimPosition={[-1.8, 3.6, -2.2]}
      />
      <pointLight position={[-0.4, 1.85, 1.6]} intensity={1.0} distance={4.2} decay={1.1} color="#14b8a6" />
      <OfficeDeskSet
        mood="tense_dim"
        officeVariant="legacy"
        overtimeLevel={0}
        loleChairPosition={[-1.42, 0, 0.16]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.14]}
        ijalChairRotationY={-0.32}
      />
      <IjalCharacter3D
        position={[0.75, 0.08, 0.14]}
        rotation={[0, -0.32, 0]}
        pose="sitting_holding_phone"
        sitProgress={1}
        phoneScreenLit
        phoneGlowScale={0.95}
        expression="curious"
        isTalking={ijalTalking}
        mouthPreset={ijalTalking ? "open_talk" : "smile"}
        mouthOpen={ijalMouth}
        browLift={0.015}
        eyeGaze={[0, 0.06]}
        showLanyard
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene01HookIntro: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene01World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={6} durationInFrames={36}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_bass_drop.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={CUT_TO_IJAL} durationInFrames={28}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_wa_incoming.wav")} volume={0.42} />
      </Sequence>

      <HookPill
        enterFrame={0}
        exitFrame={CUT_TO_IJAL - 4}
        topText="GAJI 5,9 JT"
        bottomText="DENDA 150 JT"
      />
      <SenderTagPill
        enterFrame={CUT_TO_IJAL + 4}
        exitFrame={SCENE.durationInFrames - 4}
        label="FAJAR • SAMARAN"
        sublabel="CURHAT ANONIM • DM"
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={SW02_SPEAKER_COLORS}
        emphasisWords={SW02_EMPHASIS_WORDS}
        emphasisPhrases={SW02_EMPHASIS_PHRASES}
        style={{ bottom: 350, left: 64, right: 148 }}
      />
    </AbsoluteFill>
  );
};
