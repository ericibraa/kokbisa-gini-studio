import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import {
  CliffhangerEndCard,
  PhoneChatOverlay,
  type PhoneChatMessage,
} from "../../../shared/components/Season2Overlays";
import {
  ClayHelmet3D,
  computeHelmetPutOnTransform,
} from "../../../shared/three/ClayCharacterPrimitives";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { ParkingLotSet } from "../../../shared/three/sets/ParkingLotSet3D";
import {
  getS2Ep03SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP03_EMPHASIS_PHRASES,
  S2_EP03_EMPHASIS_WORDS,
  S2_EP03_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep03SceneTiming("s3_parkiran_motor");
const I1_START = SCENE.speakerTurns[1]?.startFrame ?? 162;
const L2_START = SCENE.speakerTurns[2]?.startFrame ?? 239;
const I2_START = SCENE.speakerTurns[3]?.startFrame ?? 298;
const L3_START = SCENE.speakerTurns[4]?.startFrame ?? 546;
const I3_START = SCENE.speakerTurns[5]?.startFrame ?? 826;
const I3_END = SCENE.speakerTurns[5]?.endFrame ?? 1076;

const HELMET_PUT_ON_START = I3_END - 4; // 1072: reach for helmet hanging on scooter handlebar
const HELMET_PUT_ON_END = 1122; // 50 frames: reach -> lift -> don -> buckle -> return hands
export const S3_HELMET_BUCKLE_FRAME = 1115; // t=0.86: chin strap clicks shut
const MOTOR_HEADLIGHT_FRAME = 1124; // turns key / headlight turns on once hands return
export const S3_WA_VIBRATE_FRAME = 1140; // 1140
export const S3_WA_TING_FRAME = S3_WA_VIBRATE_FRAME + 8; // 1148
const WA_ENTER_FRAME = S3_WA_TING_FRAME + 2; // 1150
const WA_EXIT_FRAME = WA_ENTER_FRAME + 118; // 1268 (~3.93s read hold!)
export const S3_BASS_DROP_FRAME = WA_EXIT_FRAME + 24; // 1292 (~0.8s pure reaction before hard cut)

const HRD_CLIFFHANGER_MESSAGES: readonly PhoneChatMessage[] = [
  {
    id: "hrd-hold-pay",
    text: "Jal, besok jam 09.00 ke ruang HRD ya. Pak Hendra ajukan penahanan gaji terakhir & uang sisa cuti kamu.",
    timeStr: "18:12",
    accent: "alert",
    enterFrame: WA_ENTER_FRAME + 4,
  },
];

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);

  const helmetPutOnT = interpolate(
    frame,
    [HELMET_PUT_ON_START, HELMET_PUT_ON_END],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const helmetPutOnActive = frame >= HELMET_PUT_ON_START && frame <= HELMET_PUT_ON_END;
  const wearingHelmet = helmetPutOnT >= 0.74;
  const helmetShowStrap = helmetPutOnT >= 0.86;
  const flyingHelmet =
    frame >= HELMET_PUT_ON_START && !wearingHelmet
      ? computeHelmetPutOnTransform(helmetPutOnT, 0)
      : null;
  const isShocked = frame >= WA_ENTER_FRAME + 10;

  const headPitch =
    frame >= S3_WA_VIBRATE_FRAME
      ? interpolate(
          frame,
          [S3_WA_VIBRATE_FRAME, S3_WA_TING_FRAME + 10, WA_EXIT_FRAME],
          [0.02, 0.16, 0.06],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )
      : 0;

  // Ijal faces Lole during conversation, faces forward to put on helmet, then looks down at phone
  const ijalHeadYaw =
    frame >= S3_WA_VIBRATE_FRAME
      ? interpolate(frame, [S3_WA_VIBRATE_FRAME, S3_WA_TING_FRAME + 8], [0.0, 0.04], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : frame >= HELMET_PUT_ON_START
        ? interpolate(frame, [HELMET_PUT_ON_START, HELMET_PUT_ON_START + 20], [-0.26, 0.0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : -0.26;

  // Lole faces Ijal while talking, faces forward to put on helmet, then glances toward buzzing phone
  const loleHeadYaw =
    frame >= S3_WA_VIBRATE_FRAME
      ? interpolate(frame, [S3_WA_VIBRATE_FRAME, S3_WA_TING_FRAME + 8], [0.0, 0.34], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : frame >= HELMET_PUT_ON_START
        ? interpolate(frame, [HELMET_PUT_ON_START, HELMET_PUT_ON_START + 20], [0.28, 0.0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0.28;

  const tenseMix = isShocked
    ? interpolate(frame, [WA_ENTER_FRAME + 10, S3_BASS_DROP_FRAME], [0.15, 0.65], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Wider parking-lot camera framing: both side-by-side on their scooters + many surrounding bikes
  const shot = (() => {
    if (frame < I1_START - 4) {
      // Beat 1: Wide establishing 2-shot of packed sunset parking lot + both sitting on their scooters
      return {
        fromPos: [0.0, 1.88, 4.45] as [number, number, number],
        toPos: [0.0, 1.72, 3.85] as [number, number, number],
        fromTgt: [0.0, 1.06, -0.35] as [number, number, number],
        toTgt: [0.0, 1.08, -0.2] as [number, number, number],
        s: 0,
        e: Math.max(1, I1_START - 5),
        fov: 50,
      };
    }
    if (frame < L2_START - 4) {
      // Beat 2: Medium rider shot on Ijal ("Aslinya masih deg-degan banget, Le.")
      return {
        fromPos: [-0.26, 1.62, 2.74] as [number, number, number],
        toPos: [-0.16, 1.58, 2.56] as [number, number, number],
        fromTgt: [0.56, 1.24, -0.18] as [number, number, number],
        toTgt: [0.56, 1.24, -0.18] as [number, number, number],
        s: I1_START - 4,
        e: L2_START - 5,
        fov: 48,
      };
    }
    if (frame < I2_START - 4) {
      // Beat 3: Medium rider shot on Lole ("Lah, kok tetap nekat?")
      return {
        fromPos: [0.24, 1.62, 2.78] as [number, number, number],
        toPos: [0.14, 1.58, 2.6] as [number, number, number],
        fromTgt: [-0.56, 1.24, -0.18] as [number, number, number],
        toTgt: [-0.56, 1.24, -0.18] as [number, number, number],
        s: L2_START - 4,
        e: I2_START - 5,
        fov: 48,
      };
    }
    if (frame < L3_START - 4) {
      // Beat 4: Wide 3/4 side-angle 2-shot across Lole's scooter toward Ijal & rows of parked bikes
      return {
        fromPos: [-1.42, 1.72, 3.22] as [number, number, number],
        toPos: [-1.18, 1.66, 2.94] as [number, number, number],
        fromTgt: [0.14, 1.14, -0.22] as [number, number, number],
        toTgt: [0.22, 1.16, -0.2] as [number, number, number],
        s: I2_START - 4,
        e: L3_START - 5,
        fov: 48,
      };
    }
    if (frame < I3_START - 4) {
      // Beat 5: Medium 2-shot biased toward Lole ("Gw malah masih takut buat resign...")
      return {
        fromPos: [0.26, 1.58, 2.92] as [number, number, number],
        toPos: [0.14, 1.54, 2.68] as [number, number, number],
        fromTgt: [-0.46, 1.2, -0.18] as [number, number, number],
        toTgt: [-0.46, 1.2, -0.18] as [number, number, number],
        s: L3_START - 4,
        e: I3_START - 5,
        fov: 48,
      };
    }
    if (frame < HELMET_PUT_ON_START - 2) {
      // Beat 6: Medium 2-shot biased toward Ijal ("Gw juga takut, Le. Tapi gw lebih takut...")
      return {
        fromPos: [-0.26, 1.58, 2.9] as [number, number, number],
        toPos: [-0.14, 1.54, 2.66] as [number, number, number],
        fromTgt: [0.46, 1.2, -0.18] as [number, number, number],
        toTgt: [0.46, 1.2, -0.18] as [number, number, number],
        s: I3_START - 4,
        e: HELMET_PUT_ON_START - 3,
        fov: 48,
      };
    }
    if (frame < S3_WA_VIBRATE_FRAME) {
      // Beat 7: Medium-wide 2-shot framing both riders cleanly (reach -> lift -> don -> buckle -> headlight)
      return {
        fromPos: [0.0, 1.76, 4.18] as [number, number, number],
        toPos: [0.02, 1.72, 3.94] as [number, number, number],
        fromTgt: [0.0, 1.24, -0.18] as [number, number, number],
        toTgt: [0.04, 1.24, -0.18] as [number, number, number],
        s: HELMET_PUT_ON_START - 2,
        e: S3_WA_VIBRATE_FRAME - 1,
        fov: 48,
      };
    }
    // Beat 8: Cliffhanger medium rider push-in (keeps helmet, open visor, glowing phone, bike & parking lot clear below WA card)
    return {
      fromPos: [0.22, 1.66, 3.16] as [number, number, number],
      toPos: [0.3, 1.62, 2.78] as [number, number, number],
      fromTgt: [0.58, 1.54, -0.18] as [number, number, number],
      toTgt: [0.58, 1.56, -0.18] as [number, number, number],
      s: S3_WA_VIBRATE_FRAME,
      e: S3_BASS_DROP_FRAME,
      fov: 47,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.05}
      camera={{ position: [0.0, 1.88, 4.45], fov: 50 }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        startFrame={shot.s}
        endFrame={shot.e}
        fov={shot.fov}
        easing="easeOut"
      />

      <ThreePointLighting3D
        mood="sunset_orange"
        tenseMix={tenseMix}
        keyPosition={[3.8, 5.4, 3.8]}
        rimPosition={[-2.6, 4.0, -3.0]}
      />
      <directionalLight position={[2.8, 3.6, 2.6]} intensity={isShocked ? 0.22 : 0.48} color="#fdba74" />

      <ParkingLotSet
        ijalHelmetOnMotor={frame < HELMET_PUT_ON_START}
        loleHelmetOnMotor={frame < HELMET_PUT_ON_START}
        ijalMotorHeadlightOn={frame >= MOTOR_HEADLIGHT_FRAME}
        loleMotorHeadlightOn={frame >= MOTOR_HEADLIGHT_FRAME + 6}
      />

      {/* Lole seated comfortably on his left-center scooter */}
      <group position={[-0.65, 0, -0.05]} rotation={[0, 0.24, 0]}>
        {flyingHelmet && (
          <ClayHelmet3D
            position={flyingHelmet.position}
            rotation={flyingHelmet.rotation}
            scale={flyingHelmet.scale}
            shellColor="#334155"
            stripeColor="#ef4444"
            visorOpen
            showStrap={false}
          />
        )}
        <LoleCharacter3D
          position={[0, 0.34, -0.22]}
          pose="sitting_scooter"
          sitProgress={1}
          holdingCup={false}
          expression={frame >= L3_START ? "serious" : "relaxed"}
          isTalking={loleTalking}
          mouthPreset={loleTalking ? "open_talk" : "neutral"}
          mouthOpen={loleMouth}
          headYaw={loleHeadYaw}
          wearingHelmet={wearingHelmet}
          helmetVisorOpen
          helmetPutOnProgress={helmetPutOnActive ? helmetPutOnT : undefined}
          helmetShowStrap={helmetShowStrap}
        />
      </group>

      {/* Ijal seated side-by-side on his right-center cream scooter */}
      <group position={[0.65, 0, -0.05]} rotation={[0, -0.24, 0]}>
        {flyingHelmet && (
          <ClayHelmet3D
            position={flyingHelmet.position}
            rotation={flyingHelmet.rotation}
            scale={flyingHelmet.scale}
            shellColor="#1e293b"
            stripeColor="#fbbf24"
            visorOpen
            showStrap={false}
          />
        )}
        <IjalCharacter3D
          position={[0, 0.34, -0.22]}
          pose={frame >= S3_WA_VIBRATE_FRAME ? "sitting_holding_phone" : "sitting_scooter"}
          sitProgress={1}
          phoneScreenLit={frame >= S3_WA_TING_FRAME}
          phoneGlowScale={0.72}
          expression={isShocked ? "shocked" : frame >= I3_START ? "proud" : "neutral"}
          shockFreeze={isShocked}
          isTalking={ijalTalking}
          mouthPreset={isShocked ? "neutral" : ijalTalking ? "open_talk" : "neutral"}
          mouthOpen={isShocked ? 0 : ijalMouth}
          headPitch={headPitch}
          headYaw={ijalHeadYaw}
          browLift={isShocked ? 0 : frame >= I3_START ? 0.01 : 0.004}
          carryBackpack
          wearingHelmet={wearingHelmet}
          helmetVisorOpen
          helmetPutOnProgress={helmetPutOnActive ? helmetPutOnT : undefined}
          helmetShowStrap={helmetShowStrap}
          season2Quality
        />
      </group>
    </StudioCanvas3D>
  );
};

export const Scene03ParkiranMotor: React.FC = () => {
  const frame = useCurrentFrame();
  const showCliffhangerCard = frame >= S3_BASS_DROP_FRAME;

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060b", overflow: "hidden" }}>
      <Scene03World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      {/* Helmet buckle click */}
      <Sequence from={S3_HELMET_BUCKLE_FRAME - 4} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_helmet_buckle.wav")} volume={0.62} />
      </Sequence>

      {/* Cliffhanger HRD WA Vibrate + Ting + Hard Cut Bass Drop */}
      <Sequence from={S3_WA_VIBRATE_FRAME} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_phone_vibrate.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={S3_WA_TING_FRAME} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_wa_incoming.wav")} volume={0.58} />
      </Sequence>
      <Sequence from={S3_BASS_DROP_FRAME} durationInFrames={55}>
        <Audio src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_bass_drop.wav")} volume={0.88} />
      </Sequence>

      {!showCliffhangerCard && (
        <>
          <PhoneChatOverlay
            contactName="Bu Sinta (HRD)"
            contactInitials="BS"
            statusText="Online"
            avatarBg="#dc2626"
            headerTag="HRD"
            messages={HRD_CLIFFHANGER_MESSAGES}
            enterFrame={WA_ENTER_FRAME}
            exitFrame={WA_EXIT_FRAME}
            positionMode="upper-mid"
          />

          <FloatingCaptions
            captions={SCENE.captions}
            from={SCENE.voDelayFrames}
            showSpeakerLabel
            speakerColors={S2_EP03_SPEAKER_COLORS}
            emphasisWords={S2_EP03_EMPHASIS_WORDS}
            emphasisPhrases={S2_EP03_EMPHASIS_PHRASES}
            style={{ bottom: 440, left: 80, right: 140 }}
          />
        </>
      )}

      {showCliffhangerCard && (
        <CliffhangerEndCard
          headline="BERSAMBUNG..."
          dayTag="DAY 15 / 30"
        />
      )}
    </AbsoluteFill>
  );
};
