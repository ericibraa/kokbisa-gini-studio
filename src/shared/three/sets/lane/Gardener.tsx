import { useCurrentFrame } from "remotion";
import { beat, greetingArm } from "../../universe/acting";
import { progress } from "../../universe/blocking";
import { ClayArm3D, ClayLegsAndShoes3D } from "../../ClayCharacterPrimitives";
import { Contact, Form, ivory, range, sides } from "../locations/Clay";
import { marks } from "./map";

const saffron = "#ffa12f",
  turmeric = "#da631d",
  skin = "#cd895f",
  dress = "#087875",
  ink = "#392129";
const can = "#24aeb1";
function WateringCan({ frame }: { frame: number }) {
  const lift = progress(frame, 135, 156);
  const tip = 0.49 * (1 - lift);
  // The handle pivots inside the palm. Drops retain their launch pose after the can is lowered.
  return (
    <>
      <group position={[-0.32, 0.81, 0.33]} rotation={[0, 0, tip]}>
        <mesh position={[0, -0.094, 0]} castShadow>
          <torusGeometry args={[0.097, 0.016, 8, 20]} />
          <meshStandardMaterial color={can} />
        </mesh>
        <Form kind="rod" at={[0, -0.209, 0]} size={[0.141, 0.23, 0.137]} color={can} />
        <Form kind="rod" at={[0, -0.113, 0]} size={[0.146, 0.032, 0.142]} color="#0c747a" />
        <Form
          kind="rod"
          at={[-0.25, -0.144, 0]}
          turn={[0, 0, 1.12]}
          size={[0.027, 0.374, 0.027]}
          color={can}
        />
        <Form
          kind="pot"
          at={[-0.435, -0.055, 0]}
          turn={[0, 0, 1.12]}
          size={[0.057, 0.083, 0.057]}
          color="#155a68"
        />
      </group>
      {range(12).map((i) => {
        const age = ((frame + i * 0.87) % 10) / 10;
        const launch = frame - 10 * age;
        if (launch >= 136) return null;
        return (
          <Form
            key={i}
            kind="orb"
            at={[
              -0.708 - 0.235 * age,
              0.55 + 0.015 * age - 0.33 * age * age,
              0.33 + Math.sin(i * 2.7) * 0.034,
            ]}
            size={[0.017, 0.031, 0.017]}
            color="#68cfff"
            shadow={false}
          />
        );
      })}
    </>
  );
}

function Face({ frame, direction, speech, gazeYaw }: { frame: number; direction: number; speech: number; gazeYaw?: number }) {
  const notice = progress(frame, 124, 144);
  const nod = beat(frame, 169, 177, 178, 191);
  const blink = beat(frame, 64, 66, 67, 71) + beat(frame, 144, 146, 147, 151);
  return (
    <group
      position={[0, 1.319, 0]}
      rotation={[
        0.51 * (1 - notice) + 0.18 * nod,
        gazeYaw ?? (-0.59 * (1 - notice) - 0.06 * notice + 1.42 * direction),
        0.08 * (1 - notice) - 0.062 * nod,
      ]}
    >
      <mesh position={[0, 0.034, -0.046]} scale={[0.361, 0.379, 0.339]} castShadow>
        <sphereGeometry args={[1, 44, 28]} />
        <meshStandardMaterial color={saffron} roughness={0.83} />
      </mesh>
      <mesh position={[0, 0.012, 0.063]} scale={[0.321, 0.314, 0.269]} castShadow>
        <sphereGeometry args={[1, 44, 28]} />
        <meshStandardMaterial color={turmeric} roughness={0.83} />
      </mesh>
      <mesh position={[0, -0.014, 0.122]} scale={[0.287, 0.281, 0.243]} castShadow>
        <sphereGeometry args={[1, 44, 28]} />
        <meshStandardMaterial color={skin} roughness={0.83} />
      </mesh>
      {sides.map((s) => (
        <group key={s}>
          <Form
            at={[s * 0.114, 0.066, 0.339]}
            kind="orb"
            size={[0.046, 0.009, 0.012]}
            color={ink}
            turn={[0, s * 0.3, -s * 0.115]}
          />
          <group position={[s * 0.107, 0.007, 0.347]} scale={[1, 1 - 0.93 * blink, 1]}>
            <Form at={[0, 0, 0]} kind="orb" size={[0.038, 0.046, 0.026]} color="#fffaf3" />
            <Form
              at={[-0.006, 0.008 * notice - 0.009, 0.017]}
              kind="orb"
              size={[0.026, 0.032, 0.019]}
              color={ink}
            />
            <Form at={[0.002, 0.008, 0.034]} kind="orb" size={[0.007, 0.007, 0.004]} color={ivory} />
          </group>
          <Form
            at={[s * 0.154, -0.054, 0.324]}
            kind="orb"
            size={[0.047, 0.019, 0.012]}
            color="#c35f41"
            turn={[0, s * 0.4, 0]}
          />
        </group>
      ))}
      <Form at={[0, -0.042, 0.364]} kind="orb" size={[0.036, 0.029, 0.025]} color="#b45b39" />
      {speech > 0.1 ? (
        <Form kind="orb" at={[0, -0.118, 0.353]} size={[0.041, 0.032 * speech, 0.012]} color={ink} />
      ) : (
        <group position={[0, -0.088, 0.358]} scale={[1, 0.18 + 0.82 * notice, 1]}>
          <mesh rotation={[0, 0, Math.PI + 0.55]}>
            <torusGeometry args={[0.049, 0.008, 8, 18, Math.PI - 1.1]} />
            <meshStandardMaterial color={ink} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export function Gardener({ cue }: { cue?: { frame: number; direction: number; speech: number; gazeYaw?: number } }) {
  const current = useCurrentFrame();
  const frame = cue?.frame ?? current;
  const direction = cue?.direction ?? 0;
  const pause = progress(frame, 130, 153);
  const wave = greetingArm(frame, 178);
  const lift = beat(frame, 178, 196, 212, 235);
  return (
    <group position={marks.gardener} rotation={[0, -0.88, 0]}>
      <Contact x={0} z={0} w={0.68} d={0.4} />
      <group position={[0, 0.00876, 0]}>
        <ClayLegsAndShoes3D
          isSitting={false}
          sculpted
          pantsColor="#4c3456"
          shoeMainColor="#a13342"
          shoeToeColor="#fbb967"
          soleColor="#fff4d6"
        />
      </group>
      <group rotation={[0.047 * (1 - pause), 0, 0.011 * Math.sin(frame * 0.081)]}>
        <Form at={[0, 0.68, 0]} kind="pot" turn={[Math.PI, 0, 0]} size={[0.293, 0.64, 0.205]} color={dress} />
        <Form at={[0, 0.385, 0]} kind="rod" size={[0.295, 0.045, 0.207]} color="#075956" />
        <Form at={[0, 0.941, 0]} kind="orb" size={[0.248, 0.145, 0.19]} color={dress} />
        {range(14).map((i) => (
          <group
            key={i}
            rotation={[0, i * 2.4, 0]}
            position={[0, 0.476 + (i % 3) * 0.138, 0]}
            scale={[1, 1, 0.7]}
          >
            <Form
              kind="orb"
              at={[0, 0, 0.272 - (i % 3) * 0.018]}
              size={[0.019, 0.019, 0.018]}
              color="#ffbb4f"
            />
            {sides.map((s) => (
              <Form
                key={s}
                kind="orb"
                at={[s * 0.025, 0.024, 0.271 - (i % 3) * 0.018]}
                size={[0.012, 0.024, 0.017]}
                color={ivory}
                turn={[0, 0, -s * 0.74]}
              />
            ))}
          </group>
        ))}
        <Form at={[0, 1.007, -0.051]} kind="orb" size={[0.303, 0.186, 0.251]} color={saffron} />
        <Form
          at={[0.04, 0.962, 0.113]}
          kind="orb"
          size={[0.208, 0.138, 0.096]}
          turn={[0, 0, 0.34]}
          color={saffron}
        />
        <Form at={[0.149, 0.927, 0.193]} kind="orb" size={[0.031, 0.031, 0.018]} color={ivory} />
        <Face gazeYaw={cue?.gazeYaw} frame={frame} direction={direction} speech={cue?.speech ?? 0} />
        <group position={[0, 0.509, 0]}>
          <ClayArm3D
            side={1}
            shoulderX={0.225}
            sculpted
            config={
              cue
                ? {
                    shoulder: [-0.31 - 1.1 * direction, 0.13 * direction, 0.18 + 1.03 * direction],
                    elbowPitch: -0.52 + 0.38 * direction,
                    handOpen: direction,
                  }
                : {
                    shoulder: [wave.shoulder[0], -wave.shoulder[1], -wave.shoulder[2]],
                    elbowPitch: wave.elbowPitch,
                    elbowRoll: 0.16 * lift - (wave.elbowRoll ?? 0),
                    handOpen: wave.handOpen,
                  }
            }
            upperColor={dress}
            cuffColor="#073f45"
            skinColor={skin}
          />
        </group>
        <Form
          at={[-0.262, 0.849, 0.06]}
          kind="orb"
          size={[0.079, 0.17, 0.082]}
          turn={[-0.42, 0, -0.28]}
          color={dress}
        />
        <Form
          at={[-0.309, 0.775, 0.215]}
          kind="rod"
          size={[0.059, 0.204, 0.059]}
          turn={[-1.9, 0, 0]}
          color={dress}
        />
        <Form at={[-0.32, 0.81, 0.33]} kind="orb" size={[0.068, 0.052, 0.056]} color={skin} />
        <WateringCan frame={frame} />
      </group>
    </group>
  );
}
