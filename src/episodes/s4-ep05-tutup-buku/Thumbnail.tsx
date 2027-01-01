import { TutupBukuThumbnail } from "../../shared/components/TutupBukuThumbnail";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../shared/three/OfficeCharacters3D";
import { ClayLibrary } from "../../shared/three/sets/locations/Clay";
import { CourtyardHouse } from "../../shared/three/sets/locations/Courtyard";

export function TutupBukuFinaleThumbnail() {
  return (
    <TutupBukuThumbnail episode={5} morning headline="TUTUP" emphasis="BUKU">
      <group position={[0.14, 0, -2.03]}>
        <ClayLibrary>
          <CourtyardHouse compact patio />
        </ClayLibrary>
      </group>
      <hemisphereLight args={["#fff1cf", "#deb89f", 0.7]} />
      <directionalLight
        position={[-2.3, 4.7, 1.9]}
        color="#ffdaa2"
        intensity={1.55}
      />
      <IjalCharacter3D
        season3Quality
        outfit="casual"
        fittedHoodie
        position={[-0.31, 0.16, 0.17]}
        scale={1.02}
        rotation={[0, 0.19, 0]}
        expression="proud"
        mouthPreset="smile"
        mouthOpen={0.19}
        eyeGaze={[0.18, 0.02]}
        headYaw={0.14}
        acting={{ headRoll: -0.065 }}
      />
      <LoleCharacter3D
        season3Quality
        outfit="casual"
        position={[0.38, 0.14, -0.19]}
        scale={0.99}
        rotation={[0, -0.27, 0]}
        pose="holding_coffee"
        expression="relaxed"
        mouthPreset="smile"
        mouthOpen={0.2}
        headYaw={-0.11}
        acting={{ eyeGaze: [-0.22, 0.01], headRoll: 0.06 }}
      />
    </TutupBukuThumbnail>
  );
}
