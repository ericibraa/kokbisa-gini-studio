import { DoubleSide } from "three";
import { useCanvasTexture, RoundedBoxMesh } from "../../StudioBase3D";
import { RoadSegment, StreetBench, useStreetKit } from "../NeighborhoodStreetSet3D";
import { streetLayouts } from "../neighborhood";
import { Contact, Form, Glazing, Tree, iron, ivory, range, sides } from "./Clay";

const blue = "#15547c",
  yellow = "#ffb528";

function RouteBoard() {
  const map = useCanvasTexture("halte-transfer", 320, 448, (ctx, w, h) => {
    ctx.fillStyle = "#fff5d9";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = blue;
    ctx.fillRect(0, 0, w, 57);
    ctx.fillStyle = ivory;
    for (let i = 0; i < 3; i++) ctx.fillRect(18 + i * 94, 20, 70, 14);
    const routes = [
      [
        [45, 295],
        [45, 128],
        [135, 128],
        [228, 221],
        [280, 221],
      ],
      [
        [260, 74],
        [260, 169],
        [180, 169],
        [108, 241],
        [108, 301],
      ],
      [
        [15, 207],
        [211, 207],
        [257, 253],
        [257, 296],
      ],
    ];
    routes.forEach((points, i) => {
      ctx.lineWidth = 10;
      ctx.strokeStyle = ["#169780", "#eb6536", "#3564bf"][i];
      ctx.beginPath();
      points.forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.stroke();
      for (const [x, y] of points) {
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.fill();
      }
    });
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 ? blue : "#199880";
      ctx.fillRect(19, 332 + i * 27, 46, 16);
      ctx.fillStyle = "#87a7a2";
      ctx.fillRect(80, 332 + i * 27, 210, 14);
    }
  });
  return (
    <group position={[-1.36, 1.67, -0.61]}>
      <RoundedBoxMesh args={[0.94, 1.3, 0.12]} color={iron} radius={0.05} />
      <mesh position={[0, 0, 0.063]}>
        <planeGeometry args={[0.84, 1.18]} />
        <meshBasicMaterial map={map} />
      </mesh>
    </group>
  );
}

function Vault({ radius, width, x, color }: { radius: number; width: number; x: number; color: string }) {
  return (
    <mesh position={[x, 1.34, 0.02]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius, width, 26, 1, true, Math.PI / 2 - 0.72, 1.44]} />
      <meshStandardMaterial color={color} side={DoubleSide} roughness={0.68} />
    </mesh>
  );
}

function BusSymbol() {
  return (
    <group position={[-1.53, 2.293, 1.18]}>
      <RoundedBoxMesh args={[0.57, 0.57, 0.09]} color={blue} radius={0.044} />
      <RoundedBoxMesh args={[0.35, 0.36, 0.066]} color={ivory} radius={0.03} position={[0, 0.015, 0.05]} />
      <Form at={[0, 0.04, 0.09]} size={[0.29, 0.16, 0.028]} color={blue} />
      <Form at={[0, 0.155, 0.09]} size={[0.14, 0.028, 0.015]} color={blue} />
      {sides.map((s) => (
        <group key={s}>
          <Form at={[s * 0.105, -0.174, 0.06]} size={[0.066, 0.077, 0.03]} color={ivory} />
          <Form kind="orb" at={[s * 0.104, -0.099, 0.089]} size={[0.037, 0.037, 0.014]} color={blue} />
        </group>
      ))}
    </group>
  );
}

export function TransitShelter({ showName }: { showName: boolean }) {
  const kit = useStreetKit();
  const { bench } = streetLayouts.shopfront;
  return (
    <>
      <RoadSegment kit={kit} />
      <Form at={[0, -0.09, -0.84]} size={[18, 0.18, 4.72]} color="#d3c6ad" shadow={false} />
      {range(18).map((i) => (
        <group key={i} position={[i - 8.5, 0, 0]}>
          <Form at={[0.5, 0, -0.1]} size={[0.009, 0.002, 3.2]} color="#a7a598" shadow={false} />
          {i === 8 || i === 9 ? (
            <Form at={[0, -0.107, 1.62]} turn={[0.48, 0, 0]} size={[1, 0.1, 0.301]} color="#b6afa2" />
          ) : (
            <Form at={[0, -0.075, 1.61]} size={[0.997, 0.15, 0.22]} color={i % 2 ? iron : ivory} />
          )}
          <Form at={[0, 0.005, 1.34]} size={[0.996, 0.012, 0.26]} color={yellow} shadow={false} />
          {[-0.07, 0, 0.07].map((z) => (
            <Form
              key={z}
              at={[0, 0.012, 1.34 + z]}
              size={[0.93, 0.009, 0.024]}
              color="#f39518"
              shadow={false}
            />
          ))}
        </group>
      ))}
      {sides.map((s) => (
        <Form key={s} at={[s * 1.62, -0.123, 2.29]} size={[0.083, 0.008, 1]} color={yellow} shadow={false} />
      ))}
      <Form at={[0, -0.123, 2.78]} size={[3.32, 0.008, 0.08]} color={yellow} shadow={false} />
      {[-3.8, -0.6, 2.6].map((x, i) => (
        <group key={x} position={[x, 0, -5.9]}>
          <Form at={[0, 1.39, 0]} size={[3.18, 2.97, 1.6]} color={["#eab698", "#ffdb99", "#acccc2"][i]} />
          <Form at={[0, 2.9, 0]} size={[3.24, 0.18, 1.92]} color="#985547" />
          {[-1, 0, 1].map((k) => (
            <group key={k}>
              <Form at={[k, 1.84, 0.82]} size={[0.74, 1.2, 0.09]} color={ivory} />
              <Form at={[k, 1.84, 0.87]} size={[0.64, 1.09, 0.07]} color="#387283" />
              <Form at={[k, 2.09, 0.92]} size={[0.65, 0.065, 0.04]} color={ivory} />
            </group>
          ))}
        </group>
      ))}
      <Form at={[0, 0.23, -2.79]} size={[18, 0.51, 0.46]} color="#759592" />
      {range(18).map((i) => (
        <Form
          key={i}
          kind="orb"
          at={[i - 8.5, 0.72, -2.82]}
          size={[0.84, 0.44, 0.54]}
          color={i % 3 ? "#488946" : "#88aa43"}
        />
      ))}
      {[-5, -3, 3.6, 5.8].map((x) => (
        <Tree key={x} at={[x, 0, -3.4]} scale={x < 0 ? 1.22 : 1.38} />
      ))}
      <Vault x={0} radius={1.73} width={4.22} color="#309cae" />
      {range(6).map((i) => (
        <Vault key={i} x={i * 0.828 - 2.07} radius={1.76} width={0.086} color={blue} />
      ))}
      {sides.map((s) => (
        <group key={s}>
          <Form at={[0, 2.64, s * 1.14]} size={[4.34, 0.17, 0.14]} color={blue} />
          <Form at={[0, 2.595, s * 1.214]} size={[4.22, 0.043, 0.03]} color={yellow} />
          <Form at={[s * 1.92, 1.32, -0.74]} size={[0.16, 2.64, 0.17]} color={blue} />
          <Form at={[s * 1.92, 2.32, -0.14]} turn={[0.92, 0, 0]} size={[0.105, 1.53, 0.105]} color={blue} />
          <Form at={[s * 1.92, 0.23, -0.74]} size={[0.235, 0.46, 0.25]} color={iron} />
          <Form at={[s * 1.92, 0.52, -0.74]} size={[0.18, 0.1, 0.18]} color={yellow} />
        </group>
      ))}
      {[-0.4, 0.4].map((x) => (
        <group key={x} position={[x, 2.61, 0]}>
          <Form at={[0, 0, 0]} size={[0.094, 0.106, 2.25]} color={blue} />
          <Form at={[0, -0.056, 0]} size={[0.061, 0.018, 1.59]} color={ivory} />
        </group>
      ))}
      <Glazing at={[0, 1.36, -0.8]} w={3.84} h={2.22} clear />
      {[0.28, 1.01, 2.46].map((y) => (
        <Form key={y} at={[0, y, -0.77]} size={[3.87, 0.065, 0.068]} color={blue} />
      ))}
      {[0.055, 1.59].map((x) => (
        <Form key={x} at={[x, 1.36, -0.78]} size={[0.055, 2.22, 0.058]} color={iron} />
      ))}
      {showName && (
        <>
          <BusSymbol />
          <RouteBoard />
        </>
      )}
      <Contact x={0.64} z={0} w={2.26} d={0.78} />
      <group position={bench.position} rotation={[0, bench.yaw, 0]}>
        <StreetBench kit={kit} />
      </group>
      <group position={[1.86, 0, 0.06]}>
        <Form kind="rod" at={[0, 0.38, 0]} size={[0.056, 0.76, 0.056]} color={blue} />
        <Form at={[0, 0.79, -0.16]} size={[0.092, 0.087, 0.56]} color={yellow} />
      </group>
      <group position={[-2.25, 0, -0.46]}>
        <Form kind="rod" at={[0, 0.41, 0]} size={[0.25, 0.82, 0.25]} color="#268c83" />
        <Form kind="rod" at={[0, 0.83, 0]} size={[0.275, 0.1, 0.275]} color={iron} />
        <Form kind="rod" at={[0, 0.89, 0]} size={[0.194, 0.025, 0.194]} color="#19353d" />
      </group>
    </>
  );
}
