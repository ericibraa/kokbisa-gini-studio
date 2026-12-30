import { useCurrentFrame } from "remotion";
import { performance } from "../../data/s4_ep4";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../shared/three/sets/MeetingRoomSet3D";
import { RoundedBoxMesh } from "../../shared/three/StudioBase3D";
import {
  LoleCharacter3D,
  DirekturBackCharacter3D,
  RakaCharacter3D,
  PakHendraCharacter3D,
  BuSintaCharacter3D,
} from "../../shared/three/OfficeCharacters3D";

import { beat } from "../../shared/three/universe/acting";
import { progress as p } from "../../shared/three/universe/blocking";
import { LaptopCall } from "../s4-ep01-delapan-pagi/scenes/Audit";
import { grip, mix } from "../s4-ep02-catatan-tambahan/Items";
import { Documents } from "./Evidence";
import { Camera } from "./Camera";

function Hendra() {
  const f = useCurrentFrame();
  const appeal = beat(f, 1190, 1248, 1490, 1560);
  const insist = beat(f, 901, 941, 980, 1030) + beat(f, 1672, 1711, 1790, 1838);
  const recoil =
    beat(f, 1637, 1654, 1675, 1700) + beat(f, 1828, 1853, 1923, 1997);
  const glance =
    beat(f, 125, 165, 1080, 1164) +
    beat(f, 1985, 2056, 2460, 2521) +
    beat(f, 2680, 2734, 2850, 2900);
  const defeat = p(f, 2823, 2922);
  const firstRejection = beat(f, 1646, 1673, 1678, 1715);
  const shutsDown = beat(f, 1874, 1922, 1983, 2048);
  const release = 0.28 * firstRejection + 0.68 * shutsDown + defeat;
  const chinDrop =
    0.15 * firstRejection + 0.28 * shutsDown + 0.19 * p(f, 2848, 2907);
  const offer =
    beat(f, 1201, 1262, 1318, 1363) * 0.52 + beat(f, 1372, 1429, 1504, 1584);
  const pitch =
    0.11 +
    0.16 * appeal +
    0.13 * insist -
    0.18 * recoil -
    0.11 * p(f, 1830, 1901) +
    0.28 * release;
  const squeeze = (1 - release) * (0.5 + 0.5 * Math.sin(f * 0.24));
  return (
    <PakHendraCharacter3D
      season3Quality
      flatBlink
      sweating
      expression="neutral"
      position={[-0.73, -0.025 * release, -1.42]}
      rotation={[0, 0.34, 0]}
      {...performance(f)("Pak Hendra")}
      mouthPreset="neutral"
      headPitch={
        -0.047 -
        0.155 * appeal -
        0.113 * insist +
        0.19 * glance +
        0.23 * defeat +
        chinDrop +
        0.095 * beat(f, 1341, 1377, 1398, 1422)
      }
      headYaw={
        0.53 - 0.31 * glance - 0.2 * release - 0.17 * defeat + 0.043 * insist
      }
      torsoPitch={pitch}
      rightArmOverride={{
        shoulder: [
          -0.26 - 0.73 * offer - 0.69 * insist + 0.13 * release,
          0.22 * offer,
          0.21 + 0.24 * offer,
        ],
        elbowPitch: -0.42 - 0.76 * offer - 0.66 * insist + 0.21 * release,
        elbowRoll: 0.24 * offer,
        handOpen: offer,
      }}
      leftArmOverride={{
        ...grip(
          [
            -0.165,
            0.86 + 0.011 * squeeze - 0.105 * release,
            0.339 + 0.031 * release,
          ],
          -0.236,
          0.52,
          pitch,
        ),
        handOpen: 0.25 + 0.48 * release - 0.22 * squeeze,
      }}
      leftHandProp={
        <group
          position={[0.109, -0.232, -0.034]}
          rotation={[
            0.36 - 0.09 * release,
            -0.12 * release,
            -0.14 - 0.18 * release,
          ]}
        >
          <RoundedBoxMesh
            args={[0.295, 0.012, 0.212]}
            color="#8e2031"
            radius={0.005}
          />
          <RoundedBoxMesh
            args={[0.152, 0.005, 0.043]}
            position={[0.024, -0.009, 0.043]}
            color="#ffefd3"
            radius={0.002}
          />
        </group>
      }
    />
  );
}

function Sinta({ slide }: { slide: number }) {
  const f = useCurrentFrame();
  const read = beat(f, 346, 384, 759, 812) + beat(f, 2360, 2411, 2596, 2644);
  const nod = beat(f, 2640, 2655, 2659, 2676) + beat(f, 2982, 2998, 3003, 3021);
  const lean = beat(f, 451, 486, 556, 608);
  const reach = beat(f, 622, 650, 698, 724);
  const check = beat(f, 458, 477, 481, 498);
  const pitch = 0.64 * lean + 0.23 * reach;
  const hand = mix([-0.16, 0.35, 0.346], [-0.195, 0.224, 0.56], check);
  const handle = mix(
    hand,
    [-0.03 - 0.32 * slide, 0.322 + 0.067 * slide, 0.344 + 0.05 * slide],
    reach,
  );
  return (
    <>
      <OfficeRollingChair3D
        position={[0.74, 0, -1.5]}
        rotation={[0, -0.21, 0]}
      />
      <group
        position={[
          0.74 - 0.16 * lean,
          0.52 + 0.096 * lean,
          -1.43 + 0.439 * lean + 0.16 * reach,
        ]}
        rotation={[0, -0.24, 0]}
      >
        <group rotation={[pitch, 0, 0]}>
          <BuSintaCharacter3D
            season3Quality
            flatBlink
            position={[0, -0.4, 0]}
            expression="serious"
            pose="reading_doc"
            mouthPreset="neutral"
            {...performance(f)("Bu Sinta")}
            headPitch={
              0.22 +
              0.13 * read -
              0.24 * p(f, 44, 98) +
              0.24 * read -
              0.72 * pitch +
              0.16 * nod
            }
            headYaw={
              -0.09 -
              0.56 * beat(f, 816, 861, 1009, 1046) +
              0.48 * beat(f, 2010, 2100, 2306, 2405) +
              0.18 * slide
            }
            leftArmOverride={grip(handle, -0.194, 0, pitch)}
            rightArmOverride={{
              shoulder: [-1.22 + 0.38 * lean, 0, 0.04 + 0.32 * reach],
              elbowPitch: -0.31 - 0.29 * read,
            }}
          />
        </group>
      </group>
    </>
  );
}
function Witnesses() {
  const f = useCurrentFrame();
  const exchange = beat(f, 1894, 1943, 1980, 2022);
  const down = beat(f, 256, 291, 307, 343) + beat(f, 2129, 2160, 2195, 2250);
  const breath = beat(f, 3176, 3191, 3195, 3228);
  const settle = p(f, 3193, 3234);
  const turn = p(f, 42, 133);
  return (
    <>
      <OfficeRollingChair3D
        position={[-0.56, 0, 0.96]}
        rotation={[0, Math.PI - 0.12, 0]}
      />
      <OfficeRollingChair3D
        position={[0.42, 0, 0.96]}
        rotation={[0, Math.PI + 0.14, 0]}
      />

      <group
        position={[-0.56, 0.11 + 0.024 * breath, 0.86]}
        rotation={[0, Math.PI - 0.12, 0]}
      >
        <LoleCharacter3D
          season3Quality
          pose="idle"
          holdingCup={false}
          sitProgress={1}
          expression="flat"
          headYaw={-0.93 + 0.85 * turn - 0.84 * exchange + 0.18 * settle}
          headPitch={-0.024 + 0.125 * down + 0.1 * settle - 0.033 * breath}
          acting={{
            eyeGaze: [-0.76 * (1 - turn + exchange), 0.04],
            browLift: [0.014 * exchange, 0.009 * exchange],
          }}
        />
      </group>
      <RakaCharacter3D
        season3Quality
        position={[0.42, 0.11, 0.86]}
        rotation={[0, Math.PI + 0.14, 0]}
        scale={1.05}
        pose="idle"
        sitProgress={1}
        expression="awkward"
        mouthPreset="neutral"
        headYaw={
          -0.225 +
          0.53 * turn +
          0.39 * beat(f, 1933, 1970, 1990, 2048) -
          0.42 * down
        }
        headPitch={0.035 + 0.21 * down + 0.15 * beat(f, 3189, 3210, 3215, 3242)}
        browLift={-0.014 * down}
        gaze={[-0.006, -0.014 * down]}
        torsoPitch={0.07 + 0.06 * down - 0.04 * settle}
      />
    </>
  );
}
export function Room() {
  const f = useCurrentFrame();
  const voice = performance(f);

  const distance = p(f, 1450, 1524);
  const defensive = beat(f, 2043, 2110, 2334, 2389);
  const slide = p(f, 657, 698);
  return (
    <>
      <Camera slide={slide} />
      {/* Soft side fill from the edge of the table between the witnesses. */}
      <pointLight
        position={[-0.035, 1.77, 0.25]}
        color="#e4eeff"
        intensity={0.65}
        distance={1.15}
        decay={2}
      />
      <MeetingRoomSet
        preset="hrd_formal"
        boardHighlight="EVALUASI DIVISI"
        season3Quality
      />

      <LaptopCall level={voice("Audit Pusat").mouthOpen} />
      <Documents slide={slide} />
      {/* Closed rear audit room door matching Entrance.tsx */}
      <group position={[1.85, 0, -3.03]}>
        <RoundedBoxMesh
          args={[1.22, 2.36, 0.08]}
          position={[0, 1.18, 0]}
          color="#273346"
          radius={0.02}
        />
        <RoundedBoxMesh
          args={[1.12, 2.29, 0.05]}
          position={[0, 1.145, 0.065]}
          color="#946445"
          radius={0.01}
        />
        <RoundedBoxMesh
          args={[0.68, 0.76, 0.02]}
          position={[0, 1.68, 0.099]}
          color="#b6d5dd"
          radius={0.015}
        />
        <RoundedBoxMesh
          args={[0.21, 0.04, 0.09]}
          position={[0.35, 1.06, 0.14]}
          color="#e4bc76"
          radius={0.015}
        />
      </group>

      <DirekturBackCharacter3D
        season3Quality
        position={[1.735, 0.102, 0.58]}
        rotation={[0, Math.PI + 0.25 + 0.39 * defensive - 0.16 * distance, 0]}
        headPitch={
          0.29 -
          0.18 * p(f, 127, 194) +
          0.1 * distance -
          0.13 * defensive +
          0.12 * p(f, 2555, 2631)
        }
        headYaw={
          -0.71 +
          0.54 * p(f, 127, 202) -
          0.27 * distance +
          0.73 * defensive +
          0.15 * beat(f, 1816, 1842, 1873, 1919)
        }
        isTalking={voice("Direktur").isTalking}
      />
      <Hendra />
      <Sinta slide={slide} />
      <Witnesses />
    </>
  );
}
