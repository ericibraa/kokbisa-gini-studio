import { MiniatureSet } from "../../shared/three/sets/lane/Surfaces";
import React from "react";
import { useVideoConfig } from "remotion";
import { SpesialWeekendCover } from "../../shared/components/SpesialWeekendCover";
import { CameraRig, StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { MiniatureLens } from "../../shared/three/universe/MiniatureLens";
import { WarehouseWorker3D } from "./CastSamaran";
import {
  CorrugatedBoxForm,
  WarehouseLighting3D,
  WarehouseSet3D,
} from "./WarehouseSet3D";

export const Sw03Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();
  const position: [number, number, number] = [0.05, 1.32, 3.24];
  return (
    <SpesialWeekendCover setup="KERJAAN 2 ORANG" punchline="SENDIRIAN?!">
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#182c43"
        cinematicToneMapping
        toneMappingExposure={1.15}
        supportsFastPreview
        fullQualityPass={
          <MiniatureLens smoothAO profile="cinematic" focus={2.23} />
        }
        camera={{ position, fov: 45.5 }}
      >
        <CameraRig position={position} target={[0, 1.523, 0.72]} fov={45.5} />
        <WarehouseLighting3D mood="evening" />
        <pointLight
          position={[-0.68, 1.65, 0.54]}
          intensity={3.3}
          color="#26fff1"
          distance={1.5}
        />
        <pointLight
          position={[0.33, 1.83, 0.47]}
          intensity={3.1}
          color="#ff9936"
          distance={1.5}
        />
        <pointLight
          position={[-0.1, 1.45, 2.1]}
          intensity={0.8}
          color="#fff2df"
          distance={2.5}
        />
        <WarehouseSet3D
          tidiness={0.08}
          mood="evening"
          clockProgress={0.18}
          deskLayout="side"
        />
        <WarehouseWorker3D
          role="ardi"
          position={[-0.125, 0, 0.72]}
          rotation={[0, 0.24, 0]}
          pose="carrying_box"
          expression="annoyed"
          feeling={{ surprise: 0.95, annoyed: 0.45, tired: 0.18 }}
          headYaw={0.1}
          headRoll={0.12}
          headPitch={-0.07}
          eyeGaze={[0.44, 0.18]}
          isTalking
          mouthOpen={0.81}
        />
        <MiniatureSet>
          <CorrugatedBoxForm
            position={[0.62, 0.29, -0.13]}
            size={[0.62, 0.58, 0.56]}
            color="#ae693a"
            rotY={0.08}
          />
          <CorrugatedBoxForm
            position={[0.62, 0.82, -0.12]}
            size={[0.52, 0.47, 0.49]}
            color="#ca8446"
            rotY={-0.47}
            tagColor="#dc2626"
          />
          <CorrugatedBoxForm
            position={[0.61, 1.3, -0.12]}
            size={[0.45, 0.48, 0.44]}
            color="#e4a15a"
            rotY={-0.52}
            tagColor="#dc2626"
          />
        </MiniatureSet>
      </StudioCanvas3D>
      <svg
        viewBox="0 0 210 180"
        style={{
          position: "absolute",
          left: 675,
          top: 798,
          width: 193,
          transform: "rotate(-6deg)",
          filter: "drop-shadow(0 6px 2px #06132599)",
        }}
      >
        <g
          fill="#ffd036"
          stroke="#061325"
          strokeWidth="9"
          strokeLinejoin="round"
        >
          <path d="M39 94 L47 10 L89 19 Z" />
          <path d="M82 112 L148 24 L177 57 Z" />
          <path d="M98 143 L196 107 L198 146 Z" />
        </g>
      </svg>
    </SpesialWeekendCover>
  );
};
