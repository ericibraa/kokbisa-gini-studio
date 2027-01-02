import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { useThree } from "@react-three/fiber";
import { ShotCamera } from "../../shared/three/universe/ShotCamera";
import { MiniatureLens } from "../../shared/three/universe/MiniatureLens";
import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { displayFont } from "../../shared/lib/fonts";
import { Cast } from "./Cast";
import { shots } from "./shots";
import timing from "./timing.json";
export const frames = timing.totalDurationInFrames;
const scenes = timing.scenes.map((s, i) => ({
  ...s,
  start: timing.scenes.slice(0, i).reduce((v, t) => v + t.durationInFrames, 0),
}));
const areas = ["home", "terrace", "corner", "frontage"] as const;
// The insert lens sits above the keyboard, just ahead of Raka.
function Lens({ insert }: { insert: boolean }) {
  const camera = useThree((state) => state.camera);
  camera.near = insert ? 0.052 : 0.08;
  camera.updateProjectionMatrix();
  return null;
}
export function JabatanApa({ hideHook = false }: { hideHook?: boolean } = {}) {
  const f = useCurrentFrame(),
    { width, height } = useVideoConfig();
  const list = shots(f),
    shot = list.filter((s) => s.start <= f).at(-1)!;
  const scene = scenes.filter((s) => s.start <= f).at(-1)!;
  const local = f - scene.start;
  const mouth = (who: "Ijal" | "Raka") =>
    scene.speakerTurns.some(
      (turn) =>
        turn.speaker === who &&
        local >= turn.startFrame &&
        local < turn.endFrame,
    )
      ? scene.mouthEnvelopeBySpeaker[who][local]
      : 0;
  return (
    <AbsoluteFill>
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
            focus={Math.hypot(...shot.from) * 0.95}
          />
        }
      >
        <Lens insert={shot.framing === "ots"} />
        <ShotCamera shots={list} duration={frames} />
        <Neighborhood
          areas={areas}
          profile="production"
          quality="pagi"
          insideGate
          patio
        >
          <directionalLight
            position={[2, 2, 7]}
            color="#ffead4"
            intensity={0.42}
          />
          <pointLight
            position={[2.8, 2.2, 1.89]}
            intensity={1.48}
            color="#f0f7ff"
            distance={4}
            decay={1.3}
          />
          <Cast f={f} raka={mouth("Raka")} ijal={mouth("Ijal")} />
        </Neighborhood>
      </StudioCanvas3D>
      {!hideHook && f < 107 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            width: "100%",
            padding: "132px 0 96px",
            background: "linear-gradient(#11202de8,transparent)",
            textAlign: "center",
            fontFamily: displayFont,
            fontSize: 62,
            lineHeight: 1.08,
            color: "white",
            fontWeight: 700,
            WebkitTextStroke: "12px #192633",
            paintOrder: "stroke fill",
            opacity: Math.min(1, (107 - f) / 10),
          }}
        >
          DULU PUNYA ANAK BUAH.
          <br />
          <span style={{ fontSize: 81, color: "#ffda6c" }}>LAMAR JUNIOR?</span>
        </div>
      )}
      {scenes.map((s) => (
        <Sequence
          layout="none"
          name={s.name}
          key={s.id}
          from={s.start + s.voDelayFrames}
          durationInFrames={s.voDurationFrames}
        >
          <Audio src={staticFile(s.audioFile)} />
          <FloatingCaptions
            captions={s.captions}
            showSpeakerLabel
            speakerColors={{ Raka: "#8ddcfa", Ijal: "#c7a6ff" }}
            style={{
              bottom: 350,
              left: 60,
              right: 60,
              filter: "drop-shadow(0 6px 14px rgba(0,0,0,.86))",
            }}
          />
        </Sequence>
      ))}
      <Audio
        src={staticFile("episodes/dunia-ijal-mulai-dari-nol-p2/sfx/astra.wav")}
      />
    </AbsoluteFill>
  );
}
