import React, { useEffect, useState } from "react";
import { useThree } from "@react-three/fiber";
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import {
  CameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { MeetingRoomSet } from "../../shared/three/sets/MeetingRoomSet3D";

const GLB_PATH = "shared/models/ijal_blender_v1.glb";

function prepareIjalRoot(root: THREE.Group): THREE.Group {
  root.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      const n = child.name;
      const isLens = n.startsWith("GlassesLens_");
      const isBlush = n.startsWith("Blush_");
      const isSweaterBody =
        n.startsWith("Sweater") || n.startsWith("ArmL_") || n.startsWith("ArmR_");
      const isSweaterRib = n.startsWith("WaistRib") || n.startsWith("Cuff");
      const isSkin =
        n.startsWith("HeadSquircle") ||
        n.startsWith("Ear_") ||
        n.startsWith("Neck") ||
        n.startsWith("Hand_");
      const isHair = n.startsWith("Hair") || n.startsWith("Brow_");
      const isPants = n.startsWith("Pant");
      const isCollar = n.startsWith("Shirt");

      // Prevent self-shadow acne on smooth stylized curves inside Three.js
      child.castShadow = !isLens && !isBlush;
      child.receiveShadow = false;

      if (isLens) {
        child.material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color("#e0f2fe"),
          transparent: true,
          opacity: 0.14,
          roughness: 0.04,
          metalness: 0.0,
          clearcoat: 1.0,
          clearcoatRoughness: 0.03,
          depthWrite: false,
        });
      } else if (isBlush) {
        child.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#e27462"),
          transparent: true,
          opacity: 0.28,
          roughness: 0.88,
          depthWrite: false,
        });
      } else if (
        n.startsWith("GlassesRim_") ||
        n.startsWith("GlassesTemple_") ||
        n.startsWith("GlassesBridge")
      ) {
        child.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#f5b935"),
          metalness: 0.78,
          roughness: 0.24,
        });
      } else if (isSweaterBody) {
        child.material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color("#7d62bd"),
          roughness: 0.88,
          metalness: 0.0,
          sheen: 0.26,
          sheenRoughness: 0.72,
          sheenColor: new THREE.Color("#ddd6fe"),
        });
      } else if (isSweaterRib) {
        child.material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color("#886dc9"),
          roughness: 0.86,
          metalness: 0.0,
          sheen: 0.24,
          sheenRoughness: 0.72,
          sheenColor: new THREE.Color("#e9d5ff"),
        });
      } else if (isSkin) {
        child.material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color("#d59467"),
          roughness: 0.78,
          metalness: 0.0,
          sheen: 0.14,
          sheenRoughness: 0.8,
          sheenColor: new THREE.Color("#fecaca"),
        });
      } else if (isHair) {
        child.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#362219"),
          roughness: 0.84,
          metalness: 0.0,
        });
      } else if (isPants) {
        child.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#3a4856"),
          roughness: 0.88,
          metalness: 0.0,
        });
      } else if (isCollar) {
        child.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#f5ebd4"),
          roughness: 0.84,
          metalness: 0.0,
        });
      }
    }
  });
  return root;
}

function useIjalGLB() {
  const [sceneObj, setSceneObj] = useState<THREE.Group | null>(null);
  const [loadHandle] = useState(() => delayRender("Load ijal_blender_v1.glb"));

  useEffect(() => {
    let cancelled = false;
    const loader = new GLTFLoader();
    loader.load(
      staticFile(GLB_PATH),
      (gltf) => {
        if (cancelled) return;
        const prepared = prepareIjalRoot(gltf.scene);
        const box = new THREE.Box3().setFromObject(prepared);
        const size = new THREE.Vector3();
        box.getSize(size);
        console.log(
          `GLB READY min=(${box.min.x.toFixed(2)},${box.min.y.toFixed(2)},${box.min.z.toFixed(2)}) size=(${size.x.toFixed(2)},${size.y.toFixed(2)},${size.z.toFixed(2)})`,
        );
        setSceneObj(prepared);
        continueRender(loadHandle);
      },
      undefined,
      (err) => {
        console.error("GLB load error:", err);
        continueRender(loadHandle);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [loadHandle]);

  return sceneObj;
}

const ForceReadyRender: React.FC = () => {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    gl.render(scene, camera);
  }, [gl, scene, camera]);
  return null;
};

const IjalGLBPrimitive: React.FC<{
  readonly sceneObj: THREE.Group;
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly scale?: number;
}> = ({ sceneObj, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const frame = useCurrentFrame();
  const idleYaw = Math.sin(frame / 28) * 0.12;
  const idleBreath = Math.sin(frame / 18) * 0.008;

  return (
    <primitive
      object={sceneObj}
      position={[position[0], position[1] + idleBreath, position[2]]}
      rotation={[rotation[0], rotation[1] + idleYaw, rotation[2]]}
      scale={scale}
    />
  );
};

export const SampleIjalBlenderStudio: React.FC = () => {
  const { width, height } = useVideoConfig();
  const sceneObj = useIjalGLB();

  return (
    <AbsoluteFill style={{ backgroundColor: "#e8decb" }}>
      {sceneObj && (
        <StudioCanvas3D
          width={width}
          height={height}
          backgroundColor="#e8decb"
          cinematicToneMapping
          toneMappingExposure={1.12}
          camera={{ position: [-0.62, 1.05, 3.35], fov: 36 }}
        >
          <CameraRig position={[-0.62, 1.05, 3.35]} target={[0.02, 0.84, 0]} fov={36} />
          <ambientLight intensity={0.48} color="#fff7eb" />
          <directionalLight
            position={[-2.2, 3.6, 2.8]}
            intensity={1.55}
            color="#fff1dc"
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-bias={-0.0006}
            shadow-normalBias={0.03}
          />
          <directionalLight position={[2.4, 2.2, 1.8]} intensity={0.62} color="#dbeafe" />
          <directionalLight position={[1.4, 2.8, -2.2]} intensity={1.15} color="#fff5e0" />
          <directionalLight position={[-1.8, 1.8, -2.0]} intensity={0.55} color="#c4b5fd" />

          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
            <planeGeometry args={[14, 14]} />
            <meshStandardMaterial color="#e8decb" roughness={0.94} metalness={0.0} />
          </mesh>

          <IjalGLBPrimitive sceneObj={sceneObj} position={[0, 0, 0]} rotation={[0, 0, 0]} scale={1.0} />
          <ForceReadyRender />
        </StudioCanvas3D>
      )}

      <div
        style={{
          position: "absolute",
          top: 156,
          left: 64,
          padding: "10px 20px",
          borderRadius: 999,
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          border: "2px solid #fbbf24",
          color: "#f8fafc",
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
          fontWeight: 800,
          fontSize: 22,
          letterSpacing: "0.04em",
        }}
      >
        <span style={{ color: "#fbbf24" }}>BLENDER .GLB</span> • DI REMOTION THREE.JS
      </div>
    </AbsoluteFill>
  );
};

export const SampleIjalBlenderOffice: React.FC = () => {
  const { width, height } = useVideoConfig();
  const sceneObj = useIjalGLB();

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      {sceneObj && (
        <StudioCanvas3D
          width={width}
          height={height}
          cinematicToneMapping
          toneMappingExposure={1.08}
          camera={{ position: [-0.45, 1.48, 2.98], fov: 42 }}
        >
          <CameraRig position={[-0.45, 1.48, 2.98]} target={[0.04, 1.12, 0.65]} fov={42} />
          <ThreePointLighting3D
            mood="morning_bright"
            keyPosition={[-2.2, 4.4, 3.4]}
            rimPosition={[2.0, 3.2, -1.8]}
          />
          <ambientLight intensity={0.28} color="#fff7eb" />
          <MeetingRoomSet preset="modern_bright" showResignationLetter={false} />
          <IjalGLBPrimitive sceneObj={sceneObj} position={[0.0, 0, 0.72]} rotation={[0, -0.14, 0]} scale={0.95} />
          <ForceReadyRender />
        </StudioCanvas3D>
      )}

      <div
        style={{
          position: "absolute",
          top: 156,
          left: 64,
          padding: "10px 20px",
          borderRadius: 999,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: "2px solid #fbbf24",
          color: "#f8fafc",
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
          fontWeight: 800,
          fontSize: 22,
          letterSpacing: "0.04em",
        }}
      >
        <span style={{ color: "#fbbf24" }}>CERITA IJAL • S3</span> | PREVIEW .GLB PT NUSANTARA
      </div>
    </AbsoluteFill>
  );
};
