import { createContext } from "react";
import { useCanvasTexture } from "../../StudioBase3D";

export const DetailedPackaging = createContext(false);

export function BottleWrap({ tea }: { tea: boolean }) {
  const paper = useCanvasTexture("warung-drink-" + tea, 1024, 256, (ctx, w, h) => {
    ctx.fillStyle = tea ? "#097567" : "#e99c21";
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) {
      for (let y = 0; y < h; y += 32) {
        ctx.fillStyle = "#fff2ac29";
        ctx.beginPath();
        ctx.ellipse(x, y, 17, 6, (x + y) % 64 ? 0.8 : -0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = "#ffd375";
    for (const y of [7, 242]) ctx.fillRect(0, y, w, 7);
    for (const x of [0, 256, 512, 768, 1024]) {
      ctx.fillStyle = "#fff1c9";
      ctx.beginPath();
      ctx.ellipse(x, 132, 116, 85, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#e39425";
      ctx.stroke();
      ctx.fillStyle = "#f09423";
      ctx.beginPath();
      ctx.arc(x, 90, 23, Math.PI, 2 * Math.PI);
      ctx.fill();
      for (const s of [-1, 1]) {
        ctx.fillStyle = "#397040";
        ctx.beginPath();
        ctx.ellipse(x + 21 * s, 67, 26, 11, -s * 0.57, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#19473c";
      ctx.textAlign = "center";
      ctx.font = "900 73px Georgia,serif";
      ctx.fillText(tea ? "TEH" : "JERUK", x, 157, 178);
      ctx.font = "bold 28px sans-serif";
      ctx.fillText(tea ? "M E L A T I" : "M A N I S", x, 190);
    }
  });
  return (
    <>
      <mesh position={[0, -0.018, 0]} receiveShadow>
        <cylinderGeometry args={[0.081, 0.081, 0.102, 48, 1, true]} />
        <meshStandardMaterial map={paper} roughness={0.5} />
      </mesh>
      {[-0.109, 0.069, 0.154].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[y > 0.1 ? 0.043 : y > 0 ? 0.077 : 0.078, 0.0035, 6, 32]} />
          <meshStandardMaterial color={tea ? "#b9531e" : "#ffa541"} roughness={0.34} />
        </mesh>
      ))}
    </>
  );
}
