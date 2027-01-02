import { Contact, Form, range, sides } from "../locations/Clay";
import type { Point } from "../../universe/ShotCamera";
import { animalPose, type AnimalRoute } from "./livingMap";
const ink = "#321f27",
  milk = "#fff1d4",
  ginger = "#ea8835",
  stripe = "#ad4924",
  feet = "#ed9b28";
function Ball({ p, r, c, a }: { p: Point; r: Point; c: string; a?: Point }) {
  return <Form at={p} size={r} color={c} turn={a} kind="orb" />;
}
function Link({
  x,
  y,
  z,
  to,
  r,
  c,
}: {
  x: number;
  y: number;
  z: number;
  to: [number, number];
  r: number;
  c: string;
}) {
  const [v, w] = to;
  return (
    <Ball
      p={[x, (y + v) / 2, (z + w) / 2]}
      r={[r, Math.hypot(y - v, z - w) / 2 + r * 0.68, r]}
      c={c}
      a={[Math.atan2(w - z, v - y), 0, 0]}
    />
  );
}
function Face({ cat, f }: { cat: boolean; f: number }) {
  const blink = 1 - 0.91 * Math.max(0, 1 - Math.abs(((f + 35) % 89) - 44) / 3);
  return cat ? (
    <>
      <Ball p={[0, 0, 0]} r={[0.196, 0.166, 0.164]} c={ginger} />
      {sides.map((s) => (
        <group key={s}>
          <group
            position={[s * 0.119, 0.141, 0]}
            rotation={[-0.09, 0, -s * 0.29]}
          >
            <mesh castShadow>
              <coneGeometry args={[0.081, 0.187, 8]} />
              <meshStandardMaterial color={ginger} />
            </mesh>
            <mesh position={[0, -0.016, 0.033]}>
              <coneGeometry args={[0.047, 0.132, 7]} />
              <meshStandardMaterial color="#eb8c7e" />
            </mesh>
          </group>
          <Ball
            p={[s * 0.072, 0.017, 0.144]}
            r={[0.032, 0.04 * blink, 0.021]}
            c={ink}
          />
          {blink > 0.3 && (
            <Ball
              p={[s * 0.072 - 0.008, 0.028, 0.163]}
              r={[0.009, 0.01 * blink, 0.006]}
              c="#fffdf1"
            />
          )}
          <Ball
            p={[s * 0.041, -0.05, 0.147]}
            r={[0.064, 0.05, 0.045]}
            c={milk}
          />
          {[0, 1].map((i) => (
            <Ball
              key={i}
              p={[s * 0.115, -0.05 - i * 0.022, 0.173]}
              r={[0.055, 0.004, 0.005]}
              a={[0, s * 0.22, s * (0.14 - 0.26 * i)]}
              c="#754438"
            />
          ))}
        </group>
      ))}
      {[-1, 0, 1].map((i) => (
        <Ball
          key={i}
          p={[i * 0.037, 0.109, 0.11]}
          a={[-0.78, 0, i * 0.1]}
          r={[0.014, 0.047, 0.013]}
          c={stripe}
        />
      ))}
      <Ball p={[0, -0.029, 0.191]} r={[0.023, 0.016, 0.011]} c="#9b4940" />
    </>
  ) : (
    <>
      <Ball p={[0, 0, 0]} r={[0.118, 0.131, 0.117]} c={milk} />
      {sides.map((s) => (
        <group key={s}>
          <Ball
            p={[s * 0.082, 0.015, 0.081]}
            r={[0.019, 0.026 * blink, 0.019]}
            c={ink}
          />
          <Ball
            p={[s * 0.083 - 0.004, 0.02, 0.097]}
            r={[0.005, 0.006 * blink, 0.005]}
            c="white"
          />
          <Ball
            p={[s * 0.024, -0.068, 0.085]}
            r={[0.025, 0.057, 0.028]}
            c="#cc3930"
          />
        </group>
      ))}
      {[-1, 0, 1].map((i) => (
        <Ball
          key={i}
          p={[0, 0.126, i * 0.052]}
          r={[0.036, i === 0 ? 0.084 : 0.057, 0.044]}
          c="#d94330"
        />
      ))}
      <mesh position={[0, -0.018, 0.143]} rotation={[1.69, 0, 0]} castShadow>
        <coneGeometry args={[0.052, 0.117, 8]} />
        <meshStandardMaterial color={feet} />
      </mesh>
    </>
  );
}

export function ClayAnimal({
  species,
  route,
  frame: f,
  scale = 1,
}: {
  species: "cat" | "hen";
  route: AnimalRoute;
  frame: number;
  scale?: number;
}) {
  const cat = species === "cat";
  const { position, yaw, paws, h, head, headTurn, bodyTurn } = animalPose(
    species,
    route,
    f,
    scale,
  );
  const tail = range(10).map(
    (i) =>
      [
        (0.048 * Math.sin(f * 0.085 - i * 0.28) * i) / 9,
        0.018 + i * 0.061 - 0.002 * i * i,
        -0.232 - 0.085 * Math.sin(i * 0.42) - 0.021 * i,
      ] as Point,
  );
  return (
    <group position={position} rotation={[0, yaw, 0]} scale={scale}>
      <Contact x={0} z={0} w={0.39} d={0.65} />
      {paws.map(({ side, station, lift, forward }, i) => {
        const x = side * (cat ? 0.081 : 0.063),
          y = (cat ? 0.033 : 0.013) + lift,
          z = station + forward;
        const knee: [number, number] = [
          0.139 + lift * 0.53,
          station + forward * 0.52 + (cat ? (i < 2 ? -0.03 : 0.047) : -0.032),
        ];
        return (
          <group key={i}>
            <Link
              x={x}
              y={h}
              z={station}
              to={knee}
              r={cat ? 0.063 : 0.031}
              c={cat ? ginger : feet}
            />
            <Link
              x={x}
              y={y + 0.01}
              z={z}
              to={knee}
              r={cat ? 0.04 : 0.015}
              c={cat ? milk : feet}
            />
            {cat ? (
              <Ball p={[x, y, z + 0.013]} r={[0.047, 0.033, 0.057]} c={milk} />
            ) : (
              [-1, 0, 1].map((j) => (
                <Ball
                  key={j}
                  p={[x + j * 0.015, y, z + 0.021]}
                  r={[0.012, 0.013, 0.049]}
                  a={[0, j * 0.4, 0]}
                  c={feet}
                />
              ))
            )}
          </group>
        );
      })}
      <group position={[0, h, 0]} rotation={bodyTurn}>
        <Ball
          p={[0, 0, 0]}
          r={cat ? [0.148, 0.149, 0.287] : [0.16, 0.171, 0.213]}
          c={cat ? ginger : milk}
        />
        {cat ? (
          <>
            <Ball p={[0, -0.024, 0.18]} r={[0.118, 0.139, 0.119]} c={milk} />
            {[-1, 0, 1].map((i) => (
              <Ball
                key={i}
                p={[0, 0.083, i * 0.084]}
                r={[0.114, 0.072, 0.025]}
                c={stripe}
              />
            ))}
            {tail.map((p, i) => (
              <Ball
                key={i}
                p={p}
                r={[0.044, 0.063, 0.044]}
                c={i > 7 ? milk : i % 3 === 0 ? stripe : ginger}
              />
            ))}
          </>
        ) : (
          <>
            {sides.map((s) => (
              <Ball
                key={s}
                p={[s * 0.136, 0.01, -0.028]}
                r={[0.052, 0.116, 0.15]}
                a={[0.39, 0, s * 0.11]}
                c="#eac397"
              />
            ))}
            {[-1, 0, 1].map((i) => (
              <Ball
                key={i}
                p={[i * 0.048, 0.124, -0.168]}
                r={[0.044, 0.139, 0.059]}
                a={[-0.79 + i * 0.22, 0, -i * 0.3]}
                c={i === 0 ? "#304957" : "#426d6c"}
              />
            ))}
          </>
        )}
        <group position={head} rotation={headTurn}>
          <Face f={f} cat={cat} />
        </group>
      </group>
    </group>
  );
}
