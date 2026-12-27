import React, { memo, useEffect, useMemo } from "react";
import { BoxGeometry, CylinderGeometry, MeshStandardMaterial, SphereGeometry } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { random } from "remotion";
import {
  RoundedBoxMesh,
  ThreePointLighting3D,
  useCanvasTexture,
  useStonePavingBumpTexture,
} from "../StudioBase3D";
import { ClayMotorScooter3D } from "./OfficeExteriorStreetSet3D";
import {
  streetLayouts,
  streetPalette,
  type Placement,
  type StreetLayout,
  type StreetProps,
  type StreetPalette,
} from "./neighborhood";
import type { Point } from "../universe/ShotCamera";

// One set owns the shared shapes and finishes, including all repeated trim and foliage.
export function useStreetKit(palette?: Partial<StreetPalette>, roughness = 0.87) {
  const kit = useMemo(() => {
    const colors = { ...streetPalette, ...palette };
    const materials = Object.fromEntries(
      Object.entries(colors).map(([name, color]) => [name, new MeshStandardMaterial({ color, roughness })]),
    ) as Record<keyof StreetPalette, MeshStandardMaterial>;
    const shapes = {
      box: new BoxGeometry(),
      ball: new SphereGeometry(1, 16, 12),
      post: new CylinderGeometry(1, 1, 1, 16),
      curb: new RoundedBoxGeometry(0.996, 0.2, 0.22, 1, 0.013),
      valance: new RoundedBoxGeometry(0.29, 0.215, 0.11, 2, 0.0495),
    };
    return { colors, materials, shapes };
  }, [palette, roughness]);
  useEffect(
    () => () => {
      Object.values(kit.shapes).forEach((g) => g.dispose());
      Object.values(kit.materials).forEach((m) => m.dispose());
    },
    [kit],
  );
  return kit;
}

type Kit = ReturnType<typeof useStreetKit>;
type PartProps = {
  kit: Kit;
  color: keyof StreetPalette;
  at: Point;
  size: Point;
  shape?: keyof Kit["shapes"];
  tilt?: Point;
  shadow?: boolean;
};

const Part = ({ kit, color, at, size, tilt, shape = "box", shadow = true }: PartProps) => (
  <mesh
    position={at}
    scale={size}
    rotation={tilt}
    geometry={kit.shapes[shape]}
    material={kit.materials[color]}
    castShadow={shadow}
    receiveShadow
  />
);

const Place: React.FC<React.PropsWithChildren<Placement>> = ({ position, yaw, children }) => (
  <group position={position} rotation={[0, yaw, 0]}>
    {children}
  </group>
);

const row = (count: number) => Array.from({ length: count }, (_, i) => i);

export function RoadSegment({ kit }: { kit: Kit }) {
  return (
    <>
      <Part kit={kit} at={[0, -0.21, 5.72]} size={[18, 0.16, 8]} color="road" shadow={false} />
      {row(7).map((i) => (
        <Part
          key={i}
          kit={kit}
          at={[(i - 3) * 2.4, -0.129, 3.58]}
          size={[1.28, 0.004, 0.074]}
          color="cream"
          shadow={false}
        />
      ))}
    </>
  );
}

export function SidewalkSegment({ kit, bumpScale }: { kit: Kit; bumpScale: number }) {
  const stone = useStonePavingBumpTexture(12, 4);
  return (
    <>
      <mesh position={[0, -0.1, -1.05]} receiveShadow>
        <boxGeometry args={[18, 0.2, 5.1]} />
        <meshStandardMaterial
          color={kit.colors.paving}
          bumpMap={stone}
          bumpScale={bumpScale}
          roughness={kit.materials.paving.roughness}
        />
      </mesh>
      {row(18).map((i) => (
        <group key={i} position={[i - 8.5, 0, 0]}>
          <mesh
            geometry={kit.shapes.curb}
            material={i % 2 ? kit.materials.curb : kit.materials.metal}
            position={[0, -0.1, 1.61]}
            castShadow
            receiveShadow
          />
          <Part kit={kit} color="curb" size={[0.009, 0.002, 3.2]} at={[0.5, 0, -0.1]} shadow={false} />
        </group>
      ))}
      <Part kit={kit} color="curb" size={[18, 0.002, 0.009]} at={[0, 0, 0.78]} shadow={false} />
      <Part kit={kit} color="metal" size={[0.68, 0.009, 0.2]} at={[-1.5, -0.129, 1.87]} shadow={false} />
      {row(9).map((i) => (
        <Part
          key={i}
          kit={kit}
          color="road"
          size={[0.032, 0.006, 0.16]}
          at={[-1.78 + i * 0.07, -0.123, 1.87]}
          shadow={false}
        />
      ))}
    </>
  );
}

export function StreetSign({
  kit,
  text,
  width,
  shop = false,
}: {
  kit: Kit;
  text: string;
  width: number;
  shop?: boolean;
}) {
  const ink = useCanvasTexture(`street-${shop}-${text}-${kit.colors.trim}`, 768, 160, (ctx, w, h) => {
    ctx.fillStyle = kit.colors.trim;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff5d7";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 100px sans-serif";
    ctx.fillText(text, shop ? 445 : w / 2, 86, shop ? 550 : 700);
    if (shop) {
      ctx.fillStyle = "#ffbf46";
      ctx.beginPath();
      ctx.arc(94, 80, 36, 0, 2 * Math.PI);
      ctx.fill();
      for (let i = 0; i < 10; i++) {
        ctx.save();
        ctx.translate(94, 80);
        ctx.rotate((i * Math.PI) / 5);
        ctx.fillRect(-4, 43, 8, 15);
        ctx.restore();
      }
    }
  });
  return (
    <group scale={width}>
      <RoundedBoxMesh args={[1, 0.224, 0.052]} color={kit.colors.cream} radius={0.021} />
      <mesh position={[0, 0, 0.0265]}>
        <planeGeometry args={[0.963, 0.196]} />
        <meshStandardMaterial map={ink} roughness={0.9} />
      </mesh>
    </group>
  );
}

export function StreetFacade({ kit, shop, name }: { kit: Kit; shop: boolean; name: string }) {
  const reflection = useCanvasTexture("glass-" + kit.colors.window, 256, 256, (ctx, w, h) => {
    const tint = ctx.createLinearGradient(0, 0, 0, h);
    tint.addColorStop(0, kit.colors.window);
    tint.addColorStop(1, "#3c7276");
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, w, h);
    ctx.transform(1, 0, -0.42, 1, 0, 0);
    ctx.fillStyle = "#ffffff22";
    ctx.fillRect(95, 0, 38, h);
    ctx.fillRect(142, 0, 10, h);
    ctx.fillRect(275, 0, 48, h);
  });
  return (
    <>
      <RoundedBoxMesh
        position={[0, 1.99, -1.04]}
        args={[4.8, 4, 2.08]}
        color={kit.colors.plaster}
        radius={0.055}
      />
      <Part kit={kit} color="trim" at={[0, 0.26, 0.012]} size={[4.79, 0.52, 0.06]} />
      <Part kit={kit} color="cream" at={[-1.12, 1.15, 0.05]} size={[1.22, 2.3, 0.12]} />
      <Part kit={kit} color="door" at={[-1.12, 1.11, 0.12]} size={[1.07, 2.22, 0.08]} />
      <mesh position={[-1.12, 1.45, 0.172]}>
        <planeGeometry args={[0.82, 1.24]} />
        <meshStandardMaterial
          map={reflection}
          emissiveMap={reflection}
          emissive="#ffffff"
          emissiveIntensity={0.19}
          roughness={0.52}
        />
      </mesh>
      <RoundedBoxMesh
        color={kit.colors.timber}
        args={[0.85, 0.53, 0.04]}
        position={[-1.12, 0.42, 0.16]}
        radius={0.018}
      />
      <RoundedBoxMesh color={kit.colors.awning} position={[-0.735, 1.03, 0.21]} args={[0.05, 0.34, 0.075]} />
      <group position={[0.85, 1.38, 0.05]}>
        <Part kit={kit} color="trim" at={[0, 0, 0]} size={[2.22, 1.66, 0.16]} />
        <mesh position={[0, 0, 0.09]}>
          <planeGeometry args={[2.06, 1.47]} />
          <meshStandardMaterial
            map={reflection}
            emissiveMap={reflection}
            emissive="#ffffff"
            emissiveIntensity={0.19}
            roughness={0.52}
          />
        </mesh>
        {[-0.52, 0, 0.52].map((x) => (
          <Part key={x} kit={kit} color="trim" at={[x, 0, 0.12]} size={[0.05, 1.52, 0.06]} />
        ))}
        <Part kit={kit} color="trim" at={[0, 0.39, 0.12]} size={[2.13, 0.06, 0.06]} />
        <RoundedBoxMesh args={[2.38, 0.1, 0.34]} color={kit.colors.cream} position={[0, -0.82, 0.06]} />
      </group>
      {[-2.16, 2.16].map((x) => (
        <Part key={x} kit={kit} color="cream" at={[x, 1.28, 0.045]} size={[0.21, 2.56, 0.21]} />
      ))}
      {shop ? (
        <>
          <group position={[0, 3.1, 0.13]}>
            <StreetSign kit={kit} text={name} width={2.35} shop />
          </group>
          {row(15).map((i) => (
            <group key={i} position={[(i - 7) * 0.29, 2.53, 0.5]}>
              <Part
                kit={kit}
                color={i % 2 ? "cream" : "awning"}
                size={[0.29, 0.076, 1.06]}
                at={[0, 0, 0]}
                tilt={[0.29, 0, 0]}
              />
              <mesh
                geometry={kit.shapes.valance}
                material={i % 2 ? kit.materials.cream : kit.materials.awning}
                position={[0, -0.215, 0.485]}
                castShadow
                receiveShadow
              />
            </group>
          ))}
        </>
      ) : (
        <>
          <RoundedBoxMesh
            position={[0, 2.44, 0.34]}
            rotation={[0.22, 0, 0]}
            args={[4.5, 0.16, 0.9]}
            color={kit.colors.roof}
          />
          {row(8).map((i) => (
            <Part
              key={i}
              kit={kit}
              color="trim"
              size={[0.26, 0.24, 0.06]}
              at={[(i - 3.5) * 0.44, 3.11, 0.025]}
            />
          ))}
          {[-1, 1].map((side) => (
            <Part
              key={side}
              kit={kit}
              color="timber"
              size={[0.45, 1.62, 0.08]}
              at={[0.85 + side * 0.88, 1.38, 0.23]}
            />
          ))}
        </>
      )}
      <RoundedBoxMesh
        args={[4.95, 0.22, 2.64]}
        color={kit.colors.roof}
        rotation={[0.2, 0, 0]}
        position={[0, 4, -0.83]}
        radius={0.07}
      />
      {row(23).map((i) => (
        <Part
          key={i}
          kit={kit}
          shape="post"
          color="roof"
          at={[(i - 11) * 0.214, 4.034, -0.83]}
          tilt={[Math.PI / 2 + 0.2, 0, 0]}
          size={[0.128, 2.62, 0.128]}
        />
      ))}
    </>
  );
}

export function StreetBench({ kit }: { kit: Kit }) {
  return (
    <>
      {[-0.61, 0.61].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <Part kit={kit} color="metal" size={[0.085, 0.44, 0.4]} at={[0, 0.22, 0]} />
          <Part
            kit={kit}
            color="metal"
            size={[0.07, 0.55, 0.08]}
            at={[0, 0.66, -0.215]}
            tilt={[-0.1, 0, 0]}
          />
        </group>
      ))}
      <RoundedBoxMesh args={[1.58, 0.08, 0.46]} position={[0, 0.438, 0]} color={kit.colors.timber} />
      {[0.68, 0.87].map((y) => (
        <RoundedBoxMesh
          key={y}
          args={[1.58, 0.165, 0.075]}
          position={[0, y, -0.184]}
          color={kit.colors.timber}
        />
      ))}
    </>
  );
}

export function StreetLamp({ kit, name, lit }: { kit: Kit; name: string; lit: boolean }) {
  return (
    <>
      <Part kit={kit} shape="post" color="metal" size={[0.055, 3.04, 0.055]} at={[0, 1.52, 0]} />
      <Part kit={kit} shape="post" color="metal" size={[0.116, 0.32, 0.116]} at={[0, 0.16, 0]} />
      <Part kit={kit} shape="post" color="awning" size={[0.078, 0.12, 0.078]} at={[0, 0.38, 0]} />
      <RoundedBoxMesh
        color={kit.colors.metal}
        args={[0.59, 0.1, 0.105]}
        position={[-0.22, 3, 0]}
        radius={0.05}
      />
      <Part kit={kit} shape="post" color="metal" size={[0.045, 0.22, 0.045]} at={[-0.44, 2.9, 0]} />
      <mesh position={[-0.44, 2.69, 0]}>
        <sphereGeometry args={[0.125, 16, 12]} />
        <meshStandardMaterial color="#ffedbc" emissive="#ffca61" emissiveIntensity={lit ? 1.4 : 0.25} />
      </mesh>
      <mesh position={[-0.44, 2.79, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.24, 0.18, 24]} />
        <meshStandardMaterial color={kit.colors.metal} />
      </mesh>
      <group position={[-0.28, 2.14, 0.1]}>
        <StreetSign kit={kit} text={name} width={1.15} />
      </group>
    </>
  );
}

export function Planter({ kit, seed, tree = false }: { kit: Kit; seed: number; tree?: boolean }) {
  return (
    <>
      <mesh position={[0, 0.19, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.31, 0.22, 0.38, 24]} />
        <meshStandardMaterial color={kit.colors.pot} roughness={0.9} />
      </mesh>
      <Part kit={kit} shape="post" color="pot" size={[0.334, 0.08, 0.334]} at={[0, 0.38, 0]} />
      <Part kit={kit} shape="post" color="door" size={[0.29, 0.02, 0.29]} at={[0, 0.42, 0]} />
      {tree && <Part kit={kit} shape="post" color="door" size={[0.105, 2.25, 0.105]} at={[0, 1.48, 0]} />}
      {row(8).map((i) => {
        const angle = i * 2.4 + random(seed);
        const spread = tree ? 0.42 : 0.15;
        const height = random(seed + i + 1);
        return (
          <Part
            key={i}
            kit={kit}
            shape="ball"
            color={i % 3 ? "leaf" : "sprout"}
            at={[
              Math.cos(angle) * spread,
              tree ? 2.32 + height * 0.87 : 0.58 + height * 0.13,
              Math.sin(angle) * spread * (tree ? 0.59 : 1),
            ]}
            tilt={[0, -angle, tree ? 0.16 : -0.73]}
            size={tree ? [0.56, 0.68, 0.41] : [0.085, 0.32, 0.125]}
          />
        );
      })}
    </>
  );
}

function ContactShadows({ layout, showScooter }: { layout: StreetLayout; showScooter: boolean }) {
  const map = useCanvasTexture("street-contact", 64, 64, (ctx, w, h) => {
    const shadow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    shadow.addColorStop(0, "rgba(50,26,20,0.47)");
    shadow.addColorStop(1, "rgba(50,26,20,0)");
    ctx.fillStyle = shadow;
    ctx.fillRect(0, 0, w, h);
  });
  const patches: [Placement, number, number][] = [
    [layout.bench, 2.35, 0.93],
    [layout.lamp, 0.55, 0.55],
    [layout.tree, 0.96, 0.96],
  ];
  if (showScooter) patches.push([layout.scooter, 0.98, 2.23]);
  return (
    <>
      {patches.map(([placement, w, h], i) => (
        <Place key={i} {...placement}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial map={map} transparent depthWrite={false} />
          </mesh>
        </Place>
      ))}
    </>
  );
}

function Sky({ dusk, kit }: { dusk: boolean; kit: Kit }) {
  const map = useCanvasTexture("sky-" + dusk, 32, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, dusk ? "#ad89b0" : "#66bfe2");
    sky.addColorStop(0.58, dusk ? "#ffd29c" : "#bce8ec");
    sky.addColorStop(1, "#fff0ce");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
  });
  return (
    <>
      <mesh position={[0, 4, -10]}>
        <planeGeometry args={[50, 14]} />
        <meshBasicMaterial map={map} fog={false} />
      </mesh>
      {[-3.85, 1.64].map((x, i) => (
        <group key={x} position={[x, 6.16 + i * 0.92, -6.4]} scale={i === 0 ? 0.92 : 0.7}>
          {[-1, 0, 1].map((j) => (
            <mesh
              key={j}
              geometry={kit.shapes.ball}
              position={[j * 0.7, j === 0 ? 0.18 : 0, 0]}
              scale={[0.91, j === 0 ? 0.48 : 0.27, 0.48]}
            >
              <meshBasicMaterial color={dusk ? "#ffe4b7" : "#fffaf0"} fog={false} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  );
}

export const NeighborhoodStreetSet3D = memo(function NeighborhoodStreetSet3D({
  preset = "shopfront",
  layout = streetLayouts[preset],
  palette,
  material,
  lighting = "morning_bright",
  density = "full",
  seed = 17,
  streetName = "Jl. Melati",
  shopName = "TOKO PAGI",
  showScooter = true,
}: StreetProps) {
  const kit = useStreetKit(palette, material?.roughness);
  const dusk = lighting === "sunset_orange";
  return (
    <>
      <Sky kit={kit} dusk={dusk} />
      <ThreePointLighting3D mood={lighting} keyPosition={[-3.2, 5.3, 4.1]} fogNear={12} fogFar={24} />
      <ambientLight color="#fff0d6" intensity={0.58} />
      <RoadSegment kit={kit} />
      <ContactShadows layout={layout} showScooter={showScooter} />
      <SidewalkSegment kit={kit} bumpScale={material?.bumpScale ?? 0.009} />
      <Place {...layout.facade}>
        <StreetFacade kit={kit} shop={layout.facade.kind === "shop"} name={shopName} />
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 4.78, 0, -0.5]}>
            <Part kit={kit} color={side === 1 ? "pot" : "trim"} size={[4.8, 3.48, 2]} at={[0, 1.74, -1]} />
            <RoundedBoxMesh args={[4.88, 0.24, 2.7]} color={kit.colors.roof} position={[0, 3.52, -0.72]} />
            <Part kit={kit} color="cream" size={[2.12, 1.56, 0.1]} at={[-side, 1.47, 0]} />
            <Part kit={kit} color="window" size={[1.93, 1.38, 0.1]} at={[-side, 1.47, 0.06]} />
          </group>
        ))}
      </Place>
      <Place {...layout.bench}>
        <StreetBench kit={kit} />
      </Place>
      <Place {...layout.lamp}>
        <StreetLamp kit={kit} name={streetName} lit={dusk} />
      </Place>
      <Place {...layout.tree}>
        <Planter kit={kit} seed={seed} tree />
      </Place>
      {density === "full" && (
        <>
          <group position={[2.25, 0, 0.22]} scale={0.85}>
            <Planter kit={kit} seed={seed + 13} />
          </group>
          <Place {...layout.facade}>
            <group position={[-0.22, 0, 0.51]} scale={0.72}>
              <Planter kit={kit} seed={seed + 27} />
            </group>
          </Place>
        </>
      )}
      {showScooter && (
        <Place {...layout.scooter}>
          <ClayMotorScooter3D bodyColor="#d4573e" accentColor={kit.colors.cream} seatColor="#543337" />
        </Place>
      )}
    </>
  );
});
