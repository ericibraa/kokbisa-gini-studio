import { useCurrentFrame } from "remotion";
import { ClayLegsAndShoes3D } from "../../ClayCharacterPrimitives";
import { beat } from "../../universe/acting";
import { progress, walkToStop } from "../../universe/blocking";
import { Contact, Form, iron, ivory, range, sides, teak } from "../locations/Clay";
import { Gardener } from "./Gardener";
import { clock, type Cue } from "./trade";
import type { Point } from "../../universe/ShotCamera";
import { routePose, type Route } from "./mobility";
import { lifeMarks, marks } from "./map";

const ink = "#36232b",
  green = "#177766",
  coral = "#cc4846",
  gold = "#ffba40";
const cast = {
  shopper: { skin: "#c67a50", shirt: coral, seed: 28, scale: 1 },
  sweeper: { skin: "#b96a43", shirt: "#337ba4", seed: 72, scale: 1.09 },
};
type Role = keyof typeof cast;
type Reaction = { basketSide?: 1 | -1; waveAmount?: number; gazeYaw: number; gesture: "wave" | "none" };
function Head({
  role,
  frame,
  notice,
  reaction,
}: {
  role: Role;
  frame: number;
  notice: number;
  reaction?: Reaction;
}) {
  const { skin, seed } = cast[role];
  const man = role === "sweeper";
  const t = (frame + seed) % 118;
  const blink = beat(t, 10, 12, 13, 16);
  const nod = beat(frame, 267, 275, 276, 287);
  return (
    <group
      position={[0, 1.31, 0]}
      rotation={[
        man ? 0.42 * (1 - notice) + 0.19 * nod : 0.04 + 0.25 * progress(frame, 232, 261),
        reaction?.gazeYaw ?? (man ? 0.36 * (1 - notice) - 0.09 * notice : -0.48 * notice),
        0.048 * notice,
      ]}
    >
      <Form kind="orb" at={[0, 0, 0]} size={[man ? 0.31 : 0.323, 0.312, 0.301]} color={skin} />
      <Form kind="orb" at={[0, 0.078, -0.077]} size={[0.335, 0.308, 0.285]} color={ink} />
      {man ? (
        <>
          <Form
            kind="rod"
            at={[0, 0.311, -0.011]}
            size={[0.31, 0.201, 0.29]}
            color="#23374a"
            turn={[0.07, 0, -0.04]}
          />
          <Form
            kind="rod"
            at={[0, 0.253, -0.006]}
            size={[0.313, 0.032, 0.295]}
            color="#455467"
            turn={[0.07, 0, -0.04]}
          />
        </>
      ) : (
        <>
          <Form kind="orb" at={[0, 0.324, -0.24]} size={[0.19, 0.172, 0.178]} color={ink} />
          <Form kind="orb" at={[0, 0.276, -0.17]} size={[0.193, 0.081, 0.151]} color={gold} />
          <Form
            kind="orb"
            at={[-0.118, 0.22, 0.16]}
            size={[0.204, 0.087, 0.117]}
            color={ink}
            turn={[0, 0.3, 0.41]}
          />
        </>
      )}
      {sides.map((s) => (
        <group key={s}>
          <Form kind="orb" at={[s * 0.3, -0.031, 0]} size={[0.055, 0.071, 0.045]} color={skin} />
          {!man && (
            <Form kind="orb" at={[s * 0.311, -0.09, 0.019]} size={[0.025, 0.025, 0.023]} color={gold} />
          )}
          <Form
            kind="orb"
            at={[s * 0.113, 0.097 + 0.016 * notice, 0.267]}
            size={[0.055, man ? 0.016 : 0.011, 0.017]}
            turn={[0, s * 0.36, s * 0.12]}
            color={ink}
          />
          <group position={[s * 0.112, 0.026, 0.281]} scale={[1, 1 - 0.94 * blink, 1]}>
            <Form kind="orb" at={[0, 0, 0]} size={[0.046, 0.05, 0.028]} color={ivory} />
            <Form
              kind="orb"
              at={[-0.006 * notice, man ? -0.012 * (1 - notice) : 0, 0.019]}
              size={[0.03, 0.038, 0.018]}
              color={ink}
            />
            <Form kind="orb" at={[0.004, 0.011, 0.036]} size={[0.008, 0.008, 0.004]} color={ivory} />
          </group>
          {man ? (
            <Form
              kind="orb"
              at={[s * 0.045, -0.059, 0.298]}
              size={[0.064, 0.022, 0.023]}
              turn={[0, s * 0.2, -s * 0.24]}
              color={ink}
            />
          ) : (
            <Form kind="orb" at={[s * 0.166, -0.042, 0.254]} size={[0.049, 0.022, 0.012]} color="#b85540" />
          )}
        </group>
      ))}
      <Form kind="orb" at={[0, -0.026, 0.303]} size={[0.043, 0.032, 0.036]} color="#a45336" />
      <mesh
        position={[0, -0.094, 0.284]}
        rotation={[0.31, 0, Math.PI + 0.52]}
        scale={[1, 0.45 + 0.55 * notice, 1]}
      >
        <torusGeometry args={[0.054, 0.009, 8, 16, Math.PI - 1.04]} />
        <meshStandardMaterial color={ink} />
      </mesh>
    </group>
  );
}

function Basket() {
  return (
    <group position={[0, -0.324, 0]}>
      <mesh position={[0, 0.163, 0]}>
        <torusGeometry args={[0.151, 0.021, 8, 20, Math.PI]} />
        <meshStandardMaterial color={teak} />
      </mesh>
      <Form kind="pot" at={[0, 0, 0]} size={[0.21, 0.256, 0.167]} color="#db8c3e" />
      {range(3).map((i) => (
        <Form
          key={i}
          kind="rod"
          at={[0, 0.09 - i * 0.082, 0]}
          size={[0.211 - i * 0.019, 0.027, 0.169 - i * 0.014]}
          color={gold}
        />
      ))}
      <Form kind="orb" at={[0.086, 0.128, 0.026]} size={[0.082, 0.078, 0.082]} color={coral} />
      {range(4).map((i) => (
        <Form
          key={i}
          kind="orb"
          at={[-0.092, 0.17, (i - 2) * 0.051]}
          size={[0.054, 0.153, 0.048]}
          turn={[(i - 2) * 0.36, 0, 0.46]}
          color={i % 2 ? green : "#82ab41"}
        />
      ))}
    </group>
  );
}

// The handle and palm share a pivot. Keep the longest bristle on the pavement.
function Broom({ stroke }: { stroke: number }) {
  const angle = -0.23 + 0.36 * stroke;
  const height = 0.81 * Math.cos(angle) + 0.16 * Math.abs(Math.sin(angle));
  return (
    <group position={[0.34, height, 0.32]}>
      <Form kind="orb" at={[0, 0, 0]} size={[0.073, 0.069, 0.062]} color={cast.sweeper.skin} />
      <group rotation={[0, 0, angle]}>
        <Form kind="rod" at={[0, 0.015, 0]} size={[0.025, 1.21, 0.025]} color={teak} />
        {range(9).map((i) => (
          <Form
            key={i}
            at={[(i - 4) * 0.025, -0.67, 0]}
            size={[0.036, 0.277, 0.061]}
            color={i % 2 ? "#ba7133" : "#e59f42"}
            turn={[0, 0, (i - 4) * 0.091]}
          />
        ))}
        <Form at={[0, -0.55, 0]} size={[0.152, 0.058, 0.084]} color={green} />
      </group>
    </group>
  );
}

function Body({
  role,
  frame,
  notice,
  phase = 0,
  reaction,
}: {
  role: Role;
  frame: number;
  notice: number;
  phase?: number;
  reaction?: Reaction;
}) {
  const { shirt, skin, seed } = cast[role];
  const man = role === "sweeper";
  const wave =
    reaction?.waveAmount ??
    (reaction?.gesture === "none"
      ? 0
      : man
        ? beat(frame, 252, 270, 289, 308)
        : reaction
          ? beat(frame, 52, 70, 81, 102)
          : 0);
  const stroke = man ? Math.sin(frame * 0.141) * (1 - notice) : 0;
  const breath = 0.008 * Math.sin((frame + seed) * 0.089);
  return (
    <>
      <group position={[0, breath, 0]} rotation={[0, 0.07 * stroke, -0.026 * stroke]}>
        <Form kind="orb" at={[0, 0.759, 0]} size={[man ? 0.289 : 0.24, 0.367, 0.207]} color={shirt} />
        <Form kind="rod" at={[0, 0.601, 0]} size={[man ? 0.254 : 0.224, 0.236, 0.182]} color={shirt} />
        <Form kind="rod" at={[0, 1.032, 0]} size={[0.18, 0.114, 0.15]} color={man ? iron : ivory} />
        {range(4).map((i) => (
          <Form
            key={i}
            kind="orb"
            at={[0, 0.941 - 0.106 * i, 0.184]}
            size={[0.017, 0.017, 0.027]}
            color={ivory}
          />
        ))}
        {man ? (
          <Form
            at={[-0.144, 0.849, 0.166]}
            size={[0.109, 0.115, 0.042]}
            turn={[0, -0.38, 0]}
            color="#8cc4d2"
          />
        ) : (
          sides.map((s) => (
            <group key={s}>
              {range(4).map((i) => (
                <Form
                  key={i}
                  at={[s * 0.115, 0.59 + 0.091 * i, 0.171]}
                  turn={[0, s * 0.42, 0.785]}
                  size={[0.047, 0.047, 0.02]}
                  color={gold}
                />
              ))}
            </group>
          ))
        )}
        <Head reaction={reaction} role={role} frame={frame} notice={notice} />
      </group>
      {sides.map((s) => {
        const sweep = man && s === 1;
        const carrySide = reaction?.basketSide ?? 1;
        const lift = s === -carrySide ? wave : 0;
        const swing = phase * s * 0.32;
        return (
          <group
            key={s}
            position={[s * 0.227, 0.949, 0]}
            rotation={[
              sweep ? -0.44 : swing - 0.12,
              0,
              s * ((!man && s === carrySide ? 0.44 : 0.28) + 0.97 * lift),
            ]}
          >
            <Form kind="orb" at={[0, -0.09, 0]} size={[0.097, 0.177, 0.099]} color={shirt} />
            <Form kind="rod" at={[0, -0.198, 0]} size={[0.084, 0.061, 0.081]} color={man ? iron : ivory} />
            {!sweep && (
              <group
                position={[0, -0.193, 0]}
                rotation={[-0.26 - 0.49 * lift, 0, s * (1.38 + 0.21 * Math.sin(frame * 0.38)) * lift]}
              >
                <Form kind="orb" at={[0, -0.103, 0]} size={[0.062, 0.153, 0.064]} color={skin} />
                <group
                  position={[0, -0.226, 0]}
                  rotation={[-swing + 0.38, 0, -s * (!man && s === carrySide ? 0.44 : 0.28)]}
                >
                  <Form kind="orb" at={[0, 0, 0]} size={[0.069, 0.079 + 0.031 * lift, 0.061]} color={skin} />
                  {!man && s === carrySide && <Basket />}
                </group>
              </group>
            )}
          </group>
        );
      })}
      {man && (
        <>
          <Form
            kind="orb"
            at={[0.317, 0.773, 0.206]}
            size={[0.064, 0.071, 0.16]}
            turn={[-0.19 + 0.49 * stroke, 0, 0]}
            color={skin}
          />
          <Broom stroke={stroke} />
        </>
      )}
    </>
  );
}

function Shopper({ frame, reaction }: { frame: number; reaction?: Reaction }) {
  const [endX, , endZ] = lifeMarks.groceries;
  const radius = 1.17,
    z = 5.14,
    run = 2.8 - endX - radius,
    curve = (radius * Math.PI) / 2;
  const walk = walkToStop(frame, {
    from: [0, 0],
    to: [run + curve + endZ - z - radius, 0],
    start: 0,
    stop: 295,
    minimumSteps: 36,
  });
  const [d, y] = walk.position;
  const angle = Math.min(Math.PI / 2, Math.max(0, d - run) / radius);
  const phase = walk.walkPhaseOverride;
  return (
    <group
      position={[
        2.8 - Math.min(run, d) - radius * Math.sin(angle),
        0,
        z + radius * (1 - Math.cos(angle)) + Math.max(0, d - run - curve),
      ]}
      rotation={[0, angle - Math.PI / 2, 0]}
      scale={cast.shopper.scale}
    >
      <Contact x={0} z={0} w={0.62} d={0.41} />
      <group position={[0, y - 0.49 * (1 - Math.cos(phase * 0.36)), 0]}>
        <ClayLegsAndShoes3D
          sculpted
          isSitting={false}
          walkPhase={phase}
          walkVelocity={walk.walkVelocityOverride}
          pantsColor={iron}
          shoeMainColor={green}
        />
        <Body
          reaction={reaction}
          role="shopper"
          frame={frame}
          phase={phase}
          notice={beat(frame, 56, 75, 81, 104)}
        />
      </group>
    </group>
  );
}

function Sweeper({ frame, reaction }: { frame: number; reaction?: Reaction }) {
  const notice = beat(frame, 190, 222, 302, 336);
  return (
    <group position={lifeMarks.sweep} rotation={[0, Math.PI + 0.24, 0]} scale={cast.sweeper.scale}>
      <Contact x={0} z={0} w={0.65} d={0.43} />
      <group position={[0, 0.00876, 0]}>
        <ClayLegsAndShoes3D sculpted isSitting={false} pantsColor="#795044" shoeMainColor="#533039" />
      </group>
      <Body reaction={reaction} role="sweeper" frame={frame} notice={notice} />
      {range(7).map((i) => (
        <Form
          key={i}
          kind="orb"
          at={[
            0.006 + 0.055 * Math.sin(i * 2) + 0.32 * (1 - progress(frame, 18 + i * 0.45, 31 + i * 0.45)),
            0.012,
            0.32 + 0.064 * Math.cos(i * 3),
          ]}
          size={[0.048, 0.01, 0.022]}
          turn={[0, i * 2, 0]}
          color={i % 2 ? "#b2722e" : "#92a23f"}
        />
      ))}
    </group>
  );
}
type Resident = "gardener" | Role;
export function Residents({
  visible = ["gardener", "shopper", "sweeper"],
}: {
  visible?: readonly Resident[];
}) {
  const frame = useCurrentFrame();
  return (
    <>
      {visible.includes("gardener") && <Gardener cue={{ frame: frame * 0.52, direction: 0, speech: 0 }} />}
      {visible.includes("shopper") && <Shopper frame={frame} />}
      {visible.includes("sweeper") && <Sweeper frame={frame} />}
    </>
  );
}

// Rebase an existing routine at its initial foot mark. Yaw rotates the complete
// path and its carried props, while gazeYaw is relative to the moving head.
type StationaryCue = Cue &
  Reaction & {
    activity: "water" | "carry" | "sweep";
    position: Point;
    yaw: number;
  };
export type ResidentCue = StationaryCue | { activity: "errand"; route: Route };
function Errand({ frame, route }: { frame: number; route: Route }) {
  const pose = routePose(frame, route);
  if (!pose.visible) return null;
  const [x, y, z] = pose.position;
  const phase = pose.walkPhaseOverride;
  return (
    <group position={[x, 0, z]} rotation={[0, pose.yaw, 0]}>
      <Contact x={0} z={0} w={0.62} d={0.41} />
      <group position={[0, y - 0.49 * (1 - Math.cos(phase * 0.36)), 0]}>
        <ClayLegsAndShoes3D
          sculpted
          isSitting={false}
          walkPhase={phase}
          walkVelocity={pose.walkVelocityOverride}
          pantsColor={iron}
          shoeMainColor={green}
        />
        <Body
          role="shopper"
          frame={frame}
          phase={phase}
          notice={Math.abs(pose.gazeYaw)}
          reaction={{ gesture: "none", basketSide: -1, gazeYaw: pose.gazeYaw, waveAmount: pose.wave }}
        />
      </group>
    </group>
  );
}
export function ResidentActivity({ cue }: { cue: ResidentCue }) {
  const frame = useCurrentFrame();
  if (cue.activity === "errand") return <Errand frame={frame} route={cue.route} />;
  const time = clock(frame, cue) / 100;
  const water = cue.activity === "water",
    carry = cue.activity === "carry";
  const origin: Point = water ? marks.gardener : carry ? [2.8, 0, 5.14] : lifeMarks.sweep;
  const basis = water ? -0.88 : carry ? -Math.PI / 2 : Math.PI + 0.24;
  return (
    <group position={cue.position} rotation={[0, cue.yaw - basis, 0]}>
      <group position={[-origin[0], -origin[1], -origin[2]]}>
        {water ? (
          <Gardener
            cue={{
              frame: time * 240,
              direction: cue.gesture === "wave" ? beat(time, 0.64, 0.75, 0.85, 0.98) : 0,
              speech: 0,
              gazeYaw: cue.gazeYaw,
            }}
          />
        ) : carry ? (
          <Shopper frame={time * 295} reaction={cue} />
        ) : (
          <Sweeper frame={time * 336} reaction={cue} />
        )}
      </group>
    </group>
  );
}
