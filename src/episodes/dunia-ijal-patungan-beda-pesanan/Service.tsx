import { Extra } from "../../shared/three/population/Extra";
import { acting, catalog } from "../../shared/three/population/schedule";
import { ClaySculptedHand3D } from "../../shared/three/ClaySculptHelpers";
import { beat } from "../../shared/three/motion";
import { progress as p } from "../../shared/three/universe/blocking";
import { Form as F, ivory } from "../../shared/three/sets/locations/Clay";
import type { Point } from "../../shared/three/universe/ShotCamera";
import { Mug } from "../dunia-ijal-mulai-dari-nol-p1/Props";
import { Notebook } from "../s4-ep02-catatan-tambahan/Items";
import { blend, drink, merchant, passing, server, service } from "./stage";
import { Till } from "./Order";

export function Service({ f }: { f: number }) {
  const serve = f >= service && f < 995;
  const a = acting(serve ? server : merchant, f);
  const note = beat(f, 337, 368, 746, 769),
    cash = beat(f, 2621, 2664, 2800, 2831);
  const cup = drink(f);
  const wrist: Point = serve
    ? blend(
        [cup[0], cup[1], cup[2] - 0.102],
        [0.484, 0.78, -0.51],
        p(f, 853, 884),
      )
    : [
        -0.213 + 0.043 * Math.sin(f * 0.34) * note,
        0.964 + 0.009 * Math.sin(f * 0.67) * note + 0.081 * cash,
        -2.251 + 0.078 * cash + 0.032 * Math.sin(0.14 * f) * note,
      ];
  const k = a.pose.scale;
  const hand = wrist.map(
    (v, i) => (v - a.pose.position[i]) / k - a.pose.feet.root[i],
  ) as Point;
  const thank = beat(f, 2773, 2785, 2789, 2803);
  return (
    <>
      <F at={[0, -0.038, -0.229]} size={[2.82, 0.076, 1.11]} color="#e3c7a5" />
      <Extra
        person="yuni"
        a={{
          ...a,
          pitch: 0.21 * note + 0.12 * cash + 0.132 * thank + (serve ? 0.35 : 0),
          joy: 0.51 + thank * 0.4,
          yaw: serve ? 0.24 : -0.172 + 0.43 * cash,
        }}
        leftWrist={hand}
      />
      <group position={wrist}>
        <group position={[0, 0.215, 0]}>
          <ClaySculptedHand3D skinColor={catalog.yuni.skin} side={-1} />
        </group>
        {note > 0 && (
          <group scale={note}>
            <F
              kind="rod"
              at={[0, 0.017, 0.026]}
              size={[0.01, 0.202, 0.01]}
              turn={[-0.22, 0, 0.24]}
              color="#1a4647"
            />
          </group>
        )}
      </group>
      {serve && f < 853 && <Mug at={cup} color="#20ada1" angle={Math.PI / 2} />}
      <group position={[-0.195, 0.855, -2.203]}>
        <Notebook at={[0, 0, 0]} angle={Math.PI / 2} />
        <F at={[0, 0.031, 0]} size={[0.183, 0.005, 0.24]} color={ivory} />
        {[0, 1, 2].map((i) => (
          <F
            key={i}
            at={[0, 0.036, -0.06 + i * 0.057]}
            size={[0.135 * p(f, 443 + i * 87, 480 + i * 87), 0.002, 0.006]}
            color="#224763"
          />
        ))}
      </group>
      <Till f={f} />
      {f >= 200 && f < 465 && (
        <Extra person="damar" a={acting(passing, f - 200)} far />
      )}
    </>
  );
}
