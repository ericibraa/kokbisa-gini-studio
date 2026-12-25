import React from "react";
import { Audio } from "@remotion/media";
import { useThree } from "@react-three/fiber";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  Track,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import * as THREE from "three";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import {
  type ArmJointConfig,
  ClayHelmet3D,
} from "../../shared/three/ClayCharacterPrimitives";
import { IjalCharacter3D, type IjalExpression, type IjalPose } from "../../shared/three/IjalCharacter3D";
import {
  BuSintaCharacter3D,
  type BuSintaPose,
  LoleCharacter3D,
  type LoleExpression,
  type LolePose,
  PakHendraCharacter3D,
  type PakHendraExpression,
  type PakHendraPose,
} from "../../shared/three/OfficeCharacters3D";
import { StudioCanvas3D, ThreePointLighting3D } from "../../shared/three/StudioBase3D";
import { ParkingLotSet } from "../../shared/three/sets/ParkingLotSet3D";
import {
  BlooperOutroCard,
  CartoonDustCloudOverlay,
  PhoneTripodViewfinderOverlay,
} from "./BlooperOverlays";
import {
  getKeywordStartFrame,
  getS2BlooperSceneTiming,
  getSceneGlobalStartFrame,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_BLOOPER_EMPHASIS_PHRASES,
  S2_BLOOPER_EMPHASIS_WORDS,
  S2_BLOOPER_SFX_MANIFEST,
  S2_BLOOPER_SPEAKER_COLORS,
} from "./data";

const S1 = getS2BlooperSceneTiming("s1_setup_tripod");
const S2 = getS2BlooperSceneTiming("s2_kuda_kuda_sop");
const S3 = getS2BlooperSceneTiming("s3_awan_debu_tripod");
const S4 = getS2BlooperSceneTiming("s4_terciduk_bu_sinta");
const S5 = getS2BlooperSceneTiming("s5_outro_rec");

const S1_START = getSceneGlobalStartFrame("s1_setup_tripod");
const S2_START = getSceneGlobalStartFrame("s2_kuda_kuda_sop");
const S3_START = getSceneGlobalStartFrame("s3_awan_debu_tripod");
const S4_START = getSceneGlobalStartFrame("s4_terciduk_bu_sinta");
const S5_START = getSceneGlobalStartFrame("s5_outro_rec");

// Scene 1 cues
const REC_START_FRAME = 2;
const S1_LOLE_CALL_LOCAL = S1.speakerTurns[1]?.startFrame ?? Math.max(80, S1.durationInFrames - 45);

// Scene 2 cues (Ijal puts his helmet on -> offers 2nd helmet -> Pak Hendra puts on at "SOP!")
const S2_IJAL_TURN_LOCAL = S2.speakerTurns[1]?.startFrame ?? 71;
const S2_SOP_CUE_LOCAL = getKeywordStartFrame(S2, "sop", S2_IJAL_TURN_LOCAL + 95);
const S2_IJAL_HELM_START = Math.max(S2_IJAL_TURN_LOCAL + 42, 118);
const S2_IJAL_HELM_END = S2_IJAL_HELM_START + 28;
const S2_HENDRA_HELM_START = Math.max(S2_IJAL_HELM_END - 2, S2_SOP_CUE_LOCAL - 6);
const S2_HENDRA_HELM_END = Math.min(S2.durationInFrames - 6, S2_HENDRA_HELM_START + 30);
const S2_BGM_IN_GLOBAL = S2_START + S2_HENDRA_HELM_END - 8;

// Scene 3 cues (~0:19.0–0:19.5 tripod bump climax)
const S3_DUST_START_LOCAL = 12;
const S3_BUMP_LOCAL = Math.max(S3_DUST_START_LOCAL + 45, 118);
const S3_BUMP_GLOBAL = S3_START + S3_BUMP_LOCAL;

// Scene 4 cues (overlap & hard cut)
const S4_BU_TURN = S4.speakerTurns[0];
const S4_OVERLAP_START_LOCAL = S4.overlapAudioFiles?.overlapStartFrame ?? 90;
const S4_HENDRA_OFFSET = S4.overlapAudioFiles?.hendraOffsetFrames ?? 2;

// Scene 5 cues (fast panic sprint & hand lens cover right around ~0:27.5–0:27.8)
const S5_LENS_COVER_END_LOCAL = 17;
const REC_STOP_GLOBAL = S5_START + 15;
const BLACK_CUT_GLOBAL = S5_START + S5_LENS_COVER_END_LOCAL;

const BASE_TRIPOD_ROLL_RAD = 0.045; // ~2.6 deg makeshift tripod tilt
const KNOCKED_TRIPOD_ROLL_RAD = 0.314; // 18 deg sudden knocked tilt (16-20 deg spec)

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

const computeStandingHelmetPutOnTransform = (
  progress: number,
  startPos: [number, number, number],
  headY = 1.32,
): {
  readonly position: [number, number, number];
  readonly rotation: [number, number, number];
  readonly scale: number;
} => {
  const p = Math.max(0, Math.min(0.72, progress));
  const smooth = (t: number) => {
    const c = Math.max(0, Math.min(1, t));
    return c * c * (3 - 2 * c);
  };
  if (p <= 0.44) {
    const k = smooth(p / 0.44);
    return {
      position: [lerp(startPos[0], 0, k), lerp(startPos[1], headY + 0.42, k), lerp(startPos[2], 0.12, k)],
      rotation: [lerp(0.35, 0.14, k), lerp(0.15, 0, k), lerp(0.2, 0, k)],
      scale: lerp(0.62, 0.96, k),
    };
  }
  const k = smooth((p - 0.44) / 0.28);
  return {
    position: [0, lerp(headY + 0.42, headY, k), lerp(0.12, 0, k)],
    rotation: [lerp(0.14, 0, k), 0, 0],
    scale: lerp(0.96, 1.0, k),
  };
};

const BlooperCameraRig: React.FC = () => {
  const frame = useCurrentFrame();
  const camera = useThree((state) => state.camera);

  // Subtle REC start tap impulse at frame 2..10
  const tapDt = frame - REC_START_FRAME;
  const tapImpulse =
    tapDt >= 0 && tapDt <= 8
      ? interpolate(tapDt, [0, 2, 8], [0.4, 1.0, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Hard camera shake right when the cartoon dust cloud bumps the tripod in Scene 3
  const bumpDt = frame - S3_BUMP_GLOBAL;
  const bumpShake =
    bumpDt >= 0 && bumpDt <= 14
      ? interpolate(bumpDt, [0, 2, 14], [0.7, 1.0, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const tiltMix =
    frame < S3_BUMP_GLOBAL
      ? 0
      : interpolate(frame, [S3_BUMP_GLOBAL, S3_BUMP_GLOBAL + 6], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const basePos: [number, number, number] =
    frame < S2_START ? [-0.20, 1.38, 4.95] : [-0.04, 1.48, 6.45];
  const baseTgt: [number, number, number] =
    frame < S2_START ? [0.06, 0.92, 0.95] : [0.02, 0.86, 0.95];

  const shakeX =
    tapImpulse * Math.sin(frame * 2.5) * 0.01 +
    bumpShake * (Math.sin(frame * 3.9) * 0.14 + Math.cos(frame * 5.7) * 0.06);
  const shakeY =
    tapImpulse * Math.cos(frame * 3.1) * 0.008 +
    bumpShake * (Math.cos(frame * 4.4) * 0.12 + Math.sin(frame * 6.2) * 0.06);

  const camPos: [number, number, number] = [
    basePos[0] + shakeX,
    lerp(basePos[1], 1.36, tiltMix) + shakeY,
    lerp(basePos[2], 6.62, tiltMix),
  ];
  const camTgt: [number, number, number] = [
    lerp(baseTgt[0], 0.02, tiltMix) + shakeX * 0.4,
    lerp(baseTgt[1], 0.92, tiltMix) + shakeY * 0.4,
    baseTgt[2],
  ];

  const rollRad = lerp(BASE_TRIPOD_ROLL_RAD, KNOCKED_TRIPOD_ROLL_RAD, tiltMix);

  camera.position.set(camPos[0], camPos[1], camPos[2]);
  if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - 56) > 0.05) {
    camera.fov = 56;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(camTgt[0], camTgt[1], camTgt[2]);
  camera.rotateZ(rollRad);

  return null;
};

const BlooperWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const inS1 = frame < S2_START;
  const inS2 = frame >= S2_START && frame < S3_START;
  const inS3 = frame >= S3_START && frame < S4_START;
  const inS4 = frame >= S4_START && frame < S5_START;
  const inS5 = frame >= S5_START;

  const s1f = frame - S1_START;
  const s2f = frame - S2_START;
  const s3f = frame - S3_START;
  const s4f = frame - S4_START;
  const s5f = frame - S5_START;

  // Active lip-sync envelopes per scene
  const ijalMouth = inS1
    ? getSceneMouthOpen(S1, "Ijal", s1f)
    : inS2
      ? getSceneMouthOpen(S2, "Ijal", s2f)
      : inS3
        ? getSceneMouthOpen(S3, "Ijal", s3f)
        : inS4
          ? getSceneMouthOpen(S4, "Ijal", s4f)
          : 0;

  const loleMouth = inS1 ? getSceneMouthOpen(S1, "Lole", s1f) : 0;

  const hendraMouth = inS2
    ? getSceneMouthOpen(S2, "Pak Hendra", s2f)
    : inS3
      ? getSceneMouthOpen(S3, "Pak Hendra", s3f)
      : inS4
        ? getSceneMouthOpen(S4, "Pak Hendra", s4f)
        : 0;

  const buSintaMouth = inS4 ? getSceneMouthOpen(S4, "Bu Sinta", s4f) : 0;

  const ijalTalking =
    (inS1 && isSpeakerTurnActive(S1, "Ijal", s1f)) ||
    (inS2 && isSpeakerTurnActive(S2, "Ijal", s2f)) ||
    (inS3 && isSpeakerTurnActive(S3, "Ijal", s3f)) ||
    (inS4 && isSpeakerTurnActive(S4, "Ijal", s4f));

  const hendraTalking =
    (inS2 && isSpeakerTurnActive(S2, "Pak Hendra", s2f)) ||
    (inS3 && isSpeakerTurnActive(S3, "Pak Hendra", s3f)) ||
    (inS4 && isSpeakerTurnActive(S4, "Pak Hendra", s4f));

  const buSintaTalking = inS4 && isSpeakerTurnActive(S4, "Bu Sinta", s4f);

  // ---------------- IJAL CHOREOGRAPHY ----------------
  // Scene 1: tap lens close-up -> step back 3 quick steps -> adjust glasses -> look at Lole
  const s1BackT = interpolate(s1f, [14, 56], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s1AdjustMix = interpolate(s1f, [44, 54, 78, 90], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s1LookLole =
    s1f >= S1_LOLE_CALL_LOCAL - 6
      ? interpolate(s1f, [S1_LOLE_CALL_LOCAL - 6, S1_LOLE_CALL_LOCAL + 4], [0, -0.58], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Scene 2: silly silat stance + holding two HelmProp -> dons helmet 1 & offers helmet 2 at SOP
  const ijalHelmPutT = inS2
    ? interpolate(s2f, [S2_IJAL_HELM_START, S2_IJAL_HELM_END], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : frame >= S3_START
      ? 1
      : 0;
  const ijalWearingHelmet =
    (inS2 && ijalHelmPutT >= 0.72) || inS3 || inS4 || inS5;
  const ijalHelmShowStrap =
    (inS2 && ijalHelmPutT >= 0.85) || inS3 || inS4 || inS5;
  const ijalFlyingHelmet =
    inS2 && s2f >= S2_IJAL_HELM_START && ijalHelmPutT < 0.72
      ? computeStandingHelmetPutOnTransform(ijalHelmPutT, [-0.26, 0.96, 0.24], 1.32)
      : null;

  // Scene 3: lunge to center -> wacky spin/flail covered inside dust cloud
  const s3LungeT = inS3
    ? interpolate(s3f, [0, 14], [0, 1], {
        easing: Easing.in(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Scene 5: rapid panic lunge toward camera lens (~0:27.3–0:27.8)
  const s5SprintT = inS5
    ? interpolate(s5f, [1, 15], [0, 1], {
        easing: Easing.in(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  let ijalPos: [number, number, number] = [-0.14, 0, 0.25];
  let ijalRotY = -0.05;
  let ijalPose: IjalPose = "idle";
  let ijalExpr: IjalExpression = "curious";
  let ijalSitProgress: number | undefined;
  let ijalWalkPhase: number | undefined;
  let ijalWalkVel: number | undefined;
  let ijalRightArm: ArmJointConfig | undefined;
  let ijalLeftArm: ArmJointConfig | undefined;
  let ijalLeftProp: React.ReactNode;
  let ijalRightProp: React.ReactNode;
  let ijalHelmetRot: [number, number, number] = [0, 0, 0];
  let ijalHelmetOffset: [number, number, number] = [0, 0, 0];
  let ijalHeadYaw = 0;

  if (inS1) {
    ijalPos = [lerp(-0.12, -0.06, s1BackT), 0, lerp(2.85, 1.18, s1BackT)];
    ijalRotY = -0.06;
    ijalHeadYaw = s1LookLole;
    ijalExpr = s1f < 16 ? "curious" : "proud";
    if (s1f <= 12) {
      ijalPose = "standing_tap_camera";
    } else if (s1f <= 56) {
      ijalPose = "walking";
      const backStep = -s1BackT * Math.PI * 3;
      ijalWalkPhase = Math.sin(backStep);
      ijalWalkVel = Math.cos(backStep);
    } else {
      ijalPose = "idle";
    }
    if (s1AdjustMix > 0.05) {
      ijalRightArm = {
        shoulder: [lerp(0, -1.42, s1AdjustMix), lerp(0, 0.22, s1AdjustMix), lerp(0.12, 0.3, s1AdjustMix)],
        elbowPitch: lerp(-0.2, -1.36, s1AdjustMix),
      };
    }
  } else if (inS2) {
    ijalPos = [-0.48, 0.04, 1.16];
    ijalRotY = 1.04;
    ijalSitProgress = 0.18; // Silat horse stance knee bend
    ijalExpr = "proud";
    const silatBob = Math.sin(s2f * 0.24) * 0.08;
    // Left arm holds Helmet #1 before donning; right arm extends Helmet #2 toward Pak Hendra until SOP
    if (s2f < S2_IJAL_HELM_START) {
      ijalLeftArm = { shoulder: [-0.88, 0.18, -0.18], elbowPitch: -0.68 };
      ijalLeftProp = (
        <ClayHelmet3D
          position={[0.0, -0.22, 0.06]}
          rotation={[0.35, 0.15, 0.2]}
          scale={0.56}
          shellColor="#1e293b"
          stripeColor="#fbbf24"
          visorOpen
          showStrap={false}
        />
      );
    } else if (s2f > S2_IJAL_HELM_END) {
      ijalLeftArm = { shoulder: [-1.18 + silatBob, 0.24, -0.26], elbowPitch: -0.82 };
    }

    if (s2f < S2_HENDRA_HELM_START) {
      ijalRightArm = { shoulder: [-0.94, -0.1, 0.16], elbowPitch: -0.22 };
      ijalRightProp = (
        <ClayHelmet3D
          position={[0.02, -0.22, 0.08]}
          rotation={[0.25, -0.35, 0.08]}
          scale={0.56}
          shellColor="#334155"
          stripeColor="#38bdf8"
          visorOpen
          showStrap={false}
        />
      );
    } else if (s2f > S2_IJAL_HELM_END) {
      // Silly kungfu/silat guard pose after helmets are on
      ijalRightArm = { shoulder: [-1.24 - silatBob, -0.22, 0.28], elbowPitch: -0.52 };
    }
  } else if (inS3) {
    ijalPos = [lerp(-0.48, -0.08, s3LungeT), 0.04, 1.12];
    ijalRotY = s3f < S3_DUST_START_LOCAL ? 1.1 : 1.1 + s3f * 0.42;
    ijalPose = "walking";
    ijalExpr = "shocked";
    ijalWalkPhase = Math.sin(s3f * 0.65);
    ijalWalkVel = Math.cos(s3f * 0.65);
    ijalRightArm = { shoulder: [-1.35 + Math.sin(s3f * 0.8) * 0.5, 0.2, 0.3], elbowPitch: -0.7 };
    ijalLeftArm = { shoulder: [-1.2 + Math.cos(s3f * 0.8) * 0.5, -0.2, -0.3], elbowPitch: -0.7 };
  } else if (inS4) {
    // Frozen awkward two-handed handshake & crooked post-scuffle helmet (~14 deg) while nervously glancing at Bu Sinta
    ijalPos = [-0.46, 0, 1.14];
    ijalRotY = 0.42;
    ijalExpr = "proud";
    ijalHeadYaw = 0.22;
    ijalHelmetRot = [0.1, 0.14, -0.25];
    ijalHelmetOffset = [-0.025, 0.012, 0];
    ijalRightArm = { shoulder: [-0.88, -0.32, 0.14], elbowPitch: -0.96 };
    ijalLeftArm = { shoulder: [-0.72, -0.48, -0.22], elbowPitch: -1.12 };
  } else {
    // Scene 5 fast panic lunge with outstretched hand slapping the lens
    ijalPos = [lerp(-0.46, -0.05, s5SprintT), 0, lerp(1.14, 5.65, s5SprintT)];
    ijalRotY = lerp(0.42, -0.02, Math.min(1, s5SprintT * 2.8));
    ijalExpr = "shocked";
    ijalPose = s5f >= 6 ? "standing_tap_camera" : "walking";
    ijalWalkPhase = Math.sin(s5SprintT * Math.PI * 3.5);
    ijalWalkVel = Math.cos(s5SprintT * Math.PI * 3.5);
    ijalRightArm = { shoulder: [-1.62, 0.08, -0.08], elbowPitch: -0.18 };
    ijalLeftArm = { shoulder: [-1.36, -0.18, 0.18], elbowPitch: -0.52 };
    ijalHelmetRot = [0.1, 0.14, -0.25];
  }

  // ---------------- PAK HENDRA CHOREOGRAPHY ----------------
  const hendraEnterT = inS2
    ? interpolate(s2f, [0, 26], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const hendraHelmPutT = inS2
    ? interpolate(s2f, [S2_HENDRA_HELM_START, S2_HENDRA_HELM_END], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : frame >= S3_START
      ? 1
      : 0;
  const hendraVisible = frame >= S2_START;
  const hendraWearingHelmet =
    (inS2 && hendraHelmPutT >= 0.7) || inS3 || inS4 || inS5;
  const hendraHelmShowStrap =
    (inS2 && hendraHelmPutT >= 0.85) || inS3 || inS4 || inS5;
  const hendraFlyingHelmet =
    inS2 && s2f >= S2_HENDRA_HELM_START && hendraHelmPutT < 0.7
      ? computeStandingHelmetPutOnTransform(hendraHelmPutT, [-0.14, 1.02, 0.34], 1.33)
      : null;

  let hendraPos: [number, number, number] = [0.42, 0, 1.12];
  let hendraRotY = -1.04;
  let hendraPose: PakHendraPose = "idle";
  let hendraExpr: PakHendraExpression = "neutral";
  let hendraWalkPhase = 0;
  let hendraWalkVel = 0;
  let hendraHoldingPhone = false;
  let hendraRightArm: ArmJointConfig | undefined;
  let hendraLeftArm: ArmJointConfig | undefined;
  let hendraHelmetRot: [number, number, number] = [0, 0, 0];
  let hendraHelmetOffset: [number, number, number] = [0, 0, 0];
  let hendraHeadYaw = 0;

  if (inS2) {
    const walkingIn = s2f < 26;
    hendraPos = [
      lerp(-1.45, 0.42, hendraEnterT),
      0,
      hendraEnterT < 0.65
        ? lerp(0.54, 0.56, hendraEnterT / 0.65)
        : lerp(0.56, 1.12, (hendraEnterT - 0.65) / 0.35),
    ];
    hendraRotY = walkingIn ? 0.92 : -1.04;
    hendraPose = walkingIn ? "walking" : "idle";
    hendraWalkPhase = walkingIn ? Math.sin(hendraEnterT * Math.PI * 3.5) : 0;
    hendraWalkVel = walkingIn ? Math.cos(hendraEnterT * Math.PI * 3.5) : 0;
    hendraHoldingPhone = s2f < S2_HENDRA_HELM_START;
    hendraExpr = s2f >= S2_HENDRA_HELM_START ? "shocked" : "neutral";
    if (s2f > S2_HENDRA_HELM_END) {
      // Clumsy defensive martial-arts stance once helmet is buckled
      hendraRightArm = { shoulder: [-1.05, 0.14, 0.24], elbowPitch: -0.78 };
      hendraLeftArm = { shoulder: [-0.95, -0.14, -0.24], elbowPitch: -0.68 };
    }
  } else if (inS3) {
    hendraPos = [lerp(0.42, 0.08, s3LungeT), 0, 1.12];
    hendraRotY = s3f < S3_DUST_START_LOCAL ? -1.05 : -1.05 - s3f * 0.42;
    hendraPose = "walking";
    hendraExpr = "shocked";
    hendraWalkPhase = Math.sin(s3f * 0.65 + Math.PI);
    hendraWalkVel = Math.cos(s3f * 0.65 + Math.PI);
    hendraRightArm = { shoulder: [-1.35 + Math.cos(s3f * 0.8) * 0.5, 0.2, 0.3], elbowPitch: -0.7 };
    hendraLeftArm = { shoulder: [-1.2 + Math.sin(s3f * 0.8) * 0.5, -0.2, -0.3], elbowPitch: -0.7 };
  } else if (inS4 || inS5) {
    hendraPos = [0.26, 0, 1.14];
    hendraRotY = -0.44;
    hendraExpr = inS5 ? "shocked" : "warm_smile";
    hendraHeadYaw = 0.28;
    hendraHelmetRot = [-0.08, -0.16, 0.25];
    hendraHelmetOffset = [0.025, 0.012, 0];
    hendraRightArm = { shoulder: [-0.74, 0.42, 0.24], elbowPitch: -1.08 };
    hendraLeftArm = { shoulder: [-0.88, 0.32, -0.14], elbowPitch: -0.96 };
  }

  // ---------------- LOLE CHOREOGRAPHY ----------------
  const loleVisible = frame >= S2_START;
  const loleEnterT = inS2
    ? interpolate(s2f, [4, 34], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const loleStepBackT = inS2
    ? interpolate(s2f, [74, 110], [0, 1], {
        easing: Easing.inOut(Easing.sin),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  let lolePos: [number, number, number] = [-1.24, 0, 1.08];
  let loleRotY = 0.38;
  let lolePose: LolePose = "holding_coffee";
  let loleExpr: LoleExpression = "flat";
  let loleWalkPhase = 0;
  let loleWalkVel = 0;
  let loleRightArm: ArmJointConfig | undefined;
  let loleLeftArm: ArmJointConfig | undefined;
  let loleHoldingCup = true;

  if (inS2) {
    const walkingIn = s2f >= 4 && s2f < 34;
    const steppingBack = s2f >= 74 && s2f < 110;
    lolePos = [
      walkingIn ? lerp(-1.75, -1.16, loleEnterT) : lerp(-1.16, -1.26, loleStepBackT),
      0,
      walkingIn ? lerp(0.84, 1.16, loleEnterT) : lerp(1.16, 0.98, loleStepBackT),
    ];
    lolePose = walkingIn || steppingBack ? "walking" : "holding_coffee";
    loleWalkPhase = walkingIn
      ? Math.sin(loleEnterT * Math.PI * 3.5)
      : steppingBack
        ? -Math.sin(loleStepBackT * Math.PI * 2)
        : 0;
    loleWalkVel = walkingIn
      ? Math.cos(loleEnterT * Math.PI * 3.5)
      : steppingBack
        ? Math.cos(loleStepBackT * Math.PI * 2)
        : 0;
    loleExpr = s2f > S2_HENDRA_HELM_START ? "relaxed" : "flat";
  } else if (inS3) {
    // Watching cleanly from far-left open spot holding cheeks in jaw-dropped cartoon shock!
    lolePos = [-1.24, 0, 1.16];
    loleRotY = 0.34;
    loleExpr = "shocked";
    loleHoldingCup = false;
    loleRightArm = { shoulder: [-1.52, -0.24, 0.32], elbowPitch: -1.55, elbowRoll: 0.24 };
    loleLeftArm = { shoulder: [-1.52, 0.24, -0.32], elbowPitch: -1.55, elbowRoll: -0.24 };
  } else if (inS4 || inS5) {
    lolePos = [-1.26, 0, 0.88];
    loleRotY = 0.32;
    loleExpr = "serious";
    lolePose = "holding_coffee";
  }

  // ---------------- BU SINTA CHOREOGRAPHY ----------------
  const buSintaVisible = inS4 || inS5;
  const buSintaEnterT = inS4
    ? interpolate(s4f, [0, 14], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const buSintaPos: [number, number, number] = [lerp(1.38, 1.04, buSintaEnterT), 0, 1.16];
  const buSintaPose: BuSintaPose = buSintaTalking ? "standing_talking" : "standing_arms_hips";

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [-0.20, 1.38, 4.95], fov: 56 }}
    >
      <BlooperCameraRig />

      <ThreePointLighting3D
        mood="sunset_orange"
        keyPosition={[3.8, 5.4, 3.8]}
        rimPosition={[-2.6, 4.0, -3.0]}
      />
      <directionalLight position={[2.8, 3.6, 2.6]} intensity={0.48} color="#fdba74" />

      <ParkingLotSet
        ijalHelmetOnMotor={inS1}
        loleHelmetOnMotor={inS1}
        ijalMotorHeadlightOn={false}
        loleMotorHeadlightOn={false}
        restingHelmetPlacement="seat"
      />

      {/* Ijal */}
      <group position={ijalPos} rotation={[0, ijalRotY, 0]}>
        {ijalFlyingHelmet && (
          <ClayHelmet3D
            position={ijalFlyingHelmet.position}
            rotation={ijalFlyingHelmet.rotation}
            scale={ijalFlyingHelmet.scale}
            shellColor="#1e293b"
            stripeColor="#fbbf24"
            visorOpen
            showStrap={false}
          />
        )}
        <IjalCharacter3D
          expression={ijalExpr}
          pose={ijalPose}
          sitProgress={ijalSitProgress}
          walkPhaseOverride={ijalWalkPhase}
          walkVelocityOverride={ijalWalkVel}
          isTalking={ijalTalking}
          mouthPreset={inS4 ? "smile" : inS3 || inS5 ? "shock_o" : ijalTalking ? "open_talk" : "neutral"}
          mouthOpen={ijalMouth}
          headYaw={ijalHeadYaw}
          showLanyard
          wearingHelmet={ijalWearingHelmet}
          helmetVisorOpen
          helmetPutOnProgress={
            inS2 && s2f >= S2_IJAL_HELM_START && s2f <= S2_IJAL_HELM_END ? ijalHelmPutT : undefined
          }
          helmetShowStrap={ijalHelmShowStrap}
          helmetRotation={ijalHelmetRot}
          helmetPositionOffset={ijalHelmetOffset}
          leftArmOverride={ijalLeftArm}
          rightArmOverride={ijalRightArm}
          leftHandProp={ijalLeftProp}
          rightHandProp={ijalRightProp}
          season2Quality
        />
      </group>

      {/* Pak Hendra */}
      {hendraVisible && (
        <group position={hendraPos} rotation={[0, hendraRotY, 0]}>
          {hendraFlyingHelmet && (
            <ClayHelmet3D
              position={hendraFlyingHelmet.position}
              rotation={hendraFlyingHelmet.rotation}
              scale={hendraFlyingHelmet.scale}
              shellColor="#334155"
              stripeColor="#38bdf8"
              visorOpen
              showStrap={false}
            />
          )}
          <PakHendraCharacter3D
            expression={hendraExpr}
            pose={hendraPose}
            walkPhaseOverride={hendraWalkPhase}
            walkVelocityOverride={hendraWalkVel}
            isTalking={hendraTalking}
            mouthPreset={inS4 ? "smile" : inS3 || inS5 ? "shock_o" : hendraTalking ? "open_talk" : "neutral"}
            mouthOpen={hendraMouth}
            headYaw={hendraHeadYaw}
            holdingPhone={hendraHoldingPhone}
            wearingHelmet={hendraWearingHelmet}
            helmetVisorOpen
            helmetPutOnProgress={
              inS2 && s2f >= S2_HENDRA_HELM_START && s2f <= S2_HENDRA_HELM_END
                ? hendraHelmPutT
                : undefined
            }
            helmetShowStrap={hendraHelmShowStrap}
            helmetRotation={hendraHelmetRot}
            helmetPositionOffset={hendraHelmetOffset}
            helmetShellColor="#334155"
            helmetStripeColor="#38bdf8"
            leftArmOverride={hendraLeftArm}
            rightArmOverride={hendraRightArm}
          />
        </group>
      )}

      {/* Lole */}
      {loleVisible && (
        <LoleCharacter3D
          position={lolePos}
          rotation={[0, loleRotY, 0]}
          expression={loleExpr}
          pose={lolePose}
          walkPhaseOverride={loleWalkPhase}
          walkVelocityOverride={loleWalkVel}
          holdingCup={loleHoldingCup}
          isTalking={false}
          mouthPreset={inS3 ? "shock_o" : undefined}
          mouthOpen={inS3 ? 0.65 : loleMouth}
          leftArmOverride={loleLeftArm}
          rightArmOverride={loleRightArm}
        />
      )}

      {/* Bu Sinta (HRD) */}
      {buSintaVisible && (
        <BuSintaCharacter3D
          position={buSintaPos}
          rotation={[0, -0.78, 0]}
          standing
          pose={buSintaPose}
          expression="serious"
          isTalking={buSintaTalking}
          mouthOpen={buSintaMouth}
          headYaw={-0.18}
          walkPhaseOverride={s4f < 14 ? Math.sin(buSintaEnterT * Math.PI * 2) : 0}
        />
      )}
    </StudioCanvas3D>
  );
};

export const S2BlooperTim39ParkiranVideo: React.FC = () => {
  const frame = useCurrentFrame();

  const lensCoverProgress =
    frame >= S5_START + 9 && frame < BLACK_CUT_GLOBAL
      ? interpolate(frame, [S5_START + 9, BLACK_CUT_GLOBAL], [0, 1], {
          easing: Easing.in(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070c", overflow: "hidden" }}>
      {frame < BLACK_CUT_GLOBAL && <BlooperWorld3D />}

      {/* Fast comic hand-wipe / silhouette lunging across camera lens before black outro cut */}
      {lensCoverProgress > 0 && frame < BLACK_CUT_GLOBAL && (
        <AbsoluteFill style={{ zIndex: 38, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "#05070c",
              opacity: interpolate(lensCoverProgress, [0.35, 1], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "52%",
              width: 1120,
              height: 1280,
              marginLeft: -560,
              marginTop: -640,
              borderRadius: "42% 42% 18% 18%",
              background: "radial-gradient(circle at 50% 42%, #1e1b18 0%, #090d16 74%, #020307 100%)",
              transform: `translate(${lerp(240, 0, lensCoverProgress)}px, ${lerp(760, -40, lensCoverProgress)}px) scale(${lerp(0.32, 1.45, lensCoverProgress)}) rotate(${lerp(18, -4, lensCoverProgress)}deg)`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* 2D Cartoon Slapstick Dust Cloud Overlay in Scene 3 (pops out instantly at Scene 4) */}
      <CartoonDustCloudOverlay
        startFrame={S3_START + S3_DUST_START_LOCAL}
        endFrame={S4_START}
        bumpFrame={S3_BUMP_GLOBAL}
      />

      {/* Persistent Smartphone Viewfinder HUD + NON-CANON tag (IG Story Safe Zone) */}
      <PhoneTripodViewfinderOverlay
        recStartFrame={REC_START_FRAME}
        recStopFrame={REC_STOP_GLOBAL}
        blackCutFrame={BLACK_CUT_GLOBAL}
      />

      {/* Scene 5 Solid Black Outro Card */}
      {frame >= BLACK_CUT_GLOBAL && (
        <Sequence from={BLACK_CUT_GLOBAL} durationInFrames={Math.max(1, S5.durationInFrames - S5_LENS_COVER_END_LOCAL)}>
          <BlooperOutroCard />
        </Sequence>
      )}

      {/* ---------------- AUDIO & VOICEOVER TRACKS ---------------- */}
      <Track name="SFX Outdoor Evening Breeze">
        <Sequence durationInFrames={BLACK_CUT_GLOBAL}>
          <Audio
            loop
            src={staticFile(S2_BLOOPER_SFX_MANIFEST.reused.outdoorAmbience)}
            volume={0.18}
          />
        </Sequence>
      </Track>

      {/* Scene 1: REC beep start + quick backward footsteps + Scene 1 VO */}
      <Audio
        name="SFX REC Start Beep"
        from={REC_START_FRAME}
        src={staticFile(S2_BLOOPER_SFX_MANIFEST.reused.beepStart)}
        volume={0.78}
      />
      <Sequence from={S1_START + 14} durationInFrames={44}>
        <Audio
          name="SFX Quick Backstep Footsteps"
          src={staticFile(S2_BLOOPER_SFX_MANIFEST.reused.footsteps)}
          playbackRate={1.4}
          volume={0.55}
        />
      </Sequence>
      <Sequence from={S1_START} durationInFrames={S1.durationInFrames}>
        <Audio from={S1.voDelayFrames} src={staticFile(S1.audioFile)} volume={1.0} />
      </Sequence>

      {/* Scene 2: Entry footsteps + 2x helmet buckle + Comedy Action BGM intro + Scene 2 VO */}
      <Sequence from={S2_START} durationInFrames={36}>
        <Audio
          name="SFX Entry Footsteps"
          src={staticFile(S2_BLOOPER_SFX_MANIFEST.reused.footsteps)}
          playbackRate={1.25}
          volume={0.48}
        />
      </Sequence>
      <Sequence from={S2_START + S2_IJAL_HELM_START + 18} durationInFrames={24}>
        <Audio
          name="SFX Helmet Buckle Ijal"
          src={staticFile(S2_BLOOPER_SFX_MANIFEST.reused.helmetBuckle)}
          volume={0.68}
        />
      </Sequence>
      <Sequence from={S2_START + S2_HENDRA_HELM_START + 20} durationInFrames={24}>
        <Audio
          name="SFX Helmet Buckle Pak Hendra"
          src={staticFile(S2_BLOOPER_SFX_MANIFEST.reused.helmetBuckle)}
          volume={0.72}
        />
      </Sequence>
      <Sequence from={S2_START} durationInFrames={S2.durationInFrames}>
        <Audio from={S2.voDelayFrames} src={staticFile(S2.audioFile)} volume={1.0} />
      </Sequence>

      {/* Dramatic Comedy Action BGM: enters at Scene 2 helmet buckle & HARD CUTS dead at Scene 4 */}
      <Track name="BGM Comedy Action">
        <Sequence from={S2_BGM_IN_GLOBAL} durationInFrames={Math.max(1, S4_START - S2_BGM_IN_GLOBAL)}>
          <Audio
            loop
            src={staticFile(S2_BLOOPER_SFX_MANIFEST.synthesized.bgmComedyAction)}
            volume={(f) =>
              interpolate(f, [0, 12], [0, 0.28], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Scene 3: Slapstick cartoon bonk/pan chain + Tripod impact thud + Scene 3 VO */}
      {[14, 34, 56, 78, 99, 114].map((off, idx) => (
        <Sequence key={`bonk-${idx}`} from={S3_START + off} durationInFrames={18}>
          <Audio
            src={staticFile(
              idx % 2 === 0
                ? S2_BLOOPER_SFX_MANIFEST.synthesized.bonk
                : S2_BLOOPER_SFX_MANIFEST.synthesized.panClank,
            )}
            volume={idx % 2 === 0 ? 0.8 : 0.64}
          />
        </Sequence>
      ))}
      <Sequence from={S3_BUMP_GLOBAL} durationInFrames={26}>
        <Audio
          name="SFX Tripod Bump Thud"
          src={staticFile(S2_BLOOPER_SFX_MANIFEST.synthesized.tripodThud)}
          volume={1.0}
        />
      </Sequence>
      <Sequence from={S3_BUMP_GLOBAL} durationInFrames={22}>
        <Audio
          name="SFX Tripod Bump Impact Layer"
          src={staticFile(S2_BLOOPER_SFX_MANIFEST.reused.tableSlamLayer)}
          volume={0.82}
        />
      </Sequence>
      <Sequence from={S3_BUMP_GLOBAL + 3} durationInFrames={18}>
        <Audio
          name="SFX Tripod Metallic Rattle"
          src={staticFile(S2_BLOOPER_SFX_MANIFEST.synthesized.panClank)}
          playbackRate={0.82}
          volume={0.58}
        />
      </Sequence>
      <Sequence from={S3_START} durationInFrames={S3.durationInFrames}>
        <Audio from={S3.voDelayFrames} src={staticFile(S3.audioFile)} volume={1.0} />
      </Sequence>

      {/* Scene 4: Record scratch + Cricket freeze + Bu Sinta + DUAL OVERLAP Ijal & Pak Hendra */}
      <Sequence from={S4_START} durationInFrames={20}>
        <Audio
          name="SFX Record Scratch"
          src={staticFile(S2_BLOOPER_SFX_MANIFEST.synthesized.recordScratch)}
          volume={0.78}
        />
      </Sequence>
      <Sequence from={S4_START + 4} durationInFrames={26}>
        <Audio
          name="SFX Cricket Freeze"
          src={staticFile(S2_BLOOPER_SFX_MANIFEST.synthesized.cricket)}
          volume={0.44}
        />
      </Sequence>
      <Sequence from={S4_START} durationInFrames={S4.durationInFrames}>
        <Audio
          name="VO Bu Sinta"
          from={S4_BU_TURN?.startFrame ?? S4.voDelayFrames}
          src={staticFile(S4.audioFile)}
          volume={1.0}
        />
        {S4.overlapAudioFiles && (
          <>
            <Audio
              name="VO Overlap Ijal"
              from={S4_OVERLAP_START_LOCAL}
              src={staticFile(S4.overlapAudioFiles.ijal)}
              volume={0.96}
            />
            <Audio
              name="VO Overlap Pak Hendra (+0.05s offset)"
              from={S4_OVERLAP_START_LOCAL + S4_HENDRA_OFFSET}
              src={staticFile(S4.overlapAudioFiles.hendra)}
              volume={0.96}
            />
          </>
        )}
      </Sequence>

      {/* Scene 5: Panic footsteps + REC stop beep */}
      <Sequence from={S5_START + 2} durationInFrames={18}>
        <Audio
          name="SFX Panic Sprint Footsteps"
          src={staticFile(S2_BLOOPER_SFX_MANIFEST.reused.footsteps)}
          playbackRate={1.55}
          volume={0.62}
        />
      </Sequence>
      <Audio
        name="SFX REC Stop Beep"
        from={REC_STOP_GLOBAL}
        src={staticFile(S2_BLOOPER_SFX_MANIFEST.reused.beepStop)}
        volume={0.82}
      />

      {/* ---------------- IG STORY SAFE-ZONE SUBTITLES ---------------- */}
      {[S1, S2, S3, S4].map((sc) => {
        const startF = getSceneGlobalStartFrame(sc.id);
        return (
          <Sequence key={sc.id} from={startF} durationInFrames={sc.durationInFrames}>
            <FloatingCaptions
              captions={sc.captions}
              from={sc.voDelayFrames}
              showSpeakerLabel
              speakerColors={S2_BLOOPER_SPEAKER_COLORS}
              emphasisWords={S2_BLOOPER_EMPHASIS_WORDS}
              emphasisPhrases={S2_BLOOPER_EMPHASIS_PHRASES}
              style={{
                top: "auto",
                bottom: 398,
                left: 64,
                right: 64,
              }}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
