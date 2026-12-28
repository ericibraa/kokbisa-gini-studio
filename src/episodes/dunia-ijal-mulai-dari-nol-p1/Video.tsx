import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { useThree } from "@react-three/fiber";
import { StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { ShotCamera, type Shot } from "../../shared/three/universe/ShotCamera";
import { Veranda } from "../../shared/three/sets/lane/Frontages";
import { Gardener } from "../../shared/three/sets/lane/Gardener";
import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { displayFont } from "../../shared/lib/fonts";
import { timeline, shots } from "./direction";
import { Cast, handset } from "./Cast";
import { Patio } from "./Props";
import timing from "./timing.json";
export const duration = timing.totalDurationInFrames;

function Camera({ list, shot }: { list: [Shot, ...Shot[]]; shot: Shot }) {
  const camera = useThree((s) => s.camera);
  // Clear the porch behind the tracking lens, without slicing the tabletop.
  camera.near = shot.start === 805 ? 1.35 : shot.start === 877 ? 1.52 : 0.1;
  camera.updateProjectionMatrix();
  return <ShotCamera shots={list} duration={duration} />;
}
export function KursiKetiga() {
  const f = useCurrentFrame();
  const list = shots(f, handset(0));
  const shot = list.filter((s) => s.start <= f).at(-1)!;
  const single = shot.framing === "closeUp" && shot.start >= 949;
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.17}
      >
        <Camera list={list} shot={shot} />
        <Neighborhood patio insideGate={(f >= 336 && f < 593) || f >= 919}>
          {f >= 805 && (
            <group position={[-0.14, 0, 8.91]} rotation={[0, Math.PI, 0]}>
              <Veranda color="#78a6aa" />
            </group>
          )}
          <Gardener
            cue={{ frame: Math.max(0, f - 200), direction: 0, speech: 0 }}
          />
          <Patio f={f} />
          <Cast
            f={f}
            reverse={
              single
                ? Math.sign(shot.from[0]) * Number(Math.abs(shot.from[0]) > 1)
                : 0
            }
          />
        </Neighborhood>
      </StudioCanvas3D>
      {f < 87 && (
        <div
          style={{
            position: "absolute",
            inset: "0 0 auto",
            padding: "139px 40px 98px",
            background: "linear-gradient(#10152bd9,transparent)",
            fontFamily: displayFont,
            fontWeight: 700,
            textAlign: "center",
            fontSize: 68,
            lineHeight: 1.02,
            WebkitTextStroke: "12px #182238",
            paintOrder: "stroke fill",
            color: "white",
            textShadow: "0 8px 12px #20193196",
          }}
        >
          TAHUN BARU, TEMAN
          <br />
          UDAH PUNYA ARAH.
          <br />
          <span style={{ color: "#ffce4a", fontSize: 90 }}>GUA BELUM.</span>
        </div>
      )}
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
            <Audio src={staticFile(s.audioFile)} />
            <FloatingCaptions
              captions={s.captions}
              showSpeakerLabel
              speakerColors={{
                Raka: "#8ddcfa",
                Ijal: "#c7a6ff",
                Lole: "#ffa58b",
              }}
              style={{
                bottom: f >= 87 && f < 192 ? 1620 : 420,
                left: 60,
                right: 60,
                filter: "drop-shadow(0 6px 14px rgba(0,0,0,.86))",
              }}
            />
          </Sequence>
        ))}
      <Audio
        src={staticFile("episodes/dunia-ijal-mulai-dari-nol-p1/sfx/foley.wav")}
      />
    </AbsoluteFill>
  );
}
