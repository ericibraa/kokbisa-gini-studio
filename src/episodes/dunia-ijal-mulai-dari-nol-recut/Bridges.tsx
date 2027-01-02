import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { ShotCamera, type Shot } from "../../shared/three/universe/ShotCamera";
import { MiniatureLens } from "../../shared/three/universe/MiniatureLens";
import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import { Gardener } from "../../shared/three/sets/lane/Gardener";
import { progress } from "../../shared/three/universe/blocking";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { Cast } from "../dunia-ijal-mulai-dari-nol-p1/Cast";
import { Patio } from "../dunia-ijal-mulai-dari-nol-p1/Props";
import { journey } from "../dunia-ijal-mulai-dari-nol-p1/journey";
import timing from "../dunia-ijal-mulai-dari-nol-full/timing.json";
import { displayFont } from "../../shared/lib/fonts";

const areas = ["home", "terrace", "corner", "frontage"] as const;
const intro = timing.scenes[0];
const cut = 93;
const porchStart = 805 - (timing.totalDurationInFrames - cut);
const stem = "episodes/dunia-ijal-mulai-dari-nol-p1/sfx/foley-premium.wav";
function Street({ dawn = false }: { dawn?: boolean }) {
  const t = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  // Match the last hook step, then cut to the porch as Ijal gets up.
  const frame = t < cut ? 87 + t : porchStart + t - cut;
  const x = journey("raka", frame, 0).position[0];
  const shots: [Shot, ...Shot[]] = dawn
    ? [
        {
          start: 0,
          framing: "wide",
          target: [0.6, 1.92, 0.3],
          from: [-2.22, 2.36, 6.73],
          to: [-1.18, 1.26, 5.72],
          fov: 55,
        },
      ]
    : [
        {
          start: 0,
          framing: "tracking",
          target: [x - 0.58, 0.68, 3.46],
          from: [-4.3, 9.65, 2.67],
          to: [-3.27, 4.51, 2.21],
          fov: 53,
        },
        {
          start: cut,
          framing: "wide",
          target: [1.81, 1, 1.26],
          from: [-0.19, 2.31, 5.58],
          to: [-0.93, 1.62, 5.38],
          fov: 54,
        },
      ];
  const light = progress(t, 6, 46);
  return (
    <StudioCanvas3D
      width={width}
      height={height}
      supportsFastPreview
      cinematicToneMapping
      toneMappingExposure={1.08}
      fullQualityPass={
        <MiniatureLens
          smoothAO
          profile="production"
          focus={dawn ? 6.7 : t < cut ? 10 - (4 * t) / cut : 5.8}
        />
      }
    >
      <ShotCamera shots={shots} duration={durationInFrames} />
      <Neighborhood areas={areas} quality="pagi" patio profile="production">
        {dawn ? (
          <pointLight
            position={[1.61, 1.7, -0.7]}
            intensity={22 * (1 - light)}
            distance={3.6}
            color="#ffb259"
          />
        ) : (
          <>
            <directionalLight
              position={[2, 2, 7]}
              color="#ffead4"
              intensity={0.56}
            />
            <Gardener
              cue={{ frame: Math.max(0, frame - 200), direction: 0, speech: 0 }}
            />
            <Cast f={frame} reverse={0} premium />
          </>
        )}
        <Patio f={dawn ? 336 : frame} premium />
      </Neighborhood>
    </StudioCanvas3D>
  );
}
export function Arrival() {
  return (
    <AbsoluteFill>
      <Street />
      <Sequence durationInFrames={cut} layout="none">
        <Audio src={staticFile(stem)} trimBefore={87} />
      </Sequence>
      <Sequence from={cut} layout="none">
        <Audio src={staticFile(stem)} trimBefore={porchStart} />
      </Sequence>
      <Sequence
        from={intro.voDelayFrames}
        durationInFrames={intro.voDurationFrames}
        layout="none"
      >
        <Audio src={staticFile(intro.audioFile)} />
        <FloatingCaptions
          captions={intro.captions}
          showSpeakerLabel
          speakerColors={{ Narator: "#ffdf76" }}
          style={{
            bottom: 350,
            left: 60,
            right: 60,
            filter: "drop-shadow(0 6px 14px rgba(0,0,0,.86))",
          }}
        />
      </Sequence>
      <div
        style={{
          position: "absolute",
          top: 90,
          alignSelf: "center",
          background: "#182537db",
          color: "white",
          fontSize: 44,
          fontFamily: displayFont,
          fontWeight: 700,
          borderRadius: 16,
          padding: "12px 32px",
        }}
      >
        DUNIA IJAL • MULAI DARI NOL
      </div>
    </AbsoluteFill>
  );
}
export function Overnight() {
  const t = useCurrentFrame();
  const light = progress(t, 5, 47);
  return (
    <AbsoluteFill>
      <Street dawn />
      <AbsoluteFill
        style={{
          background: "linear-gradient(#091a42 10%,#243363 76%,#151936)",
          mixBlendMode: "multiply",
          opacity: 0.86 * (1 - light),
        }}
      />
      <AbsoluteFill
        style={{
          background: "linear-gradient(135deg,#ffc778,transparent 70%)",
          opacity: 0.56 * Math.sin(Math.PI * light),
        }}
      />
      <Audio
        src={staticFile("shared/foley/night-0.wav")}
        volume={(f) => 0.18 * progress(f, 0, 4) * (1 - progress(f, 4, 32))}
      />
      <Audio
        src={staticFile("shared/foley/birds-0.wav")}
        volume={(f) => 0.13 * progress(f, 12, 32) * (1 - progress(f, 46, 54))}
      />
    </AbsoluteFill>
  );
}
