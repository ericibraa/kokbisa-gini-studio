import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { IjalCharacter3D } from "./IjalCharacter3D";
import {
  LoleCharacter3D,
  MasDimasCharacter3D,
  PakHendraCharacter3D,
} from "./OfficeCharacters3D";
import { MeetingRoomSet, OfficeRollingChair3D } from "./sets/MeetingRoomSet3D";
import { OfficeDeskSet } from "./sets/OfficeDeskSet3D";
import { CameraRig, StudioCanvas3D, ThreePointLighting3D } from "./StudioBase3D";

export type OfficeContrastMode =
  | "meeting_legacy"
  | "meeting_nusantara"
  | "desk_legacy"
  | "desk_nusantara";

export type OfficeContrastPreviewProps = {
  readonly mode?: OfficeContrastMode;
};

const LABELS: Record<OfficeContrastMode, { readonly title: string; readonly sub: string; readonly isNew: boolean }> = {
  meeting_legacy: { title: "KANTOR LAMA • BOSS OFFICE", sub: "Malam • Tertekan & Tertutup", isNew: false },
  meeting_nusantara: { title: "PT NUSANTARA • MEETING ROOM", sub: "Modern Bright • Hangat & Lega", isNew: true },
  desk_legacy: { title: "KANTOR LAMA • KUBIKEL LEMBUR", sub: "Sekat Tinggi • Tumpukan Map", isNew: false },
  desk_nusantara: { title: "PT NUSANTARA • OPEN-SPACE", sub: "Pagi Cerah • Bersih & Sehat", isNew: true },
};

export const OfficeContrastPreview: React.FC<OfficeContrastPreviewProps> = ({
  mode = "meeting_nusantara",
}) => {
  const { width, height } = useVideoConfig();
  const info = LABELS[mode];

  const isMeeting = mode === "meeting_legacy" || mode === "meeting_nusantara";
  const camPos: [number, number, number] = isMeeting
    ? mode === "meeting_legacy"
      ? [0.45, 1.56, 2.7]
      : [0.35, 1.66, 3.15]
    : [0.32, 1.58, 2.55];
  const target: [number, number, number] = isMeeting
    ? mode === "meeting_legacy"
      ? [-0.15, 1.28, -0.55]
      : [-0.25, 1.38, -0.75]
    : [0.15, 1.12, -0.65];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={mode === "meeting_legacy" ? 1.05 : 1.08}
        camera={{ position: camPos, fov: 44 }}
      >
        <CameraRig position={camPos} target={target} fov={44} />

        {mode === "meeting_legacy" && (
          <>
            <ThreePointLighting3D mood="tense_dim" />
            <ambientLight intensity={0.42} color="#94a3b8" />
            <MeetingRoomSet
              preset="boss_office"
              season3Quality
              nightMode
              showResignationLetter={false}
            />
            <OfficeRollingChair3D position={[-0.25, 0, -1.32]} rotation={[0, 0.14, 0]} />
            <PakHendraCharacter3D
              position={[-0.25, 0, -1.16]}
              rotation={[0, 0.16, 0]}
              scale={1.06}
              expression="neutral"
              pose="idle"
              season3Quality
            />
          </>
        )}

        {mode === "meeting_nusantara" && (
          <>
            <ThreePointLighting3D
              mood="morning_bright"
              keyPosition={[-2.4, 4.4, 3.6]}
              rimPosition={[2.0, 3.2, -1.8]}
            />
            <ambientLight intensity={0.26} color="#fff7eb" />
            <MeetingRoomSet
              preset="modern_bright"
              season3Quality
              showResignationLetter={false}
              doorOpenAngle={0.28}
            />
            <OfficeRollingChair3D
              position={[-0.65, 0, -1.3]}
              rotation={[0, 0.18, 0]}
              seatColor="#334155"
              backColor="#5c7d78"
            />
            <OfficeRollingChair3D
              position={[0.62, 0, -1.3]}
              rotation={[0, -0.22, 0]}
              seatColor="#334155"
              backColor="#5c7d78"
            />
            <MasDimasCharacter3D
              position={[-0.65, 0, -1.28]}
              rotation={[0, 0.24, 0]}
              expression="warm"
              pose="sitting_idle"
              season3Quality
            />
            <IjalCharacter3D
              position={[0.62, 0, -1.28]}
              rotation={[0, -0.26, 0]}
              expression="proud"
              pose="sitting_idle"
              showLanyard
              season3Quality
            />
          </>
        )}

        {mode === "desk_legacy" && (
          <>
            <ThreePointLighting3D mood="tense_dim" />
            <ambientLight intensity={0.44} color="#94a3b8" />
            <pointLight position={[0.45, 1.9, 1.35]} intensity={1.8} color="#cbd5e1" distance={5.5} decay={1.4} />
            <OfficeDeskSet
              officeVariant="legacy"
              mood="night_overtime"
              overtimeLevel={2}
              phoneLit
            />
            <LoleCharacter3D
              position={[0.75, 0.08, 0.08]}
              rotation={[0, -0.18, 0]}
              expression="serious"
              pose="sitting_coffee"
              season3Quality
            />
          </>
        )}

        {mode === "desk_nusantara" && (
          <>
            <ThreePointLighting3D
              mood="morning_bright"
              keyPosition={[-2.4, 4.2, 3.4]}
              rimPosition={[2.0, 3.2, -1.8]}
            />
            <ambientLight intensity={0.28} color="#fff7eb" />
            <OfficeDeskSet
              officeVariant="nusantara"
              mood="morning_bright"
              overtimeLevel={0}
            />
            <IjalCharacter3D
              position={[0.75, 0.08, 0.08]}
              rotation={[0, -0.18, 0]}
              expression="proud"
              pose="sitting_typing"
              showLanyard
              season3Quality
            />
          </>
        )}
      </StudioCanvas3D>

      <div
        style={{
          position: "absolute",
          top: 26,
          left: 26,
          right: 26,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        }}
      >
        <div
          style={{
            padding: "9px 18px",
            borderRadius: 999,
            backgroundColor: info.isNew ? "#064e3b" : "#1e293b",
            border: `2px solid ${info.isNew ? "#34d399" : "#f59e0b"}`,
            color: "#f8fafc",
            fontWeight: 800,
            fontSize: 19,
            letterSpacing: "0.04em",
          }}
        >
          {info.title}
        </div>
        <div
          style={{
            padding: "7px 14px",
            borderRadius: 10,
            backgroundColor: "rgba(15, 23, 42, 0.8)",
            color: "#fde68a",
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          {info.sub}
        </div>
      </div>
    </AbsoluteFill>
  );
};
