import { useCurrentFrame } from "remotion";
import { MathUtils } from "three";
import { IjalCharacter3D } from "./IjalCharacter3D";
import {
  RakaCharacter3D,
  MasDimasCharacter3D,
  LoleCharacter3D,
} from "./OfficeCharacters3D";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";
import { Neighborhood } from "./sets/lane/Neighborhood";
import { MiniatureLens } from "./universe/MiniatureLens";
import { TaperedClayCurve3D as Curve } from "./ClaySculptHelpers";
import { productionCast, type CastVersion } from "./productionCast";
import { approach, exchange } from "./castBlocking";

const areas = ["home", "terrace"] as const;
type Actor = ReturnType<typeof exchange>["raka"];

function Stool({ actor: a }: { actor: Actor }) {
  return (
    <group position={a.position} rotation={[0, a.yaw, 0]} scale={a.scale}>
      <group position={[0, 0.15, -0.29]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.19, 0.184, 0.04, 32]} />
          <meshStandardMaterial color="#975635" />
        </mesh>
        {[-1, 1].flatMap((x) =>
          [-1, 1].map((z) => (
            <mesh
              key={x + ":" + z}
              position={[x * 0.107, -0.084, z * 0.107]}
              castShadow
            >
              <cylinderGeometry args={[0.022, 0.018, 0.134, 12]} />
              <meshStandardMaterial color="#613322" />
            </mesh>
          )),
        )}
      </group>
    </group>
  );
}

function Palm({ actor: a }: { actor: Actor }) {
  const skin = a.side === 1 ? "#d8a070" : "#d39b6e";
  const curl = a.grip;
  return (
    <group
      position={a.wrist}
      scale={[a.side, 1, 1]}
      rotation={[0, 0, -a.side * 1.19 * (1 - a.contact)]}
      name={a.side === 1 ? "Receiver" : "Giver"}
    >
      <mesh position={[0.024, 0, 0]} scale={[0.051, 0.049, 0.044]} castShadow>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color={skin} roughness={0.86} />
      </mesh>
      {[-1, 0, 1].map((i) => (
        <Curve
          key={i}
          color={skin}
          radii={[0.017, 0.016, 0.015, 0.012]}
          points={[
            [0.035, 0.023 * i, 0.022],
            [0.058, 0.024 * i, 0.039],
            [0.076, 0.024 * i, 0.052],
            [0.103 - 0.019 * (1 - curl), 0.022 * i, 0.061 + 0.015 * (1 - curl)],
          ]}
        />
      ))}
      <Curve
        color={skin}
        radii={[0.021, 0.019, 0.015]}
        points={[
          [0.026, 0.016, -0.022],
          [0.053, 0.022, -0.041],
          [0.086, 0.017, -0.054 - 0.022 * (1 - curl)],
        ]}
      />
    </group>
  );
}

function Players({ f, view }: { f: number; view: CastVersion }) {
  const cast = productionCast(view);
  const { cup, raka: r, dimas: d } = exchange(f);
  const walk = approach(f);
  const step = (a: number, b: number) => MathUtils.smoothstep(f, a, b);
  const beat = (a: number, b: number, c: number, e: number) =>
    step(a, b) - step(c, e);
  const check = beat(70, 100, 129, 152),
    look = beat(244, 276, 340, 377);
  const relief = step(350, 403),
    nod = beat(379, 391, 395, 414);
  const welcome = beat(52, 76, 97, 118),
    tease = beat(400, 427, 455, 489);
  const phone = beat(43, 89, 121, 149);
  return (
    <>
      <Stool actor={r} />
      <Stool actor={d} />
      <RakaCharacter3D
        {...cast.raka}
        casual
        pose="idle"
        plantFeet
        sitProgress={r.sit}
        torsoPitch={r.pitch}
        position={r.position}
        rotation={[0, r.yaw, 0]}
        scale={r.scale}
        rightWrist={r.target}
        headYaw={
          0.48 - 1.64 * welcome + 0.12 * check - 0.24 * look + 0.14 * tease
        }
        headPitch={
          0.032 -
          0.18 * beat(175, 202, 234, 260) +
          0.17 * look +
          0.111 * nod -
          0.087 * r.sit +
          0.05 * check
        }
        headRoll={-0.051 * check + 0.034 * relief}
        gaze={[
          0.016 - 0.037 * welcome - 0.015 * look,
          -0.015 * look + 0.005 * r.sit,
        ]}
        feeling={{
          doubt: 0.63 * (1 - relief),
          smile: 0.1 + 0.54 * relief,
          relief,
        }}
        leftArmOverride={{
          shoulder: [-0.1 - 0.39 * r.sit - 0.34 * nod, 0, -0.147],
          elbowPitch: -0.26 - 0.38 * r.sit - 0.62 * nod,
          handOpen: 0.13 + 0.35 * nod,
        }}
      />
      <MasDimasCharacter3D
        {...cast.dimas}
        position={d.position}
        scale={d.scale}
        rotation={[0, d.yaw, 0]}
        plantFeet
        sitProgress={d.sit}
        pose="idle"
        torsoPitch={d.pitch}
        leftWrist={d.target}
        headYaw={-0.51 + 1.51 * check + 0.27 * look + 1.53 * tease}
        headPitch={
          -0.06 * d.sit +
          0.145 * look +
          0.133 * (r.sit - d.sit) +
          0.086 * beat(225, 236, 241, 256) +
          0.074 * beat(399, 411, 414, 429)
        }
        headRoll={-0.03 * check + 0.042 * relief}
        gaze={[
          -0.73 + 1.5 * beat(65, 92, 126, 146) + 0.55 * look + 1.49 * tease,
          0.21 * d.sit - 0.57 * look,
        ]}
        feeling={{
          smile: 0.26 + 0.41 * relief,
          concern: 0.36 * check,
          pride: 0.48 * nod,
        }}
        rightArmOverride={{
          shoulder: [
            -0.12 - 0.28 * d.sit - 0.49 * relief,
            0.03,
            0.15 + 0.12 * relief,
          ],
          elbowPitch: -0.25 - 0.39 * d.sit - 0.76 * relief,
          handOpen: 0.23 + 0.62 * relief,
        }}
      />
      <Palm actor={r} />
      <Palm actor={d} />
      <group name="SharedTumbler" position={cup}>
        <mesh castShadow>
          <cylinderGeometry args={[0.055, 0.049, 0.168, 32]} />
          <meshStandardMaterial color="#364354" roughness={0.78} />
        </mesh>
        <mesh castShadow position={[0, 0.088, 0]}>
          <cylinderGeometry args={[0.055, 0.059, 0.016, 32]} />
          <meshStandardMaterial color="#eedcbb" />
        </mesh>
        <mesh position={[0, 0.099, 0]}>
          <cylinderGeometry args={[0.048, 0.052, 0.01, 32]} />
          <meshStandardMaterial color="#252938" />
        </mesh>
        {[-0.071, 0.066].map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[y > 0 ? 0.054 : 0.05, 0.003, 8, 28]} />
            <meshStandardMaterial color="#daa060" />
          </mesh>
        ))}
      </group>
      <IjalCharacter3D
        {...cast.ijal}
        outfit="casual"
        pose={f < 80 ? "walking" : "idle"}
        levelStride
        torsoPitch={f < 80 ? -0.045 * step(55, 79) : 0}
        position={walk.position}
        rotation={[0, walk.yaw, 0]}
        walkPhaseOverride={walk.phase}
        walkVelocityOverride={walk.velocity}
        headYaw={0.36 + 0.13 * check - 0.09 * look + 0.14 * tease}
        headPitch={
          0.145 * r.sit +
          0.09 * look +
          0.1 * beat(112, 124, 128, 145) -
          0.055 * tease
        }
        eyeGaze={[0.73 + 0.11 * check, -0.36 * r.sit - 0.28 * look]}
        mouthPreset="smile"
        feeling={{
          smile: 0.23 + 0.36 * welcome + 0.41 * relief,
          doubt: check * 0.38,
          surprise: 0.28 * look,
          laugh: 0.59 * tease,
        }}
        rightArmOverride={{
          shoulder: [
            -0.12 - 0.27 * walk.phase - 0.71 * welcome,
            0.03,
            0.15 + 0.22 * welcome,
          ],
          elbowPitch: -0.25 - 1.28 * welcome,
          handOpen: 0.1 + 0.86 * welcome,
        }}
      />
      <LoleCharacter3D
        {...cast.lole}
        outfit="casual"
        pose="idle"
        holdingPhoneRight
        phoneLightIntensity={0.055}
        position={[2.55, 0.009, 3.55]}
        rotation={[0, -0.84, 0]}
        headYaw={-0.39 + 0.49 * phone + 0.17 * tease}
        headPitch={0.24 * phone + 0.096 * look - 0.09 * tease}
        acting={{
          eyeGaze: [-0.72 + 0.89 * phone, -0.62 * phone - 0.17 * look],
          headRoll: 0.071 * tease,
          browLift: [0.013 * tease, 0.003 * phone],
        }}
        expression="relaxed"
        feeling={{ smile: 0.19 + 0.58 * tease, deadpan: check }}
        rightArmOverride={{
          shoulder: [-0.28 - 0.5 * phone, -0.14, 0.17],
          elbowPitch: -0.68 - 0.41 * phone,
        }}
        leftArmOverride={{
          shoulder: [-0.13 - 0.62 * tease, 0.04, -0.15 - 0.13 * tease],
          elbowPitch: -0.2 - 0.92 * tease,
          handOpen: 0.1 + 0.74 * tease,
        }}
      />
    </>
  );
}

export function CastReview({ view = "premium" }: { view?: CastVersion }) {
  const f = useCurrentFrame();
  const move = MathUtils.smoothstep(f, 0, 54);
  const [x, y, z, distance, height] =
    f < 46
      ? [0.7 + 0.3 * move, 0.96, 3.37, 13.43 - 1.18 * move, 3.42]
      : f < 80
        ? [-0.49, 1.25, 3.6, 3.09, 1.42]
        : f < 110
          ? [1, 0.81, 3.18, 5.79, 1.59]
          : f < 151
            ? [2.55, 1.25, 3.55, 2.82, 1.49]
            : f < 264
              ? [1, 0.89, 3.19, 5.94, 1.54]
              : f < 287
                ? [1, 1.16, 3.27, 5.55, 1.45]
                : f < 356
                  ? [1, 0.998, 3.39, 2.02, 1.39]
                  : f < 408
                    ? [0.556, 1.31, 3.26, 3.16, 1.55]
                    : f < 453
                      ? [2.03, 1.27, 3.45, 5.72, 1.59]
                      : [1, 0.96, 3.37, 12.11, 3.21];
  const camera: [number, number, number] = [x, height, z + distance];
  return (
    <StudioCanvas3D
      supportsFastPreview
      width={1080}
      height={1920}
      camera={{ position: camera, fov: 34 }}
      cinematicToneMapping
      toneMappingExposure={1.01}
      fullQualityPass={
        <MiniatureLens profile="cinematic" focus={distance - 0.13} smoothAO />
      }
    >
      <CameraRig position={camera} target={[x, y, z]} fov={34} />
      <Neighborhood areas={areas} patio quality="pagi" profile="cinematic">
        <directionalLight
          position={[3, 2, 8]}
          color="#ffefd9"
          intensity={0.61}
        />
        <Players f={f} view={view} />
      </Neighborhood>
    </StudioCanvas3D>
  );
}
