import type { QualityProfile } from "../sets/lane/quality";
import { MiniatureLens } from "./MiniatureLens";
import { z } from "zod";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { StudioCanvas3D } from "../StudioBase3D";
import { Neighborhood } from "../sets/lane/Neighborhood";
import { StreetLife } from "../sets/lane/StreetLife";
import { WarungActivity } from "../sets/lane/Warung";
import { morningSale } from "../sets/lane/trade";
import { ShotCamera, type Shot } from "./ShotCamera";
import type { Daytime } from "../sets/lane/Daylight";

export const visualSchema = z.object({
  view: z.enum(["banding", "V2.1C", "V2.2", "profil"]),
  light: z.enum(["otomatis", "pagi", "siang", "sore"]),
  labels: z.boolean(),
  lens: z.boolean(),
  profile: z.enum(["production", "cinematic"]).optional(),
});
type Props = z.infer<typeof visualSchema>;
type Take = {
  title: string;
  start: number;
  time: Daytime;
  shop?: boolean;
  focus: number;
  shot: Omit<Shot, "start">;
};
const takes: Take[] = [
  {
    title: "Gang",
    start: 0,
    time: "pagi",
    focus: 16,
    shot: {
      framing: "wide",
      target: [1, 1.37, 4.03],
      from: [-14.7, 3.09, 0.26],
      to: [-12.38, 2.45, 0.31],
      fov: 63,
    },
  },
  {
    title: "Rumah Ijal",
    start: 31,
    time: "pagi",
    focus: 6,
    shot: {
      framing: "wide",
      target: [-0.48, 2.08, 0.32],
      from: [2.66, 1.15, 6.31],
      to: [2, 0.84, 6.11],
      fov: 62,
    },
  },
  {
    title: "Di gerbang",
    start: 49,
    time: "pagi",
    focus: 2.28,
    shot: {
      framing: "medium",
      target: [0, 1.31, 2.67],
      endTarget: [0, 1.31, 2.91],
      from: [-1.39, 0.22, 2.09],
      to: [-1.19, 0.15, 1.79],
      fov: 48,
    },
  },
  {
    title: "Warung Pagi",
    start: 0,
    time: "pagi",
    shop: true,
    focus: 5.9,
    shot: {
      framing: "wide",
      target: [9.86, 1.55, 0.62],
      from: [1.45, 1.03, 6.51],
      to: [0.78, 0.65, 5.98],
      fov: 61,
    },
  },
  {
    title: "Pesanan",
    start: 55,
    time: "pagi",
    shop: true,
    focus: 1.87,
    shot: {
      framing: "ots",
      target: [10, 1.33, -0.085],
      from: [1.13, 0.21, 1.92],
      to: [1.07, 0.18, 1.79],
      fov: 42,
    },
  },
  {
    title: "Uang pas",
    start: 120,
    time: "pagi",
    shop: true,
    focus: 1.05,
    shot: {
      framing: "closeUp",
      target: [9.78, 1.02, 0.421],
      from: [-0.73, 0.75, 0.148],
      to: [-0.72, 0.76, 0.137],
      fov: 52,
    },
  },
  {
    title: "Teh",
    start: 235,
    time: "pagi",
    shop: true,
    focus: 0.88,
    shot: {
      framing: "closeUp",
      target: [10.26, 1.031, 0.382],
      from: [0.848, 0.29, 0.083],
      to: [0.79, 0.23, 0.156],
      fov: 57,
    },
  },
  ...(["pagi", "siang", "sore"] as const).map((time) => ({
    title: "Pulang",
    start: 157,
    time,
    focus: 15,
    shot: {
      framing: "wide" as const,
      target: [2.98, 1.21, 4.48] as [number, number, number],
      from: [11.35, 2.5, 0.08] as [number, number, number],
      to: [10.75, 1.92, 0.09] as [number, number, number],
      fov: 66,
    },
  })),
];
const length = 36;
export const visualDuration = length * 2 * takes.length;
const street = ["home", "terrace", "corner", "frontage"] as const;
const counter = ["corner"] as const;
const storefront = ["corner", "terrace"] as const;
function Plate({
  take,
  time,
  lens,
  profile,
}: {
  profile: QualityProfile;
  take: Take;
  time?: Daytime;
  lens: boolean;
}) {
  const { width, height } = useVideoConfig();
  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={time ? 1.08 : 1.17}
      supportsFastPreview
      fullQualityPass={time && lens && <MiniatureLens profile={profile} focus={take.focus} />}
    >
      <ShotCamera shots={[{ ...take.shot, start: take.start }]} duration={take.start + length} />
      <Neighborhood
        profile={profile}
        quality={time}
        openShop
        areas={take.shop ? (take.start === 0 ? storefront : counter) : street}
      >
        {take.shop ? <WarungActivity scene={morningSale} /> : <StreetLife density="ramai" />}
      </Neighborhood>
    </StudioCanvas3D>
  );
}
export function VisualPolish({ view, light, labels, lens, profile = "cinematic" }: Props) {
  const frame = useCurrentFrame(),
    index = Math.floor(frame / length);
  const take = takes[Math.floor(index / 2)];
  const selected = view === "profil" ? (index % 2 === 0 ? "production" : "cinematic") : profile;
  const after = view === "profil" || view === "V2.2" || (view === "banding" && index % 2 === 1);
  const time = after ? (light === "otomatis" ? take.time : light) : undefined;
  return (
    <AbsoluteFill>
      <Sequence from={index * length - take.start} name={take.title}>
        <Plate profile={selected} lens={lens} take={take} time={time} />
      </Sequence>
      {labels && (
        <div
          style={{
            position: "absolute",
            top: 48,
            left: 42,
            color: "#fff6df",
            background: "#19242dd9",
            borderLeft: "9px solid " + (after ? "#ffb948" : "#bacbd0"),
            padding: "15px 26px",
            font: "bold 34px sans-serif",
            borderRadius: 10,
          }}
        >
          {view === "profil" ? selected : after ? "V2.2" : "V2.1C"} · {take.title} · {time ?? "pagi"}
        </div>
      )}
    </AbsoluteFill>
  );
}
