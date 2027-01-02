import {
  Form as F,
  GardenPot,
  iron,
  teak,
  ivory,
  range,
  sides,
} from "../locations/Clay";
import { Row, Sign } from "../lane/Commons";
import type { Point } from "../../universe/ShotCamera";
import { dining } from "./blocking";
export const jade = "#247977",
  mango = "#ffb340",
  chili = "#cd583b",
  wood = "#663833",
  milk = "#fff3dc";
export function Table({
  at,
  w,
  h,
  d,
}: {
  at: Point;
  w: number;
  h: number;
  d: number;
}) {
  return (
    <group position={at}>
      <F at={[0, h - 0.035, 0]} size={[w, 0.07, d]} color="#b67243" />
      {sides.flatMap((x) =>
        sides.map((z) => (
          <F
            key={x + ":" + z}
            at={[x * (w / 2 - 0.065), h / 2 - 0.03, z * (d / 2 - 0.065)]}
            size={[0.065, h - 0.06, 0.065]}
            color={wood}
          />
        )),
      )}
    </group>
  );
}
export function Woven({ at, w, d }: { at: Point; w: number; d: number }) {
  return (
    <group position={at}>
      <F at={[0, -0.005, 0]} size={[w, 0.012, d]} color={chili} />
      {sides.map((s) => (
        <group key={s} position={[0, 0, s * (d / 2 - 0.14)]}>
          <Row
            at={[-w / 2 + 0.065, 0, s * 0.165]}
            n={32}
            size={[0.026, 0.003, 0.07]}
            delta={[(w - 0.13) / 31, 0, 0]}
            color={ivory}
          />
          {sides.map((i) => (
            <F
              key={i}
              at={[0, 0.002, i * 0.086]}
              size={[w - 0.06, 0.002, 0.024]}
              color={mango}
            />
          ))}
          {range(12).map((i) => (
            <F
              key={i}
              at={[((i - 5.5) * w) / 12, 0.003, 0]}
              turn={[0, 0.785, 0]}
              size={[0.09, 0.003, 0.09]}
              color={i % 2 ? ivory : iron}
            />
          ))}
        </group>
      ))}
    </group>
  );
}
function Lamp({ at }: { at: Point }) {
  return (
    <group position={at}>
      <F at={[0, 0.2, 0]} kind="rod" size={[0.034, 0.4, 0.034]} color={teak} />
      <F at={[0, 0.04, 0]} kind="rod" size={[0.16, 0.08, 0.16]} color={wood} />
      <F
        kind="pot"
        at={[0, 0.45, 0]}
        turn={[Math.PI, 0, 0]}
        size={[0.225, 0.28, 0.225]}
        color="#ffd284"
      />
      <F
        at={[0, 0.31, 0]}
        kind="rod"
        size={[0.228, 0.028, 0.228]}
        color={chili}
      />
    </group>
  );
}
export function Lounge() {
  return (
    <>
      <Woven at={[-1.31, 0, -1.26]} w={2.32} d={1.65} />
      <group position={[-2.25, 0, -1.71]} rotation={[0, Math.PI / 2, 0]}>
        <F at={[0, 0.22, 0]} size={[2.09, 0.34, 0.74]} color={wood} />
        <F at={[0, 0.625, -0.3]} size={[2.02, 0.82, 0.19]} color={jade} />
        {sides.map((s) => (
          <group key={s}>
            <F
              at={[s * 0.437, 0.43, 0]}
              size={[0.86, 0.165, 0.65]}
              color="#5dafa2"
            />
            <F
              at={[s * 0.97, 0.51, 0]}
              size={[0.15, 0.39, 0.75]}
              color={teak}
            />
            <group
              position={[s * 0.6, 0.718, -0.057]}
              rotation={[-0.21, 0, 0.18 * s]}
            >
              <F
                at={[0, 0, 0]}
                size={[0.41, 0.42, 0.18]}
                color={s === 1 ? mango : chili}
              />
              <F
                at={[0, 0, 0.09]}
                turn={[0, 0, 0.785]}
                size={[0.17, 0.17, 0.02]}
                color={ivory}
              />
            </group>
          </group>
        ))}
      </group>
      <group position={[2.38, 0, -1.62]} rotation={[0, -Math.PI / 2, 0]}>
        <F at={[0, 0.278, 0]} size={[1.87, 0.55, 0.49]} color={wood} />
        {sides.map((s) => (
          <group key={s}>
            <F
              at={[s * 0.46, 0.3, 0.25]}
              size={[0.84, 0.43, 0.036]}
              color={teak}
            />
            <F
              at={[s * 0.23, 0.32, 0.293]}
              kind="orb"
              size={[0.04, 0.04, 0.04]}
              color={mango}
            />
          </group>
        ))}
        <F at={[0, 0.6, 0]} size={[0.46, 0.12, 0.11]} color={iron} />
        <F at={[0, 1.03, 0]} size={[1.4, 0.809, 0.092]} color="#212335" />
        <F at={[0, 1.03, 0.05]} size={[1.32, 0.74, 0.015]} color={iron} />
      </group>
      <GardenPot at={[2.21, 0, -2.89]} flowers scale={0.94} />
      <Table at={[-2.18, 0, -2.99]} w={0.56} h={0.59} d={0.51} />
      <Lamp at={[-2.18, 0.59, -2.99]} />
      <group position={[-1.99, 1.65, -3.29]}>
        <F at={[0, 0, 0]} size={[1.13, 0.86, 0.053]} color={wood} />
        <F at={[0, 0, 0.034]} size={[1, 0.73, 0.03]} color="#99dada" />
        <F
          kind="orb"
          at={[0.24, 0.147, 0.045]}
          size={[0.14, 0.14, 0.018]}
          color={mango}
        />
        {sides.map((s) => (
          <F
            key={s}
            kind="orb"
            at={[s * 0.176, -0.207, 0.078 + s * 0.018]}
            size={[0.325, 0.177, 0.026]}
            color={s === 1 ? jade : "#668c58"}
          />
        ))}
      </group>
    </>
  );
}
export function Bedroom() {
  return (
    <>
      <group position={[-1.93, 0, -5.09]}>
        <F at={[0, 0.19, 0]} size={[1.31, 0.37, 2.35]} color={teak} />
        <F at={[0, 0.54, -1.22]} size={[1.37, 1.08, 0.118]} color={wood} />
        <F at={[0, 0.456, 0]} size={[1.34, 0.22, 2.32]} color={ivory} />
        <F
          at={[0, 0.628, -0.84]}
          size={[0.94, 0.18, 0.46]}
          color={milk}
          turn={[0, -0.065, 0]}
        />
        <F at={[0, 0.56, 0.374]} size={[1.403, 0.166, 1.64]} color="#347396" />
        <Row
          at={[-0.64, 0.644, 0.37]}
          delta={[0.116, 0, 0]}
          size={[0.018, 0.006, 1.59]}
          n={12}
          color="#6ab9ae"
        />
        <F at={[0, 0.65, -0.364]} size={[1.399, 0.065, 0.227]} color={jade} />
        <F
          kind="rod"
          at={[-0.465, 0.78, -0.22]}
          size={[0.124, 1.04, 0.124]}
          turn={[1.57, 0, 0]}
          color="#efb359"
        />
      </group>
      <Table at={[-0.699, 0, -6.218]} w={0.89} h={0.66} d={0.5} />
      <Lamp at={[-0.56, 0.66, -6.218]} />
      {range(3).map((i) => (
        <F
          key={i}
          at={[-0.925, 0.696 + i * 0.074, -6.15]}
          size={[0.292, 0.07, 0.31]}
          turn={[0, 0.12 * i, 0]}
          color={[jade, ivory, chili][i]}
        />
      ))}
      <group position={[-0.12, 1.57, -4.986]} rotation={[0, -Math.PI / 2, 0]}>
        <F at={[0, 0, 0]} size={[1.078, 0.624, 0.04]} color={teak} />
        {range(3).map((i) => (
          <group
            key={i}
            position={[(i - 1) * 0.319, 0.04 * Math.sin(i * 4), 0.033]}
            rotation={[0, 0, 0.12 * (i - 1)]}
          >
            <F at={[0, 0, 0]} size={[0.272, 0.35, 0.016]} color={ivory} />
            <F
              at={[0, 0.026, 0.012]}
              size={[0.226, 0.23, 0.01]}
              color={[chili, jade, mango][i]}
            />
            <F
              at={[0, 0.18, 0.027]}
              kind="orb"
              size={[0.033, 0.033, 0.03]}
              color={iron}
            />
          </group>
        ))}
      </group>
    </>
  );
}
export function Kitchen() {
  return (
    <>
      <group position={[1.38, 0, -6.191]}>
        <F at={[0, 0.41, 0]} size={[2.49, 0.82, 0.58]} color={jade} />
        <F at={[0, 0.846, 0]} size={[2.56, 0.067, 0.647]} color={milk} />
        {range(4).map((i) => (
          <group key={i} position={[(i - 1.5) * 0.609, 0, 0.298]}>
            <F at={[0, 0.433, 0]} size={[0.565, 0.675, 0.03]} color="#60ad9a" />
            <F
              at={[0, 0.699, 0.037]}
              size={[0.16, 0.034, 0.038]}
              color={ivory}
            />
          </group>
        ))}
        <F at={[-0.587, 0.89, 0]} size={[0.805, 0.029, 0.44]} color={iron} />
        <F
          at={[-0.597, 1.053, -0.23]}
          size={[0.045, 0.34, 0.046]}
          color={iron}
        />
        <F
          at={[-0.597, 1.214, -0.128]}
          size={[0.045, 0.057, 0.233]}
          color={iron}
        />
        <F
          kind="pot"
          at={[0.682, 1.062, 0]}
          size={[0.263, 0.374, 0.263]}
          color={chili}
        />
        <F
          kind="orb"
          at={[0.682, 1.234, 0]}
          size={[0.272, 0.091, 0.272]}
          color={ivory}
        />
        <F at={[0.682, 1.329, 0]} size={[0.194, 0.055, 0.054]} color={wood} />
        <F
          at={[0.682, 1.072, 0.247]}
          size={[0.168, 0.117, 0.06]}
          color={milk}
        />
        <F
          at={[0.682, 1.052, 0.286]}
          size={[0.076, 0.044, 0.029]}
          color={iron}
        />
      </group>
      <group position={[2.543, 0, -5.123]} rotation={[0, -Math.PI / 2, 0]}>
        {[1.364, 1.82].map((y) => (
          <group key={y}>
            <F at={[0, y, 0]} size={[1.304, 0.066, 0.29]} color={teak} />
            {range(5).map((i) => (
              <group key={i} position={[(i - 2) * 0.242, y + 0.158, 0]}>
                <F
                  kind="rod"
                  at={[0, 0, 0]}
                  size={[0.093, 0.25, 0.093]}
                  color={i % 2 ? ivory : mango}
                />
                <F
                  kind="rod"
                  at={[0, 0.137, 0]}
                  size={[0.098, 0.041, 0.098]}
                  color={i % 2 ? chili : jade}
                />
              </group>
            ))}
          </group>
        ))}
      </group>
      <group position={dining}>
        <Table at={[0.137, 0, 0.572]} h={0.717} w={1.029} d={0.605} />
        <F
          kind="rod"
          at={[0.19, 0.731, 0.448]}
          size={[0.178, 0.028, 0.178]}
          color={jade}
        />
        <F
          kind="rod"
          at={[0.19, 0.751, 0.448]}
          size={[0.162, 0.014, 0.162]}
          color={ivory}
        />
        <F
          kind="orb"
          at={[0.181, 0.802, 0.488]}
          size={[0.104, 0.075, 0.088]}
          color={milk}
        />
        <F
          kind="rod"
          at={[-0.231, 0.814, 0.502]}
          size={[0.068, 0.194, 0.068]}
          color={chili}
        />
        <F
          kind="rod"
          at={[-0.231, 0.912, 0.502]}
          size={[0.061, 0.005, 0.061]}
          color={wood}
        />
      </group>
      <Sign
        at={[2.023, 1.907, -6.462]}
        bg={chili}
        label="SELAMAT MAKAN"
        width={1.003}
      />
    </>
  );
}
