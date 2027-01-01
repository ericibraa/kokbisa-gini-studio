import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { MathUtils } from "three";
import { displayFont } from "../lib/fonts";
import {
  MasDimasCharacter3D,
  LoleCharacter3D,
  RakaCharacter3D,
} from "./OfficeCharacters3D";
import { IjalCharacter3D } from "./IjalCharacter3D";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";
import { Neighborhood } from "./sets/lane/Neighborhood";
import { MiniatureLens } from "./universe/MiniatureLens";
import timing from "../../episodes/s3-ep05-posisi-berbalik/timing.json";

const scene = timing.scenes.find((s) => s.id === "s2_nusantara_pagi")!;
const start = 360;
export const dimasFrames = start + scene.durationInFrames;
const areas = ["home", "terrace"] as const;
type View = "legacy" | "premium";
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
  const listen = beat(25, 44, 61, 79),
    concern = beat(62, 81, 98, 125),
    pride = beat(111, 139, 158, 179);
  const nod = beat(43, 53, 55, 70) + beat(127, 137, 140, 155);
  const explain = beat(193, 215, 227, 249),
    seat = f >= 270;
  const lift = beat(278, 310, 320, 353);
  const glance = beat(273, 282, 295, 308);
  const yaw =
    f < 180
      ? -0.7 * step(28, 61) + 1.31 * step(96, 153)
      : seat
        ? 0.48
        : -1.54 + 3.08 * step(183, 266);
  const smile =
    0.26 +
    0.41 * listen -
    0.24 * concern +
    0.69 * pride +
    0.3 * explain +
    0.38 * lift;
  return (
    <>
      {seat && (
        <group position={[0.84, 0.151, 2.83]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.195, 0.18, 0.04, 36]} />
            <meshStandardMaterial color="#7d4934" />
          </mesh>
          {[-1, 1].flatMap((x) =>
            [-1, 1].map((z) => (
              <mesh
                key={x + ":" + z}
                position={[x * 0.105, -0.084, z * 0.105]}
                castShadow
              >
                <cylinderGeometry args={[0.022, 0.018, 0.135, 12]} />
                <meshStandardMaterial color="#563325" />
              </mesh>
            )),
          )}
        </group>
      )}
      <MasDimasCharacter3D
        season3Quality
        bodyVariant={view}
        position={[0.98, 0, 3.1]}
        rotation={[0, yaw, 0]}
        scale={1}
        idleSeed={0.42}
        pose={seat ? "sitting_idle" : "idle"}
        plantFeet={seat}
        holdingTumbler={seat}
        expression={
          pride > 0.4
            ? "proud"
            : concern > 0.4
              ? "stressed"
              : smile > 0.35
                ? "warm"
                : "professional"
        }
        feeling={{ smile, pride, concern }}
        headYaw={-0.09 * listen + 0.12 * concern - 0.19 * glance + 0.1 * lift}
        headRoll={-0.065 * listen + 0.026 * pride}
        gaze={[
          -0.51 * listen + 0.41 * concern - 0.51 * glance + 0.39 * lift,
          -0.23 * concern - 0.65 * glance,
        ]}
        headPitch={0.1 * nod + 0.047 * concern - 0.035 * pride + 0.2 * glance}
        torsoPitch={
          0.059 * listen + 0.029 * concern - 0.035 * pride + 0.049 * glance
        }
        rightArmOverride={{
          shoulder: [
            -0.12 - 0.55 * explain - 0.18 * Number(seat),
            0.02,
            0.14 + 0.18 * explain,
          ],
          elbowPitch: -0.24 - 0.84 * explain - 0.29 * Number(seat),
          handOpen: 0.17 + 0.79 * explain,
        }}
        leftArmOverride={
          seat
            ? {
                shoulder: [-0.39 - 0.3 * lift, 0.08, -0.22],
                elbowPitch: -0.91 - 0.45 * lift,
              }
            : undefined
        }
      />
    </>
  );
}
function Cast({ t }: { t: number }) {
  const { beat } = motion(t);
  const praise = beat(23, 55, 122, 160),
    reply = beat(152, 177, 226, 254);
  const remind = beat(249, 288, 342, 374),
    amused = beat(301, 340, 368, 404);
  const nod = beat(185, 197, 201, 220);
  const say = (who: "Mas Dimas" | "Ijal") =>
    scene.speakerTurns.some(
      (turn) =>
        turn.speaker === who && t >= turn.startFrame && t < turn.endFrame,
    )
      ? (scene.mouthEnvelopeBySpeaker[who]?.[t] ?? 0)
      : 0;
  return (
    <>
      <RakaCharacter3D
        season3Quality
        bodyVariant="premium"
        casual
        position={[-0.42, 0, 3.08]}
        rotation={[0, 0.81, 0]}
        headYaw={0.36 - 0.06 * reply}
        gaze={[0.012, -0.002]}
        headPitch={0.048 * nod - 0.028 * amused}
        feeling={{
          smile: 0.23 + 0.2 * praise + 0.43 * amused,
          relief: 0.34 * amused,
        }}
      />
      <MasDimasCharacter3D
        season3Quality
        bodyVariant="premium"
        position={[0.49, 0, 2.96]}
        rotation={[0, 0.54, 0]}
        pose="idle"
        expression="warm"
        mouthOpen={say("Mas Dimas")}
        headYaw={0.4 + 0.095 * reply}
        gaze={[0.77, -0.07]}
        headPitch={0.025 + 0.088 * nod - 0.023 * amused}
        headRoll={-0.046 * reply + 0.038 * remind}
        torsoPitch={0.046 * reply}
        feeling={{
          smile: 0.43 + 0.29 * praise + 0.37 * amused,
          pride: 0.72 * praise,
        }}
        rightArmOverride={{
          shoulder: [
            -0.13 - 0.44 * praise - 0.34 * remind,
            0.08,
            0.15 + 0.14 * praise,
          ],
          elbowPitch: -0.22 - 0.73 * praise - 0.94 * remind,
          handOpen: 0.09 + 0.78 * praise + 0.59 * remind,
        }}
      />
      <IjalCharacter3D
        season3Quality
        fittedHoodie
        bodyVariant="premium"
        headStudy="twoBlock"
        outfit="casual"
        position={[1.47, 0, 3.05]}
        rotation={[0, -0.55, 0]}
        headYaw={-0.48}
        eyeGaze={[-0.72, 0.14]}
        headPitch={
          -0.05 +
          0.083 * beat(79, 90, 94, 113) +
          0.086 * beat(322, 332, 336, 350)
        }
        mouthOpen={say("Ijal")}
        mouthPreset="smile"
        feeling={{
          smile: 0.34 + 0.33 * reply + 0.46 * amused,
          doubt: 0,
          surprise: 0,
          laugh: 0,
        }}
        leftArmOverride={{
          shoulder: [-0.14 - 0.36 * reply, 0.06, -0.12 - 0.09 * reply],
          elbowPitch: -0.27 - 0.83 * reply,
          handOpen: 0.83 * reply,
        }}
      />
      <LoleCharacter3D
        season3Quality
        outfit="casual"
        bodyVariant="premium"
        hairStyle="classic"
        pose="idle"
        eyeStyle="alert"
        position={[2.38, 0, 3.13]}
        rotation={[0, -0.8, 0]}
        headYaw={-0.31 - 0.09 * praise}
        headPitch={-0.04 * amused}
        expression="relaxed"
        feeling={{ smile: 0.21 + 0.57 * amused, deadpan: remind }}
        acting={{
          eyeGaze: [-0.68, 0.02],
          headRoll: 0.064 * amused,
          browLift: [0.013 * remind, 0],
        }}
      />
    </>
  );
}
function Panel({ f, view }: { f: number; view: View }) {
  const cast = f >= start,
    portrait = f < 180,
    evening = f >= 180 && !cast;
  const camera: [number, number, number] = [
    0.98,
    portrait ? 1.4 : 1.31,
    cast ? 7.26 : portrait ? 5.23 : 7.03,
  ];
  const y = cast ? 0.924 : portrait ? 1.37 : f >= 270 ? 0.67 : 0.805;
  const width = cast ? 1600 : 800;
  return (
    <div style={{ position: "relative", width, height: 900 }}>
      <StudioCanvas3D
        width={width}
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
          {cast ? <Cast t={f - start} /> : <Study f={f} view={view} />}
        </Neighborhood>
      </StudioCanvas3D>
      <div
        style={{
          position: "absolute",
          top: 24,
          left: 24,
          borderRadius: 30,
          background: view === "premium" ? "#095b54ed" : "#302c43ed",
          color: "white",
          fontFamily: displayFont,
          fontSize: 24,
          padding: "10px 22px",
        }}
      >
        {cast
          ? "PT Nusantara · VO S3 Ep. 5"
          : view === "premium"
            ? "B   Mas Dimas Premium"
            : "A   Mas Dimas S3"}
      </div>
    </div>
  );
}
export function DimasPreview({ view = "both" }: { view?: View | "both" }) {
  const f = useCurrentFrame();
  const panels: View[] =
    f >= start ? ["premium"] : view === "both" ? ["legacy", "premium"] : [view];
  const label =
    f < 30
      ? "Tenang"
      : f < 70
        ? "Mendengarkan"
        : f < 112
          ? "Menimbang"
          : f < 180
            ? "Bangga"
            : f < 270
              ? "Memberi arahan"
              : f < start
                ? "Duduk · Tumbler"
                : "Raka   ·   Mas Dimas   ·   Ijal   ·   Lole";
  return (
    <AbsoluteFill
      style={{
        flexDirection: "row",
        justifyContent: "center",
        background: "#252936",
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
          background: "#212836",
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
        <span>Mas Dimas · 2.5E</span>
        <span>{label}</span>
        <span>{f >= 180 && f < start ? "Gang · Sore" : "Gang · Pagi"}</span>
      </div>
    </AbsoluteFill>
  );
}
