import { memo } from "react";
import { Form as F, ivory, range, sides, iron } from "../sets/locations/Clay";
import { TaperedClayCurve3D as Arc } from "../ClaySculptHelpers";
import { beat } from "../motion";
import { catalog, type Person, type Acting } from "./schedule";
import type { Point } from "../universe/ShotCamera";
const ink = "#372329",
  gold = "#ffb736";
export function Ball({
  p,
  r,
  c,
  turn,
}: {
  p: Point;
  r: Point;
  c: string;
  turn?: Point;
}) {
  return <F kind="orb" at={p} size={r} color={c} turn={turn} />;
}
const Sculpt = memo(function Sculpt({
  person: id,
  far,
}: {
  person: Person;
  far: boolean;
}) {
  const { hair: h, skin, shirt, trim } = catalog[id],
    old = id === "nini" || id === "joko",
    kid = id === "ina" || id === "bayu";
  return (
    <>
      <Ball p={[0, 0, 0]} r={[0.306, 0.301, 0.287]} c={skin} />
      <Ball
        p={[0, -0.066, 0.281]}
        r={
          old
            ? [0.05, 0.039, 0.043]
            : kid
              ? [0.028, 0.023, 0.024]
              : [0.036, 0.031, 0.034]
        }
        c={skin}
      />
      {sides.map((s) => (
        <group key={s}>
          <Ball
            p={[s * 0.307, -0.035, -0.019]}
            r={[0.052, 0.061, 0.042]}
            c={skin}
          />
          {!far && (
            <Ball
              p={[s * 0.168, -0.092, 0.226]}
              r={[0.042, 0.019, 0.011]}
              turn={[0, s * 0.548, 0]}
              c={kid ? "#de7661" : "#bd684f"}
            />
          )}
          {id === "ratih" && (
            <Ball
              p={[s * 0.32, -0.089, 0.007]}
              r={[0.017, 0.022, 0.019]}
              c={gold}
            />
          )}
          {(id === "damar" || id === "joko") && (
            <Ball
              p={[s * 0.046, -0.103, 0.269]}
              r={[0.064, 0.024, 0.017]}
              turn={[0, 0.11 * s, -0.21 * s]}
              c={id === "joko" ? "#7a726c" : h}
            />
          )}
          {id === "nini" && !far && (
            <mesh
              position={[s * 0.114, -0.022, 0.294]}
              rotation={[0, s * 0.186, 0]}
            >
              <torusGeometry args={[0.094, 0.009, 6, 24]} />
              <meshStandardMaterial color={ink} />
            </mesh>
          )}
        </group>
      ))}
      {id === "nini" && (
        <F at={[0, -0.022, 0.31]} size={[0.049, 0.015, 0.014]} color={ink} />
      )}
      <Ball p={[0, 0.059, -0.08]} r={[0.326, 0.313, 0.272]} c={h} />
      {id === "yuni" ? (
        <>
          <Ball p={[0, 0.018, -0.101]} r={[0.379, 0.39, 0.354]} c={h} />
          <Ball p={[0, -0.214, -0.081]} r={[0.378, 0.237, 0.295]} c={h} />
          {sides.map((s) => (
            <Ball
              key={s}
              p={[s * 0.268, 0.019, 0.073]}
              r={[0.087, 0.32, 0.114]}
              turn={[0.21, 0, 0.112 * s]}
              c={h}
            />
          ))}
          <Ball p={[0, 0.229, 0.119]} r={[0.284, 0.097, 0.125]} c={h} />
          <Ball p={[0.255, -0.214, 0.189]} r={[0.032, 0.032, 0.022]} c={gold} />
        </>
      ) : id === "ari" ? (
        <>
          <Ball p={[0, 0.178, -0.076]} r={[0.376, 0.301, 0.328]} c={shirt} />
          <F
            kind="rod"
            at={[0, 0.188, 0.023]}
            size={[0.383, 0.045, 0.377]}
            color={trim}
          />
          <Ball p={[0, 0.178, 0.265]} r={[0.303, 0.031, 0.164]} c={iron} />
          {sides.map((s) => (
            <Ball
              key={s}
              p={[s * 0.343, -0.003, -0.027]}
              r={[0.051, 0.137, 0.133]}
              c={iron}
            />
          ))}
        </>
      ) : id === "joko" ? (
        <>
          <F
            kind="rod"
            at={[0, 0.293, -0.023]}
            size={[0.304, 0.236, 0.278]}
            color="#252438"
          />
          <F
            kind="rod"
            at={[0, 0.214, -0.023]}
            size={[0.309, 0.018, 0.283]}
            color={trim}
          />
        </>
      ) : id === "damar" ? (
        <>
          <Ball
            p={[-0.03, 0.274, -0.004]}
            r={[0.362, 0.156, 0.332]}
            turn={[0, 0, 0.164]}
            c={trim}
          />
          <F
            kind="rod"
            at={[0, 0.2, 0]}
            size={[0.317, 0.067, 0.289]}
            color={ink}
          />
          <F
            at={[0.089, 0.274, 0.305]}
            turn={[0, 0.16, 0.785]}
            size={[0.073, 0.073, 0.022]}
            color={gold}
          />
        </>
      ) : id === "bayu" ? (
        <>
          <Ball p={[0, 0.181, -0.021]} r={[0.342, 0.222, 0.311]} c={trim} />
          <Ball p={[0, 0.172, 0.232]} r={[0.304, 0.027, 0.177]} c={trim} />
          <Ball p={[0, 0.401, -0.016]} r={[0.035, 0.025, 0.035]} c={shirt} />
          <F
            at={[0, 0.273, 0.265]}
            size={[0.106, 0.064, 0.032]}
            color={ivory}
          />
        </>
      ) : (
        <>
          {range(id === "ina" ? 5 : 3).map((i) => {
            const x =
              (i - (id === "ina" ? 2 : 1)) * (id === "ina" ? 0.103 : 0.146);
            return (
              <Ball
                key={i}
                p={[
                  x,
                  0.217 + (id === "ina" ? 0 : x * 0.25),
                  0.159 - 1.42 * x * x,
                ]}
                r={[id === "ina" ? 0.088 : 0.14, 0.093, 0.092]}
                turn={[0, x, 0.28]}
                c={h}
              />
            );
          })}
          {id === "ratih" && (
            <>
              <Ball
                p={[-0.226, 0.117, 0.088]}
                r={[0.089, 0.176, 0.083]}
                c={h}
              />
              <F
                at={[0.185, 0.173, 0.221]}
                size={[0.121, 0.028, 0.028]}
                turn={[0, 0.55, 0.31]}
                color={gold}
              />
            </>
          )}
          {id === "nini" && (
            <Ball p={[0.039, 0.281, -0.22]} r={[0.146, 0.15, 0.152]} c={h} />
          )}
          {id === "lina" && (
            <>
              <Ball
                p={[0.037, 0.223, -0.31]}
                r={[0.108, 0.091, 0.106]}
                c={trim}
              />
              <Ball
                p={[0.038, 0.081, -0.397]}
                r={[0.143, 0.241, 0.119]}
                turn={[0.42, 0, 0.023]}
                c={h}
              />
            </>
          )}
          {id === "ina" &&
            sides.map((s) => (
              <group key={s}>
                <Ball
                  p={[s * 0.318, 0.063, -0.101]}
                  r={[0.064, 0.071, 0.078]}
                  c={trim}
                />
                <Ball
                  p={[s * 0.384, 0.016, -0.139]}
                  r={[0.103, 0.156, 0.101]}
                  turn={[0, 0, 0.35 * s]}
                  c={h}
                />
              </group>
            ))}
        </>
      )}
    </>
  );
});
export function Head({
  person: id,
  a,
  far,
}: {
  person: Person;
  a: Acting;
  far: boolean;
}) {
  const { t, joy, yaw, pitch } = a,
    { face, seed } = catalog[id];
  const old = id === "nini" || id === "joko",
    kid = id === "ina" || id === "bayu";
  const blink = beat(t % (106 + (seed % 31)), 9, 11, 12, 16);
  const gaze = 0.012 * Math.sin(0.079 * t) + 0.016 * yaw;
  return (
    <group
      position={[0, kid ? 1.334 : 1.291, 0]}
      rotation={[pitch, yaw, 0.035 * Math.sin(t * 0.074) + 0.064 * joy]}
      scale={face}
    >
      <Sculpt person={id} far={far} />
      {sides.map((s) => (
        <group
          key={s}
          position={[0.113 * s, -0.016, 0.263]}
          rotation={[0, s * 0.31, 0]}
        >
          <group
            scale={[
              1,
              (1 - 0.922 * blink) *
                (old ? 0.77 : kid ? 1.141 : 1) *
                (1 - 0.17 * joy),
              1,
            ]}
          >
            <Ball p={[0, 0, 0]} r={[0.061, 0.068, 0.021]} c="#ffedd0" />
            <Ball p={[gaze, 0, 0.015]} r={[0.038, 0.049, 0.018]} c={ink} />
            {!far && (
              <Ball
                p={[gaze - 0.011, 0.018, 0.031]}
                r={[0.011, 0.012, 0.004]}
                c="#fff9e2"
              />
            )}
          </group>
          <Ball
            p={[0, 0.088 + 0.012 * joy, -0.01]}
            r={[0.057, id === "damar" ? 0.017 : 0.011, 0.011]}
            turn={[0, 0, s * (id === "damar" ? 0.09 : -0.137)]}
            c={old ? "#695452" : ink}
          />
        </group>
      ))}
      <Arc
        points={[
          [-0.057, -0.135 + 0.019 * joy, 0.245],
          [0, -0.145, 0.255],
          [0.057, -0.136 + 0.025 * joy, 0.245],
        ]}
        radii={[0.006, 0.01, 0.006]}
        color="#652d29"
        tubularSegments={8}
        radialSegments={5}
      />
    </group>
  );
}
