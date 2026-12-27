import { Audio } from "@remotion/media";
import { AbsoluteFill, Series, staticFile, useCurrentFrame } from "remotion";
import { episode, cliffFrames, type Scene } from "../../data/s4_ep1";
import { S3HookHeadline } from "../../shared/components/Season3Overlays";
import {
  ClockHUD,
  CliffhangerEndCard,
  TimeSkipCard,
} from "../../shared/components/Season2Overlays";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";
import {
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { MeetingRoomSet } from "../../shared/three/sets/MeetingRoomSet3D";
import { Audit } from "./scenes/Audit";
import { Entrance } from "./scenes/Entrance";
import { Nusantara } from "./scenes/Nusantara";

const colors: Record<string, string> = {
  "Pak Hendra": "#c4b5fd",
  "Bu Sinta": "#fbcfe8",
  "Audit Pusat": "#fda4af",
  "Mas Dimas": "#5eead4",
  Ijal: "#fde047",
};

function Subtitles({ scene }: { scene: Scene }) {
  const ms = ((useCurrentFrame() - scene.voDelayFrames) * 1000) / episode.fps;
  const words = scene.captions;
  const index = words.findIndex(
    (w, i) =>
      ms >= w.startMs &&
      ms < Math.min(words[i + 1]?.startMs ?? Infinity, w.endMs + 160),
  );
  if (index < 0) return null;
  const word = words[index];
  // Build short groups, breaking before the next name to preserve the reveal.
  let start = 0,
    stop = 0;
  while (stop <= index) {
    start = stop++;
    while (
      stop < words.length &&
      stop - start < 3 &&
      words[stop].speaker === words[start].speaker &&
      !/[.!?,]$/.test(words[stop - 1].text) &&
      words
        .slice(start, stop + 1)
        .map((w) => w.text)
        .join("").length <= 22 &&
      !/^(Lole|Raka)/i.test(words[stop].text.trim())
    )
      stop++;
  }
  const color = colors[word.speaker];
  const pending = scene.speakerTurns.some(
    (turn) =>
      "pendingTts" in turn &&
      turn.pendingTts &&
      ms >= turn.startMs &&
      ms < turn.endMs,
  );
  return (
    <div
      style={{
        position: "absolute",
        bottom: 456,
        left: 68,
        right: 148,
        textAlign: "center",
        fontFamily: bodyFont,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "12px 26px 19px",
          background: "#08111ef2",
          borderRadius: 26,
          boxShadow: "0 8px 24px #0004",
        }}
      >
        <span
          style={{
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 2,
            color,
            textTransform: "uppercase",
          }}
        >
          {word.speaker}
          {pending ? " • VO BELUM TERSEDIA" : ""}
        </span>
        <div style={{ fontWeight: 800, fontSize: 56, lineHeight: 1.26 }}>
          {words.slice(start, stop).map((w, i) => (
            <span
              key={i}
              style={{ color: i + start === index ? color : "white" }}
            >
              {i ? " " : ""}
              {w.text.trim()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Hook({ cover }: { cover: boolean }) {
  if (!cover)
    return (
      <>
        <div
          style={{
            position: "absolute",
            right: 150,
            top: 174,
            transform: "scale(2.2)",
            transformOrigin: "top right",
          }}
        >
          <div
            style={{ position: "absolute", right: -64, top: -156, width: 350 }}
          >
            <ClockHUD
              timeText="07:58"
              subLabel="RUANG RAPAT"
              accentColor="#ff6477"
            />
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            top: 346,
            left: 0,
            width: 800,
            transform: "scale(1.28)",
            transformOrigin: "top left",
          }}
        >
          <S3HookHeadline
            text={"3 STAF RESIGN,\nBOS DIPANGGIL AUDIT"}
            top={0}
            exitFrame={90}
          />
        </div>
      </>
    );
  return (
    <div
      style={{
        position: "absolute",
        top: 260,
        left: 70,
        right: 148,
        textAlign: "center",
        fontFamily: displayFont,
        fontWeight: 700,
        color: "white",
      }}
    >
      <div
        style={{
          display: "inline-block",
          fontFamily: monoFont,
          background: "#b31632",
          borderRadius: 18,
          fontSize: 166,
          padding: "0 28px",
          boxShadow: "0 6px 0 #6f1027",
        }}
      >
        07:58
      </div>
      <div
        style={{
          marginTop: 20,
          borderRadius: 22,
          background: "#0d192bf5",
          padding: "18px 0 22px",
          lineHeight: 1.06,
          fontSize: 82,
        }}
      >
        3 STAF RESIGN,
        <br />
        <span style={{ color: "#ffe28b", fontSize: 69 }}>
          BOS DIPANGGIL AUDIT
        </span>
      </div>
    </div>
  );
}

function Stage({ scene, cover = false }: { scene: Scene; cover?: boolean }) {
  const f = useCurrentFrame();
  const morning = scene.id === "s2_nusantara";
  const entrance =
    scene.id === "s1_audit" && f < scene.speakerTurns[0].endFrame - 3;
  const ending =
    scene.id === "s3_saksi" && f >= scene.durationInFrames - cliffFrames;
  return (
    <AbsoluteFill style={{ background: "#08101c", color: "white" }}>
      {!cover && (
        <Audio src={staticFile(scene.audioFile.replace(".mp3", ".mix.wav"))} />
      )}
      {ending ? (
        <CliffhangerEndCard />
      ) : morning && f < scene.voDelayFrames ? (
        <TimeSkipCard
          title="SEMENTARA DI"
          subtitle="PT NUSANTARA"
          subtitleFontSize={52}
          accentColor="#5eead4"
        />
      ) : (
        <StudioCanvas3D
          width={1080}
          height={1920}
          cinematicToneMapping
          toneMappingExposure={morning ? 1.1 : 1.04}
        >
          <ThreePointLighting3D
            mood={morning ? "morning_bright" : "office_day"}
            keyPosition={[-2.4, 4.4, 3.6]}
            rimPosition={[2.2, 3.4, -1.8]}
          />
          <ambientLight
            intensity={morning ? 0.32 : 0.19}
            color={morning ? "#fffbeb" : "#d9edff"}
          />
          {morning ? (
            <Nusantara scene={scene} />
          ) : (
            <>
              <MeetingRoomSet
                preset="hrd_formal"
                boardHighlight="EVALUASI DIVISI"
                season3Quality
              />
              {entrance ? (
                <Entrance
                  cover={cover}
                  duration={scene.speakerTurns[0].endFrame - 3}
                />
              ) : (
                <Audit scene={scene} />
              )}
            </>
          )}
        </StudioCanvas3D>
      )}
      {entrance && f < 90 && <Hook cover={cover} />}
      {!cover && !ending && <Subtitles scene={scene} />}
    </AbsoluteFill>
  );
}

export const Scene01 = () => <Stage scene={episode.scenes[0]} />;
export const Scene02 = () => <Stage scene={episode.scenes[1]} />;
export const Scene03 = () => <Stage scene={episode.scenes[2]} />;
export const Thumbnail = () => <Stage scene={episode.scenes[0]} cover />;
export const Video = () => (
  <Series>
    {episode.scenes.map((scene) => (
      <Series.Sequence
        key={scene.id}
        durationInFrames={scene.durationInFrames}
        name={scene.name}
      >
        <Stage scene={scene} />
      </Series.Sequence>
    ))}
  </Series>
);
