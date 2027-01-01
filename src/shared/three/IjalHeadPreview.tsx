import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MathUtils } from "three";
import { IjalCharacter3D, type IjalCharacterProps } from "./IjalCharacter3D";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";
import { displayFont, bodyFont } from "../lib/fonts";

const labels = ["A   Organik", "B   Premium", "C   Klasik", "D   Gelombang"];
const angles = ["Depan", "Tiga perempat"];
const beats = ["Netral", "Senyum", "Kaget", "Lirik", "Kedip", "Sedih", "Tawa"];
const duration = 30;
const cycle = duration * beats.length;
export const headFrames = cycle * angles.length;
const camera: [number, number, number] = [0, 1.421, 1.968];

export function classicReviewPose(frame: number): IjalCharacterProps {
  const f = frame % cycle;
  const rise = (a: number, b: number) => MathUtils.smoothstep(f, a, b);
  const gesture = (start: number) =>
    rise(start, start + 9) - rise(start + 21, start + 30);
  const smile = gesture(30),
    surprise = gesture(60),
    gaze = gesture(90),
    sad = gesture(150),
    laugh = gesture(180);
  const closed = rise(130, 134) - rise(136, 142);
  const bounce = Math.sin(f * 0.46) * laugh;
  return {
    bodyVariant: "premium",
    season3Quality: true,
    outfit: "casual",
    fittedHoodie: true,
    rotation: [0, frame >= cycle ? -0.7 : 0, 0],
    feeling: { smile: smile - sad + laugh, surprise, doubt: 0, laugh },
    mouthPreset:
      f >= 60 && f < 90
        ? "shock_o"
        : f >= 180 || (f >= 30 && f < 60)
          ? "smile"
          : "neutral",
    mouthOpen: 0.33 * smile + 0.75 * surprise + 0.8 * laugh + 0.15 * bounce,
    browLift: 0.006 * smile + 0.014 * surprise + 0.011 * sad,
    headPitch: 0.088 * sad - 0.05 * surprise - 0.056 * laugh + 0.025 * bounce,
    eyeGaze: [0.97 * gaze, -0.51 * sad + 0.12 * surprise],
    acting: {
      eyeOpen: (1 - 0.92 * closed) * (1 - 0.7 * laugh - 0.15 * sad),
      headRoll: 0.043 * smile - 0.05 * sad,
    },
  };
}

export function IjalHeadPreview() {
  const frame = useCurrentFrame(),
    common = classicReviewPose(frame);
  return (
    <AbsoluteFill
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        background: "#cebfb5",
        fontFamily: bodyFont,
      }}
    >
      {labels.map((label, index) => (
        <div
          key={label}
          style={{
            position: "relative",
            width: 800,
            height: 720,
            background: "radial-gradient(#fff7e7,#eee2d6)",
            boxShadow: "inset 0 0 0 1px #d3c3b8",
          }}
        >
          <StudioCanvas3D
            width={800}
            height={720}
            cinematicToneMapping
            toneMappingExposure={1.15}
            camera={{ position: camera, fov: 31 }}
          >
            <CameraRig position={camera} target={[0, 1.393, 0]} fov={31} />
            <hemisphereLight args={["#ffefe3", "#ffcfb9", 1.09]} />
            <directionalLight
              position={[-2, 3.3, 3]}
              intensity={1.8}
              color="#fff2d9"
              castShadow
              shadow-mapSize-width={1536}
              shadow-mapSize-height={1536}
              shadow-bias={-0.0004}
              shadow-normalBias={0.005}
              shadow-camera-left={-1.44}
              shadow-camera-right={1.44}
              shadow-camera-top={2.2}
              shadow-camera-bottom={-0.84}
            />
            <directionalLight
              position={[2.5, 1.6, 2]}
              intensity={0.94}
              color="#dbeaff"
            />
            <directionalLight
              position={[1.2, 2, -1.7]}
              intensity={2.73}
              color="#ffdbac"
            />
            <IjalCharacter3D
              {...common}
              bodyVariant={index === 0 ? "organic" : "premium"}
              headStudy={
                index === 2 ? "classic" : index === 3 ? "wave" : undefined
              }
            />
          </StudioCanvas3D>
          <div
            style={{
              position: "absolute",
              top: 24,
              left: 24,
              fontSize: 24,
              fontFamily: displayFont,
              padding: "8px 20px",
              borderRadius: 28,
              color: "#fff9ef",
              background: ["#463a4c", "#644299", "#12736b", "#994d2a"][index],
            }}
          >
            {label}
          </div>
          <div
            style={{
              position: "absolute",
              right: 25,
              bottom: 23,
              textAlign: "right",
              fontWeight: 700,
              color: "#53455b",
              fontSize: 19,
            }}
          >
            {angles[Math.floor(frame / cycle)]}
            <br />
            <span style={{ fontFamily: displayFont, fontSize: 26 }}>
              {beats[Math.floor((frame % cycle) / duration)]}
            </span>
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
}
