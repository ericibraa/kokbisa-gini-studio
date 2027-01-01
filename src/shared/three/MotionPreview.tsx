import { useCurrentFrame } from "remotion";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";
import { Neighborhood, type Area } from "./sets/lane/Neighborhood";
import { SariCharacter3D } from "./SariCharacter3D";
import { MiraCharacter3D } from "./MiraCharacter3D";
import { IjalCharacter3D } from "./IjalCharacter3D";
import {
  LoleCharacter3D,
  MasDimasCharacter3D,
  RakaCharacter3D,
} from "./OfficeCharacters3D";
import { productionCast } from "./productionCast";
import { Palm, Stool, Tumbler } from "./MotionProps";
import { Form, teak, iron } from "./sets/locations/Clay";
import { gesture, reaction, beat } from "./motion";
import {
  sariPath,
  miraPath,
  ijalPath,
  lolePath,
  transfer,
  tableMark,
} from "./motionStudy";
import type { Point } from "./universe/ShotCamera";

const areas: Area[] = ["home", "terrace", "commons"];
const cast = productionCast("premium");
function Passing({ f }: { f: number }) {
  const a = sariPath(f),
    b = miraPath(f);
  const wave = reaction(f, 7, -1),
    answer = reaction(f, 18, -1);
  return (
    <>
      <group position={a.position} rotation={a.rotation}>
        <SariCharacter3D
          {...a.clay}
          headYaw={wave.headYaw - 0.31 * beat(f, 75, 91, 105, 128)}
          gaze={wave.gaze}
          smile={wave.smile}
          leftArmOverride={gesture(f, 13, -0.37 * a.stride)}
        />
      </group>
      <group position={b.position} rotation={b.rotation}>
        <MiraCharacter3D
          {...b.clay}
          headYaw={answer.headYaw}
          gaze={answer.gaze}
          smile={answer.smile}
          gesture={0.61 * beat(f, 24, 40, 51, 72)}
        />
      </group>
    </>
  );
}
function Pause({ f }: { f: number }) {
  const a = ijalPath(f),
    b = lolePath(f),
    listen = reaction(f, 44, 1),
    talk = reaction(f, 24, -1);
  return (
    <>
      <Stool actor={a} />
      <Stool actor={b} />
      <IjalCharacter3D
        {...cast.ijal}
        {...a.rig}
        outfit="casual"
        pose="idle"
        acting={a.torso}
        headYaw={0.17 + listen.headYaw}
        headPitch={listen.headPitch - 0.1 * a.load}
        eyeGaze={listen.gaze}
        feeling={{
          smile: 0.18 + listen.smile,
          surprise: 0,
          doubt: 0,
          laugh: 0,
        }}
      />
      <LoleCharacter3D
        {...cast.lole}
        {...b.rig}
        outfit="casual"
        pose="idle"
        acting={{ ...b.torso, eyeGaze: talk.gaze }}
        expression="relaxed"
        headYaw={-0.28 + talk.headYaw}
        headPitch={talk.headPitch - 0.1 * b.load}
        feeling={{ smile: 0.28 + talk.smile }}
        leftArmOverride={gesture(f, 29)}
      />
    </>
  );
}
function Delivery({ f }: { f: number }) {
  const { giver, receiver, point, d, r, look } = transfer(f);
  const thank = reaction(f, 142, 1);
  const [x, y, z] = tableMark;
  const height = y - 0.084;
  return (
    <>
      <Form
        kind="rod"
        at={[x, height / 2, z]}
        size={[0.042, height, 0.042]}
        color={iron}
      />
      <Form
        kind="rod"
        at={[x, 0.023, z]}
        size={[0.127, 0.046, 0.127]}
        color={iron}
      />
      <Form
        kind="rod"
        at={[x, height - 0.025, z]}
        size={[0.142, 0.05, 0.142]}
        color={teak}
      />
      <MasDimasCharacter3D
        {...cast.dimas}
        {...d.rig}
        pose="idle"
        torsoPitch={giver.pitch}
        leftWrist={giver.target}
        headYaw={-0.53 + 0.24 * look}
        headPitch={0.21 * beat(f, 0, 22, 39, 72) + 0.13 * look}
        feeling={{ smile: 0.22 + 0.45 * look }}
        rightArmOverride={{
          shoulder: [-0.11 - 0.28 * d.stride, 0, 0.16],
          elbowPitch: -0.29,
        }}
      />
      <RakaCharacter3D
        {...cast.raka}
        {...r.rig}
        casual
        pose="idle"
        torsoPitch={receiver.pitch}
        rightWrist={receiver.target}
        headYaw={0.45 - 0.23 * look + 0.18 * thank.headYaw}
        headPitch={0.19 * look + thank.headPitch}
        feeling={{ smile: 0.14 + thank.smile, relief: thank.smile }}
      />
      <Palm actor={giver} skin="#d39b6e" />
      <Palm actor={receiver} skin="#d8a070" />
      <Tumbler cup={point} />
    </>
  );
}
export function MotionPreview() {
  const f = useCurrentFrame();
  const crossing = f < 132,
    pause = f < 284;
  const origin: Point = crossing
    ? [14.45, 0, 21.65]
    : pause
      ? [23.38, 0, 22.76]
      : [16.36, 0, 15.86];
  const [x, , z] = origin;
  const close = f >= 386 && f < 454;
  const camera: Point = crossing
    ? [x - 4.47, 1.41, z + 0.48 - 0.008 * f]
    : pause
      ? [x - 3.28, 1.38, z + 2.14]
      : close
        ? [x - 2.34, 1.25, z + 0.12]
        : [x - 3.85, 1.57, z - 0.56];
  const target: Point = [x, close ? 1.14 : pause && !crossing ? 0.84 : 0.93, z];
  return (
    <StudioCanvas3D
      width={1920}
      height={1080}
      supportsFastPreview
      cinematicToneMapping
      toneMappingExposure={1.1}
    >
      <CameraRig position={camera} target={target} fov={35} />
      <Neighborhood areas={areas} quality="pagi" profile="production">
        <group position={origin} rotation={[0, -Math.PI / 2, 0]}>
          {crossing ? (
            <Passing f={f} />
          ) : pause ? (
            <Pause f={f - 132} />
          ) : (
            <Delivery f={f - 284} />
          )}
        </group>
      </Neighborhood>
    </StudioCanvas3D>
  );
}
