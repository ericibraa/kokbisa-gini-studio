import { Vector3, Quaternion } from "three";
import type { Point } from "../../universe/ShotCamera";
import { beat } from "../../universe/acting";
import { ClayLegsAndShoes3D } from "../../ClayCharacterPrimitives";
import { Form, Contact, ivory, range, sides } from "../locations/Clay";
import { mix, shift, type TradePose, type Sale } from "./trade";

const skin = "#c67b54",
  ink = "#40252a",
  hair = "#51414c",
  rose = "#ce3863",
  gold = "#ffc451",
  apron = "#166761";
function Segment({ a, b, r, color }: { a: Point; b: Point; r: number; color: string }) {
  const v = new Vector3(...b).sub(new Vector3(...a));
  const length = v.length();
  return (
    <group
      position={mix(a, b, 0.5)}
      quaternion={new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), v.normalize())}
    >
      <Form kind="rod" at={[0, 0, 0]} size={[r, length, r]} color={color} />
    </group>
  );
}
function Arm({ side, pose }: { side: number; pose: TradePose }) {
  const shoulder = shift(pose.owner, side * 0.237, 1.018, 0);
  const hand = side === 1 ? pose.right : pose.left;
  const d = Math.hypot(...hand.map((v, i) => v - shoulder[i]));
  const bend = Math.sqrt(Math.max(0, 0.235 ** 2 - (d * d) / 4));
  const elbow = shift(mix(shoulder, hand, 0.49), side * bend * 0.62, -bend * 0.71, -bend * 0.27);
  const cuff = mix(elbow, hand, 0.28);
  return (
    <>
      <Form kind="orb" at={shoulder} size={[0.094, 0.094, 0.093]} color={rose} />
      <Segment a={shoulder} b={elbow} r={0.086} color={rose} />
      <Form kind="orb" at={elbow} size={[0.086, 0.086, 0.086]} color={rose} />
      <Segment a={elbow} b={cuff} r={0.077} color={gold} />
      <Segment a={cuff} b={hand} r={0.056} color={skin} />
      <Form kind="orb" at={hand} size={[0.066, 0.061, 0.058]} color={skin} />
      <Form
        kind="orb"
        at={shift(hand, -side * 0.045, 0.031, 0.032)}
        size={[0.028, 0.032, 0.046]}
        color={skin}
      />
      {range(3).map((i) => (
        <Form
          key={i}
          kind="orb"
          at={shift(hand, side * 0.038, (i - 1) * 0.026, 0.036)}
          size={[0.022, 0.019, 0.038]}
          color={skin}
        />
      ))}
    </>
  );
}

function Face({ pose, gesture }: { pose: TradePose; gesture: Sale["gesture"] }) {
  const { owner, gaze, t, nod, smile } = pose;
  const dx = gaze[0] - owner[0],
    dz = gaze[2] - owner[2];
  const pitch = Math.atan2(1.435 - gaze[1], Math.hypot(dx, dz));
  const blink = [14, 47, 81].reduce((sum, k) => sum + beat(t, k, k + 0.56, k + 0.91, k + 1.8), 0);
  return (
    <group
      position={[0, 1.41, 0]}
      rotation={[
        pitch * 0.83 + (gesture === "nod" ? 0.171 * nod : 0),
        Math.atan2(dx, dz) * 0.81,
        gesture === "tilt" ? -0.16 * nod : -0.047 * smile,
      ]}
    >
      <Form kind="orb" at={[0, 0.049, -0.058]} size={[0.354, 0.35, 0.311]} color={hair} />
      <Form kind="orb" at={[0, -0.015, 0.041]} size={[0.318, 0.294, 0.273]} color={skin} />
      <Form kind="orb" at={[0, 0.257, 0.033]} size={[0.342, 0.136, 0.284]} color={rose} />
      {range(8).map((i) => {
        const angle = (i - 3.5) * 0.392;
        return (
          <Form
            key={i}
            kind="orb"
            at={[
              0.286 * Math.sin(angle),
              0.186 + 0.032 * Math.cos(angle * 3),
              0.21 * Math.cos(angle) + 0.043,
            ]}
            size={[0.092, 0.087, 0.084]}
            color={i % 3 === 0 ? "#836d72" : hair}
          />
        );
      })}
      {sides.map((s) => (
        <group key={s}>
          <Form
            kind="orb"
            at={[-0.182 + s * 0.059, 0.377, 0.082]}
            size={[0.106, 0.061, 0.076]}
            turn={[0, 0, s * 0.51]}
            color={rose}
          />
          <Form kind="orb" at={[s * 0.312, -0.029, 0.008]} size={[0.051, 0.069, 0.046]} color={skin} />
          <Form kind="orb" at={[s * 0.327, -0.093, 0.033]} size={[0.029, 0.037, 0.028]} color={gold} />
          <Form
            kind="orb"
            at={[s * 0.113, 0.078 + 0.015 * smile, 0.278]}
            size={[0.05, 0.011, 0.012]}
            turn={[0, s * 0.32, -s * 0.17]}
            color={ink}
          />
          <group position={[s * 0.112, 0.014, 0.293]} scale={[1, 1 - 0.92 * blink, 1]}>
            <Form kind="orb" at={[0, 0, 0]} size={[0.044, 0.047, 0.026]} color="#fff5e6" />
            <Form
              kind="orb"
              at={[0.009 * Math.tanh(dx * 5), -0.012 * pitch, 0.017]}
              size={[0.031, 0.036, 0.019]}
              color={ink}
            />
            <Form kind="orb" at={[0.006, 0.012, 0.034]} size={[0.009, 0.009, 0.006]} color={ivory} />
          </group>
          <Form
            kind="orb"
            at={[s * 0.163, -0.054, 0.268]}
            size={[0.052, 0.026, 0.014]}
            turn={[0, s * 0.4, 0]}
            color="#c05743"
          />
        </group>
      ))}
      <Form kind="orb" at={[0, -0.033, 0.314]} size={[0.037, 0.031, 0.031]} color="#b05a40" />
      <Form kind="orb" at={[0.118, -0.103, 0.272]} size={[0.012, 0.012, 0.009]} color={ink} />
      <mesh
        position={[0, -0.092, 0.299]}
        rotation={[0.32, 0, Math.PI + 0.47]}
        scale={[1, 0.47 + 0.59 * smile, 1]}
      >
        <torusGeometry args={[0.065, 0.009, 8, 22, Math.PI - 0.94]} />
        <meshStandardMaterial color={ink} />
      </mesh>
    </group>
  );
}
export function Shopkeeper({ pose, gesture }: { pose: TradePose; gesture: Sale["gesture"] }) {
  return (
    <>
      <group position={pose.owner}>
        <Contact x={0} z={0} w={0.66} d={0.4} />
        <group position={[0, 0.00876, 0]}>
          <ClayLegsAndShoes3D isSitting={false} sculpted pantsColor={hair} shoeMainColor={rose} />
        </group>
        <Form kind="orb" at={[0, 0.782, 0]} size={[0.29, 0.391, 0.217]} color={rose} />
        <Form kind="rod" at={[0, 0.69, 0]} size={[0.269, 0.391, 0.209]} color={apron} />
        <Form at={[0, 0.94, 0.181]} size={[0.334, 0.236, 0.079]} color={apron} />
        {sides.map((s) => (
          <Form
            key={s}
            at={[s * 0.134, 1.051, 0.119]}
            size={[0.059, 0.176, 0.051]}
            turn={[-0.72, 0, 0]}
            color={apron}
          />
        ))}
        {range(5).map((i) => (
          <Form
            key={i}
            kind="orb"
            at={[0.041 * Math.sin(i * 1.257), 0.979 + 0.041 * Math.cos(i * 1.257), 0.224]}
            size={[0.022, 0.022, 0.009]}
            color={ivory}
          />
        ))}
        <Form kind="orb" at={[0, 0.979, 0.225]} size={[0.025, 0.025, 0.013]} color={gold} />
        <Face pose={pose} gesture={gesture} />
      </group>
      {sides.map((s) => (
        <Arm key={s} side={s} pose={pose} />
      ))}
    </>
  );
}
