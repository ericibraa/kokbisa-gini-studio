import { memo } from "react";
import {
  Form as F,
  range,
  ivory,
  teak,
  GardenPot,
  Tree,
} from "../../shared/three/sets/locations/Clay";
import { Veranda } from "../../shared/three/sets/lane/Frontages";
import { useCanvasTexture } from "../../shared/three/StudioBase3D";
import { Plate } from "./Order";
const leaf = "#165c50",
  brick = "#a63620";
function Board({ menu = false }: { menu?: boolean }) {
  const tex = useCanvasTexture(
    menu ? "pagi-lauk" : "pagi-nasi",
    1024,
    384,
    (c, w, h) => {
      c.fillStyle = menu ? leaf : brick;
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#ffcc6c";
      c.lineWidth = 8;
      c.strokeRect(14, 14, w - 28, h - 28);
      c.textAlign = "center";
      c.fillStyle = "#fff3c7";
      if (menu) {
        [
          "NASI TELUR    •    20",
          "LAUK + ES TEH    •    60",
          "KOMPLIT    •    100",
        ].forEach((t, i) => {
          c.font = "bold 69px sans-serif";
          c.fillText(t, 512, 113 + i * 95);
        });
      } else {
        c.font = "bold 65px sans-serif";
        c.fillText("★    WARUNG NASI    ★", 512, 100);
        c.font = "bold 157px serif";
        c.fillText("PAGI", 512, 246);
        c.fillStyle = "#ffda81";
        c.font = "bold 50px sans-serif";
        c.fillText("AYAM  •  TELUR  •  SAMBAL", 512, 332);
      }
    },
  );
  return (
    <mesh>
      <planeGeometry args={[2.68, 1]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}
function Display() {
  return (
    <group position={[1.21, 0.82, -2.12]}>
      {[0, 0.384, 0.77].map((y) => (
        <group key={y} position={[0, y, 0]}>
          <F at={[0, 0, 0]} size={[1.47, 0.048, 0.55]} color={leaf} />
          {y < 0.7 &&
            range(3).map((i) => (
              <group key={i} position={[(i - 1) * 0.45, 0.026, 0]} scale={1.34}>
                <Plate
                  name={i === 1 ? "Lole" : y ? "Sari" : "extra"}
                  leftovers={false}
                />
              </group>
            ))}
        </group>
      ))}
      {[-1, 1].map((k) => (
        <F
          key={k}
          at={[k * 0.71, 0.38, 0.25]}
          size={[0.05, 0.79, 0.05]}
          color="#efac52"
        />
      ))}
      <mesh position={[0, 0.38, 0.27]}>
        <planeGeometry args={[1.4, 0.72]} />
        <meshStandardMaterial
          color="#cafbff"
          transparent
          opacity={0.11}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
export const DiningRoom = memo(function DiningRoom() {
  return (
    <>
      <group position={[-0.63, 0, 6.4]} rotation={[0, Math.PI, 0]}>
        <Veranda color="#d88c54" />
      </group>
      <group position={[7.55, 0, 1.49]} rotation={[0, -Math.PI / 2, 0]}>
        <Veranda color="#71bab7" />
      </group>
      <Tree at={[5.95, 0, 2.34]} scale={1.24} />
      <Tree at={[3.25, 0, 4.36]} scale={1.18} />
      <Tree at={[5, 0, -1]} scale={1.48} />
      <F
        at={[0.42, -0.064, -1.53]}
        size={[5.36, 0.123, 4.54]}
        color="#dcae81"
      />
      <F at={[0.36, 1.66, -3.56]} size={[5.24, 3.35, 0.18]} color="#ffd589" />
      <F at={[0.34, 0.64, -3.43]} size={[5.18, 1.28, 0.08]} color={leaf} />
      {range(16).map((i) => (
        <F
          key={i}
          at={[-2.04 + i * 0.32, 1.44, -3.39]}
          size={[0.311, 0.314, 0.06]}
          color={i % 2 ? "#7bbfa2" : ivory}
        />
      ))}
      <group position={[-0.84, 2.18, -3.38]} scale={0.82}>
        <Board menu />
      </group>
      <F at={[0.11, 0.39, -2.13]} size={[3.9, 0.78, 0.47]} color={leaf} />
      {range(25).map((i) => (
        <F
          key={i}
          at={[-1.71 + i * 0.152, 0.39, -1.88]}
          size={[0.119, 0.74, 0.036]}
          color={i % 2 ? teak : "#b86338"}
        />
      ))}
      <F at={[0.11, 0.778, -2.13]} size={[4.02, 0.084, 0.61]} color="#e49044" />
      <Display />
      <group position={[-1.19, 0.82, -2.1]}>
        <F
          kind="rod"
          at={[0, 0.19, 0]}
          size={[0.242, 0.38, 0.242]}
          color="#df4541"
        />
        <F
          kind="orb"
          at={[0, 0.384, 0]}
          size={[0.249, 0.07, 0.249]}
          color={ivory}
        />
        <F at={[0, 0.45, 0]} size={[0.17, 0.057, 0.07]} color={leaf} />
        {range(6).map((i) => (
          <F
            key={i}
            kind="rod"
            at={[0.42, 0.022 + 0.037 * i, 0]}
            size={[0.154, 0.036, 0.154]}
            color={i % 2 ? ivory : "#5ab9aa"}
          />
        ))}
      </group>
      {[-2.12, 2.65].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          {[-2.9, 0.64].map((z) => (
            <F
              key={z}
              at={[0, 1.63, z]}
              size={[0.125, 3.26, 0.125]}
              color={teak}
            />
          ))}
          <F at={[0, 2.95, -1.14]} size={[0.14, 0.14, 3.78]} color={teak} />
          <F at={[0, 0.37, -0.99]} size={[0.11, 0.74, 3.19]} color={leaf} />
          {range(14).map((i) => (
            <F
              key={i}
              at={[0, 2.38, -2.82 + i * 0.25]}
              size={[0.083, 1.17, 0.177]}
              color="#c88647"
            />
          ))}
          <GardenPot at={[0, 0, 0.49]} scale={1.2} />
        </group>
      ))}
      <F
        at={[0.31, 3.25, -1.25]}
        size={[5.09, 0.146, 4.81]}
        color="#91422a"
        shadow={false}
      />
      {range(15).map((i) => (
        <F
          key={i}
          shadow={false}
          at={[-2.06 + i * 0.34, 3.11, 1.1]}
          size={[0.34, 0.28, 0.097]}
          color={i % 2 ? "#da4d26" : ivory}
        />
      ))}
      <group position={[0.13, 2.81, 1.17]} scale={0.81}>
        <Board />
      </group>
      {[-1.37, 1.49].map((x) => (
        <group key={x} position={[x, 2.3, -1.23]}>
          <F at={[0, 0.46, 0]} size={[0.024, 0.92, 0.024]} color={leaf} />
          <F
            kind="pot"
            at={[0, 0, 0]}
            turn={[Math.PI, 0, 0]}
            size={[0.24, 0.2, 0.24]}
            color="#e58034"
          />
          <F
            kind="orb"
            at={[0, -0.084, 0]}
            size={[0.11, 0.115, 0.11]}
            color="#ffedb7"
          />
        </group>
      ))}
      <group position={[2.06, 0, -0.54]}>
        <F at={[0, 0.69, 0]} size={[0.72, 0.09, 1.79]} color={teak} />
        {[-0.67, 0.67].map((z) => (
          <F
            key={z}
            at={[0, 0.325, z]}
            size={[0.41, 0.65, 0.11]}
            color={leaf}
          />
        ))}
        {[brick, leaf, "#ff9b2b"].map((c, i) => (
          <group key={c} position={[0.02, 0.735, i * 0.14]}>
            <F
              kind="rod"
              at={[0, 0.12, 0]}
              size={[0.055, 0.24, 0.055]}
              color={c}
            />
            <F
              kind="rod"
              at={[0, 0.258, 0]}
              size={[0.022, 0.067, 0.022]}
              color={ivory}
            />
          </group>
        ))}
      </group>
    </>
  );
});
