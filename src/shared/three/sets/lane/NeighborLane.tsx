import { memo } from "react";
import {
  Form,
  Glazing,
  GardenPot,
  Tree,
  iron,
  teak,
  ivory,
  sides,
  range,
} from "../locations/Clay";
import { Row, Roof, Sign } from "./Commons";
import { Balcony, Gable } from "./Frontage";
import { sideStreet, stops } from "./livingMap";
const jade = "#206865",
  red = "#c65438";

export function Badminton() {
  return (
    <>
      <Form
        at={[0, -0.0599, 0]}
        size={[7.32, 0.12, 10.6]}
        color="#398777"
        shadow={false}
      />
      {sides.map((s) => (
        <group key={s}>
          {[2.52, 2.98].map((x) => (
            <Form
              key={x}
              at={[s * x, 0.002, 0]}
              size={[0.038, 0.004, 9.74]}
              color={ivory}
              shadow={false}
            />
          ))}
          {[1.54, 4.14, 4.85].map((z) => (
            <Form
              key={z}
              at={[0, 0.002, s * z]}
              size={[6, 0.004, 0.038]}
              color={ivory}
              shadow={false}
            />
          ))}
          <Form
            at={[0, 0.002, 3.2 * s]}
            size={[0.04, 0.004, 3.34]}
            color={ivory}
            shadow={false}
          />
          <Form
            at={[s * 3.1, 0.75, 0]}
            size={[0.073, 1.5, 0.073]}
            color={red}
          />
          <Form
            at={[s * 3.1, 0.06, 0]}
            size={[0.28, 0.12, 0.39]}
            color={iron}
          />
        </group>
      ))}
      <Row
        at={[-3.05, 1.12, 0]}
        delta={[0.1, 0, 0]}
        size={[0.012, 0.69, 0.012]}
        color={iron}
        n={62}
      />
      <Row
        at={[0, 0.78, 0]}
        delta={[0, 0.096, 0]}
        size={[6.18, 0.012, 0.012]}
        color={iron}
        n={8}
      />
      <Form at={[0, 1.49, 0]} size={[6.26, 0.071, 0.044]} color={ivory} />
      <Form at={[4, 0.28, 0]} size={[0.51, 0.55, 8.5]} color="#d48254" />
      <Row
        at={[4, 0.59, -4.12]}
        size={[0.58, 0.09, 0.4]}
        delta={[0, 0, 0.42]}
        n={21}
        color={ivory}
      />
      {sides.map((s) => (
        <group
          key={s}
          position={[4, 0.665, s * 1.2]}
          rotation={[0, s * 0.2, 0]}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={[0.8, 1, 1]} castShadow>
            <torusGeometry args={[0.23, 0.023, 7, 24]} />
            <meshStandardMaterial color={jade} />
          </mesh>
          {range(7).map((i) => (
            <Form
              key={i}
              at={[(i - 3) * 0.045, 0, 0]}
              size={[0.009, 0.009, 0.45 * Math.sqrt(1 - ((i - 3) * 0.25) ** 2)]}
              color={ivory}
            />
          ))}
          <Form at={[0, 0, 0.46]} size={[0.04, 0.04, 0.48]} color={iron} />
          <Form at={[0, 0, 0.67]} size={[0.06, 0.06, 0.23]} color={red} />
        </group>
      ))}
      <Form
        kind="orb"
        at={[4, 0.68, 0]}
        size={[0.043, 0.043, 0.043]}
        color={teak}
      />
      <Form
        kind="pot"
        at={[4, 0.769, 0]}
        size={[0.077, 0.12, 0.077]}
        color={ivory}
      />
    </>
  );
}

function Cottage({ stall = false }: { stall?: boolean }) {
  return (
    <>
      <Form
        at={[0, 1.5, -1.92]}
        size={[4.82, 3, 3.84]}
        color={stall ? "#f0bd69" : "#9cd2c7"}
      />
      <Form at={[0, 0.21, -0.01]} size={[4.85, 0.42, 0.09]} color="#ad6447" />
      <group position={[0, 3.09, -1.44]}>
        <Roof w={5.14} d={5.38} />
      </group>
      <Form
        at={[-1.23, 1.15, 0.04]}
        size={[1.13, 2.3, 0.11]}
        color={stall ? jade : teak}
      />
      <Row
        at={[-1.63, 1.15, 0.11]}
        delta={[0.134, 0, 0]}
        n={7}
        size={[0.028, 2.06, 0.025]}
        color="#efae6d"
      />
      <Form
        kind="orb"
        at={[-0.83, 1.04, 0.145]}
        size={[0.056, 0.056, 0.056]}
        color={ivory}
      />
      <Form at={[0.89, 1.52, 0.05]} size={[2.14, 1.65, 0.1]} color={ivory} />
      <Glazing at={[0.89, 1.52, 0.112]} w={1.94} h={1.43} />
      {stall ? (
        <>
          <Sign
            at={[0.89, 2.63, 0.16]}
            label="BUBUR AYAM"
            bg={red}
            width={2.28}
          />
          <Form at={[0.89, 0.46, 0.44]} size={[2.1, 0.92, 0.78]} color={jade} />
          <Row
            at={[-0.08, 0.45, 0.84]}
            delta={[0.14, 0, 0]}
            n={15}
            size={[0.084, 0.83, 0.048]}
            color="#80b499"
          />
          <Form at={[0.89, 0.94, 0.46]} size={[2.24, 0.1, 0.91]} color={teak} />
          {range(4).map((i) => (
            <Form
              key={i}
              kind="pot"
              at={[0.22, 1.08 + i * 0.061, 0.54]}
              size={[0.21, 0.16, 0.21]}
              color={ivory}
            />
          ))}
          {[red, "#fab746", ivory].map((c, i) => (
            <group key={c} position={[1 + i * 0.25, 1.16, 0.54]}>
              <Form
                kind="rod"
                at={[0, 0, 0]}
                size={[0.09, 0.34, 0.09]}
                color={c}
              />
              <Form
                kind="rod"
                at={[0, 0.22, 0]}
                size={[0.043, 0.12, 0.043]}
                color={red}
              />
            </group>
          ))}
        </>
      ) : (
        <>
          <Row
            at={[0.05, 1.52, 0.13]}
            delta={[0.28, 0, 0]}
            n={7}
            size={[0.055, 1.54, 0.06]}
            color={jade}
          />
          <Form at={[0.87, 0.68, 0.25]} size={[2.4, 0.11, 0.56]} color={teak} />
          {[-1, 0, 1].map((i) => (
            <GardenPot
              key={i}
              at={[0.87 + i * 0.71, 0.74, 0.29]}
              flowers
              scale={0.72}
            />
          ))}
          <Form
            at={[0, 0.08, 0.64]}
            size={[4.85, 0.16, 1.36]}
            color="#ce8664"
          />
          <Row
            at={[-2.18, 1.54, 1.08]}
            delta={[4.36, 0, 0]}
            size={[0.16, 2.88, 0.16]}
            n={2}
            color={jade}
          />
          <Row
            at={[-2.26, 2.82, 1.07]}
            delta={[0.19, 0, 0]}
            size={[0.13, 0.38, 0.1]}
            n={25}
            color={ivory}
          />
        </>
      )}
      <GardenPot at={[-1.98, 0, 1.48]} flowers={stall} />
    </>
  );
}

export const NeighborLane = memo(function NeighborLane() {
  const { west, east, z, width } = sideStreet;
  return (
    <>
      <Form
        at={[(west - 1.75) / 2, -0.11, 34]}
        size={[-1.75 - west, 0.22, 14]}
        color="#d7b688"
        shadow={false}
      />
      <Form
        at={[(west + east) / 2, -0.056, z]}
        size={[east - west, 0.114, width]}
        color="#bc8970"
        shadow={false}
      />
      <Row
        at={[west + 0.4, 0.002, z]}
        size={[0.015, 0.002, width]}
        delta={[0.8, 0, 0]}
        n={28}
        color="#a47461"
      />
      {sides.map((s) => (
        <Form
          key={s}
          at={[(west + east) / 2, 0.003, z + 1.48 * s]}
          size={[east - west, 0.003, 0.1]}
          color="#f3d3a2"
        />
      ))}
      <group position={[stops.arch[0], 0, z]} rotation={[0, Math.PI / 2, 0]}>
        <Row
          at={[-1.62, 1.76, 0]}
          size={[0.19, 3.52, 0.22]}
          delta={[3.24, 0, 0]}
          n={2}
          color={jade}
        />
        <Form at={[0, 3.53, 0]} size={[3.93, 0.2, 0.48]} color={red} />
        {sides.map((s) => (
          <group key={s} rotation={[0, s === 1 ? 0 : Math.PI, 0]}>
            <Sign
              at={[0, 3.12, 0.11]}
              width={2.53}
              label="GANG KENANGA"
              bg={jade}
            />
          </group>
        ))}
      </group>
      <group position={[7.93, 0, 37.44]} rotation={[0, Math.PI, 0]}>
        <Cottage stall />
      </group>
      <group position={[2.6, 0, 37.48]} rotation={[0, Math.PI, 0]}>
        <Balcony />
      </group>
      <group position={[-2.8, 0, 37.48]} rotation={[0, Math.PI, 0]}>
        <Cottage />
      </group>
      <group position={[-8.1, 0, 37.58]} rotation={[0, Math.PI, 0]}>
        <Gable />
      </group>
      <group position={[2.36, 0, 31.16]}>
        <Cottage />
      </group>
      <group position={[-3, 0, 31.16]}>
        <Gable />
      </group>
      <group position={[-8.23, 0, 31.16]}>
        <Balcony />
      </group>
      <Tree at={[5.12, 0, 36.85]} scale={1.21} />
      <Tree at={[6.3, 0, 31.47]} scale={1.5} />
      <Tree at={[-5.4, 0, 32.1]} scale={1.15} />
      {range(5).map((i) => (
        <Tree
          key={i}
          at={[-12, 0, 28 + i * 2.85]}
          scale={1.4 + 0.24 * (i % 3)}
        />
      ))}
    </>
  );
});
