import { AbsoluteFill, Sequence, useCurrentFrame, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import {
  episode,
  testimony,
  captions,
  cut,
  flashback,
  nightStart,
  morning,
  decision,
  letter,
  proof,
  auditProof,
} from "../../data/s4_ep3";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { S3_EP05_SPEAKER_COLORS } from "../s3-ep05-posisi-berbalik/data";
import { CliffhangerEndCard } from "../../shared/components/Season2Overlays";
import {
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { Night } from "./Night";
import { Audit } from "./Audit";
import { Graphics } from "./Graphics";
import { progress } from "../../shared/three/universe/blocking";

const office = "s3-ep05-posisi-berbalik";
const taps = "igstory-hari-ibu-ijal";
const cues: [number, number, string, number, string?, number?][] = [
  [0, flashback + 9, "sfx_office_ambience", 0.14],
  [flashback - 9, morning - flashback + 18, "sfx_room_tension", 0.15],
  [morning + 1045, cut - morning - 1045, "sfx_room_tension", 0.12],
  [
    morning + 1118,
    24,
    "sfx_chair_scrape",
    0.075,
    "s3-ep04-hari-penentuan-tender",
  ],
  [morning + 1144, 19, "sfx_paper_slide", 0.14, office, 0.84],
  [morning - 9, cut - morning + 9, "sfx_office_ambience", 0.14],
  [nightStart + 51, 32, "sfx_paper_slide", 0.24, office, 0.79],
  [nightStart + 78, 6, "sfx_soft_tap", 0.17, taps, 1.39],
  [letter, 12, "sfx_ui_pop", 0.11],
  [nightStart + 632, 66, "sfx_heartbeat", 0.105],
  [decision + 173, 8, "sfx_soft_tap", 0.12, taps, 1.37],
  [
    decision + 337,
    24,
    "sfx_chair_scrape",
    0.09,
    "s3-ep04-hari-penentuan-tender",
    0.83,
  ],
  [decision + 342, 21, "sfx_paper_slide", 0.18, office, 1.24],
  [decision + 363, 6, "sfx_soft_tap", 0.22, taps, 1.42],
  [proof - 12, 19, "sfx_phone_vibrate", 0.135],
  [
    morning + 44,
    29,
    "sfx_chair_scrape",
    0.085,
    "s3-ep04-hari-penentuan-tender",
  ],
  [auditProof - 9, 9, "sfx_soft_tap", 0.31, taps, 0.74],
  [cut, 45, "sfx_bass_drop", 0.24],
];

function focusShift(frame: number, change: number, recovery: number) {
  return (
    progress(frame, change - 10, change - 1) -
    progress(frame, change, change + recovery)
  );
}

function ambience(frame: number) {
  return (
    progress(frame, flashback - 9, flashback + 9) -
    progress(frame, morning - 9, morning + 9)
  );
}

export function BukanKeponakanLagi() {
  const f = useCurrentFrame(),
    opening = f < flashback,
    night = !opening && f < morning;
  const intoNight = focusShift(f, flashback, 14);
  const intoMorning = focusShift(f, morning, 10);
  const blur = intoNight + intoMorning;
  return (
    <AbsoluteFill style={{ background: "#08101c" }}>
      <AbsoluteFill
        style={
          blur > 0
            ? {
                filter: `blur(${blur * 26}px)`,
                transform: `scale(${1 + blur * 0.055})`,
              }
            : undefined
        }
      >
        <StudioCanvas3D
          width={1080}
          height={1920}
          cinematicToneMapping
          toneMappingExposure={night ? 1.17 : 1.04}
        >
          <ThreePointLighting3D
            mood={night ? "night_overtime" : "office_day"}
            keyPosition={[-2.4, 4.4, 3.6]}
            rimPosition={[2.2, 3.4, -1.8]}
          />
          <ambientLight intensity={night ? 0.36 : 0.19} color="#d9edff" />
          {night ? (
            <>
              <pointLight
                position={[1.95, 1.85, 0.85]}
                intensity={2.2}
                distance={5.2}
                color="#93c5fd"
              />
              <Night />
            </>
          ) : (
            f < cut && (
              <Sequence layout="none" from={opening ? 0 : morning}>
                <Audit opening={opening} />
              </Sequence>
            )
          )}
        </StudioCanvas3D>
      </AbsoluteFill>
      {blur > 0 && (
        <AbsoluteFill
          style={{
            opacity: 0.72 * blur * blur,
            background: intoNight
              ? "radial-gradient(ellipse at 27% 43%, #a76538, #342336 52%, #091124)"
              : "radial-gradient(ellipse at 65% 38%, #d0deea, #657c9b 56%, #243451)",
          }}
        />
      )}
      <Graphics />
      <Sequence from={cut}>
        <CliffhangerEndCard />
      </Sequence>
      {episode.scenes.map((scene, i) => (
        <Sequence
          key={scene.id}
          name={scene.name}
          layout="none"
          from={[0, nightStart, decision, morning][i] + scene.voDelayFrames}
          durationInFrames={scene.voDurationFrames}
        >
          <Audio
            src={staticFile(
              scene === testimony
                ? scene.audioFile.replace(".mp3", ".eq.wav")
                : scene.audioFile,
            )}
          />
          <FloatingCaptions
            captions={captions(scene)}
            showSpeakerLabel
            speakerColors={S3_EP05_SPEAKER_COLORS}
            style={{
              bottom: 456,
              left: 70,
              right: 145,
              filter: "drop-shadow(0 6px 14px #000c)",
            }}
          />
        </Sequence>
      ))}
      {cues.map(([start, length, name, volume, source = office, rate = 1]) => (
        <Sequence
          key={name + start}
          layout="none"
          from={start}
          durationInFrames={length}
        >
          <Audio
            src={staticFile("episodes/" + source + "/sfx/" + name + ".wav")}
            volume={
              start === flashback - 9
                ? (local) => volume * ambience(start + local)
                : name === "sfx_office_ambience"
                  ? (local) => volume * (1 - ambience(start + local))
                  : volume
            }
            playbackRate={rate}
            loop={length > 300}
            loopVolumeCurveBehavior="extend"
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
