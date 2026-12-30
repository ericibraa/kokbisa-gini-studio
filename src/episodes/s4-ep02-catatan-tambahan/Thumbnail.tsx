import { TutupBukuThumbnail } from "../../shared/components/TutupBukuThumbnail";
import {
  LoleCharacter3D,
  PakHendraCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import { OfficeDeskSet } from "../../shared/three/sets/OfficeDeskSet3D";
import { grip, Notebook } from "./Items";

export function CatatanTambahanThumbnail() {
  return (
    <TutupBukuThumbnail episode={2} headline="DISURUH" emphasis="BOHONG?">
      <group position={[0, 0, -2.05]}>
        <OfficeDeskSet
          mood="tense_dim"
          officeVariant="legacy"
          hideLoleNotebook
        />
      </group>
      <PakHendraCharacter3D
        season3Quality
        position={[0.46, 0.39, -1.16]}
        scale={0.87}
        rotation={[0, -0.32, 0]}
        expression="persuasive"
        headPitch={0.12}
        headYaw={-0.1}
        mouthPreset="neutral"
        flatBlink
      />
      <group
        position={[-0.12, 0.105, 0.07]}
        scale={1.015}
        rotation={[0, -0.055, 0]}
      >
        <LoleCharacter3D
          season3Quality
          pose="idle"
          holdingCup={false}
          expression="serious"
          headPitch={-0.045}
          headYaw={0.085}
          acting={{
            eyeGaze: [0.15, 0.06],
            browLift: [-0.006, 0.016],
            headRoll: -0.045,
          }}
          rightArmOverride={grip([0.144, 0.992, 0.355], 0.224, 0.52, 0)}
          leftArmOverride={grip([-0.067, 0.942, 0.337], -0.224, 0.52, 0)}
          mouthPreset="neutral"
        />
        <group
          position={[0.028, 1.045, 0.351]}
          rotation={[0, -0.105, 0.17]}
          scale={1.14}
        >
          <Notebook at={[0, 0, 0]} angle={-0.13} />
        </group>
      </group>
    </TutupBukuThumbnail>
  );
}
