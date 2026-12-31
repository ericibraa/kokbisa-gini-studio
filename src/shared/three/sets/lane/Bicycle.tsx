import { memo } from "react";
import { useCurrentFrame } from "remotion";
import { Quaternion, Vector3 } from "three";
import { beat } from "../../universe/acting";
import type { Point } from "../../universe/ShotCamera";
import { Contact, Form, iron, ivory, range, sides } from "../locations/Clay";
import { ridePose, tireRadius, type Ride } from "./mobility";

const rubber = "#262537",
  steel = "#96a6ac",
  red = "#be3c28",
  orange = "#ff8a24",
  skin = "#c77a4b",
  ink = "#392129",
  pants = "#283e66";
function Tube({ a, b, r, color }: { a: Point; b: Point; r: number; color: string }) {
  const delta = new Vector3(...b).sub(new Vector3(...a));
  const h = delta.length();
  return (
    <group
      position={new Vector3(...a).lerp(new Vector3(...b), 0.5)}
      quaternion={new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), delta.normalize())}
    >
      <Form kind="rod" at={[0, 0, 0]} size={[r, h, r]} color={color} />
    </group>
  );
}
const Wheel = memo(function Wheel() {
  return (
    <>
      <mesh rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
        <torusGeometry args={[tireRadius - 0.036, 0.036, 12, 48]} />
        <meshStandardMaterial color={rubber} roughness={0.9} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.253, 0.014, 8, 40]} />
        <meshStandardMaterial color={ivory} />
      </mesh>
      {range(8).map((i) => (
        <Form
          key={i}
          kind="rod"
          at={[0, 0, 0]}
          turn={[(i * Math.PI) / 8, 0, 0]}
          size={[0.005, 0.51, 0.005]}
          color={steel}
          shadow={false}
        />
      ))}
      <Form kind="rod" at={[0, 0, 0]} turn={[0, 0, Math.PI / 2]} size={[0.051, 0.153, 0.051]} color={iron} />
      <Form at={[0, 0.193, 0]} size={[0.028, 0.073, 0.039]} color={orange} />
    </>
  );
});
const frameColor = "#159c98";
const Frame = memo(function Frame() {
  return (
    <>
      <Tube a={[0, 0.35, 0]} b={[0, 0.85, -0.17]} r={0.035} color={frameColor} />
      <Tube a={[0, 0.36, 0]} b={[0, 0.786, 0.422]} r={0.044} color={frameColor} />
      <Tube a={[0, 0.686, -0.12]} b={[0, 0.806, 0.42]} r={0.029} color={frameColor} />
      <Tube a={[0, 0.763, 0.432]} b={[0, 1.092, 0.346]} r={0.031} color={steel} />
      <Tube a={[0, 0.895, 0.398]} b={[0, 0.895, 0.49]} r={0.028} color={iron} />
      <Tube a={[0, 0.686, -0.12]} b={[0, 0.696, -0.4]} r={0.016} color={steel} />
      <Tube a={[-0.328, 1.09, 0.346]} b={[0.328, 1.09, 0.346]} r={0.024} color={iron} />
      <Form kind="orb" at={[0, 0.819, -0.164]} size={[0.151, 0.052, 0.18]} color="#6a3930" />
      <Form at={[0, 0.696, -0.567]} size={[0.265, 0.036, 0.42]} color={steel} />
      {sides.map((s) => (
        <group key={s}>
          <Tube a={[s * 0.059, 0.321, 0.54]} b={[s * 0.126, 0.849, 0.688]} r={0.011} color={iron} />
          <Tube a={[s * 0.065, 0.321, 0.54]} b={[s * 0.04, 0.803, 0.415]} r={0.023} color={frameColor} />
          <Tube a={[s * 0.065, 0.321, -0.537]} b={[s * 0.037, 0.714, -0.118]} r={0.021} color={frameColor} />
          <Tube a={[s * 0.065, 0.321, -0.537]} b={[s * 0.052, 0.35, 0]} r={0.021} color={frameColor} />
          <Tube a={[s * 0.072, 0.321, -0.537]} b={[s * 0.11, 0.7, -0.673]} r={0.012} color={steel} />
          <Form
            kind="rod"
            at={[s * 0.274, 1.09, 0.346]}
            turn={[0, 0, Math.PI / 2]}
            size={[0.032, 0.151, 0.032]}
            color={rubber}
          />
          <Form
            kind="rod"
            at={[s * 0.102, 0.356, 0]}
            turn={[0, 0, Math.PI / 2]}
            size={[0.12, 0.024, 0.12]}
            color={iron}
          />
        </group>
      ))}
      <Form at={[0, 0.959, 0.61]} size={[0.407, 0.25, 0.315]} color="#b86b35" />
      {range(4).map((i) => (
        <Form key={i} at={[0, 0.858 + i * 0.074, 0.61]} size={[0.423, 0.027, 0.327]} color="#f6bd64" />
      ))}
      {sides.map((s) => (
        <Form key={s} at={[s * 0.126, 0.961, 0.774]} size={[0.026, 0.255, 0.018]} color="#76412b" />
      ))}
      <Form at={[0, 1.099, 0.61]} size={[0.353, 0.082, 0.281]} color="#f5e4be" />
      <Form at={[0, 1.147, 0.601]} size={[0.051, 0.021, 0.292]} color={red} />
      <Tube a={[0, 0.729, 0.43]} b={[0, 0.719, 0.62]} r={0.026} color={iron} />
      <Form kind="orb" at={[0, 0.719, 0.62]} size={[0.063, 0.065, 0.052]} color={gold} />
    </>
  );
});
const gold = "#ffc355";
export function pedalPose(angle: number, side: number) {
  const hip: Point = [side * 0.123, 0.895, -0.148];
  const foot: Point = [side * 0.173, 0.356 + 0.139 * Math.cos(angle), 0.139 * Math.sin(angle)];
  const ankle: Point = [foot[0], foot[1] + 0.094, foot[2] - 0.046];
  const dy = ankle[1] - hip[1],
    dz = ankle[2] - hip[2],
    d = Math.hypot(dy, dz);
  const lift = Math.sqrt(0.365 ** 2 - (d * d + (hip[0] - ankle[0]) ** 2) / 4);
  const knee: Point = [
    (hip[0] + ankle[0]) / 2,
    hip[1] + dy / 2 + (lift * dz) / d,
    hip[2] + dz / 2 - (lift * dy) / d,
  ];
  return { foot, hip, knee, ankle };
}
function Pedal({ angle, s }: { angle: number; s: number }) {
  const { foot, hip, knee, ankle } = pedalPose(angle, s);
  return (
    <>
      <Tube a={[s * 0.12, 0.356, 0]} b={[s * 0.12, foot[1], foot[2]]} color={steel} r={0.019} />
      <group position={foot}>
        <Form at={[0, 0, 0]} size={[0.149, 0.034, 0.127]} color={rubber} />
        <Form at={[0, 0.036, 0.009]} size={[0.136, 0.038, 0.246]} color={ivory} />
        <Form kind="orb" at={[0, 0.082, 0.009]} size={[0.067, 0.057, 0.121]} color={red} />
        <Form at={[0, 0.12, 0.043]} size={[0.101, 0.014, 0.033]} color={ivory} />
      </group>
      <Tube a={hip} b={knee} r={0.082} color={pants} />
      <Form kind="orb" at={knee} size={[0.082, 0.082, 0.082]} color={pants} />
      <Tube a={knee} b={ankle} r={0.064} color={pants} />
    </>
  );
}

function Rider({ frame, turn, nod, roll }: { frame: number; turn: number; nod: number; roll: number }) {
  const t = frame % 126,
    blink = beat(t, 30, 32, 33, 37);
  return (
    <>
      <Form kind="orb" at={[0, 0.933, -0.14]} size={[0.206, 0.119, 0.158]} color={pants} />
      <group rotation={[0.21, 0.035 * roll, 0.039 * roll]} position={[0, 1.185, -0.081]}>
        <Form kind="orb" at={[0, 0, 0]} size={[0.23, 0.297, 0.17]} color={orange} />
        <Form kind="rod" at={[0, -0.116, 0]} size={[0.213, 0.085, 0.163]} color={ivory} />
        <Form kind="rod" at={[0, 0.193, 0]} size={[0.163, 0.083, 0.137]} color={iron} />
        <group position={[0, 0.478, 0]} rotation={[0.17 * nod - 0.184, turn, -0.04 * turn]}>
          <Form kind="orb" at={[0, 0, 0]} size={[0.302, 0.285, 0.281]} color={skin} />
          <Form kind="orb" at={[0, 0.061, -0.073]} size={[0.316, 0.292, 0.27]} color={ink} />
          <Form kind="orb" at={[0, 0.184, -0.028]} size={[0.351, 0.225, 0.349]} color={frameColor} />
          <Form kind="orb" at={[0, 0.208, -0.03]} size={[0.093, 0.212, 0.354]} color={ivory} />
          <Form kind="orb" at={[0, 0.16, 0.241]} size={[0.302, 0.041, 0.143]} color={iron} />
          {sides.map((s) => (
            <group key={s}>
              <Form kind="orb" at={[s * 0.291, -0.019, 0]} size={[0.054, 0.069, 0.06]} color={skin} />
              <Tube a={[s * 0.299, 0.147, 0.074]} b={[s * 0.155, -0.242, 0.083]} r={0.018} color={rubber} />
              <Form
                kind="orb"
                at={[s * 0.111, 0.073, 0.251]}
                size={[0.048, 0.014, 0.012]}
                turn={[0, s * 0.31, -s * 0.16]}
                color={ink}
              />
              <group position={[s * 0.105, 0.008, 0.264]} scale={[1, 1 - 0.95 * blink, 1]}>
                <Form kind="orb" at={[0, 0, 0]} size={[0.042, 0.049, 0.024]} color={ivory} />
                <Form kind="orb" at={[turn * 0.015, 0, 0.016]} size={[0.029, 0.037, 0.018]} color={ink} />
                <Form kind="orb" at={[0.007, 0.012, 0.03]} size={[0.008, 0.008, 0.006]} color={ivory} />
              </group>
              <Form kind="orb" at={[s * 0.159, -0.056, 0.231]} size={[0.039, 0.018, 0.016]} color="#ba563b" />
            </group>
          ))}
          <Form kind="orb" at={[0, -0.039, 0.28]} size={[0.034, 0.031, 0.027]} color="#ad5635" />
          <mesh
            position={[0, -0.087, 0.261]}
            rotation={[0.34, 0, Math.PI + 0.49]}
            scale={[1, 0.54 + 0.39 * nod, 1]}
          >
            <torusGeometry args={[0.052, 0.009, 8, 18, Math.PI - 0.98]} />
            <meshStandardMaterial color={ink} />
          </mesh>
        </group>
      </group>
      {sides.map((s) => {
        const elbow: Point = [s * 0.26, 1.069, 0.071];
        const grip: Point = [s * 0.269, 1.104, 0.346];
        return (
          <group key={s}>
            <Tube a={[s * 0.149, 1.322, -0.068]} b={elbow} r={0.081} color={orange} />
            <Form kind="orb" at={elbow} size={[0.079, 0.079, 0.079]} color={orange} />
            <Tube a={elbow} b={grip} r={0.054} color={skin} />
            <Form kind="orb" at={grip} size={[0.069, 0.061, 0.061]} color={skin} />
            <Form kind="orb" at={[s * 0.223, 1.082, 0.375]} size={[0.023, 0.035, 0.028]} color={skin} />
          </group>
        );
      })}
    </>
  );
}
export function Bicycle({ cue, look = 0, nod = 0 }: { cue: Ride; look?: number; nod?: number }) {
  const frame = useCurrentFrame(),
    p = ridePose(frame, cue);
  if (!p.visible) return null;
  return (
    <group position={[p.x, 0, p.z]} rotation={[0, p.yaw, 0]}>
      <Frame />
      {sides.map((s) => (
        <group key={s}>
          <Contact x={0} z={s * 0.54} w={0.174} d={0.44} />
          <group position={[0, tireRadius, s * 0.54]} rotation={[p.wheel, 0, 0]}>
            <Wheel />
          </group>
          <Pedal angle={p.crank + (s === 1 ? 0 : Math.PI)} s={s} />
        </group>
      ))}
      <Rider frame={frame} nod={nod} turn={look} roll={Math.sin(p.crank)} />
    </group>
  );
}
