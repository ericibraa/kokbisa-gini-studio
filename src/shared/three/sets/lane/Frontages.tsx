import { ServiceBay } from "./ServiceBay";
import { useCanvasTexture } from "../../StudioBase3D";
import { Contact, Form, GardenPot, Glazing, iron, ivory, range, sides, teak } from "../locations/Clay";

const teal = "#147a7e",
  ochre = "#e49a4a",
  claret = "#ad4033";

function Laundry() {
  return (
    <group position={[-0.36, 3.31, 0.45]}>
      {sides.map((s) => (
        <Form key={s} kind="rod" at={[s * 1.29, 0.78, 0]} size={[0.029, 1.56, 0.029]} color={iron} />
      ))}
      <Form at={[0, 1.5, 0]} size={[2.62, 0.025, 0.025]} color={iron} />
      {["#ff805c", "#4daabd", "#ffcb53", "#fff1da"].map((color, i) => (
        <group key={color} position={[-0.93 + i * 0.61, 1.49, 0]} rotation={[0.06 * i, 0, 0]}>
          <Form at={[0, -0.34, 0]} size={[0.43, 0.7, 0.048]} color={color} />
          {sides.map((s) => (
            <group key={s}>
              <Form at={[s * 0.145, 0, 0]} size={[0.038, 0.102, 0.073]} color={teak} turn={[0, 0, s * 0.16]} />
              {i % 2 === 0 && (
                <Form at={[s * 0.22, -0.15, 0]} size={[0.14, 0.24, 0.056]} color={color} turn={[0, 0, s * 0.36]} />
              )}
            </group>
          ))}
          {i % 2 === 1 &&
            [0, 1].map((j) => (
              <Form key={j} at={[0, -0.61 + j * 0.06, 0.026]} size={[0.42, 0.026, 0.012]} color={teal} />
            ))}
        </group>
      ))}
    </group>
  );
}

function WaterTank() {
  return (
    <group position={[1.05, 3.26, -2.19]}>
      {sides.map((s) => (
        <Form key={s} at={[s * 0.41, 0.36, 0]} size={[0.1, 0.72, 0.86]} color={iron} />
      ))}
      <Form at={[0, 0.77, 0]} size={[1.26, 0.12, 1.2]} color={iron} />
      <Form kind="rod" at={[0, 1.53, 0]} size={[0.55, 1.4, 0.55]} color="#f0832e" />
      {[1.03, 1.29, 1.81, 2.07].map((y) => (
        <Form key={y} kind="rod" at={[0, y, 0]} size={[0.566, 0.072, 0.566]} color="#d45d24" />
      ))}
      <Form kind="rod" at={[0, 2.27, 0]} size={[0.342, 0.102, 0.342]} color={iron} />
      <Form kind="rod" at={[0.66, 0.36, 0.07]} size={[0.044, 1.48, 0.044]} color={ivory} />
      <Form at={[0.56, 1.08, 0.07]} size={[0.29, 0.079, 0.079]} color={ivory} />
    </group>
  );
}

// Narrow concrete house with a usable flat roof and shaded veranda.
export function TerraceHouse() {
  return (
    <>
      <Form at={[0, 1.56, -2.59]} size={[4.18, 3.12, 4.2]} color="#f7c784" />
      <Form at={[0, 0.068, 0.23]} size={[4.15, 0.136, 1.49]} color="#ca8664" />
      <Form at={[0, 0.133, 0.24]} size={[4.14, 0.023, 1.46]} color="#ffe2a7" />
      <Form at={[0, 3.17, -1.87]} size={[4.21, 0.21, 5.68]} color={teal} />
      <Form at={[0, 3.043, 0.96]} size={[4.16, 0.097, 0.14]} color={ivory} />
      <Form at={[0, 3.36, 0.952]} size={[4.2, 0.22, 0.18]} color="#ed9c54" />
      {sides.map((s) => (
        <group key={s}>
          <Form at={[s * 1.87, 1.57, 0.74]} size={[0.21, 2.94, 0.21]} color={teal} />
          <Form at={[s * 1.87, 0.51, 0.74]} size={[0.32, 0.78, 0.32]} color="#277576" />
          <Form at={[s * 1.87, 0.91, 0.74]} size={[0.36, 0.09, 0.36]} color={ivory} />
          <Form at={[s * 1.98, 3.52, -1.91]} size={[0.18, 0.58, 5.46]} color={ochre} />
        </group>
      ))}
      <Form at={[0.91, 1.31, -0.418]} size={[1.22, 2.39, 0.17]} color={ivory} />
      <Form at={[0.91, 1.29, -0.32]} size={[1.04, 2.28, 0.065]} color={teal} />
      {range(6).map((i) => (
        <Form key={i} at={[0.91, 0.24 + i * 0.38, -0.28]} size={[0.89, 0.043, 0.04]} color="#115865" />
      ))}
      <Form kind="orb" at={[0.54, 1.22, -0.217]} size={[0.063, 0.067, 0.062]} color="#ffa738" />
      <Form at={[-0.84, 1.5, -0.42]} size={[1.58, 1.62, 0.18]} color={ivory} />
      <Glazing at={[-0.84, 1.51, -0.31]} w={1.4} h={1.43} />
      {range(5).map((i) => (
        <Form key={i} at={[-1.4 + i * 0.28, 1.5, -0.28]} size={[0.034, 1.47, 0.037]} color={teal} />
      ))}
      <Form at={[-0.84, 0.74, -0.252]} size={[1.67, 0.109, 0.39]} color={teal} />
      {range(10).map((i) => (
        <group key={i} position={[-1.55 + i * 0.345, 2.747, -0.411]}>
          <Form at={[0, 0, 0]} size={[0.32, 0.31, 0.19]} color="#c56848" />
          <Form at={[0, 0, 0.102]} size={[0.151, 0.151, 0.028]} turn={[0, 0, Math.PI / 4]} color="#643334" />
        </group>
      ))}
      <WaterTank />
      <Laundry />
      <Form at={[0, 3.95, 0.91]} size={[4.16, 0.07, 0.068]} color={teal} />
      {range(17).map((i) => (
        <Form key={i} at={[-1.95 + i * 0.245, 3.7, 0.91]} size={[0.032, 0.5, 0.032]} color={teal} />
      ))}
      <GardenPot at={[1.47, 0.145, 0.23]} scale={1.14} />
      <GardenPot at={[-1.41, 0.145, 0.09]} flowers scale={0.83} />
      <Form at={[0.86, 0.15, 0.015]} size={[0.91, 0.017, 0.39]} color="#db5940" />
    </>
  );
}

function KioskSign() {
  const sign = useCanvasTexture("lane-kiosk", 768, 156, (ctx, w, h) => {
    ctx.fillStyle = "#126559";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff1c8";
    ctx.font = "bold 75px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("WARUNG PAGI", w / 2, 106);
    for (const x of [44, w - 44]) {
      ctx.beginPath();
      ctx.arc(x, h / 2, 13, 0, Math.PI * 2);
      ctx.fillStyle = "#ffc242";
      ctx.fill();
    }
  });
  return (
    <mesh position={[0, 3.04, 0.12]}>
      <planeGeometry args={[3.18, 0.62]} />
      <meshBasicMaterial map={sign} />
    </mesh>
  );
}

export function CornerShop({
  polished,
  clearCounter = false,
  open = false,
}: {
  polished?: boolean;
  clearCounter?: boolean;
  open?: boolean;
}) {
  return (
    <>
      {open ? (
        <ServiceBay />
      ) : (
        <>
          <Form at={[0, 1.59, -2]} size={[3.43, 3.18, 3.16]} color="#8f4231" />
          <Form at={[0, 1.3, -0.39]} size={[3.12, 2.55, 0.13]} color="#4f3029" />
          <Form at={[0, 0.38, 0.355]} size={[3.36, 0.76, 0.81]} color="#219885" />
          <Form at={[0, 0.77, 0.36]} size={[3.42, 0.092, 0.93]} color={ochre} />
        </>
      )}
      {sides.map((s) => (
        <Form key={s} at={[s * 1.61, 1.46, 0.06]} size={[0.162, 2.91, 1.05]} color="#ffc654" />
      ))}
      <Form at={[0, 3.05, -0.06]} size={[3.48, 0.75, 0.34]} color="#ffba53" />
      {polished ? <ShopTrim /> : <KioskSign />}
      <Form at={[0, 3.46, -1.81]} size={[3.48, 0.15, 3.78]} color={claret} />
      {range(10).map((i) => (
        <group key={i} position={[(i - 4.5) * 0.342, 2.54, 0.53]}>
          <Form
            at={[0, 0, 0]}
            size={[0.35, 0.105, 1.98]}
            turn={[0.235, 0, 0]}
            color={i % 2 ? claret : "#d95835"}
          />
          <Form at={[0, -0.31, 0.93]} size={[0.342, 0.195, 0.093]} color={i % 2 ? ivory : "#ffd27e"} />
        </group>
      ))}
      {!open && (
        <>
          {range(3).map((j) => (
            <group key={j} position={[0, 0.88 + j * 0.422, -0.14]}>
              <Form at={[0, 0, 0]} size={[3.17, 0.074, 0.36]} color={teak} />
              {range(12).map((i) => (
                <group key={i} position={[-1.364 + i * 0.25, 0.191, 0]}>
                  <Form
                    kind="rod"
                    at={[0, 0, 0]}
                    size={[0.092, 0.3, 0.092]}
                    color={["#edb83a", "#de5942", "#198577", "#86c9d6"][Math.floor(i / 3 + j) % 4]}
                  />
                  <Form kind="rod" at={[0, 0.16, 0]} size={[0.058, 0.046, 0.058]} color={ivory} />
                </group>
              ))}
            </group>
          ))}
          {(clearCounter ? [0, 2] : range(3)).map((i) => (
            <group key={i} position={[-1 + i, 0.82, 0.54]}>
              <Form at={[0, 0.08, 0]} size={[0.92, 0.16, 0.49]} color={teak} />
              {range(8).map((j) => (
                <Form
                  key={j}
                  kind="orb"
                  at={[((j % 4) - 1.5) * 0.205, 0.185, Math.floor(j / 4) * 0.18 - 0.09]}
                  size={[0.107, 0.119, 0.105]}
                  color={["#91b732", "#ffae2d", "#ed543b"][i]}
                />
              ))}
            </group>
          ))}
        </>
      )}
      <Contact x={0} z={0.86} w={3.3} d={0.48} />
    </>
  );
}

// Recessed porch under stepped tile eaves, seen down the alley and across the road.
export function Veranda({ color }: { color: string }) {
  return (
    <>
      <Form at={[0, 1.59, -2.69]} size={[5.88, 3.18, 4.62]} color={color} />
      {range(8).map((i) => (
        <Form
          key={i}
          at={[0, 3.09 + i * 0.158, -2]}
          size={[6.18 - i * 0.54, 0.193, 6 - i * 0.54]}
          color={i % 2 ? "#914739" : "#ab5441"}
          shadow={false}
        />
      ))}
      <Form at={[0, 0.12, 0.32]} size={[5.96, 0.24, 1.55]} color="#bf8860" />
      <Form at={[0, 1.41, -0.32]} size={[1.32, 2.42, 0.21]} color={teak} />
      {sides.map((s) => (
        <group key={s}>
          <Form at={[s * 1.88, 1.64, -0.32]} size={[1.54, 1.53, 0.17]} color={ivory} />
          <Form at={[s * 1.88, 1.64, -0.22]} size={[1.42, 1.41, 0.09]} color="#276070" />
          <Form at={[s * 1.88, 1.64, -0.16]} size={[0.084, 1.44, 0.056]} color={ivory} />
          <Form at={[s * 2.64, 1.58, 0.76]} size={[0.17, 2.96, 0.17]} color={ivory} />
          <Form at={[s * 1.95, 0.54, 1.39]} size={[1.92, 1.08, 0.16]} color={color} />
          <Form at={[s * 1.95, 1.08, 1.39]} size={[2.02, 0.09, 0.26]} color={ivory} />
        </group>
      ))}
    </>
  );
}

function ShopTrim() {
  const art = useCanvasTexture("pagi-enamel", 1024, 192, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0a393b");
    g.addColorStop(1, "#157269");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#ffc365";
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.textAlign = "center";
    ctx.font = "900 98px Georgia,serif";
    ctx.fillStyle = "#481f10";
    ctx.fillText("WARUNG PAGI", 512, 119, 708);
    ctx.fillStyle = ivory;
    ctx.fillText("WARUNG PAGI", 512, 114, 708);
    ctx.font = "bold 31px sans-serif";
    ctx.fillStyle = "#ffd07c";
    ctx.fillText("S E M B A K O    •    J A J A N    •    M I N U M A N", 512, 158);
    for (const x of [90, 934]) {
      ctx.beginPath();
      ctx.arc(x, 107, 35, Math.PI, 2 * Math.PI);
      ctx.fill();
      for (let i = -3; i <= 3; i++) {
        ctx.save();
        ctx.translate(x, 107);
        ctx.rotate(i * 0.44);
        ctx.fillRect(-3, -56, 6, 14);
        ctx.restore();
      }
      ctx.fillRect(x - 46, 113, 92, 5);
      ctx.fillRect(x - 34, 126, 68, 5);
    }
  });
  return (
    <>
      <mesh position={[0, 3.04, 0.126]} receiveShadow>
        <planeGeometry args={[3.2, 0.625]} />
        <meshStandardMaterial map={art} roughness={0.49} />
      </mesh>
      {sides.map((s) => (
        <group key={s}>
          <Form at={[s * 1.61, 1.44, 0.602]} size={[0.104, 2.84, 0.042]} color={teak} />
          <Form at={[s * 1.61, 2.27, 0.92]} size={[0.08, 0.095, 0.98]} turn={[-0.57, 0, 0]} color={teak} />
          <Form at={[s * 1.61, 0.25, 0.61]} size={[0.19, 0.5, 0.105]} color="#114947" />
          <Form at={[s * 1.61, 0.51, 0.61]} size={[0.2, 0.055, 0.12]} color={ivory} />
        </group>
      ))}
      {range(10).map((i) => (
        <group key={i} position={[(i - 4.5) * 0.342, 2.16, 1.46]}>
          <Form kind="orb" at={[0, 0, 0]} size={[0.171, 0.095, 0.045]} color={i % 2 ? ivory : "#ffd27e"} />
          <Form at={[0, 0.452, -0.926]} size={[0.028, 0.031, 1.98]} turn={[0.235, 0, 0]} color="#ee8854" />
        </group>
      ))}
      <Form kind="rod" at={[0, 2.5, 0.36]} size={[0.019, 0.35, 0.019]} color={iron} />
      <Form kind="pot" at={[0, 2.318, 0.36]} turn={[Math.PI, 0, 0]} size={[0.168, 0.095, 0.168]} color={teal} />
      <mesh position={[0, 2.264, 0.36]}>
        <sphereGeometry args={[0.078, 16, 12]} />
        <meshBasicMaterial color="#fff2be" toneMapped={false} />
      </mesh>
    </>
  );
}
