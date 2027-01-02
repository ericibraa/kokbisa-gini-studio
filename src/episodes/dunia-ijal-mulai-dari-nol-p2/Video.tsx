import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { displayFont } from "../../shared/lib/fonts";
import { StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import { Bicycle } from "../../shared/three/sets/lane/Bicycle";
import { schoolRun } from "../../shared/three/sets/lane/mobility";
import { MiniatureLens } from "../../shared/three/universe/MiniatureLens";
import { ShotCamera } from "../../shared/three/universe/ShotCamera";
import { CastP2 } from "./Cast";
import { duration, P2_SPEAKER_COLORS, p2Shots, timeline } from "./direction";
import { PatioP2 } from "./Props";

export { duration as p2Duration };

const patioAreas = ["home", "terrace", "frontage"] as const;

function PorchBounce() {
  return (
    <>
      <pointLight position={[2, 1.55, 1.65]} color="#ffddb6" intensity={0.44} distance={4.4} />
      <pointLight position={[1.1, 1.35, 0.85]} color="#fff3dc" intensity={0.28} distance={3.6} />
    </>
  );
}

export const MulaiDariNolP2: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const shot = p2Shots.filter((s) => s.start <= f).at(-1) ?? p2Shots[0];
  const profile =
    shot.framing === "closeUp" || shot.framing === "ots" ? "cinematic" : "production";
  const focusDist = Math.max(0.65, Math.hypot(...shot.from) * 0.96);

  return (
    <AbsoluteFill style={{ backgroundColor: "#dce6ef" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.08}
        supportsFastPreview
        fullQualityPass={
          <MiniatureLens smoothAO profile={profile} focus={focusDist} />
        }
      >
        <ShotCamera shots={p2Shots} duration={duration} />
        <Neighborhood
          quality="pagi"
          profile={profile}
          areas={[...patioAreas]}
          patio
          insideGate
        >
          {/* Subtle living kampung bicycle passing in the lane during wider moments */}
          <Bicycle
            cue={{
              ...schoolRun,
              start: 140,
              from: [-7.8, 4.92],
              slowSpeed: 0.072,
              visible: [140, 420],
            }}
          />
          <Bicycle
            cue={{
              ...schoolRun,
              start: 3180,
              from: [-7.2, 4.92],
              slowSpeed: 0.068,
              visible: [3180, 3324],
            }}
          />
          <directionalLight position={[2, 2.2, 6.8]} color="#ffead4" intensity={0.36} />
          <PorchBounce />
          <PatioP2 f={f} />
          <CastP2 f={f} />
        </Neighborhood>
      </StudioCanvas3D>

      {/* Hook 0..88f matching P1 typography & top safe-zone */}
      {f < 88 ? (
        <div
          style={{
            position: "absolute",
            inset: "0 0 auto",
            padding: "142px 44px 96px",
            background: "linear-gradient(#10152bd4, transparent)",
            fontFamily: displayFont,
            fontWeight: 700,
            textAlign: "center",
            fontSize: 64,
            lineHeight: 1.04,
            WebkitTextStroke: "11px #182238",
            paintOrder: "stroke fill",
            color: "white",
            textShadow: "0 8px 14px #20193196",
            pointerEvents: "none",
          }}
        >
          DULU PUNYA ANAK BUAH.
          <br />
          <span style={{ color: "#ffce4a", fontSize: 78 }}>
            SEKARANG LAMAR JUNIOR?
          </span>
        </div>
      ) : null}

      {/* V2.10A contact-driven stereo Foley & morning kampung ambience stem */}
      <Audio
        src={staticFile("episodes/dunia-ijal-mulai-dari-nol-p2/sfx/foley-p2.wav")}
        volume={0.95}
      />

      {/* Locked VO scenes + synced FloatingCaptions (delay applied once) */}
      {timeline
        .filter((s) => s.audioFile)
        .map((s) => (
          <Sequence
            layout="none"
            key={s.id}
            from={s.start + s.voDelayFrames}
            durationInFrames={s.voDurationFrames}
            name={s.name}
          >
            <Audio src={staticFile(s.audioFile)} volume={1.0} />
            <FloatingCaptions
              captions={s.captions}
              showSpeakerLabel
              speakerColors={P2_SPEAKER_COLORS}
              style={{ bottom: 320, left: 60, right: 60 }}
            />
          </Sequence>
        ))}
    </AbsoluteFill>
  );
};
