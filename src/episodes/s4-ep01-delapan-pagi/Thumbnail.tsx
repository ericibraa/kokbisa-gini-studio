import { TutupBukuThumbnail } from "../../shared/components/TutupBukuThumbnail";
import {
  BuSintaCharacter3D,
  PakHendraCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import { MeetingRoomSet } from "../../shared/three/sets/MeetingRoomSet3D";

export function DelapanPagiThumbnail() {
  return (
    <TutupBukuThumbnail
      episode={1}
      headline="BOS DIPANGGIL"
      emphasis="AUDIT"
      headlineSize={85}
    >
      <group position={[0, 0, -2.5]}>
        <MeetingRoomSet
          preset="hrd_formal"
          boardHighlight="EVALUASI DIVISI"
          season3Quality
        />
      </group>
      <BuSintaCharacter3D
        season3Quality
        flatBlink
        position={[0.48, 0.38, -1.16]}
        scale={0.87}
        rotation={[0, -0.28, 0]}
        expression="serious"
        pose="standing_idle"
        headYaw={-0.08}
        headPitch={0.08}
        mouthPreset="neutral"
      />
      <PakHendraCharacter3D
        season3Quality
        flatBlink
        position={[-0.12, 0.05, 0.07]}
        scale={1.08}
        rotation={[0, 0.04, 0]}
        expression="neutral"
        sweating
        headYaw={0.15}
        headPitch={-0.04}
        mouthPreset="neutral"
        mouthOpen={0.18}
      />
    </TutupBukuThumbnail>
  );
}
