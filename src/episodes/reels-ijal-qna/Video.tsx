import React from "react";
import { Audio } from "@remotion/media";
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
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import {
  IjalCharacter3D,
  type IjalExpression,
  type IjalPose,
  type QnaGestureKind,
} from "../../shared/three/IjalCharacter3D";
import {
  LoleCharacter3D,
  type LoleExpression,
  type LoleGesture,
  type LolePose,
} from "../../shared/three/OfficeCharacters3D";
import { StudioCanvas3D, ThreePointLighting3D } from "../../shared/three/StudioBase3D";
import { OfficeExteriorStreetSet } from "../../shared/three/sets/OfficeExteriorStreetSet3D";
import {
  getEvaluasiCueFrame,
  getReelsQnaMouthOpen,
  getTransferanCueFrame,
  isReelsQnaTalking,
  QNA_TURNS,
  REELS_QNA_EMPHASIS_PHRASES,
  REELS_QNA_EMPHASIS_WORDS,
  REELS_QNA_SCENE,
  REELS_QNA_STICKER_BEATS,
  REELS_QNA_TOTAL_FRAMES,
  REELS_QNA_USE_PNG_STICKERS,
} from "./data";
import {
  QnaClosingCtaBanner,
  QnaPunchlineBadge,
  QnaStickerOverlay,
  TripodViewfinderOverlay,
} from "./QnaOverlays";
import { TripodVlogCamera } from "./TripodVlogCamera";

const REC_START_TAP = 20;
const SETUP_WALK_START = 40;
const SETUP_SIT_START = 96;
const SETUP_SIT_END = 120;
const TALK_START = REELS_QNA_SCENE.voDelayFrames; // 135

// Dynamic choreography cues driven from QNA_TURNS (auto-syncs when 15:00 WIB VO arrives)
const LOLE_TURN_START = QNA_TURNS.loleEnter.startFrame;
const LOLE_TURN_END = QNA_TURNS.loleEnter.endFrame;
const Q3_START = QNA_TURNS.q3Gaji.startFrame;

const DOOR_OPEN_START = Math.max(QNA_TURNS.q2Toyor.startFrame + 24, LOLE_TURN_START - 62);
const LOLE_EXIT_END = LOLE_TURN_START + 6;
const TRIPOD_REFRAME_TAP = Math.round(LOLE_TURN_START + (LOLE_TURN_END - LOLE_TURN_START) * 0.52);
const PULLBACK_START = TRIPOD_REFRAME_TAP;
const PULLBACK_END = PULLBACK_START + 40;
const IJAL_SCOOT_START = LOLE_TURN_START - 2;
const IJAL_SCOOT_END = LOLE_TURN_START + 30;
const LOLE_STEP_BACK_START = PULLBACK_START + 16;
const LOLE_SIT_START = LOLE_TURN_END - 2;
const LOLE_SIT_END = Math.min(Q3_START - 6, LOLE_SIT_START + 28);
const DOOR_CLOSE_END = DOOR_OPEN_START + 96;

const VO_END = QNA_TURNS.closing.endFrame;
const CLOSE_WAVE_END = VO_END + 18;
const CLOSE_STAND_END = CLOSE_WAVE_END + 16;
const CLOSE_WALK_END = CLOSE_STAND_END + 36;
const REC_STOP_TAP = Math.min(REELS_QNA_TOTAL_FRAMES - 14, CLOSE_WALK_END + 10);
const BLACK_CUT_FRAME = REC_STOP_TAP + 4;

const EVALUASI_FRAME = getEvaluasiCueFrame();
const TRANSFERAN_FRAME = getTransferanCueFrame();

const SOLO_CAMPOS: [number, number, number] = [0.83, 1.38, 3.92];
const SOLO_TARGET: [number, number, number] = [1.26, 1.64, 1.4];
const SOLO_FOV = 49;

const WIDE_CAMPOS: [number, number, number] = [0.96, 1.48, 5.18];
const WIDE_TARGET: [number, number, number] = [1.41, 1.56, 1.42];
const WIDE_FOV = 52;

const lerpTuple3 = (
  a: readonly [number, number, number],
  b: readonly [number, number, number],
  t: number,
): [number, number, number] => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

function computePunchInState(frame: number): {
  readonly zoom: number;
  readonly target: [number, number, number];
} {
  if (frame >= TRANSFERAN_FRAME - 10 && frame <= QNA_TURNS.q1Pujian.endFrame) {
    return { zoom: 1.15, target: [1.26, 1.54, 1.4] };
  }
  if (frame >= QNA_TURNS.q2Toyor.endFrame - 70 && frame < DOOR_OPEN_START) {
    return { zoom: 1.12, target: [1.26, 1.54, 1.4] };
  }
  if (frame >= EVALUASI_FRAME - 14 && frame <= QNA_TURNS.q3Gaji.endFrame) {
    return { zoom: 1.11, target: [1.56, 1.54, 1.42] };
  }
  if (frame >= QNA_TURNS.q5Resign.endFrame - 100 && frame <= QNA_TURNS.q5Resign.endFrame) {
    return { zoom: 1.09, target: [1.42, 1.54, 1.42] };
  }
  return { zoom: 1.0, target: WIDE_TARGET };
}

function computeIjalActingState(frame: number): {
  readonly gesture: QnaGestureKind;
  readonly expression: IjalExpression;
  readonly eyeGaze: readonly [number, number];
  readonly headPitch: number;
  readonly headYaw: number;
  readonly readingPhone: boolean;
} {
  if (frame >= TALK_START && frame < QNA_TURNS.hook.endFrame) {
    const isGreeting = frame < TALK_START + 55;
    return {
      gesture: isGreeting ? "wave" : "explain",
      expression: "proud",
      eyeGaze: [0, 0],
      headPitch: -0.04,
      headYaw: 0.04,
      readingPhone: false,
    };
  }

  // React cheerfully to Lole's surprise entrance & camera adjustment
  if (frame >= LOLE_TURN_START && frame < Q3_START) {
    const noticeT = interpolate(
      frame,
      [LOLE_TURN_START, LOLE_TURN_START + 12, IJAL_SCOOT_END, Q3_START - 4],
      [0, 1, 0.8, 0.45],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    return {
      gesture: frame >= IJAL_SCOOT_START && frame <= IJAL_SCOOT_END ? "explain" : "nod_chuckle",
      expression: "proud",
      eyeGaze: [-0.48 * noticeT, 0],
      headPitch: -0.04,
      headYaw: -0.34 * noticeT,
      readingPhone: false,
    };
  }

  // Listen & smile back toward Lole during Lole's Q3 / Q4 punchlines
  if (
    (frame >= QNA_TURNS.loleQ3Punch.startFrame && frame <= QNA_TURNS.loleQ3Punch.endFrame) ||
    (frame >= QNA_TURNS.loleQ4Tea.startFrame && frame <= QNA_TURNS.loleQ4Tea.endFrame)
  ) {
    return {
      gesture: "nod_chuckle",
      expression: frame >= QNA_TURNS.loleQ4Tea.startFrame ? "aha" : "curious",
      eyeGaze: [-0.48, 0],
      headPitch: -0.02,
      headYaw: -0.26,
      readingPhone: false,
    };
  }

  if (frame >= QNA_TURNS.closing.startFrame && frame <= CLOSE_WAVE_END) {
    const isFinalWave = frame >= VO_END - 24;
    return {
      gesture: isFinalWave ? "wave" : "explain",
      expression: "proud",
      eyeGaze: [0, 0],
      headPitch: -0.04,
      headYaw: -0.05,
      readingPhone: false,
    };
  }

  // Physical phone-check & scroll window right before/entering each Q&A question turn
  const questionEnterTurns = [
    QNA_TURNS.q1Pujian.startFrame,
    QNA_TURNS.q2Toyor.startFrame,
    QNA_TURNS.q3Gaji.startFrame + 16,
    QNA_TURNS.q4Dimas.startFrame,
    QNA_TURNS.q5Resign.startFrame,
  ];
  const scrollFrame = questionEnterTurns.find((sf) => frame >= sf - 12 && frame <= sf + 10);
  if (scrollFrame !== undefined) {
    const lookT = interpolate(
      frame,
      [scrollFrame - 12, scrollFrame - 5, scrollFrame + 3, scrollFrame + 10],
      [0, 1, 1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    return {
      gesture: "read_phone",
      expression: "curious",
      eyeGaze: [0, -0.58 * lookT],
      headPitch: 0.24 * lookT,
      headYaw: 0.08 * lookT,
      readingPhone: lookT > 0.2,
    };
  }

  const activeBeat = REELS_QNA_STICKER_BEATS.find(
    (b) => frame >= b.enterFrame && frame <= b.exitFrame,
  );
  if (activeBeat) {
    const dt = frame - activeBeat.enterFrame;
    const stickerGlance =
      dt >= 12 && dt <= 36
        ? interpolate(dt, [12, 18, 28, 36], [0, 0.65, 0.65, 0], { extrapolateRight: "clamp" })
        : 0;

    if (activeBeat.id === "q1-pujian") {
      return {
        gesture: dt < 38 ? "nod_chuckle" : frame >= TRANSFERAN_FRAME - 8 ? "shrug" : "explain",
        expression: frame >= TRANSFERAN_FRAME - 8 ? "curious" : "aha",
        eyeGaze: [0, stickerGlance],
        headPitch: stickerGlance * -0.12 - 0.03,
        headYaw: frame >= TRANSFERAN_FRAME - 8 ? 0.08 : 0,
        readingPhone: false,
      };
    }
    if (activeBeat.id === "q2-toyor") {
      return {
        gesture: dt < 40 ? "point_up" : "explain",
        expression: "curious",
        eyeGaze: [0, stickerGlance],
        headPitch: stickerGlance * -0.12 - 0.03,
        headYaw: dt < 75 ? -0.06 : 0.04,
        readingPhone: false,
      };
    }
    if (activeBeat.id === "q3-gaji") {
      const atEvaluasi = frame >= EVALUASI_FRAME - 8;
      return {
        gesture: atEvaluasi ? "shrug" : "explain",
        expression: atEvaluasi ? "curious" : "neutral",
        eyeGaze: [0, stickerGlance],
        headPitch: stickerGlance * -0.12 + (atEvaluasi ? 0.05 : -0.03),
        headYaw: atEvaluasi ? -0.08 : -0.04,
        readingPhone: false,
      };
    }
    if (activeBeat.id === "q4-dimas") {
      return {
        gesture: dt < 42 ? "point_up" : "relaxed",
        expression: "neutral",
        eyeGaze: [0, stickerGlance],
        headPitch: stickerGlance * -0.12 - 0.03,
        headYaw: -0.05,
        readingPhone: false,
      };
    }
    if (activeBeat.id === "q5-resign-nurul") {
      return {
        gesture: dt < 65 ? "point_up" : dt < 210 ? "explain" : "nod_chuckle",
        expression: dt > 120 ? "proud" : "neutral",
        eyeGaze: [0, stickerGlance],
        headPitch: stickerGlance * -0.12 - 0.03,
        headYaw: -0.04,
        readingPhone: false,
      };
    }
  }

  return {
    gesture: "relaxed",
    expression: "proud",
    eyeGaze: [0, 0],
    headPitch: -0.04,
    headYaw: 0,
    readingPhone: false,
  };
}

function computeLoleActingState(frame: number): {
  readonly pose: LolePose;
  readonly expression: LoleExpression;
  readonly gesture: LoleGesture;
  readonly headYaw: number;
  readonly headPitch: number;
} {
  if (frame < LOLE_EXIT_END) {
    return { pose: "walking", expression: "relaxed", gesture: "default", headYaw: 0.14, headPitch: 0 };
  }
  if (frame < TRIPOD_REFRAME_TAP - 8) {
    return {
      pose: "holding_coffee",
      expression: "relaxed",
      gesture: "point_camera",
      headYaw: frame < LOLE_TURN_START + 26 ? 0.24 : 0.04,
      headPitch: -0.03,
    };
  }
  if (frame < PULLBACK_START + 16) {
    const steppingToLens = frame < TRIPOD_REFRAME_TAP;
    return {
      pose: steppingToLens ? "walking" : "holding_coffee",
      expression: "flat",
      gesture: steppingToLens ? "default" : "adjust_tripod",
      headYaw: 0.02,
      headPitch: steppingToLens ? 0.02 : 0.08,
    };
  }
  if (frame < LOLE_SIT_START) {
    return { pose: "walking", expression: "relaxed", gesture: "default", headYaw: 0, headPitch: 0 };
  }
  if (frame <= LOLE_SIT_END) {
    return { pose: "sitting_coffee", expression: "relaxed", gesture: "default", headYaw: 0.1, headPitch: 0 };
  }
  if (frame >= QNA_TURNS.loleQ4Tea.startFrame - 4 && frame <= QNA_TURNS.loleQ4Tea.endFrame + 4) {
    return {
      pose: "whisper_lean",
      expression: "whisper",
      gesture: "default",
      headYaw: 0.22,
      headPitch: 0.04,
    };
  }
  if (frame >= QNA_TURNS.loleQ3Punch.startFrame && frame <= QNA_TURNS.loleQ3Punch.endFrame) {
    return {
      pose: "sitting_coffee",
      expression: "flat",
      gesture: "toast_coffee",
      headYaw: 0.08,
      headPitch: -0.02,
    };
  }
  if (frame >= VO_END - 24) {
    return {
      pose: "sitting_coffee",
      expression: "relaxed",
      gesture: "wave",
      headYaw: frame > CLOSE_STAND_END ? 0.14 : 0.06,
      headPitch: -0.03,
    };
  }
  // Ambient listening & amused buddy reaction while Ijal speaks
  const isListeningLook = frame >= Q3_START && frame < VO_END - 24;
  return {
    pose: "sitting_coffee",
    expression: isListeningLook ? "relaxed" : "flat",
    gesture: "default",
    headYaw: isListeningLook ? 0.22 : 0.06,
    headPitch: 0,
  };
}

const ReelsQnaWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouthOpen = getReelsQnaMouthOpen(frame, "Ijal");
  const ijalTalking = isReelsQnaTalking(frame, "Ijal");
  const loleMouthOpen = getReelsQnaMouthOpen(frame, "Lole");
  const loleTalking = isReelsQnaTalking(frame, "Lole");
  const acting = computeIjalActingState(frame);
  const loleActing = computeLoleActingState(frame);

  // Smooth camera pullback ("angle kamera agak menjauh"):
  // widens to frame Lole cleanly as he approaches beside Ijal, then finishes pulling back on tripod adjust
  const preWideT = interpolate(frame, [LOLE_TURN_START - 20, LOLE_TURN_START + 12], [0, 0.56], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const finalWideT = interpolate(frame, [PULLBACK_START, PULLBACK_END], [0.56, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cameraWideT = frame < PULLBACK_START ? preWideT : finalWideT;
  const activeCamPos = lerpTuple3(SOLO_CAMPOS, WIDE_CAMPOS, cameraWideT);
  const activeCamTarget = lerpTuple3(SOLO_TARGET, WIDE_TARGET, cameraWideT);
  const activeCamFov = SOLO_FOV + (WIDE_FOV - SOLO_FOV) * cameraWideT;
  const punchState = computePunchInState(frame);

  // Smooth lobby glass door opening & self-closing behind Lole
  const doorOpenProgress =
    frame < DOOR_OPEN_START
      ? 0.08
      : frame <= DOOR_OPEN_START + 22
        ? interpolate(frame, [DOOR_OPEN_START, DOOR_OPEN_START + 22], [0.08, 0.88], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [DOOR_OPEN_START + 22, DOOR_CLOSE_END], [0.88, 0.08], {
            easing: Easing.inOut(Easing.sin),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  // Ijal positioning: solo bench center-left -> scoots gracefully right to make room for Lole -> closing walk to wide lens
  const inOpeningCloseUp = frame < SETUP_WALK_START;
  const inOpeningWalk = frame >= SETUP_WALK_START && frame < SETUP_SIT_START;
  const inOpeningSit = frame >= SETUP_SIT_START && frame <= SETUP_SIT_END;
  const inSeatedPhase = frame > SETUP_SIT_END && frame <= CLOSE_WAVE_END;
  const inClosingStand = frame > CLOSE_WAVE_END && frame <= CLOSE_STAND_END;
  const inClosingWalk = frame > CLOSE_STAND_END;

  const openWalkT = interpolate(frame, [SETUP_WALK_START, SETUP_SIT_START], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const closeWalkT = interpolate(frame, [CLOSE_STAND_END, CLOSE_WALK_END], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scootT = interpolate(frame, [IJAL_SCOOT_START, IJAL_SCOOT_END], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sitProgress =
    inOpeningCloseUp || inOpeningWalk
      ? 0
      : inOpeningSit
        ? interpolate(frame, [SETUP_SIT_START, SETUP_SIT_END], [0, 1], {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : inSeatedPhase
          ? 1
          : inClosingStand
            ? interpolate(frame, [CLOSE_WAVE_END, CLOSE_STAND_END], [1, 0], {
                easing: Easing.inOut(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 0;

  const nearOpenLensPos: [number, number] = [1.1, 2.34];
  const nearWideLensPos: [number, number] = [1.2, 3.55];
  const benchSoloFrontPos: [number, number] = [1.22, 1.66];
  const benchSoloSeatPos: [number, number] = [1.26, 1.4];
  const benchRightFrontPos: [number, number] = [1.78, 1.78];
  const benchRightSeatPos: [number, number] = [1.83, 1.5];

  const seatedIjalX = benchSoloSeatPos[0] + (benchRightSeatPos[0] - benchSoloSeatPos[0]) * scootT;
  const seatedIjalZ = benchSoloSeatPos[1] + (benchRightSeatPos[1] - benchSoloSeatPos[1]) * scootT;

  const posX = inOpeningCloseUp
    ? nearOpenLensPos[0]
    : inOpeningWalk
      ? interpolate(openWalkT, [0, 1], [nearOpenLensPos[0], benchSoloFrontPos[0]])
      : inOpeningSit
        ? interpolate(sitProgress, [0, 1], [benchSoloFrontPos[0], benchSoloSeatPos[0]])
        : inSeatedPhase
          ? seatedIjalX
          : inClosingStand
            ? interpolate(sitProgress, [0, 1], [benchRightFrontPos[0], benchRightSeatPos[0]])
            : interpolate(closeWalkT, [0, 1], [benchRightFrontPos[0], nearWideLensPos[0]]);

  const posZ = inOpeningCloseUp
    ? nearOpenLensPos[1]
    : inOpeningWalk
      ? interpolate(openWalkT, [0, 1], [nearOpenLensPos[1], benchSoloFrontPos[1]])
      : inOpeningSit
        ? interpolate(sitProgress, [0, 1], [benchSoloFrontPos[1], benchSoloSeatPos[1]])
        : inSeatedPhase
          ? seatedIjalZ
          : inClosingStand
            ? interpolate(sitProgress, [0, 1], [benchRightFrontPos[1], benchRightSeatPos[1]])
            : interpolate(closeWalkT, [0, 1], [benchRightFrontPos[1], nearWideLensPos[1]]);

  const posY = interpolate(sitProgress, [0, 1], [0, 0.155]);

  const squashY =
    inOpeningSit
      ? 1 - Math.sin(sitProgress * Math.PI) * 0.045
      : inClosingStand
        ? 1 + Math.sin((1 - sitProgress) * Math.PI) * 0.04
        : 1;

  const rotY = inOpeningCloseUp
    ? -0.06
    : inOpeningWalk
      ? frame < SETUP_WALK_START + 12
        ? interpolate(frame, [SETUP_WALK_START, SETUP_WALK_START + 12], [-0.06, 2.86], {
            extrapolateRight: "clamp",
          })
        : 2.86
      : inOpeningSit
        ? interpolate(sitProgress, [0, 0.7], [2.86, -0.18], { extrapolateRight: "clamp" })
        : inSeatedPhase
          ? -0.18 - 0.04 * scootT
          : inClosingStand
            ? interpolate(sitProgress, [0, 1], [-0.28, -0.22])
            : -0.22;

  const walkStepAngle = inOpeningWalk
    ? openWalkT * Math.PI * 3
    : inClosingWalk
      ? closeWalkT * Math.PI * 4
      : 0;
  const walkPhase = inOpeningWalk || inClosingWalk ? Math.sin(walkStepAngle) : 0;
  const walkVelocity = inOpeningWalk || inClosingWalk ? Math.cos(walkStepAngle) : 0;

  const openTapActive = frame >= 8 && frame <= 32;
  const closeTapActive = frame >= CLOSE_WALK_END - 2;
  const pose: IjalPose =
    openTapActive || closeTapActive
      ? "standing_tap_camera"
      : inOpeningWalk || inClosingWalk
        ? "walking"
        : inSeatedPhase || inOpeningSit || inClosingStand
          ? "sitting_qna_talk"
          : "idle";

  const openLeanPitch = inOpeningCloseUp
    ? interpolate(frame, [0, 14, 30, 40], [0.16, 0.2, 0.14, 0], { extrapolateRight: "clamp" })
    : closeTapActive
      ? 0.14
      : 0;

  const setupReliefHead =
    frame >= 116 && frame <= 134
      ? -Math.sin(
          interpolate(frame, [116, 134], [0, Math.PI], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        ) * 0.12
      : 0;

  const holdPhoneSeated = inSeatedPhase && frame <= VO_END + 4;

  // Lole full choreography: lobby walkout -> pause left -> step to tripod -> pull back -> sit left beside Ijal
  const showLole = frame >= DOOR_OPEN_START - 2;
  const loleExitT = interpolate(frame, [DOOR_OPEN_START, LOLE_EXIT_END], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const loleToLensT = interpolate(
    frame,
    [TRIPOD_REFRAME_TAP - 8, TRIPOD_REFRAME_TAP],
    [0, 1],
    { easing: Easing.inOut(Easing.sin), extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const loleToBenchFrontT = interpolate(
    frame,
    [LOLE_STEP_BACK_START, LOLE_SIT_START],
    [0, 1],
    { easing: Easing.inOut(Easing.sin), extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const loleSitT = interpolate(frame, [LOLE_SIT_START, LOLE_SIT_END], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const loleLobbyStart: [number, number] = [0.05, -2.02];
  const lolePauseSpot: [number, number] = [0.84, 1.56];
  const loleLensSpot: [number, number] = [1.04, 1.98];
  const loleBenchFront: [number, number] = [0.94, 1.64];
  const loleBenchSeat: [number, number] = [0.99, 1.35];

  const loleInExit = frame < LOLE_EXIT_END;
  const loleAtPause = frame >= LOLE_EXIT_END && frame < TRIPOD_REFRAME_TAP - 8;
  const loleWalkingToLens = frame >= TRIPOD_REFRAME_TAP - 8 && frame < TRIPOD_REFRAME_TAP;
  const loleAtLens = frame >= TRIPOD_REFRAME_TAP && frame < LOLE_STEP_BACK_START;
  const loleWalkingToBench = frame >= LOLE_STEP_BACK_START && frame < LOLE_SIT_START;
  const loleSittingDown = frame >= LOLE_SIT_START && frame <= LOLE_SIT_END;

  const loleX = loleInExit
    ? interpolate(loleExitT, [0, 1], [loleLobbyStart[0], lolePauseSpot[0]])
    : loleAtPause
      ? lolePauseSpot[0]
      : loleWalkingToLens
        ? interpolate(loleToLensT, [0, 1], [lolePauseSpot[0], loleLensSpot[0]])
        : loleAtLens
          ? loleLensSpot[0]
          : loleWalkingToBench
            ? interpolate(loleToBenchFrontT, [0, 1], [loleLensSpot[0], loleBenchFront[0]])
            : loleSittingDown
              ? interpolate(loleSitT, [0, 1], [loleBenchFront[0], loleBenchSeat[0]])
              : loleBenchSeat[0];

  const loleZ = loleInExit
    ? interpolate(loleExitT, [0, 1], [loleLobbyStart[1], lolePauseSpot[1]])
    : loleAtPause
      ? lolePauseSpot[1]
      : loleWalkingToLens
        ? interpolate(loleToLensT, [0, 1], [lolePauseSpot[1], loleLensSpot[1]])
        : loleAtLens
          ? loleLensSpot[1]
          : loleWalkingToBench
            ? interpolate(loleToBenchFrontT, [0, 1], [loleLensSpot[1], loleBenchFront[1]])
            : loleSittingDown
              ? interpolate(loleSitT, [0, 1], [loleBenchFront[1], loleBenchSeat[1]])
              : loleBenchSeat[1];

  const loleSitProgress =
    frame < LOLE_SIT_START ? 0 : frame <= LOLE_SIT_END ? loleSitT : 1;
  const loleY = loleSitProgress * 0.155;

  const loleRotY = loleInExit
    ? 0.18
    : loleAtPause || loleWalkingToLens || loleAtLens
      ? 0.14
      : loleWalkingToBench
        ? interpolate(loleToBenchFrontT, [0, 0.25], [0.14, 2.74], { extrapolateRight: "clamp" })
        : loleSittingDown
          ? interpolate(loleSitT, [0, 0.72], [2.74, -0.14], { extrapolateRight: "clamp" })
          : -0.14;

  const loleWalkPhase = loleInExit
    ? Math.sin(loleExitT * Math.PI * 5)
    : loleWalkingToLens
      ? Math.sin(loleToLensT * Math.PI * 2)
      : loleWalkingToBench
        ? Math.sin(loleToBenchFrontT * Math.PI * 3)
        : 0;
  const loleWalkVel = loleInExit
    ? Math.cos(loleExitT * Math.PI * 5)
    : loleWalkingToLens
      ? Math.cos(loleToLensT * Math.PI * 2)
      : loleWalkingToBench
        ? Math.cos(loleToBenchFrontT * Math.PI * 3)
        : 0;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: SOLO_CAMPOS, fov: SOLO_FOV }}
    >
      <TripodVlogCamera
        basePosition={activeCamPos}
        target={activeCamTarget}
        fov={activeCamFov}
        tapStartFrame={REC_START_TAP}
        tapStopFrame={REC_STOP_TAP}
        extraTapFrames={[TRIPOD_REFRAME_TAP]}
        shakeFrames={8}
        punchInZoom={punchState.zoom}
        punchTarget={punchState.target}
      />

      <ThreePointLighting3D
        mood="outdoor_daylight"
        keyPosition={[4.2, 6.2, 4.0]}
        rimPosition={[-2.4, 4.2, -3.2]}
      />
      <directionalLight position={[2.6, 4.0, 2.8]} intensity={0.4} color="#fef3c7" />

      <OfficeExteriorStreetSet
        doorOpenProgress={doorOpenProgress}
        enhancedLook
        showBenchBackpack
        benchBackpackPlacement="sidewalk"
        wideBench
      />

      <IjalCharacter3D
        position={[posX, posY, posZ]}
        rotation={[0, rotY, 0]}
        expression={inOpeningCloseUp || closeTapActive ? "curious" : acting.expression}
        pose={pose}
        sitProgress={inOpeningSit || inClosingStand ? sitProgress : undefined}
        walkPhaseOverride={inOpeningWalk || inClosingWalk ? walkPhase : undefined}
        walkVelocityOverride={inOpeningWalk || inClosingWalk ? walkVelocity : undefined}
        qnaGesture={acting.gesture}
        holdingPhoneInHand={holdPhoneSeated}
        phoneReadingLit={acting.readingPhone}
        eyeGaze={inSeatedPhase ? acting.eyeGaze : [0, 0]}
        mouthOpen={ijalMouthOpen}
        isTalking={ijalTalking}
        mouthPreset={ijalTalking ? undefined : "smile"}
        headPitch={acting.headPitch + setupReliefHead}
        headYaw={acting.headYaw}
        torsoPitch={openLeanPitch}
        browLift={ijalTalking ? Math.min(0.015, ijalMouthOpen * 0.02) : 0.008}
        squashY={squashY}
        season2Quality
      />

      {showLole && (
        <LoleCharacter3D
          position={[loleX, loleY, loleZ]}
          rotation={[0, loleRotY, 0]}
          expression={loleActing.expression}
          pose={loleActing.pose}
          sitProgress={frame >= LOLE_SIT_START && frame <= LOLE_SIT_END ? loleSitProgress : undefined}
          walkPhaseOverride={
            loleInExit || loleWalkingToLens || loleWalkingToBench ? loleWalkPhase : undefined
          }
          walkVelocityOverride={
            loleInExit || loleWalkingToLens || loleWalkingToBench ? loleWalkVel : 0
          }
          holdingCup
          gesture={loleActing.gesture}
          isTalking={loleTalking}
          mouthOpen={loleMouthOpen}
          mouthPreset={loleTalking ? undefined : frame >= LOLE_SIT_END ? "smile" : "neutral"}
          headYaw={loleActing.headYaw}
          headPitch={loleActing.headPitch}
          torsoPitch={loleAtLens ? 0.14 : 0}
        />
      )}
    </StudioCanvas3D>
  );
};

export const ReelsIjalQnaVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070c" }}>
      <ReelsQnaWorld3D />

      <Track name="SFX Outdoor Ambience">
        <Sequence durationInFrames={BLACK_CUT_FRAME}>
          <Audio
            loop
            src={staticFile("episodes/reels-ijal-qna/sfx/sfx_outdoor_breeze_city.wav")}
            volume={(f) =>
              interpolate(f, [0, 12, BLACK_CUT_FRAME - 10, BLACK_CUT_FRAME], [0, 0.085, 0.085, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      <Track name="BGM Lo-Fi Chill">
        <Sequence from={TALK_START} durationInFrames={BLACK_CUT_FRAME - TALK_START}>
          <Audio
            loop
            src={staticFile("episodes/reels-ijal-qna/sfx/bgm_lofi_chill.wav")}
            volume={(f) => {
              const relEnd = BLACK_CUT_FRAME - TALK_START;
              const inTalk = f <= VO_END - TALK_START;
              const target = inTalk ? 0.15 : 0.21;
              return interpolate(f, [0, 24, relEnd - 12, relEnd], [0, target, target, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
            }}
          />
        </Sequence>
      </Track>

      <Audio
        name="SFX Record Start"
        from={REC_START_TAP}
        src={staticFile("episodes/reels-ijal-qna/sfx/sfx_record_start.wav")}
        volume={0.78}
      />

      <Sequence from={SETUP_WALK_START + 2} durationInFrames={64}>
        <Audio
          name="SFX Footsteps to Bench"
          src={staticFile("episodes/reels-ijal-qna/sfx/sfx_footsteps_paving.wav")}
          volume={(f) =>
            interpolate(f, [0, 4, 54, 64], [0, 0.65, 0.65, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      <Audio
        name="SFX Relief Sigh Before Talking"
        from={116}
        src={staticFile("episodes/reels-ijal-qna/sfx/sfx_sigh_relief.wav")}
        volume={0.44}
      />

      <Audio
        name="SFX Lobby Door Lole Exit"
        from={DOOR_OPEN_START + 2}
        src={staticFile("episodes/reels-ijal-qna/sfx/sfx_glass_door_push.wav")}
        volume={0.72}
      />

      <Sequence from={DOOR_OPEN_START + 8} durationInFrames={54}>
        <Audio
          name="SFX Lole Walkout Footsteps"
          src={staticFile("episodes/reels-ijal-qna/sfx/sfx_footsteps_paving.wav")}
          volume={(f) =>
            interpolate(f, [0, 5, 44, 54], [0, 0.56, 0.56, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      <Audio
        name="SFX Tripod Camera Pullback"
        from={TRIPOD_REFRAME_TAP}
        src={staticFile("episodes/reels-ijal-qna/sfx/sfx_tripod_adjust.wav")}
        volume={0.76}
      />

      <Sequence from={LOLE_STEP_BACK_START + 2} durationInFrames={36}>
        <Audio
          name="SFX Lole Bench Steps"
          src={staticFile("episodes/reels-ijal-qna/sfx/sfx_footsteps_paving.wav")}
          volume={(f) =>
            interpolate(f, [0, 4, 28, 36], [0, 0.48, 0.48, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Subtle phone tap / scroll pop sound right as Ijal taps onto each next IG Q&A question */}
      {REELS_QNA_STICKER_BEATS.map((b) => (
        <Audio
          key={b.id}
          name={`SFX UI Pop ${b.id}`}
          from={b.enterFrame}
          src={staticFile("episodes/reels-ijal-qna/sfx/sfx_ui_pop.wav")}
          volume={0.72}
        />
      ))}

      <Audio
        name="SFX Ding Evaluasi"
        from={EVALUASI_FRAME}
        src={staticFile("episodes/reels-ijal-qna/sfx/sfx_ding_ironic.wav")}
        volume={0.82}
      />

      <Sequence from={CLOSE_STAND_END + 2} durationInFrames={40}>
        <Audio
          name="SFX Footsteps to Camera"
          src={staticFile("episodes/reels-ijal-qna/sfx/sfx_footsteps_paving.wav")}
          volume={(f) =>
            interpolate(f, [0, 4, 32, 40], [0, 0.62, 0.62, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      <Audio
        name="SFX Record Stop"
        from={REC_STOP_TAP}
        src={staticFile("episodes/reels-ijal-qna/sfx/sfx_record_stop.wav")}
        volume={0.82}
      />

      {REELS_QNA_SCENE.audioFile ? (
        <Audio
          name="VO Ijal & Lole Reels QnA"
          from={TALK_START}
          src={staticFile(REELS_QNA_SCENE.audioFile)}
          volume={1.0}
        />
      ) : null}

      <QnaStickerOverlay
        beats={REELS_QNA_STICKER_BEATS}
        useStickerImages={REELS_QNA_USE_PNG_STICKERS}
      />

      <QnaPunchlineBadge
        text="TRANSFERAN > PUJIAN"
        startFrame={TRANSFERAN_FRAME}
        endFrame={QNA_TURNS.q1Pujian.endFrame}
        bg="#ef4444"
        color="#ffffff"
      />

      <QnaPunchlineBadge
        text="★ EVALUASI LAGI!"
        startFrame={EVALUASI_FRAME}
        endFrame={QNA_TURNS.q3Gaji.endFrame}
        bg="#facc15"
        color="#111827"
      />

      <QnaClosingCtaBanner
        enterFrame={QNA_TURNS.closing.startFrame}
        exitFrame={VO_END + 10}
      />

      <TripodViewfinderOverlay
        recStartFrame={REC_START_TAP}
        recStopFrame={REC_STOP_TAP}
        blackCutFrame={BLACK_CUT_FRAME}
      />

      <FloatingCaptions
        captions={REELS_QNA_SCENE.captions}
        from={TALK_START}
        showSpeakerLabel
        speakerColors={{
          Ijal: "#a78bfa",
          Lole: "#f87171",
        }}
        highlightColor="#facc15"
        spokenColor="#ffffff"
        emphasisWords={REELS_QNA_EMPHASIS_WORDS}
        emphasisPhrases={REELS_QNA_EMPHASIS_PHRASES}
        emphasisPhraseColor="#facc15"
        style={{
          top: 1515,
          bottom: "auto",
          left: 70,
          right: 140,
        }}
      />
    </AbsoluteFill>
  );
};
