import { TutupBukuThumbnail } from "../../shared/components/TutupBukuThumbnail";
import {
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import { MeetingRoomSet } from "../../shared/three/sets/MeetingRoomSet3D";
import { grip } from "../s4-ep02-catatan-tambahan/Items";
import { ChatPhone } from "./Props";

export function BukanKeponakanLagiThumbnail() {
  return (
    <TutupBukuThumbnail
      episode={3}
      headline="LAWAN OM"
      emphasis="SENDIRI?"
      headlineSize={88}
    >
      <group position={[0, 0, -2.5]}>
        <MeetingRoomSet
          preset="boss_office"
          nightMode
          season3Quality
          showResignationLetter={false}
        />
      </group>
      <PakHendraCharacter3D
        season3Quality
        flatBlink
        position={[0.48, 0.39, -1.16]}
        scale={0.87}
        rotation={[0, -0.3, 0]}
        expression="neutral"
        headYaw={-0.1}
        headPitch={0.08}
        mouthPreset="neutral"
        mouthOpen={0.19}
      />
      <group position={[-0.12, 0.09, 0.07]} rotation={[0, 0.045, 0]}>
        <RakaCharacter3D
          season3Quality
          scale={1.04}
          expression="awkward"
          headYaw={0.085}
          headPitch={-0.04}
          gaze={[0.034, 0.004]}
          browLift={-0.012}
          mouthPreset="neutral"
          leftArmOverride={grip([-0.23, 0.866, 0.35], -0.22, 0.52, 0)}
        />
        <group
          position={[-0.215, 1.078, 0.41]}
          rotation={[0, Math.PI - 0.18, -0.11]}
          scale={1.26}
        >
          <ChatPhone at={[0, 0, 0]} angle={-0.07} />
        </group>
      </group>
    </TutupBukuThumbnail>
  );
}
