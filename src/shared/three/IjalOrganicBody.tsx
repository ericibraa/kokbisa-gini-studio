import { useLayoutEffect, useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import { staticFile } from "remotion";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import {
  ClaySneakerMesh3D,
  type ArmJointConfig,
} from "./ClayCharacterPrimitives";

import { levelShoe, type Stance } from "./ijalBlocking";

type Point = [number, number, number];
type Props = {
  planted?: Stance;
  levelStride?: boolean;
  garment?: "blouse" | "cardigan";
  dressShirt?: boolean;
  overshirt?: boolean;
  flannel?: THREE.Texture;
  skin?: string;
  toe?: string;
  premium?: boolean;
  torsoY: number;
  torsoRotation: Point;
  left: ArmJointConfig;
  right: ArmJointConfig;
  sit: number;
  blended: boolean;
  phase: number;
  velocity: number;
  knit: THREE.Texture;
  sweater: string;
  pants: string;
  shoe: string;
  cream: string;
};

function makeRig(
  source: THREE.Group,
  knit: THREE.Texture,
  sweater: string,
  pants: string,
  flannel?: THREE.Texture,
  skin?: string,
) {
  // Share the loaded geometry, never the pose or the bone texture.
  const scene = clone(source);
  const bones: Record<string, THREE.Bone> = {};
  const skins = new Set<THREE.Skeleton>();
  const wool = new THREE.MeshPhysicalMaterial({
    color: sweater,
    bumpMap: knit,
    bumpScale: 0.0055,
    roughness: 0.88,
    sheen: 0.58,
    sheenColor: "#c4b5fd",
  });
  const cloth = new THREE.MeshStandardMaterial({
    color: pants,
    roughness: 0.86,
  });
  const plaid = flannel?.clone();
  if (plaid) {
    plaid.wrapS = plaid.wrapT = THREE.RepeatWrapping;
    plaid.anisotropy = 4;
    plaid.needsUpdate = true;
    wool.map = plaid;
    wool.sheen = 0.21;
    wool.sheenColor.set("#f29c86");
    wool.side = THREE.DoubleSide;
  }
  const bare = skin
    ? new THREE.MeshStandardMaterial({ color: skin, roughness: 0.84 })
    : null;
  let hem: THREE.SkinnedMesh | undefined;
  scene.traverse((node) => {
    if (node instanceof THREE.Bone) bones[node.name] = node;
    if (node instanceof THREE.SkinnedMesh) {
      if (node.morphTargetDictionary?.SeatedHem !== undefined) hem = node;
      const material = node.material.name;
      node.material =
        material === "Forearms" && bare
          ? bare
          : material === "Flannel" ||
              node.name === "Sweater" ||
              node.name === "Shirt"
            ? wool
            : cloth;
      node.castShadow = true;
      // A rest-pose bounding sphere does not include a raised arm or seated leg.
      node.frustumCulled = false;
      skins.add(node.skeleton);
    }
  });
  return {
    scene,
    bones,
    hem,
    dispose() {
      wool.dispose();
      plaid?.dispose();
      bare?.dispose();
      cloth.dispose();
      skins.forEach((skeleton) => skeleton.dispose());
    },
  };
}

// Rolled edge under the ribbing, in the same local shirt space as S3.
const hem = [
  [0.16, -0.021],
  [0.181, -0.021],
  [0.191, -0.019],
  [0.196, -0.014],
  [0.198, -0.005],
  [0.198, 0.012],
  [0.195, 0.036],
  [0.19, 0.06],
].map(([r, y]) => new THREE.Vector2(r, y));

export function IjalOrganicHem({
  color,
  tuck = 0,
}: {
  color: string;
  tuck?: number;
}) {
  return (
    <mesh
      position={[0, tuck * 0.09, 0]}
      scale={[1.05, 1, 0.8]}
      castShadow
      receiveShadow
    >
      <latheGeometry args={[hem, 40]} />
      <meshStandardMaterial color={color} roughness={0.85} />
    </mesh>
  );
}

const z = new THREE.Vector3(0, 0, 1);
function sleeve(
  bones: Record<string, THREE.Bone>,
  side: number,
  arm: ArmJointConfig,
) {
  const id = side < 0 ? "L" : "R";
  // Transform from the authored A-pose to the legacy vertical arm basis.
  const spread = new THREE.Quaternion().setFromAxisAngle(z, side * 0.6);
  const inverse = spread.clone().invert();
  bones["Upper" + id].quaternion
    .setFromEuler(new THREE.Euler(...arm.shoulder))
    .multiply(inverse);
  const bend = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(arm.elbowPitch, arm.elbowYaw ?? 0, arm.elbowRoll ?? 0),
  );
  const fore = bones["Fore" + id].quaternion
    .copy(spread)
    .multiply(bend)
    .multiply(inverse);
  bones["Elbow" + id].quaternion.identity().slerp(fore, 0.5);
}

// Match the three shoe anchors in ClayLegsAndShoes3D. Only the cloth between
// the knee and ankle stretches during a seated transition.
function leg(side: number, { sit, phase, velocity, blended, planted }: Props) {
  const foot = planted?.step?.[side < 0 ? 0 : 1];
  const gait = planted?.gait?.[side < 0 ? 0 : 1];
  if (gait) {
    return {
      x: side * 0.108,
      y: 0.49,
      thigh: gait.hip.x,
      shin: gait.bend,
      knee: [0, -0.25, 0] as Point,
      cuff: 0.095,
      shoeDrop: 0.19,
      radius: 0.074,
      gait,
    };
  }
  if (foot && !planted?.angle) {
    // Bend the knee into the swing. The shin stays vertical above the
    // ankle. Ankle translation and toe rotation are solved separately.
    const length = 0.44 - foot.lift;
    const thigh = -Math.atan2(foot.z, 0.25);
    const knee = new THREE.Vector3(foot.x, -length + 0.19, foot.z)
      .applyAxisAngle(new THREE.Vector3(1, 0, 0), -thigh)
      .toArray() as Point;
    return {
      x: side * 0.108,
      y: 0.49,
      thigh,
      shin: -thigh,
      knee,
      cuff: 0.095,
      shoeDrop: 0.19,
      radius: 0.074,
      yaw: foot.yaw,
    };
  }
  if (planted) {
    const extra = planted.extra ?? 0;
    const vertical = 0.19 + extra - (foot?.lift ?? 0);
    const drop = foot ? Math.hypot(vertical, foot.z) : vertical;
    const pitch = foot ? -Math.atan2(foot.z, vertical) : 0;
    return {
      x: side * 0.108,
      y: 0.49,
      thigh: -planted.angle,
      shin: planted.angle + pitch,
      knee: [-planted.shift, -0.25, 0] as Point,
      cuff: foot ? drop - 0.095 : 0.095 + extra,
      shoeDrop: drop,
      pitch,
      radius: 0.074,
    };
  }
  const swing = -side * phase * 0.36;
  const movingSeat = blended && sit > 0.001;
  const fixedSeat = !blended && sit === 1;
  const thigh = fixedSeat
    ? -Math.PI / 2
    : movingSeat
      ? swing * (1 - sit) - (Math.PI / 2) * sit
      : swing;
  const lift = sit < 0.05 ? Math.max(0, side * velocity) * 0.032 : 0;
  return {
    x: side * (movingSeat || fixedSeat ? 0.12 : 0.108),
    y: movingSeat ? 0.5 - 0.1 * sit : fixedSeat ? 0.4 : 0.49 + lift,
    thigh,
    shin: fixedSeat ? Math.PI / 2 : movingSeat ? -thigh * sit : 0,
    knee: fixedSeat ? ([0, -0.26, -0.02] as Point) : ([0, -0.25, 0] as Point),
    cuff: fixedSeat ? 0.31 : movingSeat ? 0.105 + 0.295 * sit : 0.095,
    shoeDrop: fixedSeat ? 0.39 : movingSeat ? 0.19 + 0.295 * sit : 0.19,
    radius: fixedSeat ? 0.07 : movingSeat ? 0.072 : 0.074,
  };
}

export function SkinnedClayBody(props: Props) {
  const { scene } = useLoader(
    GLTFLoader,
    staticFile(
      props.garment
        ? `shared/female/${props.garment}-v1.glb`
        : props.overshirt
          ? "shared/dimas/overshirt-v1.glb"
          : props.dressShirt
            ? "shared/raka/shirt-v1.glb"
            : props.flannel
              ? "shared/lole/flannel-v1.glb"
              : props.premium
                ? "shared/ijal/premium-v2.glb"
                : "shared/ijal/organic-v1.glb",
    ),
  );
  const { knit, sweater, pants, torsoY, torsoRotation, sit, left, right } =
    props;
  const rig = useMemo(
    () => makeRig(scene, knit, sweater, pants, props.flannel, props.skin),
    [scene, knit, sweater, pants, props.flannel, props.skin],
  );
  const legs = [leg(-1, props), leg(1, props)];
  useLayoutEffect(() => () => rig.dispose(), [rig]);
  useLayoutEffect(() => {
    const b = rig.bones;
    if (rig.hem?.morphTargetInfluences && rig.hem.morphTargetDictionary) {
      rig.hem.morphTargetInfluences[rig.hem.morphTargetDictionary.SeatedHem] =
        sit;
    }
    b.Top.position.y = torsoY;
    b.Top.rotation.set(...torsoRotation);
    sleeve(b, -1, left);
    sleeve(b, 1, right);
    b.Hip.position.y = props.planted ? 0.49 : 0.49 - 0.09 * sit;
    legs.forEach((pose, i) => {
      const id = i === 0 ? "L" : "R";
      const thigh = b["Thigh" + id];
      thigh.position.set(pose.x, pose.y - b.Hip.position.y, 0);
      if (pose.gait) thigh.rotation.copy(pose.gait.hip);
      else thigh.rotation.set(pose.thigh, 0, 0, "XYZ");
      for (const part of ["Knee", "Shin"]) {
        const bone = b[part + id];
        bone.position.set(...pose.knee);
        bone.rotation.x = pose.shin * (part === "Knee" ? 0.5 : 1);
      }
      b["Ankle" + id].position.y = -pose.cuff;
    });
  });

  return (
    <>
      <primitive object={rig.scene} />
      {legs.map((pose) => (
        <group
          key={pose.x < 0 ? "L" : "R"}
          position={[pose.x, pose.y, 0]}
          rotation={pose.gait?.hip ?? [pose.thigh, 0, 0]}
        >
          <group position={pose.knee} rotation={[pose.shin, 0, 0]}>
            <mesh
              position={[0, -pose.cuff, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              castShadow
            >
              <torusGeometry args={[pose.radius, 0.014, 12, 24]} />
              <meshStandardMaterial
                color={
                  props.overshirt
                    ? "#334155"
                    : props.dressShirt
                      ? "#b89b72"
                      : "#293548"
                }
                roughness={0.86}
              />
            </mesh>
            <group
              {...(pose.gait
                ? pose.gait.shoe
                : pose.yaw !== undefined
                  ? {
                      position: [
                        0.04 * Math.sin(pose.yaw),
                        -pose.shoeDrop,
                        0.04 * Math.cos(pose.yaw),
                      ] as Point,
                      rotation: [0, pose.yaw, 0] as Point,
                    }
                  : pose.pitch
                    ? levelShoe(pose.pitch, pose.shoeDrop)
                    : props.levelStride
                      ? levelShoe(pose.thigh, pose.shoeDrop)
                      : { position: [0, -pose.shoeDrop, 0.04] as Point })}
            >
              {props.premium && (
                <mesh
                  position={[0, -0.006, 0.014]}
                  scale={[1, 1.72, 1]}
                  rotation={[Math.PI / 2, 0, 0]}
                >
                  <torusGeometry args={[0.078, 0.004, 8, 40]} />
                  <meshStandardMaterial color="#e7b574" />
                </mesh>
              )}
              <ClaySneakerMesh3D
                sculpted
                shoeMainColor={props.shoe}
                shoeToeColor={props.toe ?? props.cream}
                soleColor={props.cream}
              />
            </group>
          </group>
        </group>
      ))}
    </>
  );
}

export { SkinnedClayBody as IjalOrganicBody };
