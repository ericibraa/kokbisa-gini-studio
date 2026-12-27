import type { ArmJointConfig } from "../ClayCharacterPrimitives";
import { progress } from "./blocking";
import { approach, pilotAnchors } from "./pilotMotion";

export function beat(frame: number, start: number, peak: number, hold: number, end: number) {
  return progress(frame, start, peak) - progress(frame, hold, end);
}

function eyelids(frame: number, ...starts: number[]) {
  return 1 - 0.96 * Math.max(...starts.map((start) => beat(frame, start, start + 2, start + 3, start + 7)));
}

// The left leg supports the final step. End the turn before touchdown, then
// counter the ankle's projection in world space while the other leg closes.
export function arrival(frame: number) {
  const path = approach(frame);
  const align = progress(frame, 85, 95);
  const yaw = path.yaw + (Math.PI / 2 - path.yaw) * align;
  const [x, y, z] = path.position;
  const [endX, , endZ] = pilotAnchors.standing.position;
  const angle = path.walkPhaseOverride * 0.36;
  const lock = progress(frame, 94, 96);
  const plantedX = endX + 0.466 * Math.sin(angle) + 0.054 * (1 - Math.cos(angle));
  const position: [number, number, number] = [x + (plantedX - x) * lock, y, z + (endZ - z) * lock];
  return { ...path, yaw, position };
}

export function greetingArm(frame: number, start: number, swing = 0): ArmJointConfig {
  const t = frame - start;
  const load = beat(t, -8, -2, 0, 7);
  const raise = beat(t, 0, 18, 37, 57);
  const flick = Math.sin((t - 16) * 0.34) * beat(t, 10, 19, 36, 46);
  const release = beat(t, 47, 57, 59, 71);
  return {
    shoulder: [-swing + 0.18 * load - 1.52 * raise + 0.11 * release, -0.16 * raise, -0.13 - 0.49 * raise],
    elbowPitch: -0.23 - 1.16 * beat(t, 2, 14, 41, 56),
    elbowRoll: -0.19 * raise + 0.25 * flick,
    handOpen: beat(t, 6, 15, 43, 53),
  };
}

export function coffeeToast(frame: number, start: number): ArmJointConfig {
  const t = frame - start;
  const dip = beat(t, -8, -2, 0, 7);
  const lift = beat(t, 0, 14, 24, 44);
  const elbow = beat(t, 3, 17, 22, 40);
  return {
    shoulder: [-0.42 + 0.1 * dip - 0.67 * lift, 0.19 + 0.03 * lift, -0.1 - 0.09 * lift],
    elbowPitch: -0.93 - 0.36 * elbow + 0.06 * dip,
  };
}

export function ijalActing(frame: number) {
  const path = arrival(frame);
  const { position, settle, yaw, walkPhaseOverride: phase, walkVelocityOverride: velocity } = path;
  const seat = pilotAnchors.seat.position;
  const direction = Math.atan2(seat[0] - position[0], seat[2] - position[2]);
  const notice = progress(frame, 36, 64);
  const prepare = beat(frame, 91, 104, 107, 121);
  const nod = beat(frame, 121, 130, 131, 144);
  const greeting = beat(frame, 103, 123, 145, 169);
  const torsoYaw = -0.49 * settle - 0.14 * greeting - 0.055 * phase;
  const headTurn = direction - yaw - torsoYaw;
  const swing = Math.sin((phase * Math.PI) / 2) * 0.41;
  return {
    position,
    walkPhaseOverride: phase,
    walkVelocityOverride: velocity,
    rotation: [0, yaw, 0] as [number, number, number],
    torsoPitch: -0.045 * settle + 0.038 * prepare + 0.078 * nod + 0.023 * Math.sin(frame * 0.086) * settle,
    headYaw: -0.31 * (1 - notice) + headTurn * (0.45 - 0.1 * greeting) * notice,
    headPitch: 0.035 + 0.017 * notice - 0.075 * prepare + 0.13 * nod - 0.06 * beat(frame, 166, 179, 182, 197),
    eyeGaze: [
      0.74 * progress(frame, 32, 38) - 0.12 * notice,
      -0.32 * notice - 0.42 * beat(frame, 159, 166, 174, 181),
    ] as const,
    browLift: 0.022 * beat(frame, 32, 42, 55, 76) + 0.025 * greeting - 0.014 * nod,
    acting: {
      torsoYaw,
      torsoRoll: 0.046 * velocity + 0.041 * prepare - 0.048 * greeting,
      headRoll: -0.03 * velocity + 0.07 * beat(frame, 164, 180, 188, 206),
      eyeOpen: eyelids(frame, 28, 93, 150),
    },
    leftArmOverride: greetingArm(frame, 110, swing),
    rightArmOverride: {
      shoulder: [0.9 * swing + 0.09 * greeting, 0, 0.135 + 0.06 * prepare],
      elbowPitch: -0.28 - 0.12 * prepare,
    } satisfies ArmJointConfig,
  };
}

// Eyes lead the head, then the shoulders catch up. The cup answers last.
export function loleActing(frame: number, recognition: number, toast: number) {
  const t = frame - recognition;
  const waiting = beat(t, -60, -46, -28, -12);
  const glance = beat(t, -15, -9, -4, 7);
  const turn = progress(t, -6, 12);
  const follow = progress(t, 2, 22);
  const surprise = beat(t, -3, 7, 12, 30);
  const nod = beat(frame, toast + 6, toast + 14, toast + 16, toast + 27);
  const reply = beat(frame, toast - 6, toast + 9, toast + 24, toast + 47);
  const lean = beat(t, 7, 22, 25, 45);
  return {
    headYaw: 0.55 * (1 - turn) - 0.38 * waiting - 0.51 * turn - 0.08 * surprise,
    headPitch: 0.08 + 0.32 * waiting - 0.14 * turn - 0.075 * surprise + 0.147 * nod,
    torsoPitch: 0.044 + 0.087 * waiting - 0.042 * follow + 0.1 * lean + 0.058 * nod,
    acting: {
      gripCup: true,
      torsoYaw: 0.14 - 0.36 * follow - 0.05 * reply,
      torsoRoll: 0.042 * waiting - 0.054 * lean + 0.045 * reply,
      headRoll: 0.075 * waiting - 0.13 * surprise + 0.063 * reply,
      eyeOpen: eyelids(t, -51, -21, toast - recognition + 10),
      eyeGaze: [
        0.34 - 0.75 * waiting - 1.13 * glance - 0.71 * turn,
        -0.61 * waiting + 0.23 * turn - 0.18 * nod,
      ] as const,
      browLift: [0.039 * surprise + 0.031 * reply, 0.018 * surprise - 0.006 * reply] as const,
    },
    leftArmOverride: coffeeToast(frame, toast),
    rightArmOverride: {
      shoulder: [-0.66 + 0.12 * waiting - 0.11 * lean, -0.11, 0.15],
      elbowPitch: -0.41 - 0.08 * reply,
    } satisfies ArmJointConfig,
  };
}
