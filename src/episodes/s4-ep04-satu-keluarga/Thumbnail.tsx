import { TutupBukuThumbnail } from "../../shared/components/TutupBukuThumbnail";
import {
  BuSintaCharacter3D,
  PakHendraCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import { MeetingRoomSet } from "../../shared/three/sets/MeetingRoomSet3D";
import { RoundedBoxMesh } from "../../shared/three/StudioBase3D";
import { Documents } from "./Evidence";

export function SatuKeluargaThumbnail() {
  return (
    <TutupBukuThumbnail
      episode={4}
      headline="SATU"
      emphasis="KELUARGA?"
      headlineSize={88}
    >
      <group position={[0, 0, -2.45]}>
        <MeetingRoomSet
          preset="hrd_formal"
          boardHighlight="EVALUASI DIVISI"
          season3Quality
        />
      </group>
      <BuSintaCharacter3D
        season3Quality
        flatBlink
        position={[0.53, 0.28, -0.95]}
        scale={0.89}
        rotation={[0, -0.25, 0]}
        expression="serious"
        headYaw={-0.19}
        mouthPreset="neutral"
      />
      <PakHendraCharacter3D
        season3Quality
        flatBlink
        sweating
        position={[-0.2, 0.085, 0.14]}
        scale={1.08}
        rotation={[0, 0.11, 0]}
        expression="neutral"
        headPitch={-0.09}
        headYaw={0.18}
        mouthPreset="open_talk"
        mouthOpen={0.23}
      />
      <group position={[0.04, 0, 1.26]}>
        <RoundedBoxMesh
          args={[2.28, 0.09, 1.57]}
          position={[0, 0.745, -0.23]}
          radius={0.025}
          color="#655049"
        />
        <Documents slide={0} />
      </group>
    </TutupBukuThumbnail>
  );
}
