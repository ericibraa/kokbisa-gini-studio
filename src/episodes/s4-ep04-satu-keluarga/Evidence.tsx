import { useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";
import { RoundedBoxMesh as Box } from "../../shared/three/StudioBase3D";
import { Evidence } from "../s4-ep01-delapan-pagi/scenes/Audit";
import { ChatPhone } from "../s4-ep03-bukan-keponakan-lagi/Props";

const records = {
  log: [
    "LOLE   /   TUGAS TAMBAHAN",
    "14 Okt   21:40",
    "Rekap Divisi B",
    "21 Okt   22:15",
    "Revisi Slide Tender",
    "03 Nov   20:50",
    "Laporan Bulanan",
  ],
  chat: ["Pak Hendra", "Pasang aja", "38%, besok", "urusan", "gampang."],
  report: [
    "EXIT INTERVIEW",
    "Lembur di luar tugas",
    "Hak staf dipersulit",
    "tanpa dasar tertulis",
  ],
  tender: ["TENDER", "Efisiensi", "+38%"],
};
function Page({
  kind,
  width,
  height,
}: {
  kind: keyof typeof records;
  width: number;
  height: number;
}) {
  const map = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = Math.round((900 * height) / width);
    const ctx = canvas.getContext("2d")!;
    const chat = kind === "chat";
    ctx.fillStyle = chat ? "#deeee8" : "#fff7e4";
    ctx.fillRect(0, 0, 900, canvas.height);
    ctx.fillStyle = chat
      ? "#096359"
      : kind === "tender"
        ? "#214288"
        : "#972c3c";
    const header = chat ? 270 : 155;
    ctx.fillRect(0, 0, 900, header);
    ctx.textBaseline = "middle";
    records[kind].forEach((text, i) => {
      ctx.fillStyle =
        i === 0
          ? "white"
          : (kind === "log" && i % 2 === 1) || text.includes("38%")
            ? "#a33228"
            : "#152742";
      ctx.font =
        "bold " +
        (chat ? 139 : kind === "log" ? 67 : kind === "tender" ? 125 : 74) +
        "px sans-serif";
      ctx.fillText(
        text,
        kind === "tender" ? 240 : 44,
        i === 0 ? header / 2 : header + (i - 0.4) * (chat ? 222 : 147),
        kind === "tender" ? 610 : 812,
      );
    });
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    return texture;
  }, [kind, width, height]);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={map} toneMapped={false} />
    </mesh>
  );
}
export function Documents({ slide }: { slide: number }) {
  return (
    <>
      <Evidence open={1} />
      <group position={[-0.59, 0.806, 0.205]} rotation={[0, -0.12, 0]}>
        <Box args={[0.438, 0.014, 0.301]} radius={0.005} color="#a21f35" />
        <Box
          args={[0.41, 0.017, 0.27]}
          position={[0, 0.014, 0]}
          radius={0.004}
          color="#fff3d5"
        />
        <group position={[0, 0.024, 0]}>
          <Page kind="log" width={0.222} height={0.267} />
        </group>
      </group>
      <ChatPhone at={[0.231, 0.794, -0.43]} angle={Math.PI / 2} />
      <group position={[0.231, 0.81, -0.43]}>
        <Page kind="chat" width={0.119} height={0.229} />
      </group>
      <group position={[0.74, 0.808, -0.844]}>
        <Page kind="report" width={0.33} height={0.293} />
      </group>
      <group
        position={[0.74 - 0.349 * slide, 0.812 + 0.072 * slide, -0.844]}
        rotation={[0, 0, -0.34 * slide]}
      >
        <Page kind="tender" width={0.322} height={0.284} />
      </group>
    </>
  );
}
