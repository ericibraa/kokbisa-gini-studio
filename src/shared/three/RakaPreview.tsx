import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { MathUtils } from "three";
import { displayFont } from "../lib/fonts";
import { LoleCharacter3D, RakaCharacter3D } from "./OfficeCharacters3D";
import { IjalCharacter3D } from "./IjalCharacter3D";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";
import { Neighborhood } from "./sets/lane/Neighborhood";
import { MiniatureLens } from "./universe/MiniatureLens";
import {
  dialogue,
  timeline,
} from "../../episodes/dunia-ijal-mulai-dari-nol-p1/direction";
const scene = timeline.find((s) => s.id === "s5_mulai_satu_langkah")!;
const start = 360;
export const rakaFrames = start + scene.durationInFrames;
const areas = ["home", "terrace"] as const;
type View = "legacy" | "premium";
const finalLole = {
  season3Quality: true,
  outfit: "casual",
  bodyVariant: "premium",
  hairStyle: "classic",
  eyeStyle: "alert",
} as const;
function motion(f: number) {
  const step = (a: number, b: number) => MathUtils.smoothstep(f, a, b);
  return {
    step,
    beat: (a: number, b: number, c: number, d: number) =>
      step(a, b) - step(c, d),
  };
}
function Study({ f, view }: { f: number; view: View }) {
  const { step, beat } = motion(f);
  const doubt = beat(27, 46, 75, 96),
    sad = beat(71, 96, 116, 149),
    relief = beat(116, 144, 164, 180);
  const smile = beat(44, 58, 65, 82) * 0.45 + relief * 0.91;
  const seat = f >= 270;
  const wave = beat(190, 211, 229, 250);
  const look = beat(28, 34, 57, 64);
  const check = beat(277, 294, 314, 331);
  const yaw =
    f < 180
      ? 0.66 * step(35, 65) - 0.89 * step(114, 151)
      : seat
        ? -0.22
        : -1.55 + 3.1 * step(185, 262);
  return (
    <>
      {seat && (
        <group position={[1.05, 0.151, 2.8]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.19, 0.18, 0.04, 32]} />
            <meshStandardMaterial color="#986042" />
          </mesh>
          <mesh position={[0, -0.082, 0]}>
            <cylinderGeometry args={[0.11, 0.13, 0.135, 24]} />
            <meshStandardMaterial color="#694231" />
          </mesh>
        </group>
      )}
      <RakaCharacter3D
        season3Quality
        scale={1}
        bodyVariant={view}
        position={[0.98, 0, 3.1]}
        rotation={[0, yaw, 0]}
        idleSeed={0.55}
        pose={seat ? "sitting_phone" : "idle"}
        sitProgress={seat ? 1 : undefined}
        plantFeet={seat}
        casual={seat}
        expression={
          smile > 0.25 ? "friendly" : doubt > 0.4 ? "awkward" : "neutral"
        }
        worried={sad > 0.48}
        feeling={{ doubt, sad, smile, relief }}
        headYaw={-0.13 * look + 0.23 * check - 0.24 * step(313, 342)}
        gaze={[
          0.009 * look + 0.008 * check - 0.009 * step(311, 317),
          -0.011 * sad - 0.006 * doubt - 0.013 * check,
        ]}
        headPitch={
          0.13 * sad + 0.05 * doubt - 0.06 * relief + 0.27 * check + 0.04 * wave
        }
        headRoll={-0.063 * doubt + 0.044 * relief}
        browLift={0.009 * doubt + 0.004 * wave}
        torsoPitch={0.09 * sad + 0.06 * doubt - 0.025 * relief + 0.1 * check}
        rightArmOverride={
          seat
            ? undefined
            : {
                shoulder: [-0.08 - 0.69 * wave, 0, 0.13 + 0.19 * wave],
                elbowPitch: -0.22 - 1.1 * wave,
                handOpen: 0.92 * wave,
              }
        }
        leftArmOverride={
          seat
            ? undefined
            : {
                shoulder: [-0.09 - 0.24 * wave, 0, -0.15],
                elbowPitch: -0.2 - 0.51 * wave,
              }
        }
      />
    </>
  );
}
function Trio({ t }: { t: number }) {
  const say = dialogue(scene.start + t);
  const { step, beat } = motion(t);
  const ask = beat(3, 25, 90, 121),
    yes = beat(113, 137, 170, 201),
    joke = beat(192, 206, 275, 302);
  const toLole = step(193, 215),
    ease = step(132, 182),
    answer = beat(290, 314, 352, 384);
  const avert = beat(26, 36, 51, 72);
  const nod = beat(142, 154, 157, 174) + beat(313, 321, 326, 339);
  return (
    <>
      <IjalCharacter3D
        season3Quality
        fittedHoodie
        outfit="casual"
        bodyVariant="premium"
        headStudy="twoBlock"
        position={[0.01, 0, 3.22]}
        rotation={[0, 0.91, 0]}
        headYaw={0.36 - 0.23 * joke}
        eyeGaze={[0.69, -0.04]}
        headPitch={0.08 * yes - 0.04 * answer}
        mouthOpen={say("Ijal")}
        mouthPreset="smile"
        feeling={{
          smile: 0.37 + 0.38 * yes + 0.31 * answer,
          doubt: 0,
          surprise: 0,
          laugh: 0,
        }}
        rightArmOverride={{
          shoulder: [-0.18 - 0.48 * yes, 0, 0.16],
          elbowPitch: -0.26 - 0.87 * yes,
          handOpen: yes,
        }}
      />
      <RakaCharacter3D
        season3Quality
        casual
        scale={1}
        bodyVariant="premium"
        expression="neutral"
        position={[0.98, 0, 3.02]}
        rotation={[0, -0.39 + 0.78 * toLole, 0]}
        headYaw={-0.36 + 0.72 * toLole + 0.18 * avert}
        headPitch={0.11 * avert + 0.036 * ask - 0.019 * ease + 0.09 * nod}
        headRoll={-0.04 * ask + 0.025 * yes + 0.046 * joke}
        torsoPitch={0.055 * ask - 0.02 * ease + 0.033 * answer}
        gaze={[
          -0.012 + 0.024 * step(190, 198) + 0.009 * avert,
          -0.01 * avert + 0.0005 * ease,
        ]}
        feeling={{
          doubt: 0.6 * (1 - ease),
          sad: 0.18 * (1 - ease),
          smile: 0.12 + 0.47 * ease + 0.31 * answer,
          relief: 0.56 * ease,
        }}
        mouthOpen={say("Raka")}
        browLift={0.008 * ask + 0.009 * answer}
        leftArmOverride={{
          shoulder: [-0.18 - 0.35 * ask, 0.08, -0.12 - 0.12 * ask],
          elbowPitch: -0.35 - 0.81 * ask,
          handOpen: 0.47 * ask,
        }}
        rightArmOverride={{
          shoulder: [-0.19 - 0.53 * answer, 0, 0.13 + 0.15 * answer],
          elbowPitch: -0.26 - 0.84 * answer,
          handOpen: 0.9 * answer,
        }}
      />
      <LoleCharacter3D
        {...finalLole}
        position={[1.95, 0, 3.22]}
        rotation={[0, -0.9, 0]}
        pose="holding_coffee"
        expression="relaxed"
        headYaw={-0.31 + 0.22 * yes}
        headPitch={0.06 * joke - 0.045 * answer}
        mouthOpen={say("Lole")}
        mouthPreset="smile"
        feeling={{ smile: 0.36 + 0.24 * joke + 0.4 * answer, deadpan: joke }}
        acting={{
          gripCup: true,
          eyeGaze: [-0.66, -0.03],
          headRoll: 0.07 * joke,
          browLift: [0.013 * joke, 0],
        }}
        leftArmOverride={{
          shoulder: [-0.44 - 0.23 * joke, 0.06, -0.18],
          elbowPitch: -0.89 - 0.21 * joke,
        }}
      />
    </>
  );
}
function Panel({
  f,
  view,
  lock = false,
}: {
  f: number;
  view: View;
  lock?: boolean;
}) {
  const trio = f >= start,
    portrait = f < 180;
  const wide = trio || lock;
  const camera: [number, number, number] = [
    0.98,
    portrait ? 1.4 : 1.29,
    trio ? 6.38 : portrait ? 5.27 : 7.03,
  ];
  const y = trio ? 1.12 : portrait ? 1.37 : f >= 270 ? 0.67 : 0.805;
  const evening = f >= 180;
  return (
    <div
      style={{ position: "relative", width: wide ? 1600 : 800, height: 900 }}
    >
      <StudioCanvas3D
        width={wide ? 1600 : 800}
        height={900}
        camera={{ position: camera, fov: 32 }}
        cinematicToneMapping
        toneMappingExposure={1.08}
        fullQualityPass={
          <MiniatureLens
            focus={camera[2] - 3.35}
            profile="cinematic"
            smoothAO
          />
        }
      >
        <CameraRig position={camera} target={[0.98, y, 3.1]} fov={32} />
        <Neighborhood
          quality={evening ? "sore" : "pagi"}
          patio
          areas={areas}
          profile="cinematic"
        >
          {lock ? (
            <LoleCharacter3D
              {...finalLole}
              position={[0.98, 0, 3.1]}
              idleSeed={0}
              expression="flat"
              acting={{ eyeOpen: 1 }}
            />
          ) : trio ? (
            <Trio t={f - start} />
          ) : (
            <Study f={f} view={view} />
          )}
        </Neighborhood>
      </StudioCanvas3D>
      <div
        style={{
          position: "absolute",
          top: 24,
          left: 24,
          borderRadius: 30,
          background: view === "premium" ? "#155269ee" : "#332d43ed",
          color: "white",
          fontFamily: displayFont,
          fontSize: 24,
          padding: "10px 22px",
        }}
      >
        {lock
          ? "Lole · B + mata B+"
          : trio
            ? "Mulai dari Nol · Satu langkah"
            : view === "premium"
              ? "B   Raka Premium"
              : "A   Raka S3"}
      </div>
    </div>
  );
}
export function LoleLock() {
  return <Panel f={0} view="premium" lock />;
}
export function RakaPreview({ view = "both" }: { view?: View | "both" }) {
  const f = useCurrentFrame();
  const panels: View[] =
    f >= start ? ["premium"] : view === "both" ? ["legacy", "premium"] : [view];
  const label =
    f < 30
      ? "Netral"
      : f < 80
        ? "Canggung"
        : f < 120
          ? "Sedih"
          : f < 180
            ? "Lega"
            : f < 270
              ? "Berdiri"
              : f < start
                ? "Duduk · HP"
                : "Ijal   ·   Raka   ·   Lole";
  return (
    <AbsoluteFill
      style={{
        flexDirection: "row",
        justifyContent: "center",
        background: "#242837",
      }}
    >
      <Sequence
        layout="none"
        from={start + scene.voDelayFrames}
        durationInFrames={scene.voDurationFrames}
      >
        <Audio src={staticFile(scene.audioFile)} />
      </Sequence>
      {panels.map((v) => (
        <Panel key={v + String(f >= start)} f={f} view={v} />
      ))}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "#212437",
          height: 60,
          color: "#fff3df",
          fontFamily: displayFont,
          fontSize: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 32px",
        }}
      >
        <span>Raka · 2.5D</span>
        <span>{label}</span>
        <span>{f < 180 ? "Gang · Pagi" : "Gang · Sore"}</span>
      </div>
    </AbsoluteFill>
  );
}
