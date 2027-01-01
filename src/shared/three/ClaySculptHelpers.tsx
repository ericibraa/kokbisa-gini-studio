import React, { useMemo } from "react";
import * as THREE from "three";

export type HeadEllipsoid = {
  readonly rx: number;
  readonly ry: number;
  readonly rz: number;
  readonly inset?: number;
};

export type SurfaceSample = {
  readonly position: [number, number, number];
  readonly rotation: [number, number, number];
  readonly normal: [number, number, number];
};

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/**
 * Evaluates exact front-hemisphere point and outward tangent-plane Euler XYZ rotation
 * on a clay head ellipsoid `(x/rx)^2 + (y/ry)^2 + (z/rz)^2 = 1`.
 */
export function evalHeadSurface(
  x: number,
  y: number,
  head: HeadEllipsoid,
  offset = 0,
): SurfaceSample {
  const { rx, ry, rz } = head;
  const radSq = Math.max(0.02, 1 - (x * x) / (rx * rx) - (y * y) / (ry * ry));
  const z = rz * Math.sqrt(radSq);

  const gnx = x / (rx * rx);
  const gny = y / (ry * ry);
  const gnz = z / (rz * rz);
  const len = Math.hypot(gnx, gny, gnz) || 1;
  const nx = gnx / len;
  const ny = gny / len;
  const nz = gnz / len;

  // Euler order "XYZ": Rx(pitch) * Ry(yaw) * (0,0,1) = (sin yaw, -sin pitch * cos yaw, cos pitch * cos yaw)
  const yaw = Math.asin(clamp(nx, -0.98, 0.98));
  const pitch = Math.atan2(-ny, nz);

  return {
    position: [x + nx * offset, y + ny * offset, z + nz * offset],
    rotation: [pitch, yaw, 0],
    normal: [nx, ny, nz],
  };
}

/**
 * Projects a 2D curve `(x, y)` directly onto the front surface of a clay head ellipsoid
 * so brows, mouths, and hair bands hug the curved face cleanly from 45° and 90° side views.
 */
export function projectCurveOntoHead(
  ptsXY: readonly [number, number][],
  head: HeadEllipsoid,
  offset = 0.002,
): [number, number, number][] {
  return ptsXY.map(([x, y]) => evalHeadSurface(x, y, head, offset).position);
}

/**
 * Builds a smooth variable-radius tube along a centripetal Catmull-Rom spline
 * with watertight outward normals and clean optional sphere end-caps.
 */
export function buildTaperedTubeGeometry(
  points: readonly [number, number, number][],
  radii: readonly number[],
  tubularSegments = 28,
  radialSegments = 12,
  flattenZ = 1,
): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  updateTaperedTube(geometry, points, radii, tubularSegments, radialSegments, flattenZ);
  return geometry;
}

function updateTaperedTube(
  geom: THREE.BufferGeometry,
  points: readonly [number, number, number][],
  radii: readonly number[],
  tubularSegments: number,
  radialSegments: number,
  flattenZ: number,
): void {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    false,
    "centripetal",
  );
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const sampleRadius = (t: number) => {
    if (radii.length === 1) return radii[0];
    const scaled = t * (radii.length - 1);
    const i0 = Math.floor(scaled);
    const i1 = Math.min(radii.length - 1, i0 + 1);
    const frac = scaled - i0;
    return radii[i0] + (radii[i1] - radii[i0]) * frac;
  };

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const p = curve.getPointAt(t);
    const r = Math.max(0.0005, sampleRadius(t));
    const n = frames.normals[i];
    const b = frames.binormals[i];
    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);
      const ox = r * (cos * n.x + sin * b.x);
      const oy = r * (cos * n.y + sin * b.y);
      const oz = r * (cos * n.z + sin * b.z) * flattenZ;
      positions.push(p.x + ox, p.y + oy, p.z + oz);
      uvs.push(t, j / radialSegments);
    }
  }

  // The JSX key fixes topology for the lifetime of this geometry.
  // Acting changes vertices, but UVs and indices stay constant.
  const position = geom.getAttribute("position");
  if (position) {
    position.array.set(positions);
    position.needsUpdate = true;
    geom.computeVertexNormals();
    geom.boundingBox = null;
    geom.boundingSphere = null;
    return;
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = stride * i + j;
      const b = stride * (i + 1) + j;
      const c = stride * (i + 1) + (j + 1);
      const d = stride * i + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
}

/**
 * Reusable tapered clay curve with rounded sphere end-caps (zero flat tube cuts).
 */
export const TaperedClayCurve3D: React.FC<{
  readonly points: readonly [number, number, number][];
  readonly radii: readonly number[];
  readonly color: string;
  readonly roughness?: number;
  readonly metalness?: number;
  readonly tubularSegments?: number;
  readonly radialSegments?: number;
  readonly flattenZ?: number;
  readonly castShadow?: boolean;
  readonly receiveShadow?: boolean;
  readonly capEnds?: boolean;
}> = ({
  points,
  radii,
  color,
  roughness = 0.86,
  metalness = 0.0,
  tubularSegments = 28,
  radialSegments = 12,
  flattenZ = 1,
  castShadow = true,
  receiveShadow = false,
  capEnds = true,
}) => {
  const tube = React.useRef<THREE.BufferGeometry>(null);
  React.useLayoutEffect(() => {
    if (tube.current) {
      updateTaperedTube(tube.current, points, radii, tubularSegments, radialSegments, flattenZ);
    }
  }, [points, radii, tubularSegments, radialSegments, flattenZ]);
  const startR = Math.max(0.0005, radii[0]);
  const endR = Math.max(0.0005, radii[radii.length - 1]);

  return (
    <group>
      <mesh castShadow={castShadow} receiveShadow={receiveShadow}>
        <bufferGeometry key={`${tubularSegments}:${radialSegments}`} ref={tube} />
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      </mesh>
      {capEnds && (
        <>
          <mesh position={points[0]} scale={[1, 1, flattenZ]} castShadow={castShadow}>
            <sphereGeometry args={[startR, 12, 10]} />
            <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
          </mesh>
          <mesh position={points[points.length - 1]} scale={[1, 1, flattenZ]} castShadow={castShadow}>
            <sphereGeometry args={[endR, 12, 10]} />
            <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
          </mesh>
        </>
      )}
    </group>
  );
};

/**
 * Cute rounded clay-toy ribbed knit band (for sweater waistbands and wrist cuffs).
 */
export const ClayRibbedBand3D: React.FC<{
  readonly count: number;
  readonly radiusX: number;
  readonly radiusZ: number;
  readonly ribRadius: number;
  readonly ribHeight: number;
  readonly color: string;
  readonly bumpMap?: THREE.Texture;
  readonly sheenColor?: string;
  readonly position?: [number, number, number];
}> = ({
  count,
  radiusX,
  radiusZ,
  ribRadius,
  ribHeight,
  color,
  bumpMap,
  sheenColor = "#ddd6fe",
  position = [0, 0, 0],
}) => {
  const ribs = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        return [Math.cos(a) * radiusX, 0, Math.sin(a) * radiusZ] as [number, number, number];
      }),
    [count, radiusX, radiusZ],
  );

  const geometry = useMemo(
    () => new THREE.CapsuleGeometry(ribRadius, ribHeight, 6, 10),
    [ribRadius, ribHeight],
  );
  React.useEffect(() => () => geometry.dispose(), [geometry]);
  const loops = useMemo(
    () => ribs.map((pos, idx) => (
      <mesh key={idx} geometry={geometry} position={pos} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={color}
          roughness={0.86}
          sheen={0.38}
          sheenColor={sheenColor}
        />
      </mesh>
    )),
    [ribs, geometry, color, sheenColor],
  );

  return (
    <group position={position}>
      {/* Inner core band recessed neatly inside rib loops (zero flat bottom edge peeking out) */}
      <mesh scale={[radiusX / Math.max(0.001, radiusZ), 1, 1]} castShadow receiveShadow>
        <cylinderGeometry args={[radiusZ * 0.96, radiusZ * 0.96, ribHeight + ribRadius * 0.35, 32]} />
        <meshPhysicalMaterial
          color={color}
          bumpMap={bumpMap}
          bumpScale={bumpMap ? 0.003 : 0}
          roughness={0.86}
          sheen={0.42}
          sheenColor={sheenColor}
        />
      </mesh>
      {loops}
    </group>
  );
};

/**
 * Plump stylized clay hand (wrist stem entering cuff + palm + thumb + 4 softly curled fingers).
 * Centered cleanly at `[0, -0.228, 0]` relative to elbow pivot to preserve prop alignment.
 */
export const ClaySculptedHand3D: React.FC<{
  readonly open?: number;
  readonly side: -1 | 1;
  readonly skinColor: string;
  readonly radiusScale?: number;
}> = ({ side, skinColor, radiusScale = 1, open = 0 }) => {
  const s = radiusScale;
  return (
    <group position={[0, -0.21, 0]}>
      {/* Smooth wrist stem extending solidly up inside cuff (zero gap) */}
      <mesh position={[0, 0.036 * s, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.029 * s, 0.033 * s, 0.072 * s, 18]} />
        <meshPhysicalMaterial color={skinColor} roughness={0.78} sheen={0.14} sheenColor="#fecaca" />
      </mesh>
      {/* Plump oval palm overlapping finger roots cleanly (zero fork/comb gap) */}
      <mesh position={[0, -0.008 * s, 0.004 * s]} scale={[0.96, 1.04, 0.72]} castShadow receiveShadow>
        <sphereGeometry args={[0.045 * s, 20, 16]} />
        <meshPhysicalMaterial color={skinColor} roughness={0.78} sheen={0.14} sheenColor="#fecaca" />
      </mesh>
      {/* Cute angled thumb */}
      <mesh
        position={[-side * 0.037 * s, 0.003 * s, 0.017 * s]}
        rotation={[0.42, -side * 0.22, side * 0.58]}
        castShadow
      >
        <capsuleGeometry args={[0.0145 * s, 0.024 * s, 6, 12]} />
        <meshPhysicalMaterial color={skinColor} roughness={0.78} sheen={0.14} sheenColor="#fecaca" />
      </mesh>
      {/* 4 plump touching curled clay fingers nested organically into palm knuckles */}
      {[
        { x: -0.021, y: -0.036, z: 0.01, len: 0.022, r: 0.0124, curl: 0.34 },
        { x: -0.007, y: -0.04, z: 0.012, len: 0.026, r: 0.0128, curl: 0.38 },
        { x: 0.007, y: -0.039, z: 0.012, len: 0.024, r: 0.0126, curl: 0.4 },
        { x: 0.021, y: -0.035, z: 0.01, len: 0.02, r: 0.0114, curl: 0.42 },
      ].map((f, i) => (
        <mesh
          key={i}
          position={[f.x * -side * s * (1 + 0.43 * open), (f.y - 0.012 * open) * s, f.z * s]}
          scale={[1, 1 + open * 0.35, 1]}
          rotation={[f.curl * (1 - open), 0, -side * (i - 1.5) * (0.04 + 0.16 * open)]}
          castShadow
        >
          <capsuleGeometry args={[f.r * s, f.len * s, 8, 12]} />
          <meshPhysicalMaterial color={skinColor} roughness={0.78} sheen={0.14} sheenColor="#fecaca" />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Surface-hugging tapered eyebrow projected cleanly onto any character's forehead ellipsoid.
 */
export const ClaySurfaceBrow3D: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly tilt: number;
  readonly halfWidth?: number;
  readonly archLift?: number;
  readonly radius?: number;
  readonly color: string;
  readonly head: HeadEllipsoid;
  readonly offset?: number;
}> = ({
  x,
  y,
  tilt,
  halfWidth = 0.044,
  archLift = 0.008,
  radius = 0.017,
  color,
  head,
  offset = 0.004,
}) => {
  const pts = useMemo(() => {
    const dy = Math.sin(tilt) * halfWidth;
    return projectCurveOntoHead(
      [
        [x - halfWidth, y - dy],
        [x, y + archLift],
        [x + halfWidth, y + dy],
      ],
      head,
      offset,
    );
  }, [x, y, tilt, halfWidth, archLift, head, offset]);
  const radii = useMemo(() => [radius * 0.72, radius, radius * 0.72], [radius]);

  return (
    <TaperedClayCurve3D
      points={pts}
      radii={radii}
      color={color}
      roughness={0.85}
      tubularSegments={16}
      radialSegments={10}
      castShadow={false}
    />
  );
};

/**
 * Smooth skin-toned upper eyelid dome that drapes over a round eyeball during blink/squint
 * (eliminates vertical eyeball pancake-squashing).
 */
/**
 * Shared barrel-profile shirt/blazer torso (`LatheGeometry`) flowing straight down
 * over hips so trousers emerge cleanly with zero egg/diaper bottom curve.
 */
export function buildBarrelTorsoGeometry(
  bottomY = 0.03,
  topY = 0.515,
  hemRadius = 0.214,
  chestRadius = 0.222,
  neckRadius = 0.088,
): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const steps = 20;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = bottomY + t * (topY - bottomY);
    let r: number;
    if (t < 0.34) {
      r = hemRadius + Math.sin((t / 0.34) * (Math.PI / 2)) * (chestRadius - hemRadius);
    } else if (t < 0.72) {
      const u = (t - 0.34) / 0.38;
      r = chestRadius - u * (chestRadius * 0.08);
    } else {
      const u = (t - 0.72) / 0.28;
      r = chestRadius * 0.92 * Math.cos(u * (Math.PI / 2) * 0.74);
    }
    pts.push(new THREE.Vector2(Math.max(neckRadius, r), y));
  }
  const g = new THREE.LatheGeometry(pts, 40);
  g.computeVertexNormals();
  return g;
}

export const ClayEyelidCap3D: React.FC<{
  readonly eyeRadius: number;
  readonly openScale: number;
  readonly skinColor: string;
}> = ({ eyeRadius, openScale, skinColor }) => {
  const lidClose = Math.max(0, Math.min(1, 1 - openScale));
  if (lidClose <= 0.04) return null;
  const lidRotX = -0.68 + lidClose * 2.08;
  return (
    <mesh rotation={[lidRotX, 0, 0]}>
      <sphereGeometry args={[eyeRadius + 0.0068, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
      <meshPhysicalMaterial
        color={skinColor}
        roughness={0.8}
        sheen={0.14}
        sheenColor="#fda4af"
      />
    </mesh>
  );
};
