import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import {
  scenes,
  decision,
  cardFrames,
  endCard,
  duration,
} from "../../data/s4_ep4";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { CliffhangerEndCard } from "../../shared/components/Season2Overlays";
import { displayFont, bodyFont } from "../../shared/lib/fonts";
import {
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { progress } from "../../shared/three/universe/blocking";
import { Room } from "./Room";

function AuditDecisionCard() {
  return (
    <AbsoluteFill
      style={{
        background: "#081222c9",
        justifyContent: "center",
        fontFamily: bodyFont,
        fontWeight: 800,
        color: "white",
      }}
    >
      <div
        style={{
          margin: "0 146px 70px 72px",
          background: "#101e32",
          border: "3px solid #597087",
          borderRadius: 34,
          overflow: "hidden",
          boxShadow: "0 30px 70px #0007",
          textAlign: "center",
        }}
      >
        <div
          style={{
            padding: "32px 8px",
            fontSize: 36,
            background: "#e4eaf0",
            color: "#142236",
          }}
        >
          AUDIT INTERNAL • KEPUTUSAN SEMENTARA
        </div>
        <div style={{ padding: "54px 16px", fontSize: 45, lineHeight: 1.16 }}>
          WEWENANG HENDRA
          <div
            style={{
              fontFamily: displayFont,
              fontSize: 79,
              color: "#ffd568",
              marginTop: 18,
            }}
          >
            DINONAKTIFKAN
            <br />
            SEMENTARA
          </div>
        </div>
        <div
          style={{
            borderTop: "3px solid #405269",
            padding: "48px 14px",
            fontSize: 45,
          }}
        >
          PENGAWASAN DIREKTUR
          <div
            style={{
              fontFamily: displayFont,
              fontSize: 80,
              color: "#90e4f1",
              marginTop: 12,
            }}
          >
            DIEVALUASI
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

const office = "s3-ep05-posisi-berbalik";
const cues: [number, number, string, number, string?][] = [
  [480, 13, "soft_tap", 0.16, "igstory-hari-ibu-ijal"],
  [656, 33, "paper_slide", 0.19],
  [923, 19, "paper_slide", 0.066],
  [2847, 18, "paper_slide", 0.09],
  [decision, 20, "ui_pop", 0.08],
];
function Sound() {
  return (
    <>
      <Audio
        src={staticFile("episodes/" + office + "/sfx/sfx_office_ambience.wav")}
        loop
        loopVolumeCurveBehavior="extend"
        volume={(f) => 0.14 * (1 - progress(f, endCard - 6, duration - 1))}
      />
      {[866, 2084].map((start, i) => {
        const length = (i === 0 ? 1460 : 3183) - start;
        return (
          <Sequence
            key={start}
            from={start}
            durationInFrames={length}
            layout="none"
          >
            <Audio
              src={staticFile(
                "episodes/" + office + "/sfx/sfx_room_tension.wav",
              )}
              loop
              loopVolumeCurveBehavior="extend"
              volume={(f) =>
                0.105 *
                progress(f, 0, 58) *
                (1 - progress(f, length - 63, length))
              }
            />
          </Sequence>
        );
      })}
      {cues.map(([start, length, name, volume, source = office]) => (
        <Sequence
          key={start}
          from={start}
          durationInFrames={length}
          layout="none"
        >
          <Audio
            src={staticFile("episodes/" + source + "/sfx/sfx_" + name + ".wav")}
            volume={volume}
          />
        </Sequence>
      ))}
    </>
  );
}
export function SatuKeluarga() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#08101c" }}>
      {f < endCard && (
        <StudioCanvas3D
          width={1080}
          height={1920}
          cinematicToneMapping
          toneMappingExposure={1.04}
        >
          <ThreePointLighting3D
            mood="office_day"
            keyPosition={[-2.4, 4.4, 3.6]}
            rimPosition={[2.2, 3.4, -1.8]}
          />
          <ambientLight intensity={0.19} color="#d9edff" />
          <Room />
        </StudioCanvas3D>
      )}
      <Sequence durationInFrames={84}>
        <AbsoluteFill
          style={{
            background: "linear-gradient(#060e20dd,transparent 35%)",
            textAlign: "center",
            display: "block",
            paddingTop: 163,
            fontFamily: displayFont,
            fontSize: 87,
            fontWeight: 700,
            color: "white",
            lineHeight: 1.04,
            WebkitTextStroke: "12px #0b1324",
            paintOrder: "stroke fill",
            textShadow: "0 8px 18px #020617",
          }}
        >
          GILIRAN BOS
          <br />
          <span style={{ color: "#fde047" }}>MINTA DIBELA</span>
        </AbsoluteFill>
      </Sequence>
      {scenes.map((scene) => (
        <Sequence
          key={scene.id}
          name={scene.name}
          layout="none"
          from={scene.start + scene.voDelayFrames}
          durationInFrames={scene.voDurationFrames}
        >
          <Audio src={staticFile(scene.audio)} />
          <FloatingCaptions
            captions={scene.captions}
            showSpeakerLabel
            speakerColors={{
              "Pak Hendra": "#a78bfa",
              "Audit Pusat": "#5eead4",
              Direktur: "#fbbf24",
              "Bu Sinta": "#f9a8d4",
            }}
            style={{
              bottom: 456,
              left: 70,
              right: 145,
              filter: "drop-shadow(0 6px 14px #000c)",
            }}
          />
        </Sequence>
      ))}
      <Sequence from={decision} durationInFrames={cardFrames}>
        <AuditDecisionCard />
      </Sequence>
      <Sequence from={endCard}>
        <CliffhangerEndCard />
      </Sequence>
      <Sound />
    </AbsoluteFill>
  );
}
