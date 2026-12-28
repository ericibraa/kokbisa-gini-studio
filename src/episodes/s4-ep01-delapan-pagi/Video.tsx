import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import {
  S3_EP05_EMPHASIS_WORDS,
  S3_EP05_EMPHASIS_PHRASES,
} from "../s3-ep05-posisi-berbalik/data";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  Series,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { episode, cliffFrames, type Scene } from "../../data/s4_ep1";
import { S3HookHeadline } from "../../shared/components/Season3Overlays";
import {
  ClockHUD,
  CliffhangerEndCard,
  TimeSkipCard,
} from "../../shared/components/Season2Overlays";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import {
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { MeetingRoomSet } from "../../shared/three/sets/MeetingRoomSet3D";
import { Audit } from "./scenes/Audit";
import { Entrance } from "./scenes/Entrance";
import { Nusantara } from "./scenes/Nusantara";
import { VERIFIKASI_TIMESKIP_FRAMES, Verifikasi } from "./scenes/Verifikasi";

const colors: Record<string, string> = {
  "Pak Hendra": "#c4b5fd",
  "Bu Sinta": "#fbcfe8",
  "Audit Pusat": "#fda4af",
  "Mas Dimas": "#5eead4",
  Ijal: "#fde047",
};

function Subtitles({ scene }: { scene: Scene }) {
  return (
    <Sequence from={scene.voDelayFrames}>
      <FloatingCaptions
        captions={scene.captions}
        showSpeakerLabel
        speakerColors={colors}
        emphasisWords={S3_EP05_EMPHASIS_WORDS}
        emphasisPhrases={S3_EP05_EMPHASIS_PHRASES}
        style={{
          bottom: 420,
          left: 60,
          right: 60,
          filter: "drop-shadow(0 6px 14px rgba(0,0,0,.86))",
        }}
      />
    </Sequence>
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
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 62%, rgba(8,16,28,0) 32%, rgba(8,16,28,0.68) 84%, rgba(5,10,20,0.92) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 680,
          background:
            "linear-gradient(180deg, rgba(6,12,24,0.94) 0%, rgba(6,12,24,0.72) 58%, rgba(6,12,24,0) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 360,
          background:
            "linear-gradient(0deg, rgba(6,12,24,0.92) 0%, rgba(127,29,29,0.24) 52%, rgba(6,12,24,0) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 118,
          left: 52,
          right: 52,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          fontFamily: displayFont,
          fontWeight: 800,
          color: "white",
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "rgba(15, 23, 42, 0.9)",
            border: "3px solid rgba(253, 224, 71, 0.85)",
            borderRadius: 999,
            padding: "8px 28px",
            fontSize: 30,
            letterSpacing: 3,
            color: "#fde047",
            boxShadow: "0 10px 26px rgba(0,0,0,0.5)",
          }}
        >
          SEASON 4 • EP 1 • TUTUP BUKU
        </div>
        <div
          style={{
            marginTop: 22,
            display: "inline-block",
            fontFamily: monoFont,
            background: "linear-gradient(180deg, #dc2626 0%, #991b1b 100%)",
            border: "4px solid #fca5a5",
            borderRadius: 22,
            fontSize: 138,
            lineHeight: 1.04,
            padding: "6px 38px",
            boxShadow:
              "0 10px 0 #5c0b16, 0 22px 44px rgba(0,0,0,0.68), 0 0 36px rgba(239,68,68,0.45)",
          }}
        >
          07:58
        </div>
        <div
          style={{
            marginTop: 24,
            width: "100%",
            borderRadius: 26,
            background: "rgba(10, 18, 34, 0.92)",
            border: "3px solid rgba(255,255,255,0.16)",
            padding: "20px 24px 24px",
            lineHeight: 1.08,
            fontSize: 80,
            boxShadow: "0 20px 44px rgba(0,0,0,0.68)",
          }}
        >
          3 STAF RESIGN,
          <br />
          <span style={{ color: "#fde047", fontSize: 68 }}>
            BOS DIPANGGIL AUDIT
          </span>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 112,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "rgba(127, 29, 29, 0.92)",
            border: "3px solid #fde047",
            borderRadius: 16,
            padding: "12px 30px",
            fontFamily: displayFont,
            fontWeight: 800,
            fontSize: 36,
            letterSpacing: 2,
            color: "#fffbeb",
            boxShadow: "0 14px 32px rgba(0,0,0,0.7)",
          }}
        >
          RAPAT AUDIT DIMULAI 08:00
        </div>
      </div>
    </>
  );
}

function Stage({ scene, cover = false }: { scene: Scene; cover?: boolean }) {
  const f = useCurrentFrame();
  const morning = scene.id === "s2_nusantara";
  const verifikasi = scene.id === "s4_verifikasi";
  const entrance =
    scene.id === "s1_audit" && f < scene.speakerTurns[0].endFrame - 3;
  const ending =
    verifikasi && f >= scene.durationInFrames - cliffFrames;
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
      ) : verifikasi && f < VERIFIKASI_TIMESKIP_FRAMES ? (
        <TimeSkipCard
          title="KEESOKAN PAGI"
          subtitle="VERIFIKASI AUDIT • 08:00"
          subtitleFontSize={44}
          accentColor="#fda4af"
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
              ) : verifikasi ? (
                <Verifikasi scene={scene} />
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
export const Scene04 = () => <Stage scene={episode.scenes[3]} />;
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
