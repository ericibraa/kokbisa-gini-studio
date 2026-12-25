import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export type BedroomMood = "midnight" | "tense" | "hallucination" | "morning";

export const BedroomLighting3D: React.FC<{
  readonly mood?: BedroomMood;
}> = ({ mood = "midnight" }) => {
  const frame = useCurrentFrame();

  // Subtle realistic lamp flicker during 48h & 72h hallucination beats
  const flicker =
    mood === "hallucination"
      ? 0.55 + Math.sin(frame * 0.7) * 0.25 + (frame % 23 < 3 ? -0.35 : 0)
      : mood === "tense"
        ? 0.95 + (frame >= 145 && frame <= 156 ? -0.5 : 0)
        : 1;

  if (mood === "morning") {
    return (
      <>
        <fog attach="fog" args={["#dbeafe", 7.5, 18]} />
        <ambientLight intensity={1.15} color="#fffbeb" />
        <directionalLight position={[-3.5, 5.5, 3.5]} intensity={1.6} color="#fef3c7" castShadow />
        <directionalLight position={[3, 4, 3]} intensity={0.75} color="#bfdbfe" />
        <pointLight position={[0.1, 2.1, -1.2]} intensity={1.2} color="#fde68a" decay={1} distance={9} />
      </>
    );
  }

  const fogColor = mood === "hallucination" ? "#1b1133" : "#131a30";
  const ambColor = mood === "hallucination" ? "#a78bfa" : "#93c5fd";

  return (
    <>
      <fog attach="fog" args={[fogColor, 6.0, 15.5]} />
      <ambientLight intensity={mood === "hallucination" ? 0.72 : 0.85} color={ambColor} />
      {/* Cool Moonlight / Fill Key From Front-Left so Bedroom & Ijal Read Clearly */}
      <directionalLight
        position={[2.5, 4.2, 3.8]}
        intensity={mood === "hallucination" ? 0.78 : 0.92}
        color={mood === "hallucination" ? "#c4b5fd" : "#bfdbfe"}
        castShadow
      />
      <directionalLight
        position={[-2.2, 3.4, 2.0]}
        intensity={0.48}
        color="#93c5fd"
      />
      {/* Warm Desk Lamp Pool on Work Zone (x=+1.4, z=-0.35) */}
      <pointLight
        position={[1.38, 1.45, 0.25]}
        intensity={1.7 * flicker}
        color="#fbbf24"
        decay={1}
        distance={7.5}
      />
      {/* Soft Screen Blue Glow Lighting Ijal's Face */}
      <pointLight
        position={[1.18, 1.15, -0.35]}
        intensity={mood === "hallucination" ? 0.9 : 1.15}
        color="#38bdf8"
        decay={1}
        distance={4.2}
      />
    </>
  );
};

export const BedroomEnvironment3D: React.FC<{
  readonly mood?: BedroomMood;
  readonly clockText?: "03:00" | "24:00" | "48:00" | "72:00" | "07:30";
}> = ({ mood = "midnight", clockText = "03:00" }) => {
  const frame = useCurrentFrame();
  const isMorning = mood === "morning";

  const wallColor = isMorning
    ? "#d6d3c9"
    : mood === "hallucination"
      ? "#241b35"
      : "#232a3b";
  const trimColor = isMorning ? "#92400e" : "#452719";
  const floorColor = isMorning ? "#78553a" : "#3a2920";
  const screenGlow = isMorning ? 0.25 : 0.95 + Math.sin(frame * 0.14) * 0.15;
  const clockColor =
    clockText === "72:00"
      ? "#ef4444"
      : clockText === "48:00"
        ? "#f97316"
        : isMorning
          ? "#22c55e"
          : "#fbbf24";

  return (
    <group>
      {/* Bedroom Wood Plank Floor */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[6.4, 0.1, 6.4]} />
        <meshStandardMaterial color={floorColor} roughness={0.82} />
      </mesh>
      {/* Subtle Floor Planks Stripes */}
      {[-1.6, -0.8, 0, 0.8, 1.6].map((zLine, i) => (
        <mesh key={i} position={[0, 0.002, zLine]} receiveShadow>
          <boxGeometry args={[6.2, 0.005, 0.025]} />
          <meshStandardMaterial color="#1f1612" roughness={0.9} />
        </mesh>
      ))}

      {/* Cozy Woven Rug Under Desk & Bed */}
      <mesh position={[0.1, 0.012, -0.35]} receiveShadow>
        <boxGeometry args={[2.5, 0.02, 2.2]} />
        <meshStandardMaterial color={isMorning ? "#0f766e" : "#312e81"} roughness={0.92} />
      </mesh>

      {/* 3-Wall Bedroom Architecture (Right wall pushed to x=+3.2 so front-right cameras stay unobstructed) */}
      <mesh position={[0, 1.9, -2.45]} receiveShadow>
        <boxGeometry args={[7.4, 4.0, 0.16]} />
        <meshStandardMaterial color={wallColor} roughness={0.88} />
      </mesh>
      <mesh position={[-2.4, 1.9, 0]} receiveShadow>
        <boxGeometry args={[0.16, 4.0, 6.4]} />
        <meshStandardMaterial color={wallColor} roughness={0.88} />
      </mesh>
      <mesh position={[3.2, 1.9, 0]} receiveShadow>
        <boxGeometry args={[0.16, 4.0, 6.4]} />
        <meshStandardMaterial color={wallColor} roughness={0.88} />
      </mesh>

      {/* Architectural Wainscoting Dado Rail */}
      <mesh position={[0.2, 1.05, -2.35]}>
        <boxGeometry args={[6.8, 0.08, 0.05]} />
        <meshStandardMaterial color={trimColor} roughness={0.78} />
      </mesh>
      <mesh position={[-2.3, 1.05, 0]}>
        <boxGeometry args={[0.05, 0.08, 5.8]} />
        <meshStandardMaterial color={trimColor} roughness={0.78} />
      </mesh>

      {/* Wall-Mounted Split AC Unit (Top Left-Back Wall) */}
      <group position={[-1.45, 2.48, -2.24]}>
        <mesh castShadow>
          <boxGeometry args={[1.05, 0.3, 0.24]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
        </mesh>
        <mesh position={[0, -0.09, 0.11]}>
          <boxGeometry args={[0.88, 0.04, 0.04]} />
          <meshStandardMaterial color="#334155" roughness={0.8} />
        </mesh>
        <mesh position={[0.42, 0.05, 0.125]}>
          <sphereGeometry args={[0.018, 10, 10]} />
          <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* Back Bedroom Window + Curtains (Night Blue vs Morning Gold Sky) */}
      <group position={[0.05, 1.65, -2.36]}>
        {/* Outer Wooden Window Frame */}
        <mesh>
          <boxGeometry args={[1.28, 1.28, 0.1]} />
          <meshStandardMaterial color="#5c3a21" roughness={0.75} />
        </mesh>
        {/* Glowing Sky Glass Pane cleanly in front of outer frame backing */}
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.08, 1.08]} />
          <meshStandardMaterial
            color={isMorning ? "#7dd3fc" : "#1e3a8a"}
            emissive={isMorning ? "#bae6fd" : "#1d4ed8"}
            emissiveIntensity={isMorning ? 1.15 : 0.72}
          />
        </mesh>
        {/* Golden Morning Sun / Night Moon Peeking Outside Window */}
        <mesh position={[0.25, 0.25, 0.06]}>
          <circleGeometry args={[isMorning ? 0.2 : 0.14, 24]} />
          <meshStandardMaterial
            color={isMorning ? "#fde047" : "#fef08a"}
            emissive="#fbbf24"
            emissiveIntensity={1.1}
          />
        </mesh>
        {/* Cross Window Mullions */}
        <mesh position={[0, 0, 0.072]}>
          <boxGeometry args={[0.05, 1.1, 0.03]} />
          <meshStandardMaterial color="#5c3a21" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0, 0.072]}>
          <boxGeometry args={[1.1, 0.05, 0.03]} />
          <meshStandardMaterial color="#5c3a21" roughness={0.75} />
        </mesh>
        {/* Pleated Fabric Curtains */}
        <mesh position={[-0.58, -0.05, 0.1]} rotation={[0, 0, mood === "hallucination" ? Math.sin(frame * 0.08) * 0.04 : 0]}>
          <capsuleGeometry args={[0.13, 1.18, 8, 16]} />
          <meshStandardMaterial color={isMorning ? "#64748b" : "#334155"} roughness={0.9} />
        </mesh>
        <mesh position={[0.58, -0.05, 0.1]} rotation={[0, 0, mood === "hallucination" ? -Math.sin(frame * 0.08) * 0.04 : 0]}>
          <capsuleGeometry args={[0.13, 1.18, 8, 16]} />
          <meshStandardMaterial color={isMorning ? "#64748b" : "#334155"} roughness={0.9} />
        </mesh>
      </group>

      {/* Cozy Single Bed Against Left-Back Corner */}
      <group position={[-1.55, 0, -1.15]}>
        {/* Wooden Bedframe & Headboard */}
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.16, 0.32, 2.15]} />
          <meshStandardMaterial color="#6b3e26" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.56, -1.02]} castShadow>
          <boxGeometry args={[1.18, 0.72, 0.1]} />
          <meshStandardMaterial color="#5c341e" roughness={0.78} />
        </mesh>
        {/* Soft White Mattress */}
        <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.08, 0.16, 1.98]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.85} />
        </mesh>
        {/* Folded Blanket / Quilt */}
        <mesh position={[0, 0.45, 0.36]} castShadow receiveShadow>
          <boxGeometry args={[1.1, 0.11, 1.24]} />
          <meshStandardMaterial color={isMorning ? "#0f766e" : "#1e3a8a"} roughness={0.9} />
        </mesh>
        {/* Plump Head Pillow */}
        <mesh position={[0, 0.53, -0.74]} scale={[1.4, 0.48, 0.9]} castShadow>
          <sphereGeometry args={[0.25, 18, 16]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.85} />
        </mesh>
        {/* Bolster (Guling) */}
        <mesh position={[0.28, 0.53, -0.15]} rotation={[Math.PI / 2, 0, 0.08]} castShadow>
          <capsuleGeometry args={[0.1, 0.62, 10, 16]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
        </mesh>
      </group>

      {/* Back-Right Floating Bookshelf Above Bed/Window Corner */}
      <group position={[1.45, 1.9, -2.26]}>
        <mesh castShadow>
          <boxGeometry args={[1.25, 0.06, 0.28]} />
          <meshStandardMaterial color="#78350f" roughness={0.75} />
        </mesh>
        {[
          { x: -0.45, h: 0.24, c: "#f59e0b" },
          { x: -0.37, h: 0.21, c: "#6d4aff" },
          { x: -0.29, h: 0.26, c: "#10b981" },
          { x: 0.32, h: 0.22, c: "#ef4444" },
          { x: 0.4, h: 0.19, c: "#38bdf8" },
        ].map((b, i) => (
          <mesh key={i} position={[b.x, 0.03 + b.h / 2, 0.02]} castShadow>
            <boxGeometry args={[0.065, b.h, 0.18]} />
            <meshStandardMaterial color={b.c} roughness={0.72} />
          </mesh>
        ))}
      </group>

      {/* Study / Work Desk Against Right Wall (x = 1.55, facing -X toward Ijal) */}
      <group position={[1.55, 0, -0.35]}>
        {/* Wooden Tabletop */}
        <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.06, 1.65]} />
          <meshStandardMaterial color="#854d27" roughness={0.74} />
        </mesh>
        {/* Metal Desk Frame Legs */}
        {[
          [-0.38, -0.74],
          [0.38, -0.74],
          [-0.38, 0.74],
          [0.38, 0.74],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.36, lz]} castShadow>
            <boxGeometry args={[0.06, 0.72, 0.06]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>
        ))}

        {/* Open Glowing Laptop Facing Ijal (-X) */}
        <group position={[-0.14, 0.76, 0]}>
          <mesh>
            <boxGeometry args={[0.36, 0.025, 0.52]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.4} metalness={0.3} />
          </mesh>
          {/* Laptop Screen Tilted Toward Ijal */}
          <group position={[0.17, 0.01, 0]} rotation={[0, 0, 0.32]}>
            <mesh position={[0, 0.17, 0]}>
              <boxGeometry args={[0.022, 0.34, 0.52]} />
              <meshStandardMaterial color="#334155" roughness={0.5} />
            </mesh>
            <mesh position={[-0.014, 0.17, 0]} rotation={[0, -Math.PI / 2, 0]}>
              <planeGeometry args={[0.46, 0.28]} />
              <meshStandardMaterial
                color="#7dd3fc"
                emissive="#0284c7"
                emissiveIntensity={screenGlow}
              />
            </mesh>
          </group>
        </group>

        {/* Cream Coffee Mug on Desk (Left of Laptop) */}
        <group position={[-0.18, 0.83, 0.45]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.068, 0.06, 0.14, 20]} />
            <meshStandardMaterial color="#faf3e0" roughness={0.48} />
          </mesh>
          <mesh position={[0, 0.062, 0]}>
            <cylinderGeometry args={[0.056, 0.056, 0.02, 18]} />
            <meshStandardMaterial color="#451a03" roughness={0.35} />
          </mesh>
        </group>

        {/* Stacked Paper Notebook & Pen (Right of Laptop) */}
        <mesh position={[-0.18, 0.765, -0.44]} rotation={[0, 0.18, 0]} castShadow>
          <boxGeometry args={[0.24, 0.028, 0.3]} />
          <meshStandardMaterial color="#faf3e0" roughness={0.8} />
        </mesh>

        {/* Digital Desk Clock Facing Room */}
        <group position={[0.16, 0.82, -0.58]} rotation={[0, -0.5, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.14, 0.13, 0.26]} />
            <meshStandardMaterial color="#18181b" roughness={0.55} />
          </mesh>
          <mesh position={[-0.072, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[0.21, 0.085]} />
            <meshStandardMaterial color={clockColor} emissive={clockColor} emissiveIntensity={0.9} />
          </mesh>
        </group>

        {/* Warm Amber Desk Lamp */}
        <group position={[0.18, 0.75, 0.56]} rotation={[0, -0.35, 0]}>
          <mesh position={[0, 0.025, 0]}>
            <cylinderGeometry args={[0.11, 0.12, 0.05, 18]} />
            <meshStandardMaterial color="#334155" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.26, 0]} rotation={[0, 0, 0.12]}>
            <cylinderGeometry args={[0.018, 0.018, 0.48, 12]} />
            <meshStandardMaterial color="#fbbf24" roughness={0.4} metalness={0.3} />
          </mesh>
          <mesh position={[-0.08, 0.48, -0.06]} rotation={[-0.3, 0, 0.65]}>
            <coneGeometry args={[0.13, 0.17, 20]} />
            <meshStandardMaterial color="#d97706" roughness={0.55} />
          </mesh>
        </group>
      </group>

      {/* Swivel Desk Chair at [0.75, 0, -0.35] */}
      <group position={[0.75, 0, -0.35]}>
        {/* Cushion Seat */}
        <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.08, 24]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>
        {/* Backrest on -X side (behind seated Ijal) */}
        <mesh position={[-0.24, 0.78, 0]} castShadow>
          <boxGeometry args={[0.08, 0.58, 0.44]} />
          <meshStandardMaterial color="#334155" roughness={0.8} />
        </mesh>
        {/* Central Pole & 5-Star Base */}
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.4, 14]} />
          <meshStandardMaterial color="#475569" roughness={0.45} metalness={0.4} />
        </mesh>
        {[0, 1.25, 2.51, 3.77, 5.02].map((ang, i) => (
          <mesh key={i} position={[Math.cos(ang) * 0.16, 0.05, Math.sin(ang) * 0.16]} rotation={[0, -ang, 0]}>
            <boxGeometry args={[0.32, 0.045, 0.05]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

export const FloatingHallucinationShadows3D: React.FC = () => {
  const frame = useCurrentFrame();

  const silhouettes = [
    { x: -1.4, z: -1.35, speed: 0.04, phase: 0, h: 1.5, color: "#7e22ce" },
    { x: -0.5, z: -1.9, speed: 0.052, phase: 1.7, h: 1.65, color: "#4c1d95" },
    { x: 1.35, z: -1.75, speed: 0.048, phase: 3.1, h: 1.4, color: "#6d28d9" },
  ];

  const wisps = [
    { x: -1.1, y: 1.55, z: -1.1, speed: 0.045, phase: 0, color: "#a855f7" },
    { x: 1.15, y: 1.85, z: -1.2, speed: 0.055, phase: 1.4, color: "#38bdf8" },
    { x: -0.4, y: 2.25, z: -1.5, speed: 0.038, phase: 2.5, color: "#c084fc" },
    { x: -0.7, y: 1.35, z: -0.9, speed: 0.06, phase: 3.7, color: "#818cf8" },
  ];

  return (
    <group>
      {/* Looming Peripheral Shadow Silhouettes Near Bed / Corners */}
      {silhouettes.map((s, idx) => {
        const swayX = Math.sin(frame * s.speed + s.phase) * 0.22;
        const swayZ = Math.cos(frame * s.speed * 0.8 + s.phase) * 0.18;
        const opacity = 0.22 + Math.sin(frame * 0.08 + idx) * 0.1;
        return (
          <group key={idx} position={[s.x + swayX, s.h / 2, s.z + swayZ]}>
            <mesh>
              <capsuleGeometry args={[0.24, s.h - 0.5, 10, 16]} />
              <meshStandardMaterial
                color={s.color}
                emissive="#3b0764"
                emissiveIntensity={0.45}
                transparent
                opacity={opacity}
                depthWrite={false}
              />
            </mesh>
          </group>
        );
      })}

      {/* Floating Violet & Blue Haze Wisps */}
      {wisps.map((w, idx) => {
        const dx = Math.sin(frame * w.speed + w.phase) * 0.26;
        const dy = Math.cos(frame * w.speed * 1.2 + w.phase) * 0.16;
        const opacity = 0.24 + Math.sin(frame * 0.09 + idx) * 0.12;
        return (
          <mesh key={idx} position={[w.x + dx, w.y + dy, w.z]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial
              color={w.color}
              emissive={w.color}
              emissiveIntensity={0.65}
              transparent
              opacity={opacity}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export const MorningSunbeams3D: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <group>
      {Array.from({ length: 8 }).map((_, i) => {
        const cycle = ((frame * 0.02 + i * 0.14) % 1 + 1) % 1;
        const y = interpolate(cycle, [0, 1], [0.65, 2.55]);
        // Place sparkles along outer sides so they never block Ijal's glasses/face
        const side = i % 2 === 0 ? -1 : 1;
        const x = side * (0.75 + (i % 3) * 0.28);
        const z = -0.35 + Math.cos(i * 1.3) * 0.65;
        const scale = interpolate(cycle, [0, 0.2, 0.8, 1], [0.2, 1, 1, 0]);
        return (
          <mesh key={i} position={[x, y, z]} rotation={[frame * 0.05 + i, frame * 0.07, 0]} scale={scale}>
            <octahedronGeometry args={[0.055, 0]} />
            <meshStandardMaterial color="#fde047" emissive="#fbbf24" emissiveIntensity={0.75} />
          </mesh>
        );
      })}
    </group>
  );
};
