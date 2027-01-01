import { Form, GardenPot, Glazing, Tree, iron, ivory, range, sides, teak } from "../locations/Clay";
import { lifeLots, type Lot } from "./map";
import { Veranda } from "./Frontages";

const red = "#ad4830",
  trim = "#ffdda1",
  jade = "#147568";

function Window({
  x,
  y = 1.52,
  w = 1.35,
  shutters = false,
}: {
  x: number;
  y?: number;
  w?: number;
  shutters?: boolean;
}) {
  return (
    <group position={[x, y, 0]}>
      <Form at={[0, 0, 0.04]} size={[w + 0.15, 1.48, 0.14]} color={ivory} />
      <Glazing at={[0, 0, 0.12]} w={w} h={1.33} />
      <Form at={[0, 0, 0.14]} size={[0.055, 1.35, 0.06]} color={ivory} />
      <Form at={[0, 0.37, 0.14]} size={[w, 0.06, 0.06]} color={ivory} />
      <Form at={[0, -0.74, 0.09]} size={[w + 0.31, 0.09, 0.32]} color={teak} />
      {shutters &&
        sides.map((s) => (
          <group key={s} position={[s * (w / 2 + 0.25), 0, 0.09]}>
            <Form at={[0, 0, 0]} size={[0.33, 1.41, 0.12]} color={jade} />
            {range(8).map((i) => (
              <Form
                key={i}
                at={[0, 0.54 - i * 0.15, 0.07]}
                size={[0.26, 0.095, 0.05]}
                turn={[-0.35, 0, 0]}
                color="#439582"
              />
            ))}
          </group>
        ))}
    </group>
  );
}
function Door({ x, color }: { x: number; color: string }) {
  return (
    <group position={[x, 0, 0]}>
      <Form at={[0, 1.26, 0.035]} size={[1.26, 2.52, 0.14]} color={ivory} />
      <Form at={[0, 1.21, 0.115]} size={[1.06, 2.42, 0.08]} color={color} />
      {sides.map((s) => (
        <group key={s} position={[s * 0.24, 0, 0]}>
          <Form at={[0, 0.7, 0.16]} size={[0.4, 0.76, 0.06]} color={color} />
          <Glazing at={[0, 1.75, 0.16]} w={0.37} h={1.04} />
        </group>
      ))}
      <Form kind="orb" at={[0.4, 1.12, 0.21]} size={[0.063, 0.063, 0.062]} color="#ffb432" />
      {range(5).map((i) => (
        <Form
          key={i}
          at={[(i - 2) * 0.22, 2.69, 0.01]}
          size={[0.14, 0.14, 0.06]}
          turn={[0, 0, 0.785]}
          color={iron}
        />
      ))}
    </group>
  );
}

export function Gable() {
  return (
    <>
      <Form at={[0, 1.49, -2]} size={[4.84, 2.98, 4]} color="#f4b555" />
      {range(9).map((i) => (
        <Form
          key={i}
          at={[0, 3 + i * 0.145, -2]}
          size={[4.74 - i * 0.51, 0.16, 3.99]}
          color={i % 2 ? teak : "#ac6742"}
        />
      ))}
      {sides.map((s) => (
        <group key={s}>
          <group position={[s * 1.3, 3.61, -1.58]} rotation={[0, 0, -s * 0.51]}>
            <Form at={[0, 0, 0]} size={[3.07, 0.18, 5.54]} color={red} />
            <Form at={[0, -0.06, 2.77]} size={[3.06, 0.19, 0.13]} color={ivory} />
            {range(11).map((i) => (
              <Form
                key={i}
                kind="rod"
                at={[0, 0.083, 2.59 - i * 0.51]}
                turn={[0, 0, 1.571]}
                size={[0.066, 3.04, 0.066]}
                color="#ca5b3a"
              />
            ))}
          </group>
          <Form at={[s * 2.22, 1.47, 0.91]} size={[0.16, 2.94, 0.16]} color={teak} />
        </group>
      ))}
      <Form kind="rod" at={[0, 4.39, -1.58]} turn={[1.571, 0, 0]} size={[0.14, 5.7, 0.14]} color={red} />
      <Form at={[0, 0.1, 0.65]} size={[4.84, 0.2, 1.36]} color="#c88760" />
      <Door x={0.92} color={jade} />
      <Window x={-0.99} w={1.14} shutters />
      <GardenPot at={[-1.8, 0.2, 0.95]} flowers />
      <GardenPot at={[-1.18, 0.2, 0.96]} scale={0.64} />
      {sides.map((s) => (
        <group key={s}>
          <Form at={[0.92 + s * 0.84, 0.47, 2.69]} size={[0.23, 0.94, 0.23]} color={teak} />
          <Form at={[0.92 + s * 0.84, 0.95, 2.69]} size={[0.3, 0.1, 0.29]} color={trim} />
        </group>
      ))}
    </>
  );
}

export function Balcony() {
  return (
    <>
      <Form at={[0, 2.91, -1.92]} size={[4.46, 5.82, 3.84]} color="#ed8765" />
      <Form at={[0, 1.47, 0]} size={[4.46, 2.96, 0.05]} color="#ffce91" />
      <Door x={0.6} color={teak} />
      <Window x={-1.03} w={1.12} />
      <Window x={-0.91} y={4.52} />
      <Window x={0.91} y={4.52} />
      <Form at={[0, 5.83, -1.68]} size={[4.8, 0.24, 4.84]} color={ivory} />
      <Form at={[0, 6.03, -1.72]} size={[4.63, 0.18, 4.5]} color={red} />
      <Form kind="rod" at={[-1.22, 6.64, -1.54]} size={[0.54, 1.09, 0.54]} color="#ef852e" />
      {range(4).map((i) => (
        <Form
          key={i}
          kind="rod"
          at={[-1.22, 6.23 + i * 0.3, -1.54]}
          size={[0.56, 0.06, 0.56]}
          color="#c55322"
        />
      ))}
      <Form kind="rod" at={[-1.22, 7.22, -1.54]} size={[0.39, 0.09, 0.39]} color={iron} />
      <Form at={[0, 3.03, 0.64]} size={[4.62, 0.23, 1.59]} color={ivory} />
      <Form at={[0, 4.04, 1.33]} size={[4.47, 0.088, 0.1]} color={iron} />
      {range(17).map((i) => (
        <Form key={i} at={[-2.16 + 0.27 * i, 3.58, 1.33]} size={[0.05, 0.93, 0.05]} color={iron} />
      ))}
      {sides.map((s) => (
        <group key={s}>
          <Form at={[s * 2.14, 1.49, 1.19]} size={[0.18, 2.98, 0.21]} color={ivory} />
          <Form at={[s * 2.14, 3.58, 0.7]} size={[0.12, 0.94, 1.32]} color="#db6b51" />
        </group>
      ))}
      {["#f3bf29", "#4191aa", ivory].map((c, i) => (
        <group key={c} position={[-1.64 + i * 0.61, 4.09, 1.37]}>
          <Form at={[0, -0.32, 0]} size={[0.54, 0.67 + i * 0.09, 0.12]} color={c} />
          <Form
            at={[0, -0.53 - i * 0.04, 0.064]}
            size={[0.53, 0.062, 0.018]}
            color={i === 2 ? jade : ivory}
          />
        </group>
      ))}
      <GardenPot at={[1.62, 3.15, 0.91]} flowers />
      <GardenPot at={[-1.62, 0, 1.55]} scale={1.24} />
      <Form at={[0.6, -0.044, 1.36]} size={[1.54, 0.09, 2.74]} color="#d3ae90" />
    </>
  );
}

function CanopyHouse() {
  return (
    <>
      <Form at={[0, 1.58, -2]} size={[3.58, 3.16, 4]} color="#74bdaa" />
      <Form at={[0, 3.27, -2]} size={[3.85, 0.21, 4.48]} color={iron} turn={[-0.085, 0, 0]} />
      <Form at={[0, 3.49, 0]} size={[3.7, 0.36, 0.22]} color={jade} />
      <Door x={0.42} color={red} />
      <Window x={-1.02} w={0.91} />
      <group position={[0, 2.74, 0.89]} rotation={[0.23, 0, 0]}>
        {range(13).map((i) => (
          <group key={i} position={[(i - 6) * 0.29, 0, 0]}>
            <Form at={[0, 0, 0]} size={[0.293, 0.105, 1.94]} color={i % 2 ? ivory : "#e99226"} />
            <Form
              kind="orb"
              at={[0, -0.065, 0.94]}
              size={[0.147, 0.149, 0.057]}
              color={i % 2 ? ivory : "#e99226"}
            />
          </group>
        ))}
      </group>
      {sides.map((s) => (
        <Form key={s} at={[s * 1.65, 1.27, 1.69]} size={[0.079, 2.54, 0.079]} color={iron} />
      ))}
      <Form at={[0, 0.056, 0.54]} size={[3.61, 0.112, 1.13]} color="#ce855c" />
      <Form at={[0.42, 0.126, 0.62]} size={[1.12, 0.03, 0.57]} color={iron} />
      <Form at={[-0.98, 0.41, 0.57]} size={[1.23, 0.11, 0.48]} color={teak} />
      {sides.map((s) => (
        <Form key={s} at={[-0.98 + s * 0.47, 0.25, 0.57]} size={[0.11, 0.31, 0.4]} color={teak} />
      ))}
      <GardenPot at={[-1.26, 0, 1.52]} flowers />
      <GardenPot at={[1.49, 0.112, 0.66]} scale={0.77} />
    </>
  );
}

export function Plot({ lot, children }: { lot: Lot; children: React.ReactNode }) {
  return (
    <group position={lot.origin} rotation={[0, lot.yaw, 0]}>
      {children}
    </group>
  );
}

export function Frontage({ commons = false }: { commons?: boolean }) {
  return (
    <>
      <group position={[18.6, 0, 10.46]} rotation={[0, -Math.PI / 2, 0]}>
        <Veranda color="#d9b96b" />
      </group>
      <Tree at={[16.98, 0, 7.1]} scale={1.28} />
      <Form at={[-7.19, -0.047, 1.58]} size={[1.49, 0.094, 1.01]} color="#d4ad87" />
      <Form at={[-7.19, 0.058, 1.27]} size={[1.49, 0.116, 0.38]} color="#b37d5b" />
      <Plot lot={lifeLots.gable}>
        <Gable />
      </Plot>
      <Plot lot={lifeLots.west}>
        <Gable />
      </Plot>
      <Plot lot={lifeLots.balcony}>
        <Balcony />
      </Plot>
      <Plot lot={lifeLots.kioskRoof}>
        <CanopyHouse />
      </Plot>
      <Form at={[-5.87, -0.046, 7.49]} size={[1.47, 0.096, 3]} color="#cfb495" />
      <Form at={[-13.99, -0.113, 3]} size={[4, 0.22, 18]} color="#baa594" />
      <group position={[-18, 0, 4.3]} rotation={[0, Math.PI / 2, 0]}>
        <Veranda color="#ee9675" />
      </group>
      <group position={[-10.88, 0, 8.68]} rotation={[0, Math.PI, 0]}>
        <Veranda color="#afcd83" />
      </group>
      <Tree at={[-8, 0, 7.04]} scale={1.13} />
      <Tree at={[-14.91, 0, 7.76]} scale={1.58} />
      <Tree at={[-3.73, 0, 7.49]} scale={0.77} />
      {range(commons ? 6 : 9).map((i) => (
        <group key={i} position={[-14 + i * 3.18, 0, 15.7]}>
          <Form
            at={[0, 1.51, 0]}
            size={[3.19, 3.41 + (i % 4), 4]}
            color={["#bc785d", "#76aea1", "#d39950"][i % 3]}
          />
          <Form at={[0, 3.23 + (i % 4) * 0.5, 0]} size={[3.26, 0.18, 4.22]} color={red} />
          {i % 2 === 0 && <Tree at={[0, 0, -2.6]} scale={1.46} />}
        </group>
      ))}
    </>
  );
}
