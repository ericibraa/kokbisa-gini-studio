import { useLayoutEffect, useRef } from "react";
import { Group, Quaternion, Vector3 } from "three";
import { useCurrentFrame } from "remotion";
import { IjalCharacter3D } from "../../IjalCharacter3D";
import { beat } from "../../universe/acting";
import { progress } from "../../universe/blocking";
import { Contact } from "../locations/Clay";
import { lots } from "./map";
import { Banknote, Tea } from "./ServiceBay";
import { Shopkeeper } from "./Shopkeeper";
import { salePose, type Sale, type TradePose } from "./trade";

// The prop lives under the buyer's elbow throughout. Resolve the other end
// of the transfer in the shop coordinate system, even when the timeline seeks.
function Grip({ item, pose, scene }: { item: "note" | "bottle"; pose: TradePose; scene: Sale }) {
  const ref = useRef<Group>(null);
  const bill = item === "note";
  useLayoutEffect(() => {
    const node = ref.current,
      hand = node?.parent;
    if (!node || !hand) return;
    hand.updateWorldMatrix(true, false);
    const palm = hand.localToWorld(new Vector3(0, -0.227, 0.004));
    palm.z -= bill ? 0.112 : 0.098;
    const target = new Vector3(...pose[item]).add(new Vector3(...lots.shop.origin));
    palm.lerp(target, bill ? pose.paid : 1 - pose.received);
    node.position.copy(hand.worldToLocal(palm));
    node.quaternion.copy(hand.getWorldQuaternion(new Quaternion()).invert());
  }, [bill, item, pose]);
  return <group ref={ref}>{bill ? <Banknote /> : <Tea flavor={scene.drink} />}</group>;
}

function Buyer({ scene, pose }: { scene: Sale; pose: TradePose }) {
  const { customer, yaw, t, glance, take, pay } = pose;
  const [x, , z] = customer.position;
  const swing = 0.28 * customer.walkPhaseOverride;
  const ask = beat(t, 19, 22, 24, 27),
    thanks = beat(t, 83, 87, 88, 92);
  const ready = progress(t, 9, 20);
  const release = progress(t, 43, 53);
  const lift = progress(t, 53, 60);
  const show = progress(t, 75, 88);
  return (
    <>
      <Contact x={x} z={z} w={0.49} d={0.43} />
      <IjalCharacter3D
        season3Quality
        outfit="casual"
        position={customer.position}
        rotation={[0, yaw, 0]}
        pose={t < 21 ? "walking" : "idle"}
        walkPhaseOverride={customer.walkPhaseOverride}
        walkVelocityOverride={customer.walkVelocityOverride}
        headYaw={-0.27 * ask + 0.17 * beat(t, 28, 37, 42, 50) - 0.24 * beat(t, 54, 66, 77, 85)}
        headPitch={-0.096 * ready + 0.41 * glance + 0.19 * thanks + 0.1 * ask}
        eyeGaze={[-0.32 * ask, 0.1 - 0.59 * glance]}
        browLift={0.026 * ask + 0.017 * thanks}
        expression="neutral"
        mouthPreset={t > 76 ? "smile" : "neutral"}
        rightArmOverride={{
          shoulder: [-0.63 - 0.73 * pay + 0.42 * release, 0, 0.14 * (1 - ready) + 0.13 * release],
          elbowPitch: -2.22 + 1.38 * pay + 0.31 * release,
          handOpen: 0.5 * release,
        }}
        leftArmOverride={{
          shoulder: [
            -0.18 - swing + 0.22 * beat(t, 45, 49, 53, 57) - 0.45 * lift - 0.73 * take,
            0,
            -0.16 * (1 - lift) - 0.26 * show,
          ],
          elbowPitch: -0.36 - 1.86 * progress(t, 46, 56) + 1.38 * take,
          handOpen: 0.63 * beat(t, 55, 64, 68, 72),
        }}
        rightHandProp={<Grip scene={scene} pose={pose} item="note" />}
        leftHandProp={<Grip scene={scene} pose={pose} item="bottle" />}
      />
    </>
  );
}

export function WarungActivity({ scene }: { scene: Sale }) {
  const pose = salePose(useCurrentFrame(), scene);
  return (
    <group position={lots.shop.origin}>
      <Shopkeeper pose={pose} gesture={scene.gesture} />
      {pose.serving ? (
        <Buyer scene={scene} pose={pose} />
      ) : (
        <group position={pose.bottle}>
          <Tea flavor={scene.drink} />
        </group>
      )}
    </group>
  );
}
