import { memo } from "react";
import { ThreePointLighting3D } from "../../StudioBase3D";
import { Backdrop, ClayLibrary } from "./Clay";
import { Bakery } from "./Bakery";
import { Courtyard } from "./Courtyard";
import { TransitShelter } from "./TransitShelter";

export type Location = "halte" | "ruko" | "rumah";

export const LocationSet = memo(function LocationSet({
  location,
  showName = true,
}: {
  location: Location;
  showName?: boolean;
}) {
  const shop = location === "ruko";
  return (
    <ClayLibrary>
      <Backdrop warm={shop} />
      <ThreePointLighting3D
        mood={shop ? "sunset_orange" : "morning_bright"}
        keyPosition={shop ? [4.7, 4, 4.2] : [-4.5, 5, 5]}
        fogNear={12}
        fogFar={26}
      />
      <ambientLight color="#fff1e1" intensity={shop ? 0.65 : 0.49} />
      <hemisphereLight intensity={0.38} args={["#fff1d2", "#ffcbad"]} />
      {location === "halte" ? (
        <TransitShelter showName={showName} />
      ) : shop ? (
        <Bakery showName={showName} />
      ) : (
        <Courtyard />
      )}
    </ClayLibrary>
  );
});
