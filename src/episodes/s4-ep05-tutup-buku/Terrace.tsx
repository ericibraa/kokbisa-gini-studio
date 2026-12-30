import { Neighborhood } from "../../shared/three/sets/lane/Neighborhood";
import { Patio, redMug, tealMug } from "../dunia-ijal-mulai-dari-nol-p1/Props";
import { seats } from "../dunia-ijal-mulai-dari-nol-p1/direction";
import { useCurrentFrame } from "remotion";
import {
  coffee,
  ring,
  payoff,
  street,
  voice,
  closing,
  laughs,
  laughEnergy,
} from "../../data/s4_ep5";
import {
  ShotCamera,
  type Point,
  type Shot,
} from "../../shared/three/universe/ShotCamera";
import { beat } from "../../shared/three/universe/acting";
import { progress as p } from "../../shared/three/universe/blocking";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../shared/three/OfficeCharacters3D";

import { useClayIdleMotion } from "../../shared/three/ClayCharacterPrimitives";
import { Phone, mix, grip } from "../s4-ep02-catatan-tambahan/Items";

const wide: Shot = {
  start: street,
  framing: "wide",
  target: [2, 1, 0.89],
  from: [0.22, 1.32, 5.04],
  fov: 48,
};
const pair: Shot = {
  start: coffee + 317,
  framing: "twoShot",
  target: [2.32, 1.07, 0.69],
  from: [-1.48, 0.57, 3.54],
  fov: 47,
};
const lole: Shot = {
  start: coffee + 19,
  framing: "closeUp",
  target: [2.71, 1.25, 1],
  from: [-2.22, 0.15, 0.19],
  fov: 39,
};
const ijal: Shot = {
  start: coffee + 134,
  framing: "closeUp",
  target: [2, 1.24, 0.3],
  from: [0.08, 0.29, 2.46],
  fov: 41,
};
const shots: [Shot, ...Shot[]] = [
  wide,
  lole,
  ijal,
  {
    ...lole,
    start: coffee + 188,
    from: [-2.35, 0.24, 0.18],
    to: [-2.06, 0.15, 0.04],
  },
  pair,
  { ...ijal, start: coffee + 383, from: [0.52, 0.16, 2.21] },
  { ...lole, start: coffee + 461, from: [-2.17, 0.14, 0.15] },
  { ...pair, start: coffee + 552, from: [-0.73, 0.65, 3.74] },
  { ...ijal, start: coffee + 626, from: [0.32, 0.14, 2.22] },
  { ...pair, start: coffee + 731 },
  { ...lole, start: ring - 3, from: [-2.15, 0.25, 0.21] },
  {
    start: ring + 45,
    framing: "ots",
    target: [2.39, 1.035, 0.85],
    from: [0.61, 0.48, -0.54],
    fov: 51,
  },
  { ...lole, start: ring + 118, from: [-2.01, 0.26, 0.24] },
  { ...pair, start: payoff + 167 },
  { ...ijal, start: payoff + 222 },
  { ...lole, start: payoff + 261 },
  { ...pair, start: payoff + 288, from: [-1.27, 0.39, 3.35] },
  { ...lole, start: payoff + 373, from: [-2.03, 0.28, 0.24] },
  {
    ...pair,
    start: payoff + 429,
    to: wide.from,
    endTarget: wide.target,
    endFov: wide.fov,
  },
];
const [, ijalSeat, loleSeat] = seats;
const ijalHeight = 0.13524,
  loleHeight = 0.144;

export function Terrace() {
  const f = useCurrentFrame(),
    t = f - coffee,
    r = f - ring,
    q = f - payoff;
  const loleVoice = voice(f, "Lole"),
    ijalVoice = voice(f, "Ijal");
  const thinking = beat(t, 190, 249, 278, 360),
    accept = beat(t, 446, 475, 480, 504);
  const startled = beat(r, 0, 5, 19, 53),
    read = beat(r, 6, 39, 145, 180),
    relief = p(r, 111, 160);
  const lLaugh = Math.max(
    laughEnergy(f, "lole"),
    laughEnergy(f, "together") * 0.86,
  );
  const iLaugh = Math.max(
    laughEnergy(f, "ijal"),
    laughEnergy(f - 3, "together") * 0.92,
  );
  const l = useClayIdleMotion(
      11,
      loleVoice.isTalking || lLaugh > 0.11,
      false,
      true,
    ),
    i = useClayIdleMotion(0, ijalVoice.isTalking || iLaugh > 0.11, false, true);
  const together = beat(
    f,
    laughs.together.start - 7,
    laughs.together.start + 13,
    laughs.together.start + 74,
    laughs.together.start + 102,
  );
  const laughNod = lLaugh * 0.109;
  const nod =
    beat(t, 92, 117, 126, 149) +
    beat(t, 330, 365, 370, 399) +
    beat(q, 269, 283, 288, 305);
  const toast = beat(q, 271, 302, 312, 347);
  const farewell = beat(
    f,
    closing - 54,
    closing - 34,
    closing - 22,
    closing - 8,
  );
  const cheers = beat(q, 220, 230, 251, 273);
  const sip = beat(t, 311, 335, 353, 378);
  const tilt = beat(t, 328, 341, 352, 366);
  const smile = beat(t, -20, 18, 159, 207) + p(t, 444, 502) - startled;
  const faceCamera =
    p(q, 187, 227) - p(q, 264, 302) + p(f, closing - 49, closing - 26);
  const lPitch =
    0.019 +
    0.075 * thinking +
    0.056 * accept -
    0.056 * startled +
    0.047 * read +
    0.185 * toast +
    0.64 * laughNod;
  const iPitch =
    0.018 + 0.051 * nod + 0.036 * sip + 0.125 * toast + 0.076 * iLaugh;
  const phone = mix([-0.18, 0.651, 0.298], [-0.171, 0.895, 0.35], read);
  // Mug positions stay in the patio's world space. Convert the handle centres
  // to each seated actor's local axes for the arm solver.
  const raise = p(q, 207, 234);
  const lift = Math.max(sip, raise);
  const angle = 0.95 * lift;
  const redAngle = -0.8 - 0.54 * toast;
  const teal = mix(
    mix(
      mix(
        tealMug,
        [
          2.146,
          0.965 + 0.092 * cheers + 0.13 * farewell + 0.016 * iLaugh,
          0.541,
        ],
        raise,
      ),
      [2.235, 1.04, 0.754],
      toast,
    ),
    [2.015, 1.152 + 0.018 * tilt, 0.603],
    sip,
  );
  const red = mix(
    mix(
      redMug,
      [2.407, 0.958 + 0.139 * farewell + 0.015 * lLaugh, 1.133],
      p(q, 244, 271),
    ),
    [2.33, 1.04, 0.882],
    toast,
  );
  const iHand: Point = [
    teal[0] + 0.092 * Math.cos(angle) - ijalSeat[0],
    teal[1] - ijalHeight,
    teal[2] - 0.092 * Math.sin(angle) - ijalSeat[2],
  ];
  const lHand: Point = [
    red[2] + 0.092 * Math.sin(-redAngle) - loleSeat[2],
    red[1] - loleHeight,
    loleSeat[0] - red[0] - 0.092 * Math.cos(redAngle),
  ];
  return (
    <>
      <ShotCamera shots={shots} duration={closing} />
      <Neighborhood patio insideGate>
        <Patio
          f={347}
          teal={teal}
          red={red}
          tilt={0.31 * tilt}
          tealAngle={angle}
          redAngle={redAngle}
        />
        <group
          position={[loleSeat[0], loleHeight, loleSeat[2]]}
          rotation={[0, -Math.PI / 2, 0]}
        >
          <LoleCharacter3D
            season3Quality
            outfit="casual"
            pose="idle"
            sitProgress={1}
            holdingCup={false}
            expression={
              startled > 0.4 ? "shocked" : smile > 0.47 ? "relaxed" : "flat"
            }
            mouthPreset={
              smile > 0.47 && (!read || relief > 0.4) ? "smile" : "neutral"
            }
            {...loleVoice}
            mouthOpen={Math.max(loleVoice.mouthOpen, 0.85 * lLaugh)}
            isTalking={loleVoice.isTalking || lLaugh > 0.11}
            headYaw={
              -0.582 +
              0.39 * thinking +
              0.16 * read +
              0.103 * startled +
              0.91 * faceCamera +
              0.047 * accept +
              0.785 * together +
              0.25 * toast +
              0.37 * farewell
            }
            headPitch={
              0.041 +
              0.228 * thinking +
              0.093 * accept -
              0.08 * beat(r, 0, 4, 6, 13) +
              0.132 * startled +
              0.297 * read +
              0.059 * toast +
              laughNod
            }
            torsoPitch={lPitch}
            acting={{
              headRoll:
                -0.05 + 0.09 * thinking + 0.046 * startled - 0.1 * lLaugh,
              eyeGaze: [
                -0.68 +
                  0.56 * thinking +
                  0.37 * read +
                  0.97 * faceCamera +
                  0.36 * toast,
                -0.66 * startled - 0.6 * read - 0.61 * thinking - 0.41 * toast,
              ],
              browLift: [
                0.025 * startled + 0.012 * smile,
                0.032 * startled - 0.014 * thinking,
              ],
            }}
            leftArmOverride={grip(
              [phone[0] - 0.052, phone[1] - 0.033, phone[2] - 0.034],
              -0.224,
              0.4 + l.breathY,
              lPitch + l.torsoIdlePitch,
            )}
            rightArmOverride={grip(
              lHand,
              0.224,
              0.4 + l.breathY,
              lPitch + l.torsoIdlePitch,
            )}
          />
          <group
            position={phone}
            rotation={[1.54 - 1.19 * read, -0.164 * read, 0]}
          >
            <Phone
              at={[0, 0, 0]}
              rotation={[0, 0, 0]}
              lit={r >= 0 && r < 176}
            />
            {r >= 0 && r < 176 && (
              <group rotation={[0, Math.PI, 0]} position={[0, 0, 0.0]}>
                <mesh position={[0, 0.095, 0.012]}>
                  <planeGeometry args={[0.119, 0.038]} />
                  <meshBasicMaterial color="#17786e" />
                </mesh>
                <mesh position={[-0.005, 0.044, 0.012]}>
                  <planeGeometry args={[0.094, 0.043]} />
                  <meshBasicMaterial color="#fffdf3" />
                </mesh>
                {[0.05, 0.038].map((y, j) => (
                  <mesh key={y} position={[-0.01 - j * 0.008, y, 0.013]}>
                    <planeGeometry args={[0.068 - j * 0.016, 0.005]} />
                    <meshBasicMaterial color="#315658" />
                  </mesh>
                ))}
              </group>
            )}
          </group>
        </group>
        <group position={[ijalSeat[0], ijalHeight, ijalSeat[2]]}>
          <IjalCharacter3D
            season3Quality
            outfit="casual"
            fittedHoodie
            pose="sitting_idle"
            sitProgress={1}
            expression="proud"
            mouthPreset={thinking > 0.4 ? "neutral" : "smile"}
            {...ijalVoice}
            mouthOpen={Math.max(ijalVoice.mouthOpen, 0.88 * iLaugh)}
            isTalking={ijalVoice.isTalking || iLaugh > 0.11}
            headYaw={
              0.645 -
              0.638 * sip -
              0.602 * faceCamera +
              0.123 * read -
              0.42 * together
            }
            headPitch={
              0.014 +
              0.097 * nod +
              0.11 * read +
              0.04 * toast -
              0.056 * tilt +
              0.139 * iLaugh -
              0.047 * together
            }
            eyeGaze={[
              0.66 - 0.7 * faceCamera - 0.62 * sip,
              -0.39 * read - 0.43 * toast - 0.34 * sip,
            ]}
            acting={{
              headRoll:
                0.042 + 0.051 * thinking - 0.048 * faceCamera + 0.1 * iLaugh,
            }}
            browLift={0.018 * nod + 0.013 * read}
            torsoPitch={iPitch}
            leftArmOverride={grip(
              [-0.226, 0.493, 0.228],
              -0.212,
              0.4 + i.breathY,
              iPitch + i.torsoIdlePitch,
            )}
            rightArmOverride={grip(
              iHand,
              0.212,
              0.4 + i.breathY,
              iPitch + i.torsoIdlePitch,
            )}
          />
        </group>
      </Neighborhood>
    </>
  );
}
