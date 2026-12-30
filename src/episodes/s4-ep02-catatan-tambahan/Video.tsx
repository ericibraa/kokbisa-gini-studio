import {
  AbsoluteFill,
  Series,
  Sequence,
  useCurrentFrame,
  staticFile,
} from "remotion";
import { Audio } from "@remotion/media";
import {
  episode,
  pressure,
  call,
  choice,
  cliff,
  testimony,
  testimonyStart,
  proofStart,
  proofEnd,
  captions,
  type Scene,
} from "../../data/s4_ep2";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { S3_EP05_SPEAKER_COLORS } from "../s3-ep05-posisi-berbalik/data";
import {
  CliffhangerEndCard,
  TimeSkipCard,
} from "../../shared/components/Season2Overlays";
import {
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { Office } from "./Office";
import { Testimony } from "./Testimony";
import { Call, atHome } from "./Call";
import { Morning, Messages, LogTambahanOverlay } from "./Graphics";
import { Sound } from "./Sound";

function SceneView({ scene }: { scene: Scene }) {
  const f = useCurrentFrame();
  const morning = scene === pressure;
  const ending = scene === testimony && f >= testimony.durationInFrames - cliff;
  const skip = scene === call && f < call.voDelayFrames;
  return (
    <AbsoluteFill style={{ color: "white" }}>
      {ending ? (
        <Sequence from={testimony.durationInFrames - cliff}>
          <CliffhangerEndCard />
        </Sequence>
      ) : scene === testimony && f < testimony.voDelayFrames ? (
        <TimeSkipCard
          title="KEESOKAN PAGINYA"
          subtitle="VERIFIKASI AUDIT • 08:00"
          subtitleFontSize={44}
          accentColor="#fda4af"
        />
      ) : skip ? (
        <TimeSkipCard
          title="SORE HARINYA"
          subtitle="DEPAN KANTOR"
          subtitleFontSize={43}
        />
      ) : (
        <>
          {morning && <Morning f={f} />}
          {scene === testimony && f >= proofStart && f < proofEnd && (
            <LogTambahanOverlay />
          )}
          {scene === choice && <Messages f={f} />}
        </>
      )}
      <Sequence
        layout="none"
        from={scene.voDelayFrames}
        durationInFrames={scene.voDurationFrames}
      >
        <Audio src={staticFile(scene.audioFile)} />
        <FloatingCaptions
          captions={captions(scene)}
          showSpeakerLabel
          speakerColors={S3_EP05_SPEAKER_COLORS}
          style={{
            bottom: 456,
            left: 70,
            right: 145,
            filter: "drop-shadow(0 6px 14px rgba(0,0,0,.86))",
          }}
        />
      </Sequence>
    </AbsoluteFill>
  );
}
// One WebGL context remains mounted when Studio seeks across the scene cuts.
// Local frames drive both the pose and the speaker envelopes.
export function CatatanTambahan() {
  const f = useCurrentFrame();
  const desk = pressure.durationInFrames + call.durationInFrames;
  const morning = f < pressure.durationInFrames;
  const outside = !morning && f < desk;
  const audit = f >= testimonyStart;
  const home = outside && atHome(f - pressure.durationInFrames);
  const start = audit
    ? testimonyStart
    : morning
      ? 0
      : outside
        ? pressure.durationInFrames
        : desk;
  const card =
    (audit && f < start + testimony.voDelayFrames) ||
    (outside && f < start + call.voDelayFrames) ||
    f >= episode.totalDurationInFrames - cliff;
  return (
    <AbsoluteFill style={{ background: "#08101c" }}>
      <StudioCanvas3D
        width={1080}
        height={1920}
        cinematicToneMapping
        toneMappingExposure={audit ? 1.04 : morning ? 1.16 : 1.13}
      >
        {!home && (
          <>
            <ThreePointLighting3D
              mood={audit || morning ? "office_day" : "sunset_orange"}
              keyPosition={[-2.4, 4.4, 3.6]}
              rimPosition={[2.2, 3.4, -1.8]}
            />
            <ambientLight
              intensity={audit ? 0.19 : 0.46}
              color={audit || morning ? "#d9edff" : "#ffedd5"}
            />
          </>
        )}
        {!card && (
          <Sequence layout="none" from={start} name="Kamera dan acting">
            {audit ? (
              <Testimony />
            ) : outside ? (
              <Call />
            ) : (
              <Office morning={morning} />
            )}
          </Sequence>
        )}
      </StudioCanvas3D>
      <Series>
        {episode.scenes.map((scene) => (
          <Series.Sequence
            key={scene.id}
            name={scene.name}
            durationInFrames={scene.durationInFrames}
          >
            <SceneView scene={scene} />
          </Series.Sequence>
        ))}
      </Series>
      <Sound />
    </AbsoluteFill>
  );
}
