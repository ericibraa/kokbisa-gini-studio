import { useCurrentFrame } from "remotion";
import {
  CameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "./StudioBase3D";
import { productionCast } from "./productionCast";
import { gaitStudy } from "./motionStudy";
import { SariCharacter3D } from "./SariCharacter3D";
import { MiraCharacter3D } from "./MiraCharacter3D";
import { IjalCharacter3D } from "./IjalCharacter3D";
import {
  LoleCharacter3D,
  MasDimasCharacter3D,
  RakaCharacter3D,
} from "./OfficeCharacters3D";

const cast = productionCast("premium");
export function GaitPreview() {
  const p = gaitStudy(useCurrentFrame());
  const actors = [
    <group key="sari" position={p.position} rotation={p.rotation}>
      <SariCharacter3D {...p.clay} />
    </group>,
    <group key="mira" position={p.position} rotation={p.rotation}>
      <MiraCharacter3D {...p.clay} />
    </group>,
    <IjalCharacter3D
      key="ijal"
      {...cast.ijal}
      {...p.rig}
      acting={p.torso}
      outfit="casual"
      pose="idle"
    />,
    <LoleCharacter3D
      key="lole"
      {...cast.lole}
      {...p.rig}
      acting={p.torso}
      outfit="casual"
      pose="idle"
    />,
    <RakaCharacter3D key="raka" {...cast.raka} {...p.rig} casual pose="idle" />,
    <MasDimasCharacter3D key="dimas" {...cast.dimas} {...p.rig} pose="idle" />,
  ];
  return (
    <StudioCanvas3D
      width={1920}
      height={1080}
      supportsFastPreview
      cinematicToneMapping
    >
      <CameraRig position={[0, 4.5, 38]} target={[0, 1.96, 0]} fov={6.45} />
      <ThreePointLighting3D mood="morning_bright" fogNear={45} fogFar={68} />
      <color attach="background" args={["#d4e5e5"]} />
      {actors.map((actor, i) => (
        <group
          key={actor.key ?? i}
          position={[((i % 3) - 1) * 2.52, i < 3 ? 2.12 : 0, 0]}
        >
          <mesh receiveShadow position={[0, -0.035, 0]}>
            <boxGeometry args={[2.51, 0.07, 2.38]} />
            <meshStandardMaterial color="#e6c69e" />
          </mesh>
          {Array.from({ length: 9 }, (_, j) => (
            <mesh key={j} position={[(j - 4) * 0.26, 0.001, 0]}>
              <boxGeometry args={[0.009, 0.002, 2.36]} />
              <meshStandardMaterial color="#a2846f" />
            </mesh>
          ))}
          {actor}
        </group>
      ))}
    </StudioCanvas3D>
  );
}
