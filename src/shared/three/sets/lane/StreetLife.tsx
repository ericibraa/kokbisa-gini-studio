import { useCurrentFrame } from "remotion";
import { IjalCharacter3D } from "../../IjalCharacter3D";
import { beat, greetingArm } from "../../universe/acting";
import { Contact } from "../locations/Clay";
import { Bicycle } from "./Bicycle";
import { ResidentActivity } from "./Residents";
import { WarungActivity } from "./Warung";
import { morningSale } from "./trade";
import { marks, lifeMarks } from "./map";
import {
  crossing,
  marketWalk,
  schoolRun,
  populated,
  routePose,
  type Density,
  type Visibility,
  type Route,
  type Ride,
} from "./mobility";

function Crossing({ route }: { route: Route }) {
  const frame = useCurrentFrame();
  const p = routePose(frame, route);
  if (!p.visible) return null;
  const [x, , z] = p.position;
  const swing = 0.37 * p.walkPhaseOverride;
  return (
    <>
      <Contact x={x} z={z} w={0.56} d={0.4} />
      <IjalCharacter3D
        season3Quality
        outfit="casual"
        position={p.position}
        rotation={[0, p.yaw, 0]}
        pose={p.walking ? "walking" : "idle"}
        walkPhaseOverride={p.walkPhaseOverride}
        walkVelocityOverride={p.walkVelocityOverride}
        headYaw={p.gazeYaw * 0.82}
        eyeGaze={[p.gazeYaw * 0.59, 0.05]}
        headPitch={0.12 * p.wave}
        browLift={0.024 * p.wave}
        expression="neutral"
        mouthPreset={p.wave > 0.05 ? "smile" : "neutral"}
        leftArmOverride={greetingArm(frame, route.wave ?? -100, swing)}
        rightArmOverride={{ shoulder: [swing, 0, 0.13], elbowPitch: -0.26 }}
      />
    </>
  );
}

export function StreetLife({
  density,
  overrides,
  walk = crossing,
  errand = marketWalk,
  ride = schoolRun,
}: {
  density: Density;
  overrides?: Visibility;
  walk?: Route;
  errand?: Route;
  ride?: Ride;
}) {
  const frame = useCurrentFrame();
  const has = populated(density, overrides);
  const t = frame - ride.start;
  const notice = has("ijal") ? beat(t, 51, 80, 112, 144) : 0;
  const pass = has("shopper") ? beat(t, 165, 187, 200, 215) : 0;
  return (
    <>
      {has("ijal") && <Crossing route={walk} />}
      {has("cycle") && (
        <Bicycle
          cue={ride}
          look={0.45 * notice + 0.73 * pass}
          nod={notice * beat(t, 85, 96, 97, 109) + pass * beat(t, 181, 193, 195, 206)}
        />
      )}
      {has("shopper") && <ResidentActivity cue={{ activity: "errand", route: errand }} />}
      {has("gardener") && (
        <ResidentActivity
          cue={{
            activity: "water",
            position: marks.gardener,
            yaw: -0.88,
            gazeYaw: -0.44,
            start: 0,
            duration: 382,
            gesture: "none",
          }}
        />
      )}
      {has("sweeper") && (
        <ResidentActivity
          cue={{
            activity: "sweep",
            position: lifeMarks.sweep,
            yaw: Math.PI + 0.24,
            gazeYaw: 0.21,
            start: 0,
            duration: 302,
            gesture: "wave",
          }}
        />
      )}
      {has("owner") && <WarungActivity scene={{ ...morningSale, activity: "arrange", duration: 350 }} />}
    </>
  );
}
