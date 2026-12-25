import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import {
  CameraRig,
  RoundedBoxMesh,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";

/**
 * Sculpted 3D triangular toasted club sandwich on a ceramic morning plate.
 */
const SandwichPlate3D: React.FC<{
  readonly position: [number, number, number];
}> = ({ position }) => {
  const triGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.088, -0.068);
    s.lineTo(0.095, -0.068);
    s.lineTo(-0.088, 0.095);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.019,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 2,
    });
    g.rotateX(Math.PI / 2);
    g.center();
    return g;
  }, []);

  const thinGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.094, -0.072);
    s.lineTo(0.102, -0.072);
    s.lineTo(-0.094, 0.102);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.009,
      bevelEnabled: true,
      bevelThickness: 0.002,
      bevelSize: 0.002,
      bevelSegments: 1,
    });
    g.rotateX(Math.PI / 2);
    g.center();
    return g;
  }, []);

  const SandwichHalf: React.FC<{
    readonly pos: [number, number, number];
    readonly rot: [number, number, number];
  }> = ({ pos, rot }) => (
    <group position={pos} rotation={rot}>
      {/* Bottom toasted bread slice */}
      <mesh geometry={triGeo} position={[0, 0.012, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#e0b271" roughness={0.86} />
      </mesh>
      {/* Crisp green lettuce layer */}
      <mesh geometry={thinGeo} position={[0.004, 0.028, 0.004]} rotation={[0, 0.08, 0]} castShadow>
        <meshStandardMaterial color="#4ade80" roughness={0.84} />
      </mesh>
      {/* Grilled smoked beef / patty layer */}
      <mesh geometry={thinGeo} position={[-0.002, 0.039, 0.002]} castShadow>
        <meshStandardMaterial color="#7c4427" roughness={0.82} />
      </mesh>
      {/* Red tomato layer */}
      <mesh geometry={thinGeo} position={[0.003, 0.049, -0.002]} rotation={[0, -0.06, 0]} castShadow>
        <meshStandardMaterial color="#ef4444" roughness={0.62} />
      </mesh>
      {/* Melted golden cheddar slice slightly overhanging */}
      <mesh geometry={thinGeo} position={[0.006, 0.059, 0.006]} rotation={[0, 0.14, 0]} castShadow>
        <meshStandardMaterial color="#fbbf24" roughness={0.72} />
      </mesh>
      {/* Top toasted bread slice */}
      <mesh geometry={triGeo} position={[0, 0.074, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#e8be80" roughness={0.84} />
      </mesh>
      {/* Subtle toasted crust accent along hypotenuse edge */}
      <mesh position={[0.004, 0.074, 0.01]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[0.23, 0.022, 0.006]} />
        <meshStandardMaterial color="#a86a34" roughness={0.9} />
      </mesh>
    </group>
  );

  return (
    <group position={position}>
      {/* Cream ceramic plate */}
      <mesh position={[0, 0.012, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.148, 0.125, 0.024, 30]} />
        <meshStandardMaterial color="#fdfbf7" roughness={0.5} />
      </mesh>
      {/* Bottom sandwich triangle */}
      <SandwichHalf pos={[-0.015, 0.024, -0.012]} rot={[0, -0.4, 0]} />
      {/* Top stacked triangle offset slightly for juicy café look */}
      <SandwichHalf pos={[0.022, 0.098, 0.02]} rot={[0.06, 0.35, -0.08]} />
      {/* Cute wooden toothpick + cherry tomato topper */}
      <mesh position={[-0.006, 0.185, 0.01]} rotation={[0.05, 0, -0.06]} castShadow>
        <cylinderGeometry args={[0.0035, 0.0035, 0.07, 8]} />
        <meshStandardMaterial color="#d6b280" roughness={0.85} />
      </mesh>
      <mesh position={[-0.008, 0.215, 0.011]} castShadow>
        <sphereGeometry args={[0.016, 12, 10]} />
        <meshStandardMaterial color="#dc2626" roughness={0.4} />
      </mesh>
    </group>
  );
};

/**
 * Simple cozy matte-clay potted plant for the Indonesian front porch.
 */
const PorchPlant3D: React.FC<{
  readonly position: [number, number, number];
  readonly scale?: number;
  readonly potColor?: string;
  readonly leafColors?: readonly [string, string, string];
}> = ({
  position,
  scale = 1,
  potColor = "#c86d51",
  leafColors = ["#2f7a53", "#3d9466", "#236342"],
}) => {
  const leaves: readonly {
    pos: [number, number, number];
    rot: [number, number, number];
    scl: [number, number, number];
    col: number;
  }[] = [
    { pos: [0, 0.56, 0], rot: [0.1, 0, -0.05], scl: [0.16, 0.28, 0.045], col: 0 },
    { pos: [-0.15, 0.44, 0.06], rot: [0.22, 0.35, 0.52], scl: [0.14, 0.24, 0.04], col: 1 },
    { pos: [0.16, 0.46, 0.04], rot: [0.18, -0.35, -0.48], scl: [0.15, 0.25, 0.04], col: 2 },
    { pos: [-0.08, 0.42, -0.14], rot: [-0.36, 0.2, 0.28], scl: [0.14, 0.23, 0.04], col: 2 },
    { pos: [0.1, 0.41, -0.12], rot: [-0.32, -0.25, -0.3], scl: [0.13, 0.22, 0.04], col: 1 },
    { pos: [0.02, 0.39, 0.16], rot: [0.46, 0.06, 0.04], scl: [0.13, 0.21, 0.038], col: 0 },
  ];

  return (
    <group position={position} scale={scale}>
      {/* Terracotta clay pot */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.19, 0.135, 0.32, 24]} />
        <meshStandardMaterial color={potColor} roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.31, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.21, 0.2, 0.055, 24]} />
        <meshStandardMaterial color={potColor} roughness={0.84} />
      </mesh>
      <mesh position={[0, 0.295, 0]}>
        <cylinderGeometry args={[0.175, 0.175, 0.02, 20]} />
        <meshStandardMaterial color="#4a3728" roughness={0.94} />
      </mesh>
      {leaves.map((lf, i) => (
        <mesh key={i} position={lf.pos} rotation={lf.rot} scale={lf.scl} castShadow receiveShadow>
          <sphereGeometry args={[1, 16, 14]} />
          <meshStandardMaterial color={leafColors[lf.col]} roughness={0.82} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Cozy matte-clay Indonesian house front porch (warm morning sunlight, cream stucco wall,
 * sage shuttered window, wood front door, terracotta floor tiles, porch lounge chair & round coffee table).
 */
const CozyHousePorchSet3D: React.FC = () => {
  return (
    <group>
      {/* Ground porch floor (warm soft terracotta-sand concrete deck) */}
      <mesh position={[0, -0.04, 0.4]} receiveShadow>
        <boxGeometry args={[8.5, 0.08, 4.4]} />
        <meshStandardMaterial color="#e8d8c4" roughness={0.9} />
      </mesh>
      {/* Subtle porcelain tile grid grooves on porch floor */}
      {[-1.8, -0.9, 0, 0.9, 1.8].map((tx, i) => (
        <mesh key={`tx-${i}`} position={[tx, 0.002, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.015, 3.8]} />
          <meshStandardMaterial color="#d4bfa6" roughness={0.95} />
        </mesh>
      ))}
      {[-0.6, 0.25, 1.1, 1.95].map((tz, i) => (
        <mesh key={`tz-${i}`} position={[0, 0.002, tz]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.4, 0.015]} />
          <meshStandardMaterial color="#d4bfa6" roughness={0.95} />
        </mesh>
      ))}

      {/* Back house wall (warm cream stucco + soft terracotta dado band) */}
      <mesh position={[0, 2.5, -1.65]} receiveShadow>
        <boxGeometry args={[9.0, 5.2, 0.28]} />
        <meshStandardMaterial color="#f7eedd" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.42, -1.49]} receiveShadow>
        <boxGeometry args={[9.0, 0.84, 0.06]} />
        <meshStandardMaterial color="#d49e7c" roughness={0.88} />
      </mesh>
      {/* Subtle cream trim molding separating dado from upper wall */}
      <RoundedBoxMesh
        args={[9.0, 0.06, 0.09]}
        radius={0.015}
        position={[0, 0.85, -1.48]}
        color="#faf4e8"
        roughness={0.86}
      />

      {/* Wooden Front Door (left background) */}
      <group position={[-1.45, 0, -1.47]}>
        <RoundedBoxMesh args={[1.18, 2.38, 0.1]} radius={0.02} position={[0, 1.19, 0]} color="#4a3426" roughness={0.82} />
        <RoundedBoxMesh args={[1.0, 2.24, 0.08]} radius={0.018} position={[0, 1.14, 0.02]} color="#9c6644" roughness={0.8} />
        {/* Door inset panels */}
        <RoundedBoxMesh args={[0.72, 0.78, 0.03]} radius={0.015} position={[0, 1.62, 0.055]} color="#875536" roughness={0.82} />
        <RoundedBoxMesh args={[0.72, 0.78, 0.03]} radius={0.015} position={[0, 0.68, 0.055]} color="#875536" roughness={0.82} />
        {/* Small upper glass window slot */}
        <mesh position={[0, 1.62, 0.072]}>
          <boxGeometry args={[0.52, 0.56, 0.01]} />
          <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={0.42} roughness={0.4} />
        </mesh>
        {/* Brass door handle */}
        <mesh position={[0.36, 1.06, 0.095]} castShadow>
          <sphereGeometry args={[0.042, 16, 14]} />
          <meshStandardMaterial color="#eab308" roughness={0.35} metalness={0.65} />
        </mesh>
        {/* Warm porch wall lantern beside door */}
        <group position={[0.76, 1.72, 0.1]}>
          <RoundedBoxMesh args={[0.16, 0.04, 0.16]} radius={0.01} position={[0, 0.12, 0]} color="#1e293b" roughness={0.65} metalness={0.25} />
          <RoundedBoxMesh args={[0.15, 0.04, 0.15]} radius={0.01} position={[0, -0.12, 0]} color="#1e293b" roughness={0.65} metalness={0.25} />
          <mesh position={[0, 0, -0.04]}>
            <boxGeometry args={[0.04, 0.24, 0.04]} />
            <meshStandardMaterial color="#1e293b" roughness={0.65} metalness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.1, 0.2, 0.1]} />
            <meshStandardMaterial color="#fffbeb" emissive="#fcd34d" emissiveIntensity={1.25} />
          </mesh>
        </group>
      </group>

      {/* Cozy Sage-Green Window (right background) */}
      <group position={[1.18, 1.62, -1.47]}>
        <RoundedBoxMesh args={[1.48, 1.38, 0.1]} radius={0.02} color="#5c7d78" roughness={0.84} />
        <mesh position={[0, 0, 0.042]}>
          <boxGeometry args={[1.22, 1.12, 0.03]} />
          <meshStandardMaterial color="#dbeafe" emissive="#fef9c3" emissiveIntensity={0.36} roughness={0.38} />
        </mesh>
        {/* Cross mullions */}
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[0.055, 1.14, 0.025]} />
          <meshStandardMaterial color="#f7eedd" roughness={0.84} />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[1.24, 0.055, 0.025]} />
          <meshStandardMaterial color="#f7eedd" roughness={0.84} />
        </mesh>
        {/* Small wooden window sill */}
        <RoundedBoxMesh args={[1.56, 0.075, 0.22]} radius={0.018} position={[0, -0.7, 0.09]} color="#a9714d" roughness={0.82} />
      </group>

      {/* Wooden Porch Roof Overhang (raised higher for bright airy morning porch light) */}
      <RoundedBoxMesh
        args={[9.2, 0.22, 2.5]}
        radius={0.03}
        position={[0, 4.35, -0.6]}
        color="#8a6244"
        roughness={0.84}
      />

      {/* Warm Wooden Lounge Chair for Ijal (right-center, wider armrests for clean elbow clearance) */}
      <group position={[0.42, 0, -0.34]} rotation={[0, -0.22, 0]}>
        {/* Seat frame */}
        <RoundedBoxMesh args={[0.92, 0.08, 0.7]} radius={0.022} position={[0, 0.39, 0]} color="#a87043" roughness={0.82} />
        {/* Soft sage seat cushion */}
        <RoundedBoxMesh args={[0.82, 0.095, 0.62]} radius={0.036} position={[0, 0.465, 0.01]} color="#7ba19a" roughness={0.9} />
        {/* Slatted wooden backrest */}
        <RoundedBoxMesh
          args={[0.92, 0.68, 0.085]}
          radius={0.025}
          position={[0, 0.78, -0.31]}
          rotation={[-0.14, 0, 0]}
          color="#9a6539"
          roughness={0.82}
        />
        {/* Cozy cream throw pillow tucked on backrest */}
        <RoundedBoxMesh
          args={[0.52, 0.36, 0.14]}
          radius={0.06}
          position={[0.04, 0.68, -0.2]}
          rotation={[-0.18, -0.06, 0.08]}
          color="#faf3e0"
          roughness={0.92}
        />
        {/* Armrests */}
        {[-0.43, 0.43].map((ax, i) => (
          <group key={i}>
            <RoundedBoxMesh args={[0.075, 0.065, 0.68]} radius={0.02} position={[ax, 0.66, -0.02]} color="#9a6539" roughness={0.82} />
            <RoundedBoxMesh args={[0.065, 0.27, 0.065]} radius={0.015} position={[ax, 0.52, 0.25]} color="#875536" roughness={0.82} />
            <RoundedBoxMesh args={[0.065, 0.39, 0.065]} radius={0.015} position={[ax, 0.195, 0.25]} color="#6f462d" roughness={0.84} />
            <RoundedBoxMesh args={[0.065, 0.39, 0.065]} radius={0.015} position={[ax, 0.195, -0.25]} color="#6f462d" roughness={0.84} />
          </group>
        ))}
      </group>

      {/* Small Round Wooden Coffee Table (foreground-left next to Ijal) */}
      <group position={[-0.52, 0, 0.08]}>
        {/* Round tabletop */}
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.37, 0.37, 0.055, 32]} />
          <meshStandardMaterial color="#b07a50" roughness={0.8} />
        </mesh>
        {/* Slight bevel rim */}
        <mesh position={[0, 0.535, 0]} castShadow>
          <cylinderGeometry args={[0.34, 0.32, 0.02, 32]} />
          <meshStandardMaterial color="#8c5c39" roughness={0.84} />
        </mesh>
        {/* 3 tripod wooden legs */}
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, i) => (
          <mesh
            key={i}
            position={[Math.sin(ang) * 0.21, 0.275, Math.cos(ang) * 0.21]}
            rotation={[Math.cos(ang) * 0.14, 0, -Math.sin(ang) * 0.14]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry args={[0.028, 0.022, 0.56, 14]} />
            <meshStandardMaterial color="#7b4f31" roughness={0.84} />
          </mesh>
        ))}

        {/* Ceramic Morning Coffee Mug + Saucer + Hot Coffee + Soft Steam Wisps */}
        <group position={[0.08, 0.588, 0.05]}>
          {/* Coaster saucer */}
          <mesh position={[0, 0.012, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[0.105, 0.095, 0.022, 24]} />
            <meshStandardMaterial color="#d6c2a8" roughness={0.82} />
          </mesh>
          {/* Warm cream ceramic mug */}
          <mesh position={[0, 0.098, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.072, 0.064, 0.155, 24]} />
            <meshStandardMaterial color="#fdfbf7" roughness={0.42} />
          </mesh>
          {/* Terracotta rim stripe wrapped horizontally around lip */}
          <mesh position={[0, 0.172, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.071, 0.0085, 10, 28]} />
            <meshStandardMaterial color="#c86d51" roughness={0.55} />
          </mesh>
          {/* Mug handle */}
          <mesh position={[0.072, 0.102, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
            <torusGeometry args={[0.044, 0.013, 12, 18, Math.PI]} />
            <meshStandardMaterial color="#fdfbf7" roughness={0.42} />
          </mesh>
          {/* Rich coffee liquid surface */}
          <mesh position={[0, 0.161, 0]}>
            <cylinderGeometry args={[0.062, 0.062, 0.01, 20]} />
            <meshStandardMaterial color="#4a2815" roughness={0.28} />
          </mesh>
          {/* Gentle clay curling steam puffs */}
          {[
            { pos: [-0.018, 0.24, 0], r: 0.024, op: 0.65 },
            { pos: [0.014, 0.3, -0.006], r: 0.028, op: 0.5 },
            { pos: [-0.01, 0.365, 0.008], r: 0.021, op: 0.36 },
          ].map((s, idx) => (
            <mesh key={idx} position={s.pos as [number, number, number]}>
              <sphereGeometry args={[s.r, 14, 12]} />
              <meshStandardMaterial color="#ffffff" roughness={0.95} transparent opacity={s.op} />
            </mesh>
          ))}
        </group>

        {/* Stacked toasted club sandwich on ceramic plate */}
        <SandwichPlate3D position={[-0.14, 0.588, -0.05]} />
      </group>

      {/* Terracotta Potted Plants framing porch comfortably */}
      <PorchPlant3D position={[-1.08, 0, -0.96]} scale={1.15} potColor="#c86d51" />
      <PorchPlant3D position={[1.28, 0, -0.92]} scale={0.95} potColor="#b5704a" leafColors={["#3d835d", "#4e9d71", "#2b6748"]} />
      <PorchPlant3D position={[-0.96, 0, 0.52]} scale={0.76} potColor="#d9916b" />

      {/* Warm golden morning sunlight bouncing softly onto porch wall & Ijal */}
      <pointLight position={[-1.6, 2.4, 2.4]} intensity={2.6} distance={8.0} color="#ffedd5" />
      <pointLight position={[0.4, 2.85, 0.4]} intensity={1.8} distance={7.5} color="#fff7eb" />
    </group>
  );
};

export const StoryLiburKopi: React.FC<{
  readonly showQuestionBox?: boolean;
}> = ({ showQuestionBox = true }) => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#f6e7cf" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.12}
        camera={{ position: [0.02, 1.38, 3.82], fov: 44 }}
      >
        <CameraRig position={[0.02, 1.38, 3.82]} target={[-0.02, 1.24, -0.25]} fov={44} />

        <ThreePointLighting3D
          mood="morning_bright"
          keyPosition={[-3.2, 4.8, 3.8]}
          rimPosition={[2.6, 3.4, -1.2]}
        />
        <ambientLight intensity={0.56} color="#fff9f0" />

        <CozyHousePorchSet3D />

        {/* Relaxed cheeky ("tengil") Season 3 Ijal perched on chair with one leg up ("nangkring")! */}
        <IjalCharacter3D
          position={[0.42, 0.08, -0.26]}
          rotation={[0, -0.26, 0]}
          scale={1.02}
          expression="curious"
          mouthPreset="smile"
          pose="sitting_idle"
          raisedKneeSide={-1}
          cheekyTilt
          eyeGaze={[-0.24, 0.04]}
          headYaw={-0.06}
          headPitch={-0.02}
          leftArmOverride={{ shoulder: [-0.74, -0.08, -0.2], elbowPitch: -0.62 }}
          rightArmOverride={{ shoulder: [-0.26, 0.08, 0.18], elbowPitch: -0.52 }}
          season3Quality
        />
      </StudioCanvas3D>

      {/* Soft top warm scrim (lighter so morning house stays bright & cozy) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: showQuestionBox ? 620 : 380,
          background:
            "linear-gradient(180deg, rgba(60, 38, 22, 0.36) 0%, rgba(60, 38, 22, 0.14) 56%, rgba(60, 38, 22, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle brand pill at safe top zone (y: 168px) */}
      <div
        style={{
          position: "absolute",
          top: 168,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "rgba(15, 23, 42, 0.86)",
            border: "2.5px solid #fbbf24",
            borderRadius: 999,
            padding: "9px 22px",
            boxShadow: "0 10px 24px rgba(0, 0, 0, 0.28)",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#fbbf24",
            }}
          />
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 20,
              fontWeight: 700,
              color: "#fef3c7",
              letterSpacing: "0.08em",
            }}
          >
            @kokbisa.gini • NGOBROL SANTAI
          </span>
        </div>
      </div>

      {/* Optional IG Story Question Box Card (placed cleanly above Ijal's '?' hair tuft!) */}
      {showQuestionBox && (
        <div
          style={{
            position: "absolute",
            top: 256,
            left: 84,
            right: 84,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 820,
              backgroundColor: "#fffdf9",
              borderRadius: 34,
              border: "5px solid #1e293b",
              boxShadow: "0 16px 0 rgba(30, 41, 59, 0.24), 0 26px 56px rgba(30, 20, 10, 0.28)",
              overflow: "hidden",
              fontFamily: bodyFont,
            }}
          >
            {/* Dark warm top header band matching native IG Question Sticker proportions */}
            <div
              style={{
                backgroundColor: "#1e293b",
                padding: "26px 34px 24px 34px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: 44,
                  fontWeight: 700,
                  color: "#fef3c7",
                  lineHeight: 1.18,
                  letterSpacing: "-0.01em",
                }}
              >
                Hari ini pada libur atau masih masuk?
              </div>
            </div>

            {/* Clean bright drop-zone for typing or overlaying IG's native Question Sticker */}
            <div
              style={{
                padding: "30px 34px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "100%",
                  backgroundColor: "#f1ede4",
                  border: "3px dashed #cbd5e1",
                  borderRadius: 20,
                  padding: "34px 24px",
                  textAlign: "center",
                  fontFamily: bodyFont,
                  fontSize: 28,
                  fontWeight: 600,
                  color: "#64748b",
                }}
              >
                Ketik jawaban kalian di sini...
              </div>
            </div>
          </div>
        </div>
      )}

    </AbsoluteFill>
  );
};

export const StoryLiburKopiBox: React.FC = () => <StoryLiburKopi showQuestionBox />;
export const StoryLiburKopiClean: React.FC = () => <StoryLiburKopi showQuestionBox={false} />;
