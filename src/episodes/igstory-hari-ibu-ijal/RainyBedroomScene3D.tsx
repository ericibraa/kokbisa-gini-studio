import React, { useMemo } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { type ArmJointConfig } from "../../shared/three/ClayCharacterPrimitives";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { BedroomSet3D } from "../../shared/three/sets/BedroomSet3D";
import {
  CameraRig,
  StudioCanvas3D,
  useCanvasTexture,
} from "../../shared/three/StudioBase3D";

// Window coordinate copied verbatim from BedroomSet3D.tsx line 166
const WINDOW_POS: [number, number, number] = [-1.32, 1.72, -1.57];

export const RainyNightWindow3D: React.FC = () => {
  const frame = useCurrentFrame();

  const nightSkyTex = useCanvasTexture("hari-ibu-rain-sky", 256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#0b1426");
    grad.addColorStop(0.55, "#152544");
    grad.addColorStop(0.88, "#1e3a5f");
    grad.addColorStop(1, "#253e63");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Distant overcast cloud wisps
    const addGlow = (cx: number, cy: number, r: number, color: string) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, color);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    };
    addGlow(w * 0.25, h * 0.22, 95, "rgba(96, 165, 250, 0.16)");
    addGlow(w * 0.72, h * 0.34, 80, "rgba(147, 197, 253, 0.12)");
    // Soft distant warm neighborhood streetlamp bokeh behind rain glass
    addGlow(w * 0.2, h * 0.78, 32, "rgba(251, 191, 36, 0.26)");
    addGlow(w * 0.68, h * 0.82, 26, "rgba(253, 224, 71, 0.18)");
    addGlow(w * 0.84, h * 0.72, 22, "rgba(125, 211, 252, 0.16)");
  });

  // Deterministic lightweight falling rain streaks clipped cleanly inside glass pane bounds
  const drops = useMemo(() => {
    const list: { x0: number; y0: number; speed: number; len: number; alpha: number; width: number }[] = [];
    let seed = 2212;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 34; i++) {
      list.push({
        x0: -0.38 + rand() * 0.78,
        y0: rand(),
        speed: 0.022 + rand() * 0.026,
        len: 0.085 + rand() * 0.11,
        alpha: 0.18 + rand() * 0.3,
        width: 0.0045 + rand() * 0.0035,
      });
    }
    return list;
  }, []);

  // Gentle wet glass condensation beads along window edges
  const beads = useMemo(() => {
    const list: { x: number; y: number; r: number; alpha: number }[] = [];
    let seed = 1998;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 20; i++) {
      list.push({
        x: -0.39 + rand() * 0.78,
        y: -0.44 + rand() * 0.88,
        r: 0.007 + rand() * 0.009,
        alpha: 0.14 + rand() * 0.18,
      });
    }
    return list;
  }, []);

  return (
    <group position={WINDOW_POS}>
      {/* Deep rainy night sky backing cleanly in front of BedroomSet3D's flat pane */}
      <mesh position={[0, 0, 0.026]}>
        <planeGeometry args={[0.88, 1.0]} />
        <meshBasicMaterial map={nightSkyTex} />
      </mesh>

      {/* Diagonal falling rain streaks outside the glass */}
      {drops.map((d, i) => {
        const cycle = (d.y0 + frame * d.speed) % 1;
        const y = 0.48 - cycle * 0.96;
        const driftX = (cycle - 0.5) * -0.09;
        const x = d.x0 + driftX;
        // Fade cleanly near window top/bottom edges so streaks never pop past outer frame
        const edgeFade =
          Math.min(1, Math.max(0, (0.48 - Math.abs(y)) / 0.12)) *
          Math.min(1, Math.max(0, (0.43 - Math.abs(x)) / 0.08));
        if (edgeFade < 0.04) return null;
        return (
          <mesh key={i} position={[x, y, 0.029]} rotation={[0, 0, -0.11]}>
            <planeGeometry args={[d.width, d.len]} />
            <meshBasicMaterial
              color="#dbeafe"
              transparent
              opacity={d.alpha * edgeFade}
              depthWrite={false}
            />
          </mesh>
        );
      })}

      {/* Subtle glass droplets */}
      {beads.map((b, i) => (
        <mesh key={`b-${i}`} position={[b.x, b.y, 0.03]}>
          <circleGeometry args={[b.r, 10]} />
          <meshBasicMaterial color="#bfdbfe" transparent opacity={b.alpha} depthWrite={false} />
        </mesh>
      ))}

      {/* Clean foreground cross mullions masking rain behind the glass (zero Z-fighting) */}
      <mesh position={[0, 0, 0.039]}>
        <boxGeometry args={[0.048, 1.02, 0.024]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.04, 0.039]}>
        <boxGeometry args={[0.9, 0.048, 0.024]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.82} />
      </mesh>

      {/* Soft cool blue rainy night glow spilling subtly from the window */}
      <pointLight
        position={[0.14, -0.06, 0.56]}
        intensity={1.18}
        distance={4.6}
        decay={1.25}
        color="#60a5fa"
      />
    </group>
  );
};

export const WarmCeramicMug3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly frame: number;
}> = ({ position = [0.02, -0.27, 0.085], rotation = [1.46, 0, -0.12], frame }) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Rounded warm cream ceramic mug body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.062, 0.052, 0.112, 24]} />
        <meshStandardMaterial color="#f5ebe0" roughness={0.55} metalness={0.02} />
      </mesh>
      {/* Subtle warm terracotta rim band */}
      <mesh position={[0, 0.036, 0]}>
        <cylinderGeometry args={[0.0615, 0.06, 0.018, 24]} />
        <meshStandardMaterial color="#c98863" roughness={0.6} />
      </mesh>
      {/* Warm dark tea inside */}
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.054, 22]} />
        <meshStandardMaterial color="#4a2c1d" roughness={0.28} />
      </mesh>
      {/* Mug handle */}
      <mesh position={[0.061, 0.002, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.03, 0.009, 10, 18, Math.PI]} />
        <meshStandardMaterial color="#f5ebe0" roughness={0.55} />
      </mesh>
      {/* Very soft delicate rising steam ribbons above mug rim */}
      {[0, 1, 2].map((idx) => {
        const cycle = ((frame * 0.013 + idx * 0.33) % 1 + 1) % 1;
        const y = 0.08 + cycle * 0.135;
        const swayX = Math.sin(cycle * Math.PI * 2 + idx * 1.9) * 0.012;
        const scaleX = 0.36 + cycle * 0.25;
        const scaleY = 1.65 + cycle * 0.9;
        const op = Math.sin(cycle * Math.PI) * 0.11;
        return (
          <mesh key={idx} position={[swayX, y, 0.008]} rotation={[0, 0, swayX * 8]} scale={[scaleX, scaleY, 0.25]}>
            <sphereGeometry args={[0.018, 10, 8]} />
            <meshBasicMaterial
              color="#fff7ed"
              transparent
              opacity={op}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
};

// Shared framing blend: Scene 01 (0-195), blurred bedroom behind WA (195-615), Scene 04 close-up (615-840)
const lerpVec3 = (
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

export const RainyBedroomScene3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Gentle push-in drift in Scene 01 (frames 0..195)
  const s1Drift = interpolate(frame, [0, 195], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Close-up framing activates smoothly right as Scene 04 starts (hidden behind crossfade at 615)
  const isScene04 = frame >= 615;
  const s4Drift = interpolate(frame, [615, 840], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scene 01: peaceful side-front medium shot framing rainy window (left-back) + Ijal holding warm mug clearly above subtitle
  const s1Pos = lerpVec3([1.14, 1.56, 2.34], [0.92, 1.52, 2.1], s1Drift);
  const s1Tgt = lerpVec3([-0.3, 1.32, -0.94], [-0.26, 1.31, -0.9], s1Drift);
  const s1Fov = interpolate(s1Drift, [0, 1], [46, 44]);

  // Scene 04: intimate head-and-shoulders close-up with generous headroom for Closing Card & clean bottom space for subtitle + watermark
  const s4Pos = lerpVec3([0.34, 1.42, 2.18], [0.24, 1.4, 2.0], s4Drift);
  const s4Tgt = lerpVec3([0.0, 1.42, -0.66], [0.0, 1.4, -0.66], s4Drift);
  const s4Fov = interpolate(s4Drift, [0, 1], [44, 42]);

  const camPos = isScene04 ? s4Pos : s1Pos;
  const camTgt = isScene04 ? s4Tgt : s1Tgt;
  const camFov = isScene04 ? s4Fov : s1Fov;

  // Soft warm mug cradle pose for Scene 01 (held cleanly slightly higher & in front of chest so mug is unobstructed)
  const s1RightArm: ArmJointConfig = {
    shoulder: [-0.62, 0.16, 0.1],
    elbowPitch: -0.98,
  };
  const s1LeftArm: ArmJointConfig = {
    shoulder: [-0.34, 0.06, -0.14],
    elbowPitch: -0.48,
  };

  // Relaxed lowered arms holding phone off-screen below during Scene 04 close-up
  const s4RightArm: ArmJointConfig = {
    shoulder: [-0.48, 0.08, -0.18],
    elbowPitch: -0.82,
  };
  const s4LeftArm: ArmJointConfig = {
    shoulder: [-0.48, -0.08, 0.18],
    elbowPitch: -0.82,
  };

  // Smooth soft phone glow pulse during Scene 04
  const phoneGlow = isScene04
    ? interpolate(frame, [615, 640, 810, 840], [0.85, 1.45, 1.45, 1.1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Quiet subtle breath-aligned micro nod toward the end of Line 3
  const warmNod =
    frame >= 706 && frame <= 755
      ? Math.sin(interpolate(frame, [706, 755], [0, Math.PI], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) *
        0.045
      : 0;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={isScene04 ? 1.06 : 1.04}
      backgroundColor="#0d1322"
      camera={{ position: s1Pos, fov: s1Fov }}
    >
      <CameraRig position={camPos} target={camTgt} fov={camFov} />

      <BedroomSet3D preset="cozy_evening_dim" />
      <RainyNightWindow3D />

      {/* Warm tungsten bedside key light sculpting Ijal's right side & ceramic mug */}
      <pointLight
        position={[1.08, 1.05, -0.58]}
        intensity={isScene04 ? 1.85 : 2.35}
        distance={4.2}
        decay={1.2}
        color="#ffca80"
      />
      {/* Gentle cool rainy fill from left window balancing the warm key */}
      <pointLight
        position={[-1.12, 1.48, -0.45]}
        intensity={isScene04 ? 0.65 : 0.95}
        distance={4.5}
        decay={1.3}
        color="#7dd3fc"
      />
      {/* Subtle rim backlight behind hair tuft so silhouette separates cleanly from dark wall */}
      <pointLight
        position={[-0.25, 2.05, -1.25]}
        intensity={0.55}
        distance={3.6}
        decay={1.3}
        color="#93c5fd"
      />

      {/* Off-screen smartphone soft blue-white bounce light on face & glasses in Scene 04 */}
      {isScene04 && (
        <pointLight
          position={[0.02, 1.02, -0.08]}
          intensity={phoneGlow}
          distance={1.9}
          decay={1.3}
          color="#dbeafe"
        />
      )}

      {/* Subtle warm bedside coaster & extra ambient shadow depth inside close-up */}
      <IjalCharacter3D
        position={[0, 0.14, -0.66]}
        rotation={isScene04 ? [0, 0.02, 0] : [0, -0.24, 0]}
        onBed
        pose="sitting_idle"
        // STRICTLY NO LIP-SYNC: mouth closed neutral (Scene 01) or closed gentle smile (Scene 04)
        isTalking={false}
        mouthOpen={0}
        mouthPreset={isScene04 ? "smile" : "neutral"}
        expression={isScene04 ? "shy" : "neutral"}
        headPitch={isScene04 ? 0.12 + warmNod : 0.03}
        headYaw={isScene04 ? 0.0 : -0.34}
        torsoPitch={isScene04 ? -0.04 : -0.1}
        eyeGaze={isScene04 ? [0, -0.32] : [-0.62, 0.1]}
        browLift={isScene04 ? 0.008 : -0.004}
        dewyEyes={isScene04}
        softPhoneLensGlow={isScene04}
        idleSeed={7}
        rightArmOverride={isScene04 ? s4RightArm : s1RightArm}
        leftArmOverride={isScene04 ? s4LeftArm : s1LeftArm}
        rightHandProp={isScene04 ? undefined : <WarmCeramicMug3D frame={frame} />}
        season3Quality
      />
    </StudioCanvas3D>
  );
};
