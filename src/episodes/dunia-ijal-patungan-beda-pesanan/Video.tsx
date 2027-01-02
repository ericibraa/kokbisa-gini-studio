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
import { Diner } from "./Friends";
import { Service } from "./Service";
import { Food } from "./Order";
import { Chair } from "../dunia-ijal-mulai-dari-nol-p1/Props";
import { actor, friends, table, departure, alley, type Friend } from "./stage";
import timing from "./timing.json";

export const frames = timing.totalDurationInFrames;
const scenes = timing.scenes.map((s, i) => ({
  ...s,
  start: timing.scenes.slice(0, i).reduce((n, t) => n + t.durationInFrames, 0),
}));
const areas = ["home", "terrace", "corner", "frontage"] as const;
function Card({ f }: { f: number }) {
  const hook = f < 88;
  const back = f >= 200 && f < 286;
  if (!hook && !back && (f < 995 || f >= 1075)) return null;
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
        <Neighborhood
          areas={areas}
          openShop
          quality="siang"
          profile="production"
        >
          <group position={table}>
            <pointLight
              position={[0.4, 2.74, 1.59]}
              color="#fff6df"
              intensity={2.1}
              distance={5}
              decay={1.6}
            />
            <Service f={f} />
            <Food f={f} />
            {friends.map((name) => {
              const { chair, yaw } = actor(name, Math.min(f, departure - 1));
              return <Chair key={name} at={chair} yaw={yaw} />;
            })}
            <group
              position={f >= departure ? alley : [0, 0, 0]}
              rotation={[0, f >= departure ? -Math.PI / 2 : 0, 0]}
            >
              {friends.map((name) => (
                <Diner key={name} name={name} f={f} speech={speech(name)} />
              ))}
            </group>
          </group>
        </Neighborhood>
      </StudioCanvas3D>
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
      <Audio
        src={staticFile(
          "episodes/dunia-ijal-patungan-beda-pesanan/sfx/patungan.wav",
        )}
      />
    </AbsoluteFill>
  );
}
