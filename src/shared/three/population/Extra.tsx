import { soleY } from "../ijalBlocking";
import { memo } from "react";
import { Vector3, Quaternion } from "three";
import {
  Form as F,
  Contact,
  sides,
  range,
  ivory,
  iron,
  teak,
} from "../sets/locations/Clay";
import { Stool } from "../MotionProps";
import { Head, Ball } from "./Faces";
import {
  acting,
  visible,
  catalog,
  broom,
  legPose,
  armPose,
  morning,
  type Acting,
  type Person,
  type Cue,
  type Location,
  type Crowd,
} from "./schedule";
import type { Point } from "../universe/ShotCamera";

const up = new Vector3(0, 1, 0);
function Link({
  a,
  b,
  r,
  c,
}: {
  a: Vector3;
  b: Vector3;
  r: number;
  c: string;
}) {
  const axis = b.clone().sub(a),
    len = axis.length();
  return (
    <group
      position={a.clone().lerp(b, 0.5)}
      quaternion={new Quaternion().setFromUnitVectors(up, axis.normalize())}
    >
      <F kind="rod" at={[0, 0, 0]} size={[r, len, r]} color={c} />
    </group>
  );
}
const Wardrobe = memo(function Wardrobe({
  person: id,
  far,
}: {
  person: Person;
  far: boolean;
}) {
  const { shirt, skin, width, trim, pants } = catalog[id];
  return (
    <>
      <F
        kind="rod"
        at={[0, 1.029, 0]}
        size={[0.109, 0.195, 0.111]}
        color={skin}
      />
      <group scale={[width, 1, 1]}>
        <Ball p={[0, 0.757, 0]} r={[0.227, 0.303, 0.176]} c={shirt} />
        <F
          kind="pot"
          at={[0, 0.716, 0]}
          size={[0.214, 0.335, 0.164]}
          turn={[Math.PI, 0, 0]}
          color={shirt}
        />
        <Ball p={[0, 0.535, 0]} r={[0.194, 0.121, 0.145]} c={pants} />
        {id === "yuni" ? (
          <>
            <F
              at={[0, 0.704, 0.166]}
              size={[0.326, 0.33, 0.052]}
              color="#195c62"
            />
            <F
              at={[0, 0.659, 0.199]}
              size={[0.213, 0.115, 0.023]}
              color={trim}
            />
            <Ball
              p={[0, 0.934, 0.061]}
              r={[0.284, 0.145, 0.213]}
              c={catalog[id].hair}
            />
          </>
        ) : id === "joko" || id === "nini" ? (
          <>
            {!far &&
              range(3).map((j) => (
                <group key={j} position={[0, 0.638 + j * 0.107, 0]}>
                  {[-1, 0, 1].map((i) => (
                    <F
                      key={i}
                      at={[i * 0.118, 0, i === 0 ? 0.171 : 0.146]}
                      size={[0.058, 0.058, 0.017]}
                      turn={[0, i * 0.52, 0.785]}
                      color={i === 0 ? ivory : trim}
                    />
                  ))}
                </group>
              ))}
          </>
        ) : id === "damar" || id === "ratih" ? (
          <>
            <F at={[0, 0.82, 0.167]} size={[0.024, 0.32, 0.024]} color={trim} />
            {sides.map((s) => (
              <group key={s}>
                <F
                  at={[s * 0.079, 0.94, 0.133]}
                  size={[0.074, 0.135, 0.028]}
                  turn={[0, 0.2 * s, -0.64 * s]}
                  color={trim}
                />
                <F
                  at={[s * 0.115, 0.804, 0.151]}
                  size={[0.111, 0.066, 0.026]}
                  turn={[0, 0.35 * s, 0]}
                  color={s === 1 ? ivory : trim}
                />
                {id === "damar" && (
                  <F
                    at={[s * 0.176, 0.996, 0.016]}
                    size={[0.14, 0.036, 0.124]}
                    color={trim}
                  />
                )}
              </group>
            ))}
            <F
              kind="rod"
              at={[0, 0.623, 0]}
              size={[0.232, 0.067, 0.18]}
              color={trim}
            />
            {id === "damar" && (
              <F
                at={[0, 0.623, 0.181]}
                size={[0.079, 0.052, 0.026]}
                color="#f7c760"
              />
            )}
          </>
        ) : id === "ari" ? (
          <>
            <F
              kind="rod"
              at={[0, 0.837, 0]}
              size={[0.223, 0.064, 0.177]}
              color={trim}
            />
            <F
              at={[0, 0.761, 0.178]}
              size={[0.016, 0.377, 0.017]}
              color={iron}
            />
          </>
        ) : id === "lina" ? (
          <>
            <F
              at={[0, 0.77, 0.181]}
              turn={[0, 0, 0.73]}
              size={[0.058, 0.567, 0.026]}
              color="#83412f"
            />
            <F
              at={[0.174, 0.592, 0.174]}
              size={[0.24, 0.172, 0.091]}
              color="#863c34"
            />
            <F
              at={[0.174, 0.638, 0.222]}
              size={[0.238, 0.061, 0.026]}
              color={trim}
            />
          </>
        ) : (
          <>
            <F
              at={[0, 0.769, -0.202]}
              size={[0.435, 0.434, 0.239]}
              color={trim}
            />
            <F
              at={[0, 0.728, -0.324]}
              size={[0.296, 0.174, 0.057]}
              color={shirt}
            />
            {sides.map((s) => (
              <F
                key={s}
                at={[0.153 * s, 0.844, 0.123]}
                turn={[0, 0.41 * s, 0]}
                size={[0.049, 0.286, 0.045]}
                color={trim}
              />
            ))}
            <F
              at={[0, 0.806, 0.172]}
              size={[0.108, 0.074, 0.019]}
              color={ivory}
            />
          </>
        )}
      </group>
    </>
  );
});
function Broom({ t }: { t: number }) {
  const { angle } = broom(t);
  return (
    <group position={[0.329, 0, 0.241]} rotation={[0, 0, angle]}>
      <F
        kind="rod"
        at={[0, -0.12, 0]}
        size={[0.02, 1.073, 0.02]}
        color={teak}
      />
      {range(9).map((i) => (
        <F
          key={i}
          at={[(i - 4) * 0.033, -0.689, 0]}
          size={[0.037, 0.228, 0.053]}
          color={i % 2 ? "#ce7c32" : "#ebb455"}
        />
      ))}
      <F at={[0, -0.589, 0]} size={[0.31, 0.056, 0.064]} color={iron} />
    </group>
  );
}
export function Extra({
  person,
  a,
  far = false,
  leftWrist,
}: {
  person: Person;
  a: Acting;
  far?: boolean;
  leftWrist?: Point;
}) {
  const { pose: p, task, t, wave } = a;
  const { pants, shirt, trim, skin } = catalog[person];
  const breath = 0.007 * Math.sin(0.113 * t);
  return (
    <>
      {task === "seat" && <Stool actor={p} />}
      <group
        position={p.position}
        rotation={p.rotation}
        scale={p.scale}
        name={"Extra-" + person}
      >
        <Contact x={0} z={-0.11 * p.sit} w={0.599} d={0.407} />
        {sides.map((s, i) => {
          const { hip, knee, ankle, yaw } = legPose(p, i);
          return (
            <group key={s}>
              <Link a={hip} b={knee} r={0.088} c={pants} />
              <Ball p={knee.toArray()} r={[0.088, 0.088, 0.088]} c={pants} />
              <Link a={knee} b={ankle} r={0.073} c={pants} />
              <group position={ankle} rotation={[0, yaw, 0]}>
                <Ball
                  p={[0, 0.014, 0.034]}
                  r={[0.092, 0.073, 0.139]}
                  c={person === "ina" || person === "bayu" ? trim : "#46312f"}
                />
                <F
                  at={[0, 0.016 - soleY, 0.035]}
                  size={[0.174, 0.032, 0.256]}
                  color={ivory}
                />
              </group>
            </group>
          );
        })}
        <group position={p.feet.root}>
          <group
            position={[0, 0.52 + breath, 0]}
            rotation={[p.pitch, -0.048 * p.stride, 0.014 * Math.cos(t * 0.067)]}
          >
            <group position={[0, -0.52, 0]}>
              <Wardrobe person={person} far={far} />
              <Head a={a} person={person} far={far} />
            </group>
          </group>
          {sides.map((s) => {
            const override = s === -1 ? leftWrist : undefined;
            const { shoulder, elbow, target } = armPose(a, s, override);
            const sleeve =
              person === "yuni" || person === "ari" || person === "nini";
            return (
              <group key={s}>
                <Ball
                  p={shoulder.toArray()}
                  r={[0.081, 0.082, 0.084]}
                  c={shirt}
                />
                <Link a={shoulder} b={elbow} r={0.081} c={shirt} />
                <Ball p={elbow.toArray()} r={[0.079, 0.079, 0.077]} c={shirt} />
                <Link
                  a={elbow}
                  b={target}
                  r={0.058}
                  c={sleeve ? shirt : skin}
                />
                {!override && (
                  <group position={target}>
                    <Ball
                      p={[0, 0, 0]}
                      r={[0.065, 0.069 + 0.016 * wave, 0.057]}
                      c={skin}
                    />
                    {!far && (
                      <Ball
                        p={[-s * 0.048, 0.013, 0.033]}
                        r={[0.03, 0.039, 0.031]}
                        c={skin}
                      />
                    )}
                  </group>
                )}
              </group>
            );
          })}
          {task === "sweep" && (
            <group position={[0, broom(t).height - p.feet.root[1], 0]}>
              <Broom t={t} />
            </group>
          )}
          {task === "parcel" && (
            <group position={[0, 0.811, 0.308]}>
              <F at={[0, 0, 0]} size={[0.361, 0.247, 0.237]} color="#c48953" />
              <F at={[0, 0, 0]} size={[0.064, 0.25, 0.242]} color="#f9ca83" />
              <F
                at={[-0.093, 0.026, 0.122]}
                size={[0.089, 0.063, 0.009]}
                color={ivory}
              />
            </group>
          )}
        </group>
      </group>
    </>
  );
}

export function Population({
  frame,
  site,
  density = "normal",
  cues = morning,
}: {
  frame: number;
  site: Location;
  density?: Crowd;
  cues?: readonly Cue[];
}) {
  return (
    <>
      {cues
        .filter((c) => visible(c, site, frame, density))
        .map((c) => (
          <group key={c.id} position={[0, c.floor ?? 0, 0]}>
            <Extra person={c.person} a={acting(c, frame)} far={c.far} />
          </group>
        ))}
    </>
  );
}
