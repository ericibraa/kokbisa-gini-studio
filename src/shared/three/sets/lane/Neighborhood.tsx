import { Badminton, NeighborLane } from "./NeighborLane";
import { Commons } from "./Commons";
import type { QualityProfile } from "./quality";
import { DetailedPackaging } from "./Packaging";
import { Sunlight, daylight, type Daytime } from "./Daylight";
import { MiniatureSet, Pavers } from "./Surfaces";
import { memo, type PropsWithChildren } from "react";
import { useCanvasTexture } from "../../StudioBase3D";
import { BackSide } from "three";
import { ClayMotorScooter3D } from "../OfficeExteriorStreetSet3D";
import { ClayLibrary, Contact, Form, GardenPot, Tree, iron, ivory, range, sides } from "../locations/Clay";
import { CourtyardHouse } from "../locations/Courtyard";
import { CornerShop, TerraceHouse, Veranda } from "./Frontages";
import { Frontage } from "./Frontage";
import { lane, lots, type Lot } from "./map";

function Parcel({ lot, children }: PropsWithChildren<{ lot: Lot }>) {
  return (
    <group position={lot.origin} rotation={[0, lot.yaw, 0]}>
      {children}
    </group>
  );
}

// Top of paths, bridge slabs and alley share Y=0. The gutter stops at the junction.
function Street({ commons, expanded, polished }: { commons: boolean; expanded?: boolean; polished: boolean }) {
  const { edge, drainEnd, farEdge, junction } = lane;
  const left = -12;
  const center = (left + junction) / 2;
  const width = junction - left;
  return (
    <>
      <Form at={[center, -0.16, (edge - 8) / 2]} size={[width, 0.3, edge + 8]} color="#b4bc79" shadow={false} />
      <Form at={[0, -0.0605, 1.01]} size={[1.68, 0.118, 2.13]} color="#ab8b75" shadow={false} />
      <Form at={[7.875, -0.06, 0.75]} size={[7.75, 0.12, 2 * edge - 1.5]} color="#e3c7a5" shadow={false} />
      <Form
        at={[center, -0.19, (edge + drainEnd) / 2]}
        size={[width, 0.09, drainEnd - edge]}
        color="#345657"
        shadow={false}
      />
      {range(24).map((i) => {
        const x = i - 11.5 - (i === 23 ? 0.125 : 0);
        const bridge = Math.abs(x) < 1 || x >= 4 || (expanded && Math.abs(x + 7) < 1);
        return (
          <group key={i} position={[x, 0, (edge + drainEnd) / 2]}>
            {bridge ? (
              <Form
                at={[0, -0.056, 0]}
                size={[i === 23 ? 0.749 : 0.999, 0.112, drainEnd - edge]}
                color="#bcab92"
                shadow={false}
              />
            ) : (
              <>
                {sides.map((s) => (
                  <Form key={s} at={[0, -0.072, s * 0.124]} size={[0.999, 0.16, 0.075]} color="#959387" />
                ))}
                {range(6).map((j) => (
                  <Form key={j} at={[-0.418 + 0.167 * j, -0.016, 0]} size={[0.043, 0.031, 0.25]} color={iron} />
                ))}
              </>
            )}
          </group>
        );
      })}
      {polished ? (
        <Pavers />
      ) : (
        <>
          <Form
            at={[center, -0.1, (drainEnd + farEdge) / 2]}
            size={[width, 0.2, farEdge - drainEnd]}
            color="#baa594"
            shadow={false}
          />
          {[-0.84, 0.84].map((z) => (
            <group key={z} position={[0, 0, 4.2 + z]}>
              {range(11).map((i) => (
                <Form
                  key={i}
                  at={[i * 2 - 10, 0.001, 0]}
                  size={[0.135, 0.002, 0.135]}
                  turn={[0, Math.PI / 4, 0]}
                  color="#9b806c"
                  shadow={false}
                />
              ))}
            </group>
          ))}
          {range(22).map((i) => (
            <Form
              key={i}
              at={[i - 10.5, 0.0005, 4.2]}
              size={[0.009, 0.002, 3.56]}
              color="#a18d7e"
              shadow={false}
            />
          ))}
          {sides.map((s) => (
            <Form
              key={s}
              at={[center, 0.001, 4.2 + s * 1.68]}
              size={[width, 0.003, 0.123]}
              color="#e4c7a0"
              shadow={false}
            />
          ))}
        </>
      )}
      <Form at={[4.9, -0.07, 10]} size={[4.18, 0.133, 8]} color="#cfbba3" shadow={false} />
      <Form at={[center, -0.13, 11]} size={[width, 0.25, 10]} color="#9ba563" shadow={false} />
      <Form at={[junction + 2.25, commons ? -0.11 : -0.114, 0]} size={[4.5, 0.22, 34]} color="#635e68" shadow={false} />
      <Form at={[20, -0.11, 0]} size={[7.5, 0.22, 34]} color="#ceb79b" shadow={false} />
      {range(12).map((i) => (
        <Form key={i} at={[14, commons ? 0.002 : 0, i * 2.75 - 15]} size={[0.08, 0.004, 1.36]} color={ivory} shadow={false} />
      ))}
      {(expanded ? [0, 2, 5] : [0, 1, 2, 5]).map((i) => (
        <group key={i} position={[i * 2.1 - 2.45, 0, 6.34]}>
          <Form at={[0, 0.235, 0]} size={[2.1, 0.47, 0.21]} color="#c68861" />
          <Form at={[0, 0.47, 0]} size={[2.11, 0.074, 0.26]} color={ivory} />
          {range(4).map((j) => (
            <group key={j} position={[j * 0.52 - 0.78, 0, 0.43 + 0.12 * Math.sin(i * 3 + j)]}>
              <Form
                kind="orb"
                at={[0, 0.23, 0]}
                size={[0.44, 0.23 + 0.132 * ((j + i) % 3), 0.39]}
                color={["#749836", "#45854b", "#568836"][(i + j) % 3]}
              />
              <Form
                kind="orb"
                at={[0, 0.42 + 0.132 * ((j + i) % 3), -0.14]}
                size={[0.076, 0.07, 0.084]}
                color={i % 2 ? "#ef7762" : "#ffbe3a"}
              />
            </group>
          ))}
        </group>
      ))}
    </>
  );
}

const poles = [-6.7, 11.65];

function Streetscape({ areas }: { areas: readonly Area[] }) {
  const [start, end] = poles;
  return (
    <>
      {poles.map((x) => (
        <group key={x} position={[x, 0, 1.59]}>
          <Form kind="rod" at={[0, 2.64, 0]} size={[0.068, 5.28, 0.068]} color="#5e5550" />
          <Form at={[0, 5.02, 0]} size={[0.095, 0.077, 0.73]} color={iron} />
          {[0.19, 0.53].map((y) => (
            <Form key={y} kind="rod" at={[0, y, 0]} size={[0.081, 0.174, 0.081]} color={ivory} />
          ))}
          <Form kind="rod" at={[0, 0.36, 0]} size={[0.083, 0.174, 0.083]} color="#db4931" />
          <Form at={[0, 3.51, 0.34]} size={[0.062, 0.067, 0.85]} turn={[-0.36, 0, 0]} color={iron} />
          <Form at={[0, 3.64, 0.8]} size={[0.31, 0.125, 0.47]} color={iron} />
          <Form at={[0, 3.578, 0.8]} size={[0.245, 0.055, 0.37]} color="#ffdf93" />
        </group>
      ))}
      {sides.map((s) => (
        <group key={s}>
          {range(20).map((i) => {
            const h = (t: number) => 5.06 - (s === 1 ? 0.48 : 0.29) * Math.sin((t * Math.PI) / 20);
            const dx = (end - start) / 20,
              dy = h(i + 1) - h(i);
            return (
              <Form
                key={i}
                kind="rod"
                at={[start + dx * (i + 0.5), (h(i) + h(i + 1)) / 2, 1.59 + s * 0.26]}
                turn={[0, 0, Math.atan2(dy, dx) - Math.PI / 2]}
                size={[0.014, Math.hypot(dx, dy) + 0.012, 0.014]}
                color="#433637"
                shadow={false}
              />
            );
          })}
        </group>
      ))}
      {areas.includes("terrace") && (
        <Parcel lot={lots.terrace}>
          <ClayMotorScooter3D
            position={[1.265, 0.001, 1.52]}
            rotation={[0, -0.35, 0]}
            bodyColor="#22608a"
            accentColor="#ffe4a6"
            helmetOnSeat
          />
          <Contact x={1.265} z={1.52} w={0.98} d={1.98} />
          <GardenPot at={[-1.805, 0, 1.35]} scale={1.17} flowers />
          <GardenPot at={[-1.335, 0, 1.43]} scale={0.615} />
        </Parcel>
      )}
    </>
  );
}

function Morning({
  commons,
  time,
  shop,
  close,
  profile,
}: {
  commons: boolean;
  profile?: QualityProfile;
  time?: Daytime;
  shop: boolean;
  close: boolean;
}) {
  const palette = time ? daylight[time] : null;
  const sky = useCanvasTexture("lane-sky" + time, 32, 512, (ctx, w, h) => {
    const paint = ctx.createLinearGradient(0, 0, 0, h);
    paint.addColorStop(0, palette?.zenith ?? "#4f9cdb");
    paint.addColorStop(0.4, palette?.zenith ?? "#86d7ee");
    paint.addColorStop(0.54, palette?.horizon ?? "#fff0c2");
    ctx.fillStyle = paint;
    ctx.fillRect(0, 0, w, h);
  });
  return (
    <>
      {time ? (
        <Sunlight commons={commons} profile={profile} time={time} shop={shop} close={close} />
      ) : (
        <>
          <fog attach="fog" args={["#fae1bb", 16, 42]} />
          <hemisphereLight args={["#fff6eb", "#f3ccaa", 1.5]} />
          <directionalLight
            position={[-5, 9, 5]}
            color="#fff0d5"
            intensity={2.25}
            castShadow
            shadow-mapSize={[1536, 1536]}
            shadow-bias={-0.0004}
            shadow-camera-left={-12}
            shadow-camera-right={12}
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
            shadow-camera-far={34}
          />
          <directionalLight position={[2, 4, -5]} color="#d2efff" intensity={1.05} />
        </>
      )}
      <mesh>
        <sphereGeometry args={[commons ? 72 : 47, 32, 20]} />
        <meshBasicMaterial map={sky} side={BackSide} fog={false} />
      </mesh>
      {sides.map((s) => (
        <group key={s}>
          {range(8).map((i) => (
            <group key={i} position={[s * (24 + 0.73 * (i % 3)), 0, -14 + i * 3.1]}>
              <Form
                at={[0, 2.33, 0]}
                size={[3, 5.1 + ((i * 7) % 5), 3.32]}
                color={i % 2 ? "#94a4b7" : "#86aca8"}
                shadow={false}
              />
              <Form
                at={[0, 4.8 + ((i * 7) % 5) / 2, 0]}
                size={[3.15, 0.28, 3.38]}
                color="#607989"
                shadow={false}
              />
            </group>
          ))}
          {range(3).map((k) => (
            <group key={k} position={[s * (15 + k * 5), 7.3 + k * 1.7, -4 - k * 5]}>
              {[-1, 0, 1].map((j) => (
                <mesh key={j} scale={[1.86, j === 0 ? 0.69 : 0.32, 1.49]} position={[0.87 * j, 0, j * 1.18]}>
                  <sphereGeometry args={[1, 16, 12]} />
                  <meshBasicMaterial color="#fff1d4" fog={false} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ))}
      <Form at={[0, -0.51, 0]} size={[65, 0.28, 65]} color="#92aa63" shadow={false} />
      {range(12).map((i) => (
        <group key={i} position={[-17 + i * 3.3, 0, (commons && (i === 9 || i === 10) ? -19 : -9) - (i % 3)]}>
          <Form
            at={[0, 1.54, 0]}
            size={[3.32, 3.3 + (i % 4), 4]}
            color={["#bd8060", "#389699", "#ebaa58"][i % 3]}
            shadow={false}
          />
          <Form at={[0, 3.26 + 0.5 * (i % 4), 0]} size={[3.35, 0.28, 4.2]} color="#a24833" shadow={false} />
        </group>
      ))}
      {[-9, -5, 0, 4, 9, 13, 18].map((x, i) => (
        <Tree key={x} at={[x, -0.3, commons && x === 13 ? -16.4 : -6.52]} scale={1.3 + 0.22 * (i % 3)} />
      ))}
    </>
  );
}

export type Area = "living" | "commons" | "home" | "terrace" | "corner" | "frontage";
const all: Area[] = ["home", "terrace", "corner"];
const Block = memo(function Block({
  areas,
  clearCounter,
  openShop,
  patio,
  insideGate,
  quality,
  profile,
}: {
  quality?: Daytime;
  profile?: QualityProfile;
  areas: readonly Area[];
  patio?: boolean;
  insideGate?: boolean;
  clearCounter?: boolean;
  openShop?: boolean;
}) {
  // The extension dresses the existing corner veranda and joins both frontages.
  const living = areas.includes("living");
  const commons = living || areas.includes("commons");
  const frontage = commons || areas.includes("frontage");
  const corner = commons || areas.includes("corner");
  return (
    <>
      <Morning
        commons={commons}
        profile={profile}
        time={quality}
        shop={!!openShop && corner}
        close={areas.length === 1 && areas[0] === "corner"}
      />
      <Street commons={commons} polished={!!quality} expanded={frontage} />
      {commons && <Commons court={living ? <Badminton /> : undefined} />}
      {living && <NeighborLane />}
      {frontage && <Frontage commons={commons} />}
      {areas.includes("home") && (
        <Parcel lot={lots.home}>
          <CourtyardHouse compact patio={patio} insideGate={insideGate} />
        </Parcel>
      )}
      {areas.includes("terrace") && (
        <Parcel lot={lots.terrace}>
          <TerraceHouse />
        </Parcel>
      )}
      {corner && (
        <>
          <Parcel lot={lots.shop}>
            <CornerShop polished={!!quality} open={openShop} clearCounter={clearCounter} />
          </Parcel>
          <Parcel lot={lots.opposite}>
            <Veranda color="#78aaa6" />
          </Parcel>
          <group position={[9.69, 0, 8.54]} rotation={[0, Math.PI, 0]}>
            <Veranda color="#eeac77" />
          </group>
          <Tree at={[17.3, 0, 0]} scale={1.4} />
        </>
      )}
      {areas.includes("home") && (
        <>
          <group position={[-7.22, 0, 0]}>
            <Veranda color="#85b7b9" />
          </group>
          <Tree at={[-11.1, 0, 0.12]} scale={1.7} />
        </>
      )}
      <Streetscape areas={areas} />
    </>
  );
});

export function Neighborhood({
  areas = all,
  children,
  clearCounter,
  openShop,
  patio,
  insideGate,
  quality,
  profile,
}: PropsWithChildren<{
  quality?: Daytime;
  profile?: QualityProfile;
  areas?: readonly Area[];
  patio?: boolean;
  insideGate?: boolean;
  clearCounter?: boolean;
  openShop?: boolean;
}>) {
  const block = (
    <Block
      profile={profile}
      quality={quality}
      openShop={openShop}
      patio={patio}
      insideGate={insideGate}
      areas={areas}
      clearCounter={clearCounter}
    />
  );
  return (
    <DetailedPackaging.Provider value={!!quality}>
      <ClayLibrary>
        {quality ? <MiniatureSet>{block}</MiniatureSet> : block}
        {children}
      </ClayLibrary>
    </DetailedPackaging.Provider>
  );
}
