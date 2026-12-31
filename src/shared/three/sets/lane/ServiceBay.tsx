import { BottleWrap, DetailedPackaging } from "./Packaging";
import { useMemo, useContext } from "react";
import { BoxGeometry } from "three";
import { useCanvasTexture } from "../../StudioBase3D";
import { Form, Contact, ivory, teak, iron, range, sides } from "../locations/Clay";

import { counterTop } from "./trade";
const mint = "#128574",
  gold = "#f5ad38",
  red = "#c63e28",
  wood = "#74392b";
const palette = [mint, red, gold, "#448eaa"];

function Label({
  text,
  w,
  h,
  color = ivory,
  ink = wood,
}: {
  text: string;
  w: number;
  h: number;
  color?: string;
  ink?: string;
}) {
  const map = useCanvasTexture("bay-" + text + color + ink, 384, 128, (ctx, width, height) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = ink;
    ctx.textAlign = "center";
    ctx.font = "900 76px sans-serif";
    ctx.fillText(text, width / 2, 92, width - 26);
  });
  return (
    <mesh>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={map} />
    </mesh>
  );
}

export function Tea({ flavor = "TEH" }: { flavor?: "TEH" | "JERUK" }) {
  const detailed = useContext(DetailedPackaging);
  const tea = flavor === "TEH";
  return (
    <>
      <Form kind="rod" at={[0, -0.022, 0]} size={[0.079, 0.228, 0.079]} color={tea ? "#9f4118" : "#ee7815"} />
      <Form kind="orb" at={[0, 0.086, 0]} size={[0.079, 0.067, 0.079]} color={tea ? "#9f4118" : "#ee7815"} />
      <Form kind="rod" at={[0, 0.141, 0]} size={[0.04, 0.07, 0.04]} color="#d06b26" />
      <Form kind="rod" at={[0, 0.182, 0]} size={[0.048, 0.048, 0.048]} color={tea ? gold : mint} />
      {!detailed && <Form kind="rod" at={[0, -0.018, 0]} size={[0.081, 0.129, 0.081]} color={tea ? mint : gold} />}
      {sides.map((s) => (
        <Form key={s} kind="rod" at={[0, -0.018 + s * 0.057, 0]} size={[0.082, 0.012, 0.082]} color={ivory} />
      ))}
      {detailed ? (
        <BottleWrap tea={tea} />
      ) : (
        <>
          <group position={[0, -0.018, 0.082]}>
            <Label text={flavor} w={0.107} h={0.061} color={ivory} ink={mint} />
          </group>
          <group position={[0.082, -0.018, 0]} rotation={[0, Math.PI / 2, 0]}>
            <Label text={flavor} w={0.107} h={0.061} color={ivory} ink={mint} />
          </group>
        </>
      )}
    </>
  );
}

// Fictional print for Dunia Ijal. Keep the value between the two thumb marks.
function drawBanknote(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const ink = "#532616",
    cocoa = "#8e4526",
    ochre = "#cd8045",
    cream = "#ffe4ad";
  const paper = ctx.createLinearGradient(0, 0, w, h);
  [cocoa, "#e6a560", cream, "#f7cb8a", "#b76632"].forEach((c, i) => paper.addColorStop(i / 4, c));
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, w, h);
  function oval(x: number, y: number, rx: number, ry: number, color: string, angle = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
  }
  // Interlocking kawung petals and flowing engraved lines.
  ctx.globalAlpha = 0.26;
  for (let x = 0; x <= w; x += 80) {
    for (let y = 0; y <= h; y += 80) {
      for (const dx of sides)
        for (const dy of sides) {
          oval(x + dx * 19, y + dy * 19, 23, 10, x > 360 && x < 800 ? ochre : cream, (dx * dy * Math.PI) / 4);
        }
    }
  }
  ctx.globalAlpha = 0.44;
  ctx.strokeStyle = cocoa;
  ctx.lineWidth = 2;
  for (let i = 0; i < 17; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 310 + i * 10);
    ctx.bezierCurveTo(440, 150 + i * 18, 600, 580 - i * 12, w, 245 + i * 13);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = cream;
  ctx.lineWidth = 6;
  ctx.strokeRect(15, 15, w - 30, h - 30);
  ctx.fillStyle = cocoa;
  ctx.fillRect(806, 0, 32, h);
  for (let i = 0; i < 10; i++) oval(822, 25 + i * 50, 8, 15, cream);

  // A little rice bird on a branch, surrounded by a flower medallion.
  ctx.save();
  ctx.translate(227, 238);
  for (let i = 0; i < 24; i++) {
    ctx.rotate(Math.PI / 12);
    oval(0, 145, 22, 48, cocoa);
    oval(0, 156, 10, 26, cream);
  }
  ctx.restore();
  oval(227, 238, 146, 146, ink);
  oval(227, 238, 137, 137, ochre);
  oval(227, 238, 125, 125, cream);
  oval(218, 317, 108, 10, cocoa, -0.12);
  oval(164, 270, 75, 19, ink, -0.71);
  oval(223, 246, 69, 73, cocoa);
  oval(242, 257, 50, 54, "#ffcb72");
  oval(255, 193, 59, 54, ink);
  oval(279, 211, 29, 22, cream);
  oval(271, 182, 10, 10, cream);
  oval(192, 247, 58, 33, ink, -0.66);
  ctx.beginPath();
  ctx.moveTo(306, 183);
  ctx.lineTo(342, 201);
  ctx.lineTo(302, 208);
  ctx.fillStyle = "#d75b25";
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = ink;
  ctx.font = "bold 40px sans-serif";
  ctx.fillText("D U N I A   I J A L", 583, 108);
  ctx.font = "900 154px sans-serif";
  ctx.lineWidth = 15;
  ctx.strokeText("Rp5.000", 575, 292, 376);
  ctx.fillText("Rp5.000", 575, 292, 376);
  ctx.font = "bold 34px sans-serif";
  ctx.fillText("LIMA RIBU RUPIAH", 582, 350, 373);
  ctx.font = "bold 32px monospace";
  ctx.fillText("IJ  05327", 631, 438);
  ctx.fillStyle = cream;
  ctx.font = "bold 55px sans-serif";
  ctx.fillText("5000", 919, 83);
  ctx.fillText("5000", 105, 456);
}

// Local +Z runs along the long edge. The grip origin is 0.005 above a flat surface.
export function Banknote() {
  const print = useCanvasTexture("ijal-rice-bird-5000", 1024, 500, drawBanknote);
  const paper = useMemo(() => {
    const sheet = new BoxGeometry(0.296, 0.144, 0.0012, 40, 8, 1);
    const pos = sheet.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i) / 0.148,
        v = pos.getY(i) / 0.072;
      const crease = 0.009 * Math.exp(-Math.abs(u - 0.07) * 6);
      const curl = (0.005 * (u + 0.35 * v) ** 4) / 1.35 ** 4;
      pos.setZ(i, pos.getZ(i) - 0.0044 + crease + curl);
    }
    sheet.computeVertexNormals();
    return sheet;
  }, []);
  return (
    <mesh geometry={paper} rotation={[-Math.PI / 2, 0, -Math.PI / 2]} castShadow receiveShadow>
      <meshStandardMaterial map={print} roughness={0.94} />
    </mesh>
  );
}

function Shelves() {
  return (
    <group position={[0, 0, -1.33]}>
      <Form at={[0, 1.62, -0.24]} size={[3.16, 3.24, 0.1]} color="#543027" />
      {[-1.49, -0.46, 0.56, 1.49].map((x) => (
        <Form key={x} at={[x, 1.36, 0]} size={[0.069, 2.72, 0.39]} color={teak} />
      ))}
      {range(4).map((j) => (
        <group key={j} position={[0, 0.55 + j * 0.53, 0]}>
          <Form at={[0, 0, 0]} size={[3.08, 0.068, 0.48]} color="#c88045" />
          {range(3).map((k) => (
            <group key={k} position={[k - 1, 0, 0]}>
              {range(3).map((i) => {
                const c = palette[(k * 2 + j) % 4];
                return (
                  <group key={i} position={[(i - 1) * 0.264, 0.035, 0.036]}>
                    {(j + k) % 2 === 0 ? (
                      <>
                        <Form at={[0, 0.183, 0]} size={[0.238, 0.366, 0.21]} color={c} />
                        <Form at={[0, 0.195, 0.107]} size={[0.203, 0.135, 0.019]} color={ivory} />
                        <Form kind="orb" at={[0, 0.195, 0.125]} size={[0.055, 0.051, 0.012]} color={red} />
                      </>
                    ) : (
                      <>
                        <Form kind="rod" at={[0, 0.155, 0]} size={[0.104, 0.31, 0.1]} color={c} />
                        <Form kind="rod" at={[0, 0.33, 0]} size={[0.073, 0.075, 0.073]} color={gold} />
                        <Form kind="rod" at={[0, 0.17, 0]} size={[0.105, 0.104, 0.101]} color={ivory} />
                      </>
                    )}
                  </group>
                );
              })}
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}

export function ServiceBay() {
  const detailed = useContext(DetailedPackaging);
  return (
    <>
      <Form at={[0, 1.59, -2.65]} size={[3.43, 3.18, 1.86]} color="#8f4231" />
      <Form at={[0, 3.16, -1.1]} size={[3.4, 0.47, 1.73]} color={wood} />
      <Shelves />
      <Form at={[0, 0.374, 0.36]} size={[3.36, 0.748, 0.37]} color={mint} />
      <Form at={[0, 0.77, 0.36]} size={[3.42, 0.092, 0.44]} color="#e49a4a" />
      <Form at={[0, 0.43, 0.552]} size={[1.38, 0.38, 0.056]} color={wood} />
      <group position={[0, 0.43, 0.584]}>
        <Label text="MINUM   5.000" w={1.27} h={0.301} />
      </group>
      {sides.map((s) => (
        <group key={s}>
          <Form at={[s * 1.62, 1.59, -1.03]} size={[0.18, 3.18, 1.42]} color="#9a5136" />
          <Form at={[s * 1.18, 0.379, 0.668]} size={[0.98, 0.758, 0.239]} color={mint} />
          <Form at={[s * 1.18, 0.77, 0.69]} size={[1.04, 0.092, 0.23]} color="#e49a4a" />
          <Form at={[s * 1.18, 0.892, 0.48]} size={[0.82, 0.152, 0.51]} color={teak} />
          {range(8).map((i) => (
            <Form
              key={i}
              kind="orb"
              at={[s * 1.18 + ((i % 4) - 1.5) * 0.189, 1.016, 0.38 + 0.196 * Math.floor(i / 4)]}
              size={[0.098, 0.11, 0.1]}
              color={s === 1 ? "#9fbf39" : "#f8a329"}
            />
          ))}
          {detailed && (
            <>
              {range(4).map((i) => (
                <group key={i} position={[s * 1.18 + (i - 1.5) * 0.189, 1.12, 0.576]} rotation={[0, i * 2.31, 0]}>
                  <Form kind="rod" at={[0, 0, 0]} size={[0.01, 0.05, 0.01]} color={wood} />
                  <Form
                    kind="orb"
                    at={[0.037, 0.016, 0]}
                    turn={[0, 0, 0.36]}
                    size={[0.048, 0.012, 0.026]}
                    color="#509135"
                  />
                </group>
              ))}
              {range(5).map((i) => (
                <Form
                  key={i}
                  at={[s * 1.18 + (i - 2) * 0.177, 0.375, 0.79]}
                  size={[0.013, 0.677, 0.018]}
                  color="#0d6c61"
                />
              ))}
            </>
          )}
          {range(2).map((k) => (
            <group key={k} position={[s * (1.36 - 0.232 * k), 2.44, 0.61]}>
              <Form at={[0, 0.024, 0]} size={[0.036, 0.16, 0.043]} color={wood} />
              {range(4).map((i) => (
                <group key={i} position={[0, -0.16 - i * 0.258, 0.025 * i]} rotation={[-0.12, 0, 0]}>
                  <Form at={[0, 0, 0]} size={[0.201, 0.263, 0.058]} color={palette[(k + (s + 1)) % 4]} />
                  <Form at={[0, 0.014, 0.031]} size={[0.184, 0.085, 0.015]} color={ivory} />
                  <Form at={[0, -0.113, 0.021]} size={[0.203, 0.022, 0.04]} color={gold} />
                </group>
              ))}
            </group>
          ))}
        </group>
      ))}
      <group position={[-1.14, 0, 1.32]}>
        <Form at={[0, 0.38, 0]} size={[0.99, 0.122, 0.42]} color="#ce8040" />
        {sides.map((s) => (
          <Form key={s} at={[s * 0.37, 0.17, 0]} size={[0.11, 0.34, 0.34]} color={teak} />
        ))}
        <Contact x={0} z={0} w={1.1} d={0.5} />
      </group>
      <group position={[-0.515, counterTop, 0.32]}>
        <Form at={[0, 0.016, 0]} size={[0.237, 0.032, 0.378]} color={iron} />
        {sides.map((s) => (
          <Form key={s} at={[s * 0.114, 0.044, 0]} size={[0.021, 0.056, 0.37]} color={mint} />
        ))}
      </group>
      <group position={[0.689, counterTop + 0.136, 0.25]}>
        <Tea flavor="JERUK" />
      </group>
    </>
  );
}
