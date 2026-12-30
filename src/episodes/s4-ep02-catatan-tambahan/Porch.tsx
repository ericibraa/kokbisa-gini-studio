import { useCurrentFrame } from "remotion";
import { call, voice } from "../../data/s4_ep2";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { useClayIdleMotion } from "../../shared/three/ClayCharacterPrimitives";
import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import {
  Form,
  Contact,
  ivory,
  sides,
  teak,
} from "../../shared/three/sets/locations/Clay";
import { beat } from "../../shared/three/universe/acting";
import { Phone, grip, mix } from "./Items";

const homeOnly = ["home"] as const;
export function Porch() {
  const f = useCurrentFrame();
  const speaker = voice(call, f, "Ijal");
  const idle = useClayIdleMotion(0, speaker.isTalking, false, true);
  const nod = beat(f, 143, 157, 161, 172) + beat(f, 512, 523, 529, 546);
  const sip = beat(f, 389, 404, 414, 433);
  const tilt = beat(f, 404, 409, 414, 421);
  const grin = beat(f, 419, 433, 455, 484);
  const lean = -0.032 + 0.065 * sip + 0.052 * nod;
  const hip = 0.4 + idle.breathY;
  const cup = mix(
    [-0.207, 0.704 + 0.023 * nod, 0.328],
    [-0.041, hip + 0.619 + 0.035 * tilt, 0.378],
    sip,
  );
  const pitch = lean + idle.torsoIdlePitch;
  return (
    <Neighborhood areas={homeOnly} patio insideGate>
      <directionalLight position={[-4, 3, 1]} color="#ffb968" intensity={1.1} />
      <group position={[1.89, 0, 0.61]} rotation={[0, -0.29, 0]}>
        <Contact x={0} z={0} w={0.91} d={0.68} />
        <Form at={[0, 0.42, 0]} size={[0.654, 0.075, 0.555]} color={teak} />
        <Form at={[0, 0.46, 0]} size={[0.641, 0.048, 0.53]} color="#e8a953" />
        {sides.map((k) => (
          <group key={k}>
            <Form
              at={[k * 0.27, 0.215, 0.21]}
              size={[0.062, 0.43, 0.064]}
              color={teak}
            />
            <Form
              at={[k * 0.27, 0.525, -0.245]}
              size={[0.062, 1.05, 0.062]}
              color={teak}
            />
          </group>
        ))}
        {[0.67, 0.81, 0.95].map((y) => (
          <Form
            key={y}
            at={[0, y, -0.26]}
            size={[0.605, 0.11, 0.053]}
            color="#247776"
          />
        ))}
        <group position={[0, 0.144, 0]}>
          <Phone
            at={[0.368, hip + 0.712, 0.084 + lean * 0.63]}
            rotation={[0.07, 1.47, 0]}
            lit={false}
          />
          <IjalCharacter3D
            season3Quality
            outfit="casual"
            fittedHoodie
            pose="sitting_idle"
            sitProgress={1}
            {...speaker}
            rightArmOverride={grip(
              [0.388, hip + 0.644, 0.125 + lean * 0.63],
              0.212,
              hip,
              pitch,
            )}
            leftArmOverride={grip(
              [cup[0] - 0.115, cup[1], cup[2]],
              -0.212,
              hip,
              pitch,
            )}
            torsoPitch={lean}
            headPitch={0.119 * nod + 0.032 * grin + 0.062 * sip - 0.044 * tilt}
            headYaw={-0.058 + 0.048 * sip}
            acting={{ headRoll: -0.075 - 0.043 * grin }}
            mouthPreset={grin > 0.45 || f > 581 ? "smile" : "neutral"}
            browLift={0.02 * nod + 0.017 * grin}
            eyeGaze={[-0.32, -0.24 * nod - 0.51 * sip]}
          />
          <group position={cup} rotation={[-0.54 * tilt, 0, 0]}>
            <Form
              kind="rod"
              at={[0, 0, 0]}
              size={[0.079, 0.15, 0.079]}
              color="#12978d"
            />
            <Form
              kind="rod"
              at={[0, 0.076, 0]}
              size={[0.07, 0.003, 0.07]}
              color="#4e281a"
            />
            <mesh position={[-0.085, 0, 0]}>
              <torusGeometry args={[0.044, 0.013, 10, 28]} />
              <meshStandardMaterial color="#12978d" />
            </mesh>
            <mesh position={[0, 0.075, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.073, 0.007, 10, 32]} />
              <meshStandardMaterial color={ivory} />
            </mesh>
          </group>
        </group>
      </group>
    </Neighborhood>
  );
}
