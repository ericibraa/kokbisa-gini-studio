import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { MathUtils } from "three";
import { displayFont, bodyFont } from "../lib/fonts";
import { LoleCharacter3D } from "./OfficeCharacters3D";
import { IjalCharacter3D } from "./IjalCharacter3D";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";
import { Neighborhood } from "./sets/lane/Neighborhood";
import { MiniatureLens } from "./universe/MiniatureLens";
import {
  dialogue,
  timeline,
} from "../../episodes/dunia-ijal-mulai-dari-nol-p1/direction";

const scene = timeline.find((s) => s.id === "s2a_kursi_kosong")!;
const duoStart = 480;
export const loleFrames = duoStart + scene.durationInFrames;
const areas = ["home", "terrace"] as const;
type Variant = "legacy" | "premium";
type Point = [number, number, number];
const labels = ["Datar", "Senyum", "Kaget", "Lirik", "Kedip", "Sedih", "Tawa"];

function Chair() {
  return (
    <group position={[0.98, 0.151, 2.807]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.181, 0.176, 0.042, 40]} />
        <meshStandardMaterial color="#558884" />
      </mesh>
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => (
          <mesh
            key={x + " " + z}
            position={[x * 0.09, -0.084, z * 0.09]}
            castShadow
          >
            <cylinderGeometry args={[0.022, 0.018, 0.132, 12]} />
            <meshStandardMaterial color="#713820" />
          </mesh>
        )),
      )}
    </group>
  );
}

function Acting({ f, variant }: { f: number; variant: Variant }) {
  const step = (a: number, b: number) => MathUtils.smoothstep(f, a, b);
  const beat = (n: number) => step(n, n + 11) - step(n + 19, n + 30);
  const smile = beat(30),
    surprise = beat(60),
    look = beat(90),
    sad = beat(150),
    laugh = beat(180);
  const close = step(130, 134) - step(136, 142);
  const shake = laugh * Math.sin(0.49 * f);
  const sit = 1 - step(320, 367),
    load = step(305, 328) - step(335, 379);
  const toast = step(361, 386) - step(390, 417);
  const phone = f >= 420;
  const rise = f >= 300 && f < 420;
  const yaw =
    f < 210
      ? -0.68 * step(78, 103)
      : f < 300
        ? -2 * Math.PI * step(213, 297)
        : phone
          ? 0.49
          : -0.58;
  return (
    <>
      {rise && <Chair />}
      <LoleCharacter3D
        season3Quality
        outfit="casual"
        bodyVariant={variant}
        idleSeed={0}
        position={[0.98, 0, 3.1]}
        rotation={[0, yaw, 0]}
        pose={rise ? "sitting_coffee" : f >= 300 ? "holding_coffee" : "idle"}
        holdingCup={f >= 300 && !phone}
        holdingPhoneRight={phone}
        plantFeet={rise}
        sitProgress={rise ? sit : undefined}
        expression={
          f >= 60 && f < 90
            ? "shocked"
            : f >= 150 && f < 180
              ? "serious"
              : f >= 30
                ? "relaxed"
                : "flat"
        }
        mouthPreset={
          f < 30 || (f >= 90 && f < 180)
            ? "neutral"
            : f >= 60 && f < 90
              ? "shock_o"
              : "smile"
        }
        mouthOpen={0.31 * smile + 0.68 * surprise + 0.76 * laugh + 0.19 * shake}
        feeling={{ smile: smile + 0.38 * step(208, 230), surprise, laugh, sad }}
        headPitch={
          0.14 * sad -
          0.08 * surprise +
          0.05 * shake -
          0.09 * laugh -
          0.17 * load +
          (phone ? 0.19 : 0)
        }
        headYaw={0.14 * look + 0.08 * smile + (phone ? 0.27 : 0)}
        torsoPitch={
          0.11 * sad -
          0.074 * surprise +
          0.055 * shake +
          0.32 * load +
          0.053 * sit * Number(rise)
        }
        acting={{
          eyeOpen: f < 210 ? 1 - 0.92 * close : undefined,
          eyeGaze: [
            0.91 * look + (phone ? 0.54 : 0),
            -0.52 * sad - (phone ? 0.62 : 0),
          ],
          browLift: [0.021 * look + 0.012 * smile + 0.009 * sad, 0.008 * sad],
          headRoll: -0.065 * look - 0.067 * sad + 0.043 * smile,
          gripCup: true,
        }}
        leftArmOverride={
          f >= 300 && !phone
            ? {
                shoulder: [-0.43 - 0.26 * toast, 0.09, -0.16],
                elbowPitch: -0.86 - 0.31 * toast,
              }
            : undefined
        }
        rightArmOverride={
          phone
            ? undefined
            : {
                shoulder: [
                  -0.11 -
                    0.89 * surprise -
                    0.58 * smile -
                    0.36 * laugh -
                    (rise ? 0.38 * sit : 0),
                  0,
                  0.21 + 0.36 * surprise + 0.11 * load,
                ],
                elbowPitch:
                  -0.28 -
                  1.13 * smile -
                  1.02 * surprise -
                  0.94 * laugh -
                  (rise ? 0.41 * sit : 0),
                handOpen: 0.81 * surprise + 0.6 * smile + 0.25 * load,
              }
        }
      />
    </>
  );
}
function Conversation({ t, variant }: { t: number; variant: Variant }) {
  const say = dialogue(scene.start + t);
  const lole = say("Lole"),
    ijal = say("Ijal");
  const rise = (a: number, b: number) => MathUtils.smoothstep(t, a, b);
  const ask = rise(6, 25) - rise(47, 71),
    listen = rise(58, 80) - rise(132, 154);
  const tell = rise(137, 166) - rise(214, 248);
  const nod = Math.sin((t - 87) * 0.19) * (rise(87, 100) - rise(104, 119));
  return (
    <>
      <IjalCharacter3D
        season3Quality
        fittedHoodie
        bodyVariant="premium"
        headStudy="twoBlock"
        outfit="casual"
        position={[0.448, 0, 3.1]}
        rotation={[0, 0.74, 0]}
        headYaw={0.23 + 0.094 * ask}
        eyeGaze={[0.67, -0.08]}
        mouthOpen={ijal}
        mouthPreset="smile"
        feeling={{
          smile: 0.43 + 0.23 * listen,
          doubt: 0,
          surprise: 0,
          laugh: 0,
        }}
        headPitch={0.065 * ask - 0.035 * listen}
        acting={{ headRoll: 0.052 * ask - 0.024 * tell }}
        rightArmOverride={{
          shoulder: [-0.21 - 0.46 * listen, 0, 0.18],
          elbowPitch: -0.36 - 0.85 * listen - 0.29 * ijal,
          handOpen: listen,
        }}
      />
      <LoleCharacter3D
        season3Quality
        outfit="casual"
        bodyVariant={variant}
        idleSeed={0.63}
        position={[1.512, 0, 3.1]}
        rotation={[0, -0.77, 0]}
        pose="holding_coffee"
        mouthOpen={lole}
        mouthPreset="smile"
        expression="relaxed"
        feeling={{ smile: 0.32 + 0.34 * tell }}
        headYaw={-0.28 + 0.06 * listen}
        headPitch={0.06 * ask + 0.081 * nod - 0.042 * tell}
        torsoPitch={0.036 * ask + 0.059 * tell}
        acting={{
          eyeGaze: [-0.63, -0.08],
          headRoll: -0.079 * ask + 0.048 * tell,
          browLift: [0.025 * ask, 0.014 * tell],
          gripCup: true,
        }}
        leftArmOverride={{
          shoulder: [-0.43 - 0.1 * listen, 0.12, -0.17],
          elbowPitch: -0.84 - 0.26 * listen,
        }}
        rightArmOverride={{
          shoulder: [-0.19 - 0.58 * tell - 0.23 * ask, 0, 0.16 + 0.16 * ask],
          elbowPitch: -0.32 - 0.94 * tell - 0.23 * lole - 0.62 * ask,
          handOpen: tell + 0.62 * ask,
        }}
      />
    </>
  );
}

function Panel({
  variant,
  frame,
  duo,
}: {
  variant: Variant;
  frame: number;
  duo: boolean;
}) {
  const portrait = frame < 210,
    phone = frame >= 420 && !duo;
  const camera: Point = [
    0.98,
    duo ? 1.43 : portrait ? 1.41 : 1.3,
    duo ? 5.32 : portrait ? 5.24 : phone ? 5.91 : 7.08,
  ];
  const y = duo ? 1.235 : portrait ? 1.37 : phone ? 1.05 : 0.786;
  const evening = frame >= 210 && !duo;
  return (
    <div style={{ position: "relative", width: duo ? 1600 : 800, height: 900 }}>
      <StudioCanvas3D
        width={duo ? 1600 : 800}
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
          {duo ? (
            <Conversation t={frame - duoStart} variant={variant} />
          ) : (
            <Acting f={frame} variant={variant} />
          )}
        </Neighborhood>
      </StudioCanvas3D>
      <div
        style={{
          position: "absolute",
          left: 25,
          top: 25,
          fontFamily: displayFont,
          color: "#fff9eb",
          background: variant === "premium" ? "#902639" : "#40324b",
          padding: "9px 22px",
          fontSize: 25,
          borderRadius: 30,
        }}
      >
        {duo
          ? "Ijal Two-block   +   Lole"
          : variant === "premium"
            ? "B   Lole Premium"
            : "A   Lole S3"}
      </div>
    </div>
  );
}
export function LolePreview({ view = "both" }: { view?: "both" | Variant }) {
  const f = useCurrentFrame(),
    duo = f >= duoStart;
  const variants: Variant[] =
    view === "both" ? (duo ? ["premium"] : ["legacy", "premium"]) : [view];
  const beat = duo
    ? "Kursi kosong"
    : f < 210
      ? labels[Math.floor(f / 30)]
      : f < 300
        ? "Putar"
        : f < 320
          ? "Duduk"
          : f < 371
            ? "Berdiri"
            : f < 420
              ? "Kopi"
              : "Ponsel";
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        background: "#382437",
        fontFamily: bodyFont,
      }}
    >
      <Sequence
        layout="none"
        from={duoStart + scene.voDelayFrames}
        durationInFrames={scene.voDurationFrames}
      >
        <Audio src={staticFile(scene.audioFile)} />
      </Sequence>
      {variants.map((variant) => (
        <Panel
          key={variant + String(duo)}
          frame={f}
          variant={variant}
          duo={duo}
        />
      ))}
      {variants.length === 2 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 73,
            width: 2,
            background: "#fff1d5aa",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 73,
          padding: "0 36px",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 26,
          background: "#2b223a",
          color: "#fff4e2",
        }}
      >
        <b style={{ fontFamily: displayFont }}>
          Lole <span style={{ color: "#ffbd7b" }}>· 2.5C.1</span>
        </b>
        <b>{beat}</b>
        <span>Gang · {f >= 210 && !duo ? "Sore" : "Pagi"}</span>
      </div>
    </AbsoluteFill>
  );
}
