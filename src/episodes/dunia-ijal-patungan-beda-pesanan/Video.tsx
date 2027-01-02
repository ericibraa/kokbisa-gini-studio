import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { ShotCamera } from "../../shared/three/universe/ShotCamera";
import { MiniatureLens } from "../../shared/three/universe/MiniatureLens";
import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { displayFont } from "../../shared/lib/fonts";
import { cameras } from "./camera";
import { Diner, closing } from "./Friends";
import { Service } from "./Service";
import { Food } from "./Order";
import { Chair } from "../dunia-ijal-mulai-dari-nol-p1/Props";
import { chairAt, friends, table, type Friend } from "./stage";
import { DiningRoom } from "./DiningRoom";
import timing from "./timing.json";

export const frames = timing.totalDurationInFrames;
const scenes = timing.scenes.map((s, i) => ({
  ...s,
  start: timing.scenes.slice(0, i).reduce((n, t) => n + t.durationInFrames, 0),
}));
const areas = ["home", "terrace", "frontage"] as const;
// A spinning clock bridges the first skip in meal time. The face covers the cut.
function LunchClock({ f }: { f: number }) {
  const t = f - 785;
  if (Math.abs(t) > 11) return null;
  const k = Math.min(1, (12 - Math.abs(t)) / 11);
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          boxSizing: "content-box",
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: "#fff2c8",
          border: "30px solid #126553",
          boxShadow: "0 8px 32px #53281488",
          transform: "scale(" + k * k * k * k * 7 + ")",
          position: "relative",
        }}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 231,
              top: 20,
              width: 18,
              height: 44,
              borderRadius: 9,
              background: "#93512c",
              transformOrigin: "9px 220px",
              transform: "rotate(" + 30 * i + "deg)",
            }}
          />
        ))}
        {[1, 5].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 225,
              bottom: "50%",
              width: 30,
              height: i === 1 ? 109 : 161,
              borderRadius: 15,
              background: i === 1 ? "#193a39" : "#c7451e",
              transformOrigin: "bottom",
              transform: "rotate(" + (t + 13) * i * 5 + "deg)",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
}
function Card({ f }: { f: number }) {
  const hook = f < 88;
  const back = f >= 205 && f < 286;
  if (!hook && !back && (f < 978 || f >= 1075)) return null;
  const end = hook ? 88 : back ? 286 : 1075;
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        width: "100%",
        textAlign: "center",
        fontFamily: displayFont,
        fontWeight: 700,
        color: "#fff8e1",
        padding: "120px 0 86px",
        fontSize: 66,
        lineHeight: 1.04,
        background: "linear-gradient(#102431e6,transparent)",
        opacity: Math.min(1, (end - f) / 8),
        paintOrder: "stroke fill",
        WebkitTextStroke: "11px #172933",
      }}
    >
      {hook ? (
        <>
          <span>PESAN 20 RB,</span>
          <br />
          <span style={{ fontSize: 88, color: "#ffda64" }}>BAYAR 60 RB?</span>
        </>
      ) : (
        <span
          style={{
            background: back ? "#984220" : "#136451",
            padding: "13px 34px",
            borderRadius: 25,
            fontSize: 55,
            WebkitTextStroke: 0,
          }}
        >
          {back ? "TADI, WAKTU PESAN" : "SELESAI MAKAN"}
        </span>
      )}
    </div>
  );
}
export function Patungan() {
  const f = useCurrentFrame(),
    { width, height } = useVideoConfig();
  const list = cameras(f),
    shot = list.filter((s) => s.start <= f).at(-1)!;
  const scene = scenes.filter((s) => s.start <= f).at(-1)!;
  const t = f - scene.start;
  const speech = (name: Friend) =>
    scene.speakerTurns.some(
      (a) => a.speaker === name && t >= a.startFrame && t < a.endFrame,
    )
      ? (scene.mouthEnvelopeBySpeaker[name]?.[t] ?? 0)
      : 0;
  return (
    <AbsoluteFill>
      <StudioCanvas3D
        width={width}
        height={height}
        supportsFastPreview
        cinematicToneMapping
        toneMappingExposure={1.05}
        fullQualityPass={
          <MiniatureLens
            smoothAO
            profile="production"
            focus={Math.hypot(...shot.from) * 0.97}
          />
        }
      >
        <ShotCamera shots={list} duration={frames} />
        <Neighborhood areas={areas} quality="siang" profile="production">
          <group position={table}>
            <pointLight
              position={[0.4, 2.74, 1.59]}
              color="#fff6df"
              intensity={2.1}
              distance={5}
              decay={1.6}
            />
            <DiningRoom />
            <Service f={f} />
            <Food f={f} />
            {friends.map((name) => {
              const { at: chair, yaw } = chairAt(name, f);
              return <Chair key={name} at={chair} yaw={yaw} />;
            })}
            <group>
              {friends.map((name) => (
                <Diner key={name} name={name} f={f} speech={speech(name)} />
              ))}
            </group>
          </group>
        </Neighborhood>
      </StudioCanvas3D>
      <LunchClock f={f} />
      <Card f={f} />
      {scenes.map((s) => (
        <Sequence
          key={s.id}
          name={s.name}
          layout="none"
          from={s.start + s.voDelayFrames}
          durationInFrames={s.voDurationFrames}
        >
          <Audio src={staticFile(s.audioFile)} />
          <FloatingCaptions
            captions={s.captions}
            showSpeakerLabel
            hiddenSpeakers={[]}
            speakerColors={{
              Lole: "#ffbd80",
              Sari: "#86f5cb",
              Mira: "#ff9fb7",
              Narator: "#ffdf76",
            }}
            style={{
              bottom: shot.framing === "ots" ? 301 : 355,
              left: 58,
              right: 58,
              filter: "drop-shadow(0 6px 14px rgba(0,0,0,.86))",
            }}
          />
        </Sequence>
      ))}
      {closing.map((a) => (
        <Sequence
          key={a.id}
          name={a.id}
          layout="none"
          from={a.start}
          durationInFrames={a.duration_frames}
        >
          <Audio src={staticFile(a.file.slice(7))} volume={0.64} />
        </Sequence>
      ))}
      <Audio
        src={staticFile(
          "episodes/dunia-ijal-patungan-beda-pesanan/sfx/patungan.wav",
        )}
      />
    </AbsoluteFill>
  );
}
