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
  const tea = flavor === "TEH";
  return (
    <>
      <Form kind="rod" at={[0, -0.022, 0]} size={[0.079, 0.228, 0.079]} color={tea ? "#9f4118" : "#ee7815"} />
      <Form kind="orb" at={[0, 0.086, 0]} size={[0.079, 0.067, 0.079]} color={tea ? "#9f4118" : "#ee7815"} />
      <Form kind="rod" at={[0, 0.141, 0]} size={[0.04, 0.07, 0.04]} color="#d06b26" />
      <Form kind="rod" at={[0, 0.182, 0]} size={[0.048, 0.048, 0.048]} color={tea ? gold : mint} />
      <Form kind="rod" at={[0, -0.018, 0]} size={[0.081, 0.129, 0.081]} color={tea ? mint : gold} />
      {sides.map((s) => (
        <Form key={s} kind="rod" at={[0, -0.018 + s * 0.057, 0]} size={[0.082, 0.012, 0.082]} color={ivory} />
      ))}
      <group position={[0, -0.018, 0.082]}>
        <Label text={flavor} w={0.107} h={0.061} color={ivory} ink={mint} />
      </group>
      <group position={[0.082, -0.018, 0]} rotation={[0, Math.PI / 2, 0]}>
        <Label text={flavor} w={0.107} h={0.061} color={ivory} ink={mint} />
      </group>
    </>
  );
}

export function Banknote() {
  return (
    <>
      <Form at={[0, 0, 0]} size={[0.132, 0.008, 0.276]} color="#ae5f32" />
      <group position={[0, 0.0045, 0]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]}>
        <Label text="5000" w={0.237} h={0.099} color="#ffd89a" ink="#7c3d29" />
      </group>
    </>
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
