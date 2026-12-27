import { useCanvasTexture, RoundedBoxMesh } from "../../shared/three/StudioBase3D";
import { Form } from "../../shared/three/sets/locations/Clay";

export function Parcel({ recipient }: { recipient: "WARUNG PAGI" | "IJAL" }) {
  const shop = recipient === "WARUNG PAGI";
  const tape = shop ? "#198475" : "#8052bf";
  const label = useCanvasTexture("parcel-" + recipient, 896, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fff9e6";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = tape;
    ctx.fillRect(0, 0, w, 74);
    ctx.fillStyle = "white";
    ctx.font = "bold 46px sans-serif";
    ctx.fillText("UNTUK", 32, 54);
    ctx.fillStyle = "#262030";
    ctx.textAlign = "center";
    ctx.font = "bold " + (shop ? 106 : 148) + "px sans-serif";
    ctx.fillText(recipient, w / 2, 218, 837);
    for (let i = 0; i < 44; i++) ctx.fillRect(32 + i * 9, 254, 2 + (i % 5), 42);
    ctx.fillStyle = tape;
    ctx.fillRect(731, 261, 130, 24);
  });
  return (
    <>
      <RoundedBoxMesh args={[0.454, 0.265, 0.315]} color={shop ? "#ce884c" : "#e8ae6f"} radius={0.014} />
      <Form at={[0, 0, 0]} size={[0.085, 0.269, 0.319]} color={tape} />
      <mesh position={[0, 0, 0.162]}>
        <planeGeometry args={[0.389, 0.139]} />
        <meshBasicMaterial map={label} />
      </mesh>
      <mesh position={[0, 0.136, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.332, 0.119]} />
        <meshBasicMaterial map={label} />
      </mesh>
    </>
  );
}
