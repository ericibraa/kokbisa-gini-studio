import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useMemo } from "react";
import { Object3D } from "three";
import { Audio } from "@remotion/media";
import { useThree } from "@react-three/fiber";
import { StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { ShotCamera, type Shot } from "../../shared/three/universe/ShotCamera";
import { MiniatureLens } from "../../shared/three/universe/MiniatureLens";
import { ResidentActivity } from "../../shared/three/sets/lane/Residents";
import { Bicycle } from "../../shared/three/sets/lane/Bicycle";
import { schoolRun } from "../../shared/three/sets/lane/mobility";
import { lifeMarks } from "../../shared/three/sets/lane/map";
import { actionFrame, chuckles } from "./performance";
import { Gardener } from "../../shared/three/sets/lane/Gardener";
import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { displayFont } from "../../shared/lib/fonts";
import { seats, timeline, shots, premiumShots } from "./direction";
import { Cast, handset } from "./Cast";
import { Patio } from "./Props";
import timing from "./timing.json";
export const duration = timing.totalDurationInFrames;

// The morning sun is behind the third chair. Fill from the open side
// of the porch, fixed in world space even when the camera reverses.
function PorchBounce() {
  const target = useMemo(() => {
    const aim = new Object3D();
    const [x, , z] = seats[0];
    aim.position.set(x + 0.12, 1.42, z);
    return aim;
  }, []);
  return (
    <>
      <primitive object={target} />
      <spotLight
        target={target}
        position={[3.86, 2.72, 1.71]}
        color="#e0edff"
        intensity={3.25}
        penumbra={1}
        angle={0.34}
        decay={0.45}
        distance={5}
      />
    </>
  );
}

function Camera({
  list,
  shot,
  premium,
}: {
  premium: boolean;
  list: [Shot, ...Shot[]];
  shot: Shot;
}) {
  const camera = useThree((s) => s.camera);
  // Clear the porch behind the tracking lens, without slicing the tabletop.
  camera.near =
    shot.start === (premium ? 837 : 805)
      ? 1.35
      : shot.start === 877
        ? 1.52
        : 0.1;
  camera.updateProjectionMatrix();
  return <ShotCamera shots={list} duration={duration} />;
}

// Keep the memoized neighborhood stable between changes of location.
const streetAreas = ["home", "terrace", "corner", "frontage"] as const;
const patioAreas = ["home", "terrace"] as const;

export const KursiKetiga = () => <Episode premium={false} />;
export const PremiumQA = () => <Episode premium />;
function Episode({ premium }: { premium: boolean }) {
  const f = useCurrentFrame();
  const list = (premium ? premiumShots : shots)(f, handset(0, premium));
  const shot = list.filter((s) => s.start <= f).at(-1)!;
  const single = shot.framing === "closeUp" && shot.start >= 949;
  const profile = single || shot.framing === "ots" ? "cinematic" : "production";
  const street = f < 336 || (f >= 593 && f < 919);
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.08}
        supportsFastPreview
        fullQualityPass={
          <MiniatureLens
            smoothAO
            profile={profile}
            focus={Math.hypot(...shot.from) * 0.95}
          />
        }
      >
        <Camera list={list} shot={shot} premium={premium} />
        <Neighborhood
          quality="pagi"
          profile={profile}
          areas={street ? streetAreas : patioAreas}
          patio
          insideGate={(f >= 336 && f < 593) || f >= 919}
        >
          {street && (
            <>
              <ResidentActivity
                cue={{
                  activity: "sweep",
                  position: lifeMarks.sweep,
                  yaw: Math.PI + 0.24,
                  start: 0,
                  duration: 980,
                  gazeYaw: 0.2,
                  gesture: "wave",
                }}
              />
              <Bicycle
                cue={{
                  ...schoolRun,
                  start: 120,
                  from: [-7.8, 4.92],
                  slowSpeed: 0.074,
                  visible: [120, 375],
                }}
              />
            </>
          )}
          <Gardener
            cue={{ frame: Math.max(0, f - 200), direction: 0, speech: 0 }}
          />
          {premium && (
            <directionalLight
              position={[2, 2, 7]}
              color="#ffead4"
              intensity={street ? 0.56 : 0.34}
            />
          )}
          {!street && <PorchBounce />}
          <Patio f={actionFrame(f)} premium={premium} />
          <Cast
            premium={premium}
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
                bottom:
                  f >= 87 && f < 192 ? 1620 : shot.start === 1340 ? 340 : 420,
                left: 60,
                right: 60,
                filter: "drop-shadow(0 6px 14px rgba(0,0,0,.86))",
              }}
            />
          </Sequence>
        ))}
      {chuckles.map((c) => (
        <Sequence
          layout="none"
          key={c.speaker}
          name={"Tawa " + c.speaker}
          from={c.start}
          durationInFrames={c.levels.length}
        >
          <Audio
            src={staticFile(
              "episodes/dunia-ijal-mulai-dari-nol-p1/audio/sfx_laugh_" +
                c.speaker +
                ".mp3",
            )}
            volume={(t) => c.volume * Math.min(1, (c.levels.length - t) / 5)}
          />
        </Sequence>
      ))}
      <Audio
        src={staticFile(
          premium
            ? "episodes/dunia-ijal-mulai-dari-nol-p1/sfx/foley-premium.wav"
            : "episodes/dunia-ijal-mulai-dari-nol-p1/sfx/foley-revisi.wav",
        )}
      />
    </AbsoluteFill>
  );
}
