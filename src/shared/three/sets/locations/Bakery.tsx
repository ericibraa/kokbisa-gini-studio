import { RoundedBoxMesh, useCanvasTexture } from "../../StudioBase3D";
import { RoadSegment, SidewalkSegment, StreetBench, useStreetKit } from "../NeighborhoodStreetSet3D";
import { streetLayouts } from "../neighborhood";
import { Contact, Form, GardenPot, Glazing, iron, ivory, range, sides, teak } from "./Clay";

const berry = "#962f43",
  melon = "#ed805a",
  butter = "#ffcb72";

function Bread({ long = false }: { long?: boolean }) {
  return (
    <group scale={long ? [1.34, 1, 0.85] : [1, 1, 1]}>
      <Form kind="orb" at={[0, 0, 0]} size={[0.164, 0.101, 0.12]} color={long ? "#de782a" : "#f5ab42"} />
      {[-1, 0, 1].map((i) => (
        <Form
          key={i}
          kind="orb"
          at={[i * 0.066, 0.083, 0.026]}
          size={[0.014, 0.018, 0.065]}
          turn={[0.22, -0.32, 0]}
          color="#ffe2a0"
          shadow={false}
        />
      ))}
    </group>
  );
}

function Display() {
  return (
    <group position={[-0.94, 0, -1.46]}>
      <Form at={[0, 1.3, -0.37]} size={[2.49, 2.47, 0.1]} color="#763828" />
      <Form at={[0, 0.29, 0]} size={[2.52, 0.58, 0.78]} color={berry} />
      {range(4).map((j) => (
        <group key={j} position={[0, 0.62 + 0.37 * j, 0]}>
          <Form at={[0, 0, 0]} size={[2.48, 0.064, 0.62]} color={teak} />
          <Form at={[0, -0.015, 0.32]} size={[2.48, 0.043, 0.043]} color={butter} />
          {range(5).map((i) => (
            <group key={i} position={[(i - 2) * 0.47, j === 1 ? 0.102 : 0.129, 0.06]}>
              {j === 1 ? (
                <>
                  <Form kind="rod" at={[0, 0, 0]} size={[0.13, 0.14, 0.13]} color="#693326" />
                  <Form kind="rod" at={[0, 0.08, 0]} size={[0.139, 0.053, 0.139]} color={ivory} />
                  <Form kind="orb" at={[0, 0.13, 0]} size={[0.046, 0.053, 0.045]} color="#cc3538" />
                </>
              ) : (
                <Bread long={j % 2 === 0} />
              )}
            </group>
          ))}
          {sides.map((s) => (
            <Form key={s} at={[s * 0.68, -0.026, 0.36]} size={[0.19, 0.09, 0.021]} color={ivory} />
          ))}
        </group>
      ))}
      <Glazing at={[0, 1.47, 0.41]} w={2.49} h={1.9} clear />
      {[-1.22, 0, 1.22].map((x) => (
        <Form key={x} at={[x, 1.47, 0.42]} size={[0.078, 1.94, 0.096]} color={berry} />
      ))}
      {[-0.85, 0, 0.85].map((x) => (
        <group key={x} position={[x, 2.25, 0.09]}>
          <Form kind="rod" at={[0, 0.15, 0]} size={[0.013, 0.33, 0.013]} color={iron} />
          <mesh>
            <cylinderGeometry args={[0.046, 0.162, 0.155, 18]} />
            <meshStandardMaterial color={butter} />
          </mesh>
          <mesh position={[0, -0.08, 0]}>
            <sphereGeometry args={[0.066, 12, 10]} />
            <meshBasicMaterial color="#ffe196" />
          </mesh>
        </group>
      ))}
      <pointLight color="#ffbb66" position={[0, 1.67, 0.37]} intensity={1.24} distance={2.6} />
    </group>
  );
}

function BakeryBadge() {
  const map = useCanvasTexture("roti-sore", 960, 210, (ctx, w, h) => {
    ctx.fillStyle = berry;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = ivory;
    ctx.font = "italic bold 166px serif";
    ctx.textAlign = "center";
    ctx.fillText("Roti Sore", w / 2, 153);
    for (const x of [66, w - 66]) {
      ctx.fillStyle = butter;
      ctx.beginPath();
      ctx.ellipse(x, 104, 27, 58, 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  return (
    <group position={[0, 3.08, -1.04]}>
      <RoundedBoxMesh color={butter} args={[3.12, 0.76, 0.16]} radius={0.072} />
      <mesh position={[0, 0, 0.082]}>
        <planeGeometry args={[3.01, 0.652]} />
        <meshBasicMaterial map={map} />
      </mesh>
    </group>
  );
}

export function Bakery({ showName = true }: { showName?: boolean }) {
  const kit = useStreetKit();
  const { bench } = streetLayouts.shopfront;
  return (
    <>
      <RoadSegment kit={kit} />
      <SidewalkSegment kit={kit} bumpScale={0.009} />
      <Form at={[0, 2.91, -2.82]} size={[5.06, 5.82, 1.9]} color="#ffbc87" />
      {sides.map((s) => (
        <group key={s}>
          <Form
            at={[s * 4.57, 2.41, -2.43]}
            size={[4.08, 4.84, 2.07]}
            color={s === 1 ? "#68a39c" : "#ddb161"}
          />
          <Form at={[s * 3.74, 1.23, -1.35]} size={[2.26, 2.45, 0.15]} color="#698386" />
          {range(13).map((i) => (
            <Form
              key={i}
              at={[s * 3.74, 0.14 + i * 0.179, -1.26]}
              size={[2.23, 0.036, 0.045]}
              color="#96afb1"
              shadow={false}
            />
          ))}
          <Form at={[s * 2.34, 2.84, -1.52]} size={[0.37, 5.68, 0.83]} color={melon} />
          <Form at={[s * 2.34, 0.45, -1.48]} size={[0.43, 0.9, 0.89]} color={berry} />
          <Form at={[s * 1.17, 4.53, -1.8]} size={[1.85, 1.64, 0.17]} color={ivory} />
          <Glazing at={[s * 1.17, 4.53, -1.705]} w={1.67} h={1.48} />
          <Form at={[s * 1.17, 4.53, -1.68]} size={[0.075, 1.5, 0.07]} color={ivory} />
        </group>
      ))}
      <Form at={[0, 5.72, -1.49]} size={[5.21, 0.19, 1.18]} color={berry} />
      <Form at={[0, 3.58, -1.27]} size={[5.13, 0.21, 1.38]} color={ivory} />
      <Form at={[0, 4.19, -0.68]} size={[4.42, 0.074, 0.08]} color={iron} />
      {range(21).map((i) => (
        <Form key={i} at={[(i - 10) * 0.215, 3.9, -0.68]} size={[0.036, 0.56, 0.04]} color={iron} />
      ))}
      {[-1.72, -1.21, 1.74].map((x) => (
        <GardenPot key={x} at={[x, 3.68, -0.99]} scale={0.84} flowers />
      ))}
      <Form at={[0, 3, -1.47]} size={[4.45, 1.12, 0.64]} color={berry} />
      {showName && <BakeryBadge />}
      <Display />
      <Form at={[1.22, 1.17, -1.72]} size={[1.73, 2.34, 0.17]} color={teak} />
      <Glazing at={[1.22, 1.36, -1.62]} w={1.47} h={1.7} />
      <Form at={[1.22, 1.14, -1.58]} size={[0.085, 2.3, 0.1]} color={teak} />
      {[1.08, 1.36].map((x) => (
        <Form key={x} at={[x, 1.12, -1.49]} size={[0.056, 0.44, 0.096]} color={butter} />
      ))}
      <Form at={[1.24, 0.044, -1.18]} size={[1.77, 0.082, 0.83]} color={ivory} />
      {range(13).map((i) => (
        <group key={i} position={[(i - 6) * 0.35, 2.56, -0.84]}>
          <Form
            at={[0, 0, 0]}
            size={[0.352, 0.081, 1.43]}
            turn={[0.28, 0, 0]}
            color={i % 2 ? ivory : "#d44241"}
          />
          <Form at={[0, -0.24, 0.665]} size={[0.351, 0.16, 0.085]} color={i % 2 ? ivory : "#d44241"} />
          <Form
            kind="orb"
            at={[0, -0.29, 0.665]}
            size={[0.175, 0.117, 0.044]}
            color={i % 2 ? ivory : "#d44241"}
          />
        </group>
      ))}
      <group position={[-1.78, 0, -0.59]} rotation={[0, 0.31, 0]}>
        {range(5).map((i) => (
          <group
            key={i}
            position={[(i - 2) * 0.09, 0.65 + 0.06 * (i % 3), 0]}
            rotation={[0, 0, (2 - i) * 0.16]}
          >
            <Form
              kind="orb"
              at={[0, 0, 0]}
              size={[0.095, 0.53, 0.105]}
              color={i % 2 ? "#cf6d2d" : "#efac50"}
            />
            {range(3).map((j) => (
              <Form
                key={j}
                at={[0, 0.01 + j * 0.119, 0.087 - j * 0.006]}
                size={[0.081, 0.021, 0.02]}
                turn={[0, 0, -0.28]}
                kind="orb"
                color={ivory}
              />
            ))}
          </group>
        ))}
        {range(5).map((i) => (
          <Form
            key={i}
            kind="rod"
            at={[0, 0.07 + i * 0.113, 0]}
            size={[0.29 + i * 0.017, 0.113, 0.29 + i * 0.017]}
            color={i % 2 ? teak : "#c07939"}
          />
        ))}
      </group>
      <Contact x={0.75} z={0} w={2.16} d={0.75} />
      <group position={bench.position} rotation={[0, bench.yaw, 0]}>
        <StreetBench kit={kit} />
      </group>
      <GardenPot at={[2.61, 0, -0.66]} scale={1.33} />
    </>
  );
}
