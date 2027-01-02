import { useMemo } from "react";
import { Shape } from "three";
import { Contact, Form, GardenPot, Glazing, Tree, iron, ivory, range, sides, teak } from "./Clay";

const sage = "#93bc98",
  tile = "#ba5434",
  dark = "#623936";

function Gable() {
  const shape = useMemo(() => new Shape().moveTo(-2.8, 0).lineTo(0, 1.68).lineTo(2.8, 0).closePath(), []);
  return (
    <group position={[0, 3.04, -1.79]}>
      <mesh castShadow receiveShadow>
        <shapeGeometry args={[shape]} />
        <meshStandardMaterial color={sage} />
      </mesh>
      {sides.map((s) => (
        <group key={s} position={[0, 1.69, 0]} rotation={[0, 0, -s * Math.atan(0.6)]}>
          <Form at={[s * 1.87, 0, -0.73]} size={[3.83, 0.16, 3.94]} color={tile} />
          {range(16).map((i) => (
            <Form
              key={i}
              kind="rod"
              at={[s * (i + 0.5) * 0.232, 0.069, -0.73]}
              turn={[Math.PI / 2, 0, 0]}
              size={[0.132, 3.95, 0.13]}
              color={i % 3 === 0 ? "#cf623d" : tile}
            />
          ))}
          <Form at={[s * 1.87, -0.078, 1.26]} size={[3.87, 0.23, 0.13]} color={dark} />
          <Form at={[s * 1.87, -0.115, 1.335]} size={[3.87, 0.072, 0.048]} color={ivory} />
        </group>
      ))}
      <Form
        at={[0, 1.72, -0.73]}
        kind="rod"
        turn={[Math.PI / 2, 0, 0]}
        size={[0.17, 4.11, 0.17]}
        color="#dc7045"
      />
      <Form at={[0, 0.756, 0.07]} size={[1.02, 0.64, 0.12]} color={ivory} />
      {range(4).map((i) => (
        <Form
          key={i}
          at={[0, 0.551 + i * 0.136, 0.161]}
          size={[0.88, 0.09, 0.12]}
          turn={[0.4, 0, 0]}
          color={teak}
        />
      ))}
    </group>
  );
}

function Fence({ side: s, compact }: { side: number; compact: boolean }) {
  const width = compact ? 2.78 : 4.85;
  const center = compact ? 1.42 : 2.46;
  return (
    <group position={[s * 1.17, 0, 1.83]}>
      <Form at={[s * center, 0.18, 0]} size={[width, 0.36, 0.24]} color="#bd9070" />
      <Form at={[s * center, 0.69, 0]} size={[width, 0.075, 0.075]} color={dark} />
      {range(compact ? 14 : 25).map((i) => (
        <Form
          key={i}
          at={[s * (0.23 + 0.19 * i), 0.69, 0.052]}
          size={[0.133, 0.84, 0.08]}
          color={i % 3 === 0 ? "#ae673c" : teak}
        />
      ))}
      <Form at={[0, 0.69, 0]} size={[0.34, 1.38, 0.36]} color="#e4ba86" />
      <Form at={[0, 1.38, 0]} size={[0.44, 0.092, 0.46]} color={ivory} />
      <Form at={[0, 1.46, 0]} size={[0.25, 0.1, 0.25]} color={iron} />
      <Form kind="orb" at={[0, 1.63, 0]} size={[0.157, 0.173, 0.157]} color="#fff1bc" />
      {s === 1 && (
        <>
          <Form at={[0, 0.97, 0.23]} size={[0.44, 0.38, 0.14]} color="#c43f32" />
          <Form at={[0, 1.16, 0.24]} size={[0.5, 0.068, 0.22]} turn={[0.2, 0, 0]} color="#922829" />
          <Form at={[0, 1.03, 0.31]} size={[0.32, 0.049, 0.02]} color={dark} />
        </>
      )}
    </group>
  );
}

function Slippers() {
  return (
    <group position={[0.68, 0.32, -0.51]} rotation={[0, -0.32, 0]}>
      {sides.map((s) => (
        <group key={s} position={[s * 0.103, 0, 0]} rotation={[0, s * 0.13, 0]}>
          <Form kind="orb" at={[0, 0, 0]} size={[0.092, 0.032, 0.17]} color="#226d7b" />
          <Form kind="orb" at={[0, 0.043, 0.037]} size={[0.094, 0.046, 0.057]} color="#f2aa3a" />
        </group>
      ))}
    </group>
  );
}

export function Courtyard() {
  return (
    <>
      <Form at={[0, -0.12, -0.46]} size={[23, 0.22, 6]} color="#7caa4c" shadow={false} />
      <Form at={[0, -0.1, 5.8]} size={[23, 0.2, 7.48]} color="#bfaa93" />
      <CourtyardHouse />
      <Contact x={0} z={0.75} w={0.74} d={0.41} />
    </>
  );
}

export function CourtyardHouse({ compact = false, patio, insideGate, openShell = false }: { openShell?: boolean; compact?: boolean; patio?: boolean; insideGate?: boolean }) {
  return (
    <>
      {range(5).map((i) => (
        <Form
          key={i}
          at={[0, -0.036, 0.13 + 0.434 * i]}
          size={[1.61, 0.072, 0.42]}
          color={i % 2 ? "#d5b597" : "#e6caaa"}
        />
      ))}
      {!openShell && <Form at={[0, 1.56, -3.31]} size={[5.6, 3.11, 3]} color={sage} />}
      <Gable />
      <group position={[0, 3.18, -0.98]} rotation={[0.26, 0, 0]}>
        <Form at={[0, 0, 0]} size={[4.54, 0.14, 1.93]} color={tile} />
        {range(23).map((i) => (
          <Form
            key={i}
            kind="rod"
            at={[(i - 11) * 0.195, 0.05, 0]}
            turn={[Math.PI / 2, 0, 0]}
            size={[0.111, 1.94, 0.112]}
            color={i % 3 ? "#d16138" : "#c45732"}
          />
        ))}
        <Form at={[0, -0.02, 0.97]} size={[4.6, 0.13, 0.09]} color={dark} />
      </group>
      <Form at={[0, 0.15, -1.05]} size={[5.52, 0.3, 1.79]} color="#d9986c" />
      <Form at={[0, 0.07, -0.035]} size={[1.85, 0.14, 0.39]} color="#d58755" />
      <Form at={[0, 0.27, -0.18]} size={[5.55, 0.065, 0.13]} color={ivory} />
      {!openShell && <Form at={[0, 1.52, -1.72]} size={[1.36, 2.52, 0.18]} color={ivory} />}
      {!openShell && <Form at={[0, 1.44, -1.59]} size={[1.15, 2.26, 0.11]} color={teak} />}
      {sides.map((s) => (
        <group key={s}>
          {!openShell && <Form at={[s * 0.26, 0.8, -1.512]} size={[0.42, 0.71, 0.056]} color="#b77445" />}
          {!openShell && <Glazing at={[s * 0.26, 1.81, -1.52]} w={0.41} h={1.03} />}
          <Form at={[s * 1.69, 1.62, -1.74]} size={[1.45, 1.68, 0.17]} color={ivory} />
          <Glazing at={[s * 1.69, 1.62, -1.64]} w={1.27} h={1.52} />
          <Form at={[s * 1.69, 1.62, -1.609]} size={[0.075, 1.58, 0.08]} color={ivory} />
          <Form at={[s * 1.69, 2.04, -1.609]} size={[1.32, 0.067, 0.08]} color={ivory} />
          <Form at={[s * 1.69, 0.77, -1.61]} size={[1.58, 0.106, 0.36]} color={ivory} />
          <Form at={[s * 2.17, 1.61, -1.57]} size={[0.41, 1.57, 0.086]} color="#287468" />
          {range(10).map((i) => (
            <Form
              key={i}
              at={[s * 2.17, 0.99 + i * 0.138, -1.51]}
              size={[0.34, 0.058, 0.064]}
              color="#439777"
              turn={[0.36, 0, 0]}
            />
          ))}
          <Form at={[s * 1.86, 1.64, -0.38]} size={[0.158, 2.72, 0.158]} color={ivory} />
          <Form at={[s * 1.86, 0.62, -0.38]} size={[0.275, 0.64, 0.275]} color="#56836c" />
          <Form
            at={[s * 1.62, 2.74, -0.38]}
            size={[0.105, 0.71, 0.113]}
            turn={[0, 0, -s * 0.8]}
            color={ivory}
          />
          {!(insideGate && s === 1) && <Fence side={s} compact={compact} />}
          <Tree at={[s * 3.32, 0, -0.41]} scale={compact && s === 1 ? 0.78 : s === 1 ? 1.43 : 1.1} />
          {range(4).map((i) => (
            <GardenPot
              key={i}
              at={patio && s === 1 ? [3.48, 0, 0.15 + i * 0.4] : [s * (1.18 + i * 0.53), 0, 0.65 + i * 0.17]}
              scale={0.78 + i * 0.12}
              flowers={i % 2 === 0}
            />
          ))}
        </group>
      ))}
      <Form at={[0, 2.89, -0.395]} size={[4.02, 0.16, 0.21]} color={teak} />
      <Form kind="orb" at={[0.425, 1.24, -1.448]} size={[0.074, 0.074, 0.074]} color="#ffc342" />
      <Form at={[0, openShell ? 0.288 : 0.313, -1.16]} size={[1.12, 0.026, 0.5]} color="#ae5842" />
      <Slippers />
      <group position={[-1.21, 2.04, -0.39]}>
        {sides.map((s) => (
          <Form
            key={s}
            kind="rod"
            at={[s * 0.088, 0.443, 0]}
            size={[0.009, 0.76, 0.009]}
            turn={[0, 0, s * 0.23]}
            color={dark}
          />
        ))}
        <GardenPot at={[0, 0, 0]} scale={0.69} />
        {range(7).map((i) => (
          <Form
            key={i}
            kind="orb"
            at={[-0.126 + i * 0.042, 0.151, 0.15]}
            size={[0.043, i % 2 ? 0.092 : 0.208, 0.055]}
            color={i % 3 ? "#529449" : "#acc842"}
          />
        ))}
      </group>
      <GardenPot at={[-1.39, 0.3, -0.85]} scale={1.18} flowers />
      <group position={[1.29, 0.3, -1.04]}>
        <Form at={[0, 0.37, 0]} size={[0.59, 0.084, 0.54]} color={teak} />
        {sides.map((s) => (
          <Form key={s} at={[s * 0.215, 0.19, 0]} size={[0.067, 0.38, 0.41]} color={dark} />
        ))}
        <Form at={[0, 0.55, 0]} size={[0.46, 0.29, 0.32]} color="#d59c58" />
        <Form at={[0, 0.56, 0]} size={[0.09, 0.3, 0.328]} color="#ffe0a2" />
      </group>
    </>
  );
}
