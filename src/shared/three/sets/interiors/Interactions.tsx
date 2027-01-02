import { Quaternion, Vector3 } from "three";
import { IjalCharacter3D } from "../../IjalCharacter3D";
import { MasDimasCharacter3D, RakaCharacter3D } from "../../OfficeCharacters3D";
import { productionCast } from "../../productionCast";
import { Contact, Form, range } from "../locations/Clay";
import { checkout } from "./Rooms";
import { breakfast, dining, skewerArm } from "./blocking";
import { useClayIdleMotion } from "../../ClayCharacterPrimitives";
import { beat } from "../../motion";
import { progress } from "../../universe/blocking";
import { Palm } from "../../MotionProps";
import { Tea } from "../lane/ServiceBay";
import { transfer } from "../../motionStudy";
const cast = productionCast("premium");
export function Meal({ f }: { f: number }) {
  const { pose, hand, axis, grip, pitch, chew, bite } = breakfast(f);
  const idle = useClayIdleMotion(0, chew > 0.12, false, true);
  const tilt = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), axis);
  return (
    <group position={dining}>
      <Contact x={0} z={0} w={0.635} d={0.457} />
      <IjalCharacter3D
        {...cast.ijal}
        {...pose.rig}
        pose="idle"
        outfit="casual"
        torsoPitch={pitch}
        customRightHand
        rightArmOverride={skewerArm(
          hand.target,
          idle.breathY,
          pitch + idle.torsoIdlePitch,
        )}
        mouthOpen={chew * 0.82}
        feeling={{
          surprise: 0,
          doubt: 0,
          laugh: 0,
          smile: 0.17 + 0.53 * progress(f, 69, 95),
        }}
        headPitch={0.245 - 0.108 * bite}
      />
      <Palm actor={hand} skin="#d29968" />
      <group position={grip} quaternion={tilt}>
        <Form
          at={[0, 0.075, 0]}
          kind="rod"
          size={[0.007, 0.286, 0.007]}
          color="#cf8a45"
        />
        {range(3).map((i) => (
          <group
            key={i}
            position={[0, 0.102 + i * 0.062, 0]}
            scale={i === 2 ? 1 - progress(f, 60, 67) : 1}
          >
            <Form
              kind="orb"
              at={[0, 0, 0]}
              size={[0.039, 0.036, 0.042]}
              color={i === 1 ? "#c7712e" : "#984924"}
            />
            <Form
              kind="orb"
              at={[0.023, 0.014, 0.014]}
              size={[0.012, 0.02, 0.015]}
              color="#efac40"
            />
          </group>
        ))}
      </group>
    </group>
  );
}
export function Sale({
  f,
  waiting,
  clerk,
}: {
  f: number;
  waiting: boolean;
  clerk?: (action: ReturnType<typeof transfer>) => React.ReactNode;
}) {
  const action = transfer(f);
  const { giver, receiver, point, d, r, look } = action;
  return (
    <group position={checkout}>
      {clerk ? (
        clerk(action)
      ) : (
        <MasDimasCharacter3D
          {...cast.dimas}
          {...d.rig}
          pose="idle"
          torsoPitch={giver.pitch}
          leftWrist={giver.target}
          headYaw={-0.49 + 0.19 * look}
          headPitch={0.22 * beat(f, 0, 17, 33, 69)}
          feeling={{ smile: 0.38 + 0.37 * look }}
        />
      )}
      {!waiting && (
        <RakaCharacter3D
          {...cast.raka}
          {...r.rig}
          casual
          pose="idle"
          torsoPitch={receiver.pitch}
          rightWrist={receiver.target}
          headYaw={0.486 - 0.187 * look}
          headPitch={0.17 * look + 0.169 * beat(f, 142, 152, 156, 171)}
          feeling={{ smile: 0.12 + 0.57 * progress(f, 141, 182) }}
        />
      )}
      {!clerk && <Palm actor={giver} skin="#d39b6e" />}
      {!waiting && <Palm actor={receiver} skin="#d8a070" />}
      <group position={point} scale={0.618}>
        <Tea />
      </group>
    </group>
  );
}
