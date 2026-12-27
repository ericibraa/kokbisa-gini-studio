import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { IjalCharacter3D } from "../IjalCharacter3D";
import { LoleCharacter3D } from "../OfficeCharacters3D";
import { RoundedBoxMesh, StudioCanvas3D, useCanvasTexture } from "../StudioBase3D";
import { NeighborhoodStreetSet3D } from "../sets/NeighborhoodStreetSet3D";
import { streetLayouts, type StreetLayout } from "../sets/neighborhood";
import { ShotCamera } from "./ShotCamera";
import { progress } from "./blocking";
import { approach, pilotAnchors, stopFrame } from "./pilotMotion";

type PilotProps = { preset: "halte-pagi" | "ruko-sore" };
const shop: StreetLayout = {
  ...streetLayouts.shopfront,
  tree: { position: [-3.16, 0, -0.12], yaw: 0 },
  scooter: { position: [-2.46, 0.001, -0.52], yaw: 0.14 },
};
const stop: StreetLayout = {
  ...shop,
  facade: streetLayouts.residential.facade,
  lamp: { position: [2.55, 0, -0.27], yaw: -0.18 },
};

const StopMarker = React.memo(function StopMarker() {
  const sign = useCanvasTexture("pilot-halte", 640, 192, (ctx, w, h) => {
    ctx.fillStyle = "#123c77";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff7de";
    ctx.font = "bold 114px sans-serif";
    ctx.fillText("HALTE", 171, 138);
    ctx.beginPath();
    ctx.roundRect(29, 26, 112, 125, 17);
    ctx.fill();
    ctx.fillRect(41, 147, 19, 16);
    ctx.fillRect(110, 147, 19, 16);
    ctx.fillStyle = "#123c77";
    ctx.fillRect(41, 55, 88, 53);
    for (const x of [54, 116]) {
      ctx.beginPath();
      ctx.arc(x, 128, 9, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  return (
    <group position={[0.465, 0, -0.49]} rotation={[0, -0.045, 0]}>
      <RoundedBoxMesh position={[0.53, 1.1, 0]} args={[0.074, 2.2, 0.074]} color="#294552" />
      <RoundedBoxMesh position={[0, 2.16, 0.07]} args={[1.29, 0.42, 0.084]} color="#fff7de" />
      <mesh position={[0, 2.16, 0.114]}>
        <planeGeometry args={[1.23, 0.369]} />
        <meshStandardMaterial map={sign} roughness={0.9} />
      </mesh>
    </group>
  );
});

export const StreetPilot: React.FC<PilotProps> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const morning = preset === "halte-pagi";
  const { seat, standing } = pilotAnchors;
  const { yaw, settle, swing, ...walk } = approach(frame);
  const [x, , z] = walk.position;
  const [sx, , sz] = standing.position;
  const notice = progress(frame, 28, 62);
  const wave = progress(frame, 109, 131) - progress(frame, 144, 161);
  const nod = progress(frame, 120, 132) - progress(frame, 132, 146);
  const reply = progress(frame, 159, 176) - progress(frame, 187, 208);
  const look = Math.atan2(seat.position[0] - x, seat.position[2] - z);
  return (
    <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.1}>
      <ShotCamera
        duration={durationInFrames}
        shots={[
          {
            start: 0,
            framing: "wide",
            target: [-1.41, 2.49, 0.62],
            endTarget: [-0.82, 2.06, 0.6],
            from: [1.65, 2.72, 11.43],
            to: [1.33, 1.62, 8.43],
            easing: "linear",
          },
          {
            start: 40,
            framing: "tracking",
            target: [x + 0.12, 0.94, z - 0.05],
            from: [2.43, 0.12, 2.41],
            to: [2.4, 0.18, 2.36],
          },
          {
            start: 82,
            framing: "twoShot",
            target: [-0.29, 1.32, 0.43],
            endTarget: [-0.03, 1.12, 0.33],
            from: [0.55, 0.03, 6.33],
            to: [0.27, 0.02, 5.02],
            easing: "easeOut",
          },
          {
            start: 120,
            framing: "closeUp",
            target: [sx + 0.088, 1.28, sz - 0.04],
            from: [1.77, 0.12, 2.29],
            to: [1.62, 0.12, 2.19],
          },
          {
            start: 159,
            framing: "ots",
            target: [seat.position[0] - 0.115, 1.395, seat.position[2] - 0.055],
            from: [-1.24, 0.055, 3.13],
            to: [-1.21, 0.035, 3.055],
          },
        ]}
      />
      <NeighborhoodStreetSet3D
        layout={morning ? stop : shop}
        lighting={morning ? "morning_bright" : "sunset_orange"}
        showScooter={!morning}
        shopName="TOKO MELATI"
      />
      {morning && <StopMarker />}
      <IjalCharacter3D
        {...walk}
        season3Quality
        rotation={[0, yaw, 0]}
        pose={frame < stopFrame ? "walking" : "idle"}
        torsoPitch={(frame < stopFrame ? -0.045 * settle : 0) + 0.045 * nod}
        headYaw={-0.32 * (1 - notice) + (look - yaw) * 0.36 * notice}
        headPitch={0.045 * (1 - notice) + 0.18 * nod + 0.1 * reply}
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
    </StudioCanvas3D>
  );
};
