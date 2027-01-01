import { useCurrentFrame } from "remotion";
import {
  CameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "./StudioBase3D";
import { IjalCharacter3D } from "./IjalCharacter3D";
import {
  RakaCharacter3D,
  LoleCharacter3D,
  MasDimasCharacter3D,
} from "./OfficeCharacters3D";
import { productionCast } from "./productionCast";
import { MiraCharacter3D } from "./MiraCharacter3D";
import { SariCharacter3D } from "./SariCharacter3D";
import { duoStage, sariMotion, stool } from "./sariBlocking";
import { progress } from "./universe/blocking";
const cast = productionCast("premium");
function Lineup() {
  return (
    <>
      <IjalCharacter3D
        {...cast.ijal}
        position={[-2.05, 0, 0]}
        pose="idle"
        outfit="casual"
      />
      <RakaCharacter3D
        {...cast.raka}
        position={[-1.23, 0, 0]}
        pose="idle"
        casual
      />
      <group position={[-0.41, 0, 0]}>
        <SariCharacter3D smile={0.45} />
      </group>
      <group position={[0.41, 0, 0]}>
        <MiraCharacter3D smile={0.29} />
      </group>
      <LoleCharacter3D
        {...cast.lole}
        position={[1.23, 0, 0]}
        pose="idle"
        outfit="casual"
      />
      <MasDimasCharacter3D
        {...cast.dimas}
        position={[2.05, 0, 0]}
        pose="idle"
      />
    </>
  );
}
function Seat() {
  return (
    <group position={stool}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.19, 0.186, 0.04, 36]} />
        <meshStandardMaterial color="#c26933" />
      </mesh>
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => (
          <mesh
            key={x + ":" + z}
            position={[x * 0.105, -0.085, z * 0.105]}
            castShadow
          >
            <cylinderGeometry args={[0.023, 0.02, 0.13, 12]} />
            <meshStandardMaterial color="#854127" />
          </mesh>
        )),
      )}
    </group>
  );
}
// Rotate the entire route including its seat around a fixed origin.
// Re-sampling after a constant time offset keeps both planted soles fixed.
function Motion({ frame, mira = false }: { frame: number; mira?: boolean }) {
  const stage = mira ? duoStage.mira : duoStage.sari;
  const f = frame - stage.delay;
  const { walk, sit, feet, lean, stride } = sariMotion(f);
  const beat = (a: number, b: number, c: number, d: number) =>
    progress(f, a, b) - progress(f, c, d);
  const Actor = mira ? MiraCharacter3D : SariCharacter3D;
  const side = mira ? -1 : 1;
  return (
    <group position={[stage.x, 0, 0]} rotation={[0, stage.yaw, 0]}>
      <Seat />
      <group position={[walk.x, 0, walk.z]} rotation={[0, walk.yaw, 0]}>
        <Actor
          feet={feet}
          sitProgress={sit}
          lean={lean}
          stride={stride}
          gesture={
            mira ? 0.74 * beat(248, 258, 264, 278) : beat(241, 250, 255, 266)
          }
          headYaw={-side * 0.37 * beat(230, 247, 267, 289)}
          smile={0.72 * beat(235, 249, 265, 289) + 0.57 * progress(f, 338, 361)}
        />
      </group>
    </group>
  );
}
export function SariReview() {
  const f = useCurrentFrame();
  const p = (a: number, b: number) => progress(f, a, b);
  const beat = (a: number, b: number, c: number, d: number) =>
    p(a, b) - p(c, d);

  const compare = f < 50,
    lineup = f >= 50 && f < 90,
    close = f >= 90 && f < 204;
  const turntable = f >= 370;
  const spin =
    -Math.PI * (0.25 * p(373, 391) + 0.25 * p(397, 417) + 0.5 * p(424, 462));
  const distance = turntable
    ? 2.48
    : compare
      ? 2.75
      : lineup
        ? 5.42
        : close
          ? 2.02
          : 4.04;
  const target = turntable
    ? 1.08
    : compare
      ? 1.196
      : lineup
        ? 0.97
        : close
          ? 1.307
          : 0.96;
  const camera: [number, number, number] = [
    0,
    target + (close || turntable ? 0 : 0.31),
    distance,
  ];
  const turn = beat(112, 133, 151, 174),
    glance = beat(104, 113, 146, 155);
  const smile = beat(100, 115, 128, 142),
    annoyed = beat(132, 146, 157, 171),
    sad = beat(161, 177, 187, 202);
  const gesture = beat(110, 128, 140, 158);
  return (
    <StudioCanvas3D
      width={1920}
      height={1080}
      supportsFastPreview
      cinematicToneMapping
      camera={{ position: camera, fov: 32 }}
    >
      <CameraRig position={camera} target={[0, target, 0]} fov={32} />
      <ThreePointLighting3D
        mood="morning_bright"
        keyPosition={[-3, 5, 4]}
        fogNear={10}
        fogFar={28}
      />
      <directionalLight position={[2, 2, 4]} intensity={0.84} color="#ffe6d2" />
      <color attach="background" args={["#edd5af"]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#ecd1aa" />
      </mesh>
      <mesh position={[0, 2, -1.45]} receiveShadow>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color="#e3be92" />
      </mesh>
      {turntable ? (
        <>
          <group position={[-0.52, 0, 0]} rotation={[0, spin + 0.207, 0]}>
            <SariCharacter3D smile={0.24} />
          </group>
          <group position={[0.52, 0, 0]} rotation={[0, spin - 0.207, 0]}>
            <MiraCharacter3D smile={0.24} />
          </group>
        </>
      ) : compare ? (
        <>
          <group position={[-0.52, 0, 0]}>
            <SariCharacter3D
              headYaw={0.42 * p(18, 46)}
              smile={0.62 * p(7, 19)}
            />
          </group>
          <group position={[0.52, 0, 0]}>
            <MiraCharacter3D
              headYaw={-0.42 * p(18, 46)}
              smile={0.58 * p(17, 32)}
            />
          </group>
        </>
      ) : lineup ? (
        <Lineup />
      ) : close ? (
        <>
          <group position={[-0.47, 0, 0]}>
            <SariCharacter3D
              headYaw={-0.61 * turn + 0.19 * sad}
              gaze={[-0.163 * glance - 0.11 * sad, -0.26 * sad]}
              smile={smile}
              annoyed={annoyed}
              sad={sad}
              gesture={gesture}
              mouthOpen={
                0.06 * beat(102, 105, 106, 109) +
                0.36 * beat(109, 113, 114, 118) +
                0.78 * beat(118, 123, 125, 130) +
                0.42 * beat(170, 175, 176, 181)
              }
            />
          </group>
          <group position={[0.47, 0, 0]}>
            <MiraCharacter3D
              headYaw={0.49 * turn - 0.3 * sad}
              gaze={[0.14 * glance, -0.23 * sad]}
              smile={beat(111, 128, 135, 149)}
              annoyed={beat(143, 157, 166, 177)}
              sad={beat(171, 189, 194, 203)}
              gesture={0.82 * beat(129, 146, 152, 171)}
              mouthOpen={
                0.52 * beat(130, 134, 135, 138) +
                0.82 * beat(138, 142, 143, 148) +
                0.28 * beat(150, 153, 155, 159) +
                0.46 * beat(183, 188, 189, 194)
              }
            />
          </group>
        </>
      ) : (
        <>
          <Motion frame={f} />
          <Motion frame={f} mira />
        </>
      )}
    </StudioCanvas3D>
  );
}
