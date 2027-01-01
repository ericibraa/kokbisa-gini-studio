import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MathUtils } from "three";
import { displayFont, bodyFont } from "../lib/fonts";
import { IjalCharacter3D } from "./IjalCharacter3D";
import { classicReviewPose } from "./IjalHeadPreview";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";
import { Neighborhood } from "./sets/lane/Neighborhood";
import { MiniatureLens } from "./universe/MiniatureLens";

export const twoBlockFrames = 420;
const camera: [number, number, number] = [0.98, 1.42, 5.27];
const areas = ["home", "terrace"] as const;
const angles = [
  "Depan",
  "Tiga perempat",
  "Samping",
  "Belakang",
  "Samping",
  "Tiga perempat",
  "Depan",
];
const turns = [
  0,
  -0.73,
  -Math.PI / 2,
  -Math.PI,
  -Math.PI * 1.5,
  -Math.PI * 2 + 0.73,
  -Math.PI * 2,
];
const morning = [
  "Netral",
  "Senyum",
  "Kaget",
  "Lirik",
  "Kedip",
  "Sedih",
  "Tawa",
];

export function IjalTwoBlockPreview() {
  const frame = useCurrentFrame();
  const afternoon = frame >= 210,
    t = frame % 210,
    shot = Math.floor(t / 30);
  const yaw = afternoon
    ? MathUtils.lerp(
        turns[shot],
        turns[Math.min(shot + 1, 6)],
        MathUtils.smoothstep(t % 30, 15, 30),
      )
    : -0.73 * MathUtils.smoothstep(t, 78, 102);
  const common = classicReviewPose(afternoon ? (shot === 6 ? t - 60 : 0) : t);
  const caption = afternoon
    ? shot === 6
      ? "Kedip · Depan"
      : angles[shot]
    : morning[shot];
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        background: "#342737",
        fontFamily: bodyFont,
      }}
    >
      {(["classic", "twoBlock"] as const).map((study, i) => (
        <div
          key={study}
          style={{ position: "relative", width: 800, height: 900 }}
        >
          <StudioCanvas3D
            width={800}
            height={900}
            camera={{ position: camera, fov: 32 }}
            cinematicToneMapping
            toneMappingExposure={1.08}
            fullQualityPass={
              <MiniatureLens focus={1.83} profile="cinematic" smoothAO />
            }
          >
            <CameraRig position={camera} target={[0.98, 1.38, 3.1]} fov={32} />
            <Neighborhood
              areas={areas}
              quality={afternoon ? "sore" : "pagi"}
              patio
              profile="cinematic"
            >
              <IjalCharacter3D
                {...common}
                headStudy={study}
                position={[0.98, 0, 3.1]}
                rotation={[0, yaw, 0]}
              />
            </Neighborhood>
          </StudioCanvas3D>
          <div
            style={{
              position: "absolute",
              top: 28,
              left: 28,
              color: "#fff9ee",
              background: i ? "#18635b" : "#493654",
              fontFamily: displayFont,
              fontSize: 26,
              borderRadius: 34,
              padding: "10px 24px",
            }}
          >
            {i ? "C   Two-block" : "C   Klasik"}
          </div>
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          width: 2,
          left: 799,
          top: 0,
          bottom: 74,
          background: "#fff3dcaa",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: 74,
          padding: "0 36px",
          boxSizing: "border-box",
          fontSize: 26,
          color: "#fff9ed",
          background: "#2b223a",
        }}
      >
        <b style={{ fontFamily: displayFont }}>
          Ijal <span style={{ color: "#f8bc73" }}>· 2.5B.2</span>
        </b>
        <b>{caption}</b>
        <span>Gang · {afternoon ? "Sore" : "Pagi"}</span>
      </div>
    </AbsoluteFill>
  );
}
