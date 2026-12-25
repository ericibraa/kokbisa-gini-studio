import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { QuoteCard } from "../../../shared/components/Season2Overlays";
import {
  ClayHelmet3D,
  computeHelmetPutOnTransform,
} from "../../../shared/three/ClayCharacterPrimitives";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeExteriorStreetSet } from "../../../shared/three/sets/OfficeExteriorStreetSet3D";
import { ParkingLotSet } from "../../../shared/three/sets/ParkingLotSet3D";
import {
  getS2Ep05SceneTiming,
  S2_EP05_EMPHASIS_PHRASES,
  S2_EP05_EMPHASIS_WORDS,
  S2_EP05_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep05SceneTiming("s3_keluar_kantor");
const B3_END = SCENE.speakerTurns[2]?.endFrame ?? 818;

const QUOTE_DURATION = 75;
const QUOTE_START = Math.max(B3_END + 102, SCENE.durationInFrames - QUOTE_DURATION);

// Location Split:
//   Location A (0..PARKING_CUT_FRAME): Office Glass Lobby & Street Paving (NO motorcycles on sidewalk!)
//   Location B (PARKING_CUT_FRAME..end): Dedicated ParkingLotSet ("P PARKIR MOTOR", canopy, rows of scooters)
const PUSH_DOOR_START = 24; // ~0.8s — opens early so NO dead grey-door wait >1s!
const DOOR_SWING_DONE = PUSH_DOOR_START + 22; // 46: glass door swings full 1.0 BEFORE Ijal crosses threshold
const STEP_OUT_END = DOOR_SWING_DONE + 58; // 104 (~1.93s brisk natural walk clear onto sidewalk)
const PARKING_CUT_FRAME = 265; // ~5.37s sidewalk stroll in front of bench, stopping well before lamp post [2.42, 1.78]

const LOT_WALK_END = PARKING_CUT_FRAME + 80; // 345 (~2.67s natural walk into parking bay)
const SIGH_FRAME = LOT_WALK_END + 30;
const MOUNT_SCOOTER_FRAME = 580;
const HELMET_PUT_START = MOUNT_SCOOTER_FRAME + 22; // 602
const HELMET_PUT_END = HELMET_PUT_START + 46; // 648
const MOTOR_START_FRAME = 685; // crank & throttle sound bridges directly into RIDE_AWAY_START = 730
const RIDE_AWAY_START = 730;
const RIDE_AWAY_END = 895; // rides completely off-screen right before SKY_TILT_START (870)
const SKY_TILT_START = 870;
const SKY_TILT_END = 908; // ~1.27s smooth upward tilt + ~0.4s hold (~1.67s total sky beat) before QuoteCard

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const inParkingLot = frame >= PARKING_CUT_FRAME;

  // --- LOCATION A: Office Lobby Door (z = -1.57) & Street Paving ---
  // Swing wide open quickly at frame 24..46 BEFORE crossing doorway, hold open until 76, then settle shut
  const doorOpenProgress =
    frame < PUSH_DOOR_START
      ? 0.0
      : frame < 76
        ? interpolate(frame, [PUSH_DOOR_START, DOOR_SWING_DONE], [0.0, 1.0], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [76, 126], [1.0, 0.2], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  // 1) Inside glass lobby doors (z=-2.08 clear of glass): quick confident nod before opening door
  const lookBackYaw =
    frame < PUSH_DOOR_START
      ? interpolate(frame, [0, 10, 22], [0, -0.32, 0], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // 2a) Lobby exit: reach push bar behind door, then briskly pass centered gap once door leaf is fully open
  const outWalkT = interpolate(frame, [DOOR_SWING_DONE, STEP_OUT_END], [0, 1], {
    easing: Easing.linear,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // 2b) Sidewalk stroll along z = 1.62 in front of bench (z <= 1.47) ending well before lamp post (x = 2.42)
  const walkStreetT = interpolate(frame, [STEP_OUT_END, PARKING_CUT_FRAME], [0, 1], {
    easing: Easing.linear,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const streetIjalX =
    frame < DOOR_SWING_DONE
      ? interpolate(frame, [PUSH_DOOR_START, DOOR_SWING_DONE], [-0.34, -0.28], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : frame < STEP_OUT_END
        ? interpolate(outWalkT, [0, 1], [-0.28, -0.16])
        : interpolate(walkStreetT, [0, 1], [-0.16, 1.75]);
  const streetIjalZ =
    frame < DOOR_SWING_DONE
      ? interpolate(frame, [PUSH_DOOR_START, DOOR_SWING_DONE], [-2.08, -1.88], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : frame < STEP_OUT_END
        ? interpolate(outWalkT, [0, 1], [-1.88, 0.35])
        : interpolate(walkStreetT, [0, 0.35, 1], [0.35, 1.62, 1.64]);
  const streetIjalRotY =
    frame < STEP_OUT_END - 10
      ? 0.14
      : interpolate(walkStreetT, [0, 0.32, 0.55], [0.22, 0.72, 1.04], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const isSteppingOut = frame >= DOOR_SWING_DONE && frame < STEP_OUT_END;
  const isSidewalkStroll = frame >= STEP_OUT_END && frame < PARKING_CUT_FRAME;
  const streetWalking = isSteppingOut || isSidewalkStroll;
  const streetStepAngle = isSteppingOut
    ? outWalkT * Math.PI * 3
    : isSidewalkStroll
      ? walkStreetT * Math.PI * 5
      : 0;
  const streetWalkPhase = streetWalking ? Math.sin(streetStepAngle) : 0;
  const streetWalkVelocity = streetWalking ? Math.cos(streetStepAngle) : 0;

  // --- LOCATION B: Dedicated ParkingLotSet ("Area Parkir Motor") ---
  const lotWalkT = interpolate(frame, [PARKING_CUT_FRAME, LOT_WALK_END], [0, 1], {
    easing: Easing.linear,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lotIjalX = interpolate(lotWalkT, [0, 1], [-0.46, -0.16]);
  const lotIjalZ = interpolate(lotWalkT, [0, 1], [1.35, 0.62]);
  const lotIjalRotY = interpolate(lotWalkT, [0, 1], [0.72, 0.24]);
  const lotWalking = frame >= PARKING_CUT_FRAME && frame < LOT_WALK_END;
  const lotStepAngle = lotWalking ? lotWalkT * Math.PI * 3 : 0;
  const lotWalkPhase = lotWalking ? Math.sin(lotStepAngle) : 0;
  const lotWalkVelocity = lotWalking ? Math.cos(lotStepAngle) : 0;

  const sighNod =
    frame >= SIGH_FRAME && frame < SIGH_FRAME + 36
      ? Math.sin(((frame - SIGH_FRAME) / 36) * Math.PI) * 0.14
      : 0;

  // Putting on helmet on scooter seat inside ParkingLotSet (automatically hides `?` hair tuft)
  const helmetPutOnT = interpolate(frame, [HELMET_PUT_START, HELMET_PUT_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const helmetPutOnActive = frame >= HELMET_PUT_START && frame <= HELMET_PUT_END;
  const wearingHelmet = helmetPutOnT >= 0.74;
  const helmetShowStrap = helmetPutOnT >= 0.86;
  const flyingHelmet =
    frame >= HELMET_PUT_START && !wearingHelmet
      ? computeHelmetPutOnTransform(helmetPutOnT, 0)
      : null;

  // Pulls forward out of bay first (clearing parked bikes cleanly), then accelerates along asphalt exit lane off-screen right
  const rideT = interpolate(frame, [RIDE_AWAY_START, RIDE_AWAY_END], [0, 1], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scooterX = interpolate(rideT, [0, 0.16, 1], [0.65, 1.05, 7.8]);
  const scooterZ = interpolate(rideT, [0, 0.16, 0.4, 1], [-0.05, 1.05, 1.55, 1.85]);
  const scooterRotY = interpolate(rideT, [0, 0.14, 0.34, 1], [-0.24, 0.32, 1.18, 1.48]);

  const isSeatedOnScooter = frame >= MOUNT_SCOOTER_FRAME;

  const shot = (() => {
    if (frame < PUSH_DOOR_START) {
      // Visual 1a: Outside looking into glass lobby entrance as Ijal glances back inside one last time
      return {
        fromPos: [-0.26, 1.44, 0.15] as [number, number, number],
        toPos: [-0.32, 1.42, -0.15] as [number, number, number],
        fromTgt: [-0.34, 1.2, -2.08] as [number, number, number],
        toTgt: [-0.34, 1.2, -2.08] as [number, number, number],
        s: 0,
        e: Math.max(1, PUSH_DOOR_START - 1),
        fov: 46,
        easing: "easeOut" as const,
      };
    }
    if (frame < STEP_OUT_END) {
      // Visual 1b: Outside front-right canopy angle looking into open center gap so swinging glass never blocks Ijal
      return {
        fromPos: [0.32, 1.42, 0.55] as [number, number, number],
        toPos: [0.12, 1.4, 1.48] as [number, number, number],
        fromTgt: [-0.28, 1.18, -1.75] as [number, number, number],
        toTgt: [-0.16, 1.18, 0.35] as [number, number, number],
        s: PUSH_DOOR_START,
        e: Math.max(PUSH_DOOR_START + 1, STEP_OUT_END - 1),
        fov: 46,
        easing: "linear" as const,
      };
    }
    if (frame < PARKING_CUT_FRAME) {
      // Visual 2: Tracking centered in mid-frame along sidewalk/bench (leaves lobby door behind off-screen left)
      return {
        fromPos: [-0.72, 1.46, 3.85] as [number, number, number],
        toPos: [0.75, 1.48, 4.15] as [number, number, number],
        fromTgt: [-0.14, 1.14, 0.95] as [number, number, number],
        toTgt: [1.75, 1.14, 1.64] as [number, number, number],
        s: STEP_OUT_END,
        e: Math.max(STEP_OUT_END + 1, PARKING_CUT_FRAME - 1),
        fov: 48,
        easing: "linear" as const,
      };
    }
    if (frame < LOT_WALK_END) {
      // Visual 3a: Cut to genuine ParkingLotSet ("P PARKIR MOTOR", canopy, rows of scooters)
      return {
        fromPos: [-0.24, 1.68, 3.76] as [number, number, number],
        toPos: [-0.12, 1.54, 3.16] as [number, number, number],
        fromTgt: [0.16, 1.14, 0.25] as [number, number, number],
        toTgt: [0.12, 1.14, 0.28] as [number, number, number],
        s: PARKING_CUT_FRAME,
        e: Math.max(PARKING_CUT_FRAME + 1, LOT_WALK_END - 1),
        fov: 48,
        easing: "linear" as const,
      };
    }
    if (frame < 455) {
      // Visual 3b1: Medium standing shot beside scooter (comfortable distance + zero handlebar/mirror clipping)
      return {
        fromPos: [-0.28, 1.5, 3.05] as [number, number, number],
        toPos: [-0.22, 1.46, 2.75] as [number, number, number],
        fromTgt: [0.06, 1.18, 0.38] as [number, number, number],
        toTgt: [0.06, 1.18, 0.38] as [number, number, number],
        s: LOT_WALK_END,
        e: 454,
        fov: 46,
        easing: "easeOut" as const,
      };
    }
    if (frame < MOUNT_SCOOTER_FRAME) {
      // Visual 3b2: Side-angle breathing beat looking calmly toward his cream scooter before mounting
      return {
        fromPos: [-1.15, 1.44, 1.85] as [number, number, number],
        toPos: [-0.95, 1.42, 1.62] as [number, number, number],
        fromTgt: [0.12, 1.18, 0.32] as [number, number, number],
        toTgt: [0.12, 1.18, 0.32] as [number, number, number],
        s: 455,
        e: Math.max(456, MOUNT_SCOOTER_FRAME - 1),
        fov: 46,
        easing: "easeOut" as const,
      };
    }
    if (frame < RIDE_AWAY_START) {
      // Visual 4a: Crisp right-front angle cut onto seated Ijal putting on helmet & turning on headlight (no snap!)
      return {
        fromPos: [1.55, 1.56, 2.42] as [number, number, number],
        toPos: [1.32, 1.52, 2.24] as [number, number, number],
        fromTgt: [0.64, 1.18, -0.05] as [number, number, number],
        toTgt: [0.64, 1.18, -0.05] as [number, number, number],
        s: MOUNT_SCOOTER_FRAME,
        e: Math.max(MOUNT_SCOOTER_FRAME + 1, RIDE_AWAY_START - 1),
        fov: 46,
        easing: "easeOut" as const,
      };
    }
    if (frame < SKY_TILT_START) {
      // Visual 4b: Wide departure shot keeping Ijal centered during takeoff then letting him exit cleanly off-right
      return {
        fromPos: [0.05, 1.72, 3.95] as [number, number, number],
        toPos: [0.75, 1.76, 4.25] as [number, number, number],
        fromTgt: [0.55, 1.12, -0.05] as [number, number, number],
        toTgt: [2.05, 1.14, 0.95] as [number, number, number],
        s: RIDE_AWAY_START,
        e: Math.max(RIDE_AWAY_START + 20, SKY_TILT_START - 1),
        fov: 50,
        easing: "easeInOut" as const,
      };
    }
    // Visual 5 (Ending): After Ijal disappears off-frame right, tilt smoothly upward into golden sunset sky & clouds
    return {
      fromPos: [0.75, 1.76, 4.25] as [number, number, number],
      toPos: [0.85, 2.28, 3.92] as [number, number, number],
      fromTgt: [2.05, 1.14, 0.95] as [number, number, number],
      toTgt: [1.5, 5.45, -7.8] as [number, number, number],
      s: SKY_TILT_START,
      e: SKY_TILT_END,
      fov: 50,
      easing: "easeInOut" as const,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: [-0.26, 1.44, 0.25], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        startFrame={shot.s}
        endFrame={shot.e}
        fov={shot.fov}
        easing={shot.easing}
      />

      <ThreePointLighting3D
        mood={inParkingLot ? "sunset_orange" : "warm_bright"}
        keyPosition={[3.4, 5.6, 3.8]}
        rimPosition={[-2.4, 4.0, -2.4]}
      />
      <directionalLight
        position={[2.2, 3.6, 2.8]}
        intensity={0.5}
        color={inParkingLot ? "#fed7aa" : "#fef3c7"}
      />

      {!inParkingLot ? (
        <>
          <OfficeExteriorStreetSet
            doorOpenProgress={doorOpenProgress}
            enhancedLook
            lightingPreset="daylight"
            showParkingLot={false}
          />
          <IjalCharacter3D
            position={[streetIjalX, 0, streetIjalZ]}
            rotation={[0, streetIjalRotY, 0]}
            pose={
              frame >= PUSH_DOOR_START && frame < DOOR_SWING_DONE
                ? "push_door"
                : streetWalking
                  ? "walking"
                  : "idle"
            }
            walkPhaseOverride={streetWalkPhase}
            walkVelocityOverride={streetWalkVelocity}
            expression="proud"
            mouthPreset="smile"
            headYaw={lookBackYaw}
            carryBackpack
            season2Quality
          />
        </>
      ) : (
        <>
          <ParkingLotSet
            ijalHelmetOnMotor={frame < HELMET_PUT_START}
            loleHelmetOnMotor
            restingHelmetPlacement="seat"
            ijalMotorHeadlightOn={frame >= MOTOR_START_FRAME}
            ijalMotorPosition={[scooterX, 0, scooterZ]}
            ijalMotorRotation={[0, scooterRotY, 0]}
          />

          {!isSeatedOnScooter ? (
            <IjalCharacter3D
              position={[lotIjalX, 0, lotIjalZ]}
              rotation={[0, lotIjalRotY, 0]}
              pose={lotWalking ? "walking" : "idle"}
              walkPhaseOverride={lotWalkPhase}
              walkVelocityOverride={lotWalkVelocity}
              expression="proud"
              mouthPreset="smile"
              headPitch={sighNod}
              carryBackpack
              season2Quality
            />
          ) : (
            <group position={[scooterX, 0, scooterZ]} rotation={[0, scooterRotY, 0]}>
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
                pose="sitting_scooter"
                sitProgress={1}
                expression="proud"
                mouthPreset="smile"
                carryBackpack
                wearingHelmet={wearingHelmet}
                helmetVisorOpen
                helmetPutOnProgress={helmetPutOnActive ? helmetPutOnT : undefined}
                helmetShowStrap={helmetShowStrap}
                season2Quality
              />
            </group>
          )}
        </>
      )}
    </StudioCanvas3D>
  );
};

export const Scene03KeluarKantor: React.FC = () => {
  const frame = useCurrentFrame();
  const showQuoteCard = frame >= QUOTE_START;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      <Scene03World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={PUSH_DOOR_START} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_ui_pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={PUSH_DOOR_START} durationInFrames={28}>
        <Audio src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_glass_door_push.wav")} volume={0.46} />
      </Sequence>
      <Sequence from={DOOR_SWING_DONE} durationInFrames={Math.max(24, LOT_WALK_END - DOOR_SWING_DONE)}>
        <Audio loop src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_footsteps_paving.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={SIGH_FRAME} durationInFrames={45}>
        <Audio src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_sigh_relief.wav")} volume={0.46} />
      </Sequence>
      <Sequence from={HELMET_PUT_START + 30} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_helmet_buckle.wav")} volume={0.58} />
      </Sequence>
      <Sequence from={MOTOR_START_FRAME} durationInFrames={82}>
        <Audio src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_motor_start.wav")} volume={0.52} />
      </Sequence>

      {!showQuoteCard && (
        <FloatingCaptions
          captions={SCENE.captions}
          from={SCENE.voDelayFrames}
          showSpeakerLabel={false}
          speakerColors={S2_EP05_SPEAKER_COLORS}
          emphasisWords={S2_EP05_EMPHASIS_WORDS}
          emphasisPhrases={S2_EP05_EMPHASIS_PHRASES}
          style={{ bottom: 440, left: 80, right: 140 }}
        />
      )}

      {showQuoteCard && (
        <Sequence from={QUOTE_START} durationInFrames={SCENE.durationInFrames - QUOTE_START}>
          <QuoteCard
            quote="Jangan terlalu sibuk membuktikan diri di tempat yang salah, sampai lupa menghargai diri sendiri."
            subtext="CERITA IJAL — SEASON 2 • THE END."
            teaserText="Tunggu sebentar... jangan di-scroll dulu 👀"
            durationFrames={SCENE.durationInFrames - QUOTE_START}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
