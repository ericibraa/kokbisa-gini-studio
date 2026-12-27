import { IjalCharacter3D } from "../IjalCharacter3D";
import { LoleCharacter3D } from "../OfficeCharacters3D";
import { progress } from "./blocking";
import { approach, pilotAnchors, stopFrame } from "./pilotMotion";

export function PilotPerformers({
  frame,
  settledFacing = false,
}: {
  frame: number;
  settledFacing?: boolean;
}) {
  const { seat } = pilotAnchors;
  const { yaw: pathYaw, settle, swing, ...walk } = approach(frame);
  const [x, , z] = walk.position;
  // Turn on the planted stance so Ijal can address Lole in three-quarter view.
  const yaw = pathYaw - (settledFacing ? 0.54 * progress(frame, 96, 111) : 0);
  const notice = progress(frame, 28, 62);
  const wave = progress(frame, 109, 131) - progress(frame, 144, 161);
  const nod = progress(frame, 120, 132) - progress(frame, 132, 146);
  const reply = progress(frame, 159, 176) - progress(frame, 187, 208);
  const look = Math.atan2(seat.position[0] - x, seat.position[2] - z);
  return (
    <>
      <IjalCharacter3D
        {...walk}
        season3Quality
        rotation={[0, yaw, 0]}
        pose={frame < stopFrame ? "walking" : "idle"}
        torsoPitch={(frame < stopFrame ? -0.045 * settle : 0) + 0.045 * nod}
        headYaw={-0.32 * (1 - notice) + (look - yaw) * (settledFacing ? 0.36 + 0.27 * settle : 0.36) * notice}
        headPitch={0.045 * (1 - notice) + 0.18 * nod + 0.1 * reply + (settledFacing ? 0.08 * settle : 0)}
        eyeGaze={[0.48 * notice, -0.72 * reply]}
        browLift={0.014 * notice - 0.009 * nod}
        expression={frame < 120 ? "curious" : "proud"}
        mouthPreset={frame < 94 ? "neutral" : "smile"}
        leftArmOverride={{
          shoulder: [
            -swing - 1.41 * wave,
            -0.06 * wave,
            -0.12 - wave * (0.2 + 0.17 * Math.sin((frame - 130) * 0.37)),
          ],
          elbowPitch: -0.22 - 0.97 * wave,
        }}
        rightArmOverride={{
          shoulder: [swing - 0.1 * wave, 0, 0.12],
          elbowPitch: -0.22 - 0.08 * wave,
        }}
      />
      <LoleCharacter3D
        season3Quality
        position={seat.position}
        rotation={[0, seat.yaw, 0]}
        pose="sitting_coffee"
        sitProgress={1}
        headYaw={-0.18 - 0.68 * progress(frame, 52, 88)}
        headPitch={0.19 * (1 - progress(frame, 48, 83)) + 0.09 * reply}
        expression="relaxed"
        mouthPreset={frame < 113 ? "neutral" : "smile"}
        holdingCup
        leftArmOverride={{
          shoulder: [-0.48 - 0.44 * reply, 0.06 + 0.08 * reply, -0.06],
          elbowPitch: -0.88 - 0.14 * reply,
        }}
      />
    </>
  );
}
