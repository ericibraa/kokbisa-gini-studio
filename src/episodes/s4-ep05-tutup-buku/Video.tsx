import { AbsoluteFill, Sequence, useCurrentFrame, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import {
  scenes,
  corridor,
  newYear,
  street,
  ring,
  coffee,
  payoff,
  closing,
  duration,
  laughs,
} from "../../data/s4_ep5";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { S3_EP05_SPEAKER_COLORS } from "../s3-ep05-posisi-berbalik/data";
import {
  TimeSkipCard,
  PhoneChatOverlay,
} from "../../shared/components/Season2Overlays";
import {
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { progress as p } from "../../shared/three/universe/blocking";
import { displayFont, bodyFont } from "../../shared/lib/fonts";
import { Office, Hall } from "./Office";
import { Terrace } from "./Terrace";

const office = "s3-ep05-posisi-berbalik",
  tap = "igstory-hari-ibu-ijal",
  sip = "kar01-pujian-mahal";
const cues: [number, number, string, number, string?][] = [
  [0, newYear, "sfx_office_ambience", 0.13],
  [0, corridor, "sfx_room_tension", 0.115],
  [32, 9, "sfx_soft_tap", 0.28, tap],
  [36, 26, "sfx_paper_slide", 0.21],
  [90, 29, "sfx_paper_slide", 0.17],
  [corridor, 54, "sfx_footsteps_calm", 0.19],
  [corridor + 161, 21, "sfx_paper_slide", 0.12],
  [newYear, 14, "sfx_ui_pop", 0.15],
  [newYear, duration - newYear, "bgm_outro_warm", 0.105],
  [street, closing - street, "sfx_outdoor_breeze_city", 0.16],
  [coffee + 337, 26, "sfx-coffee-sip", 0.12, sip],
  [ring, 19, "sfx_phone_vibrate", 0.19],
  [ring + 2, 40, "sfx_wa_incoming", 0.22],
  [payoff + 301, 10, "sfx_soft_tap", 0.26, tap],
];
function Titles() {
  const f = useCurrentFrame();
  if (f < 83)
    return (
      <AbsoluteFill
        style={{
          background: "linear-gradient(#060e20eb,transparent 35%)",
          textAlign: "center",
          display: "block",
          paddingTop: 166,
          fontFamily: displayFont,
          fontSize: 81,
          fontWeight: 700,
          color: "white",
          lineHeight: 1.16,
          WebkitTextStroke: "12px #0b1324",
          paintOrder: "stroke fill",
          textShadow: "0 8px 18px #020617",
        }}
      >
        DULU IJAL YANG PERGI.
        <div
          style={{
            color: "#ffda57",
            fontSize: 60,
            whiteSpace: "nowrap",
            width: "120%",
            marginLeft: "-10%",
            transform: "scaleX(.83)",
          }}
        >
          SEKARANG BOSNYA KEHILANGAN KUASA.
        </div>
      </AbsoluteFill>
    );
  const hall = f >= corridor + 7 && f < corridor + 128;
  if ((f >= 83 && f < 140) || hall)
    return (
      <div
        style={{
          position: "absolute",
          top: 195,
          left: 75,
          background: "#0b1c30ef",
          color: "#ffdc79",
          fontFamily: displayFont,
          fontSize: 46,
          fontWeight: 600,
          borderLeft: "10px solid #f6b853",
          borderRadius: 16,
          padding: "18px 34px",
        }}
      >
        {hall ? (
          <>
            LORONG KANTOR
            <div style={{ color: "white" }}>
              Raka memilih mengajukan resign.
            </div>
          </>
        ) : (
          "AKSES NONAKTIF SEMENTARA"
        )}
      </div>
    );
  if (f >= ring + 45 && f < ring + 150)
    return (
      <PhoneChatOverlay
        contactName="Pesan masuk"
        contactInitials="✉"
        statusText=""
        avatarBg="#128477"
        bubbleFontSize={56}
        positionMode="upper-mid"
        enterFrame={ring + 35}
        messages={[
          {
            id: "2027",
            text: "SELAMAT TAHUN BARU!",
            timeStr: "",
            enterFrame: ring + 36,
          },
        ]}
      />
    );
  if (f < closing) return null;
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 116%,#b76143,#30354b 50%,#0a182b)",
        color: "#fff8e5",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: displayFont,
      }}
    >
      <div style={{ fontSize: 46, letterSpacing: 4, fontWeight: 600 }}>
        SAGA KANTOR LAMA — TAMAT.
      </div>
      <div
        style={{
          height: 5,
          width: 200,
          background: "#ffc85c",
          margin: "58px 0",
        }}
      />
      <div
        style={{
          fontSize: 91,
          lineHeight: 1,
          fontWeight: 700,
          transform:
            "scale(" + (0.95 + 0.05 * p(f, closing, closing + 24)) + ")",
        }}
      >
        SELAMAT
        <br />
        TAHUN BARU<div style={{ fontSize: 188, color: "#ffd372" }}>2027</div>
      </div>
      <div style={{ fontFamily: bodyFont, fontSize: 42, marginTop: 64 }}>
        Ijal, Lole &amp; @kokbisa.gini
      </div>
    </AbsoluteFill>
  );
}
export function TutupBuku() {
  const f = useCurrentFrame(),
    morning = f >= street;
  const dip = 1 - p(Math.abs(f - corridor), 0, 9);
  return (
    <AbsoluteFill style={{ background: "#0a182b" }}>
      {f < closing && (
        <AbsoluteFill
          style={{
            opacity: (1 - dip) * (1 - p(f, closing - 16, closing)),
            filter: dip ? "blur(" + dip * 18 + "px)" : undefined,
          }}
        >
          <StudioCanvas3D
            width={1080}
            height={1920}
            cinematicToneMapping
            toneMappingExposure={morning ? 1.17 : 1.065}
          >
            {!morning && (
              <>
                <ThreePointLighting3D
                  mood="office_day"
                  keyPosition={[-2.4, 4.4, 3.6]}
                  rimPosition={[2.2, 3.4, -1.8]}
                />
                <ambientLight intensity={0.23} color="#d9edff" />
              </>
            )}
            {f < corridor ? (
              <Office />
            ) : f < newYear ? (
              <Hall />
            ) : morning ? (
              <Terrace />
            ) : null}
          </StudioCanvas3D>
        </AbsoluteFill>
      )}
      <Sequence from={newYear} durationInFrames={street - newYear}>
        <TimeSkipCard
          title="1 JANUARI 2027"
          subtitle="AWAL TAHUN"
          subtitleFontSize={43}
        />
      </Sequence>
      <Titles />
      {scenes.map((scene) => (
        <Sequence
          key={scene.id}
          name={scene.name}
          layout="none"
          from={scene.start + scene.voDelayFrames}
          durationInFrames={scene.voDurationFrames}
        >
          <Audio src={staticFile(scene.audioFile)} />
          <FloatingCaptions
            captions={scene.captions}
            showSpeakerLabel
            speakerColors={S3_EP05_SPEAKER_COLORS}
            style={{
              bottom: f >= corridor + 263 && f < corridor + 361 ? 607 : 456,
              left: 70,
              right: 145,
              filter: "drop-shadow(0 6px 14px #000c)",
            }}
          />
        </Sequence>
      ))}
      {Object.entries(laughs).map(([name, cue]) => (
        <Sequence
          key={name}
          name={"Tawa " + name}
          layout="none"
          from={cue.start}
          durationInFrames={cue.durationInFrames}
        >
          <Audio
            src={staticFile(cue.audioFile)}
            volume={name === "together" ? 0.88 : 0.85}
          />
        </Sequence>
      ))}
      {cues.map(([start, length, name, volume, source = office]) => (
        <Sequence
          key={name + start}
          layout="none"
          from={start}
          durationInFrames={length}
        >
          <Audio
            src={staticFile("episodes/" + source + "/sfx/" + name + ".wav")}
            loop={length > 300}
            loopVolumeCurveBehavior="extend"
            volume={(local) =>
              volume * (1 - p(local, length - (length > 300 ? 60 : 4), length))
            }
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
