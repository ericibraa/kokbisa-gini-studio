import React from "react";

export type WarehouseLightingMood = "day" | "evening" | "night";

export type WarehouseSetProps = {
  /** 0 = messy skewed folders & red stock tags, 1 = neat organized folders & green tags */
  readonly tidiness?: number;
  readonly mood?: WarehouseLightingMood;
  readonly showEmptyBossChair?: boolean;
  readonly showPurchasingDesk?: boolean;
  readonly dualDeskMode?: boolean;
  /** 0 = afternoon (4:00), 1 = late night (10:30) */
  readonly clockProgress?: number;
  /** 0 = closed exit door, 1 = open door revealing warm glow */
  readonly doorOpenProgress?: number;
};

type BoxSpec = {
  readonly pos: [number, number, number];
  readonly size: [number, number, number];
  readonly color: string;
  readonly rotY?: number;
  readonly tagColor?: string;
};

const RACK_BOXES_BACK: readonly BoxSpec[] = [
  { pos: [-2.1, 0.32, -2.55], size: [0.58, 0.42, 0.46], color: "#b68754", tagColor: "#ef4444" },
  { pos: [-1.42, 0.3, -2.58], size: [0.52, 0.38, 0.44], color: "#c29360", rotY: 0.08 },
  { pos: [-0.72, 0.34, -2.54], size: [0.6, 0.46, 0.48], color: "#ad7e4c", tagColor: "#f59e0b" },
  { pos: [-2.06, 1.18, -2.56], size: [0.54, 0.4, 0.45], color: "#c49664" },
  { pos: [-1.35, 1.16, -2.54], size: [0.58, 0.36, 0.44], color: "#b28352", tagColor: "#ef4444" },
  { pos: [-0.68, 1.2, -2.56], size: [0.5, 0.44, 0.45], color: "#be8f5c" },
  { pos: [-2.02, 2.04, -2.55], size: [0.6, 0.4, 0.46], color: "#ab7d4c" },
  { pos: [-1.28, 2.06, -2.56], size: [0.54, 0.42, 0.44], color: "#c19462" },
  { pos: [-0.66, 2.02, -2.54], size: [0.52, 0.36, 0.45], color: "#b58654" },
  // Right rack bay
  { pos: [1.35, 0.34, -2.55], size: [0.58, 0.44, 0.46], color: "#be8f5c", tagColor: "#f59e0b" },
  { pos: [2.04, 0.32, -2.56], size: [0.56, 0.42, 0.45], color: "#af804e" },
  { pos: [1.38, 1.18, -2.54], size: [0.52, 0.4, 0.45], color: "#c49766", tagColor: "#ef4444" },
  { pos: [2.08, 1.2, -2.55], size: [0.58, 0.42, 0.46], color: "#b48553" },
  { pos: [1.36, 2.04, -2.56], size: [0.56, 0.38, 0.44], color: "#be8f5c" },
  { pos: [2.05, 2.06, -2.55], size: [0.54, 0.42, 0.45], color: "#ab7c4b" },
];

const RackUnit: React.FC<{
  readonly position: [number, number, number];
  readonly width?: number;
}> = ({ position, width = 2.2 }) => {
  const halfW = width / 2;
  return (
    <group position={position}>
      {/* 4 heavy-duty blue steel uprights */}
      {[
        [-halfW, 1.45, -0.28],
        [halfW, 1.45, -0.28],
        [-halfW, 1.45, 0.28],
        [halfW, 1.45, 0.28],
      ].map((p, idx) => (
        <mesh key={idx} position={p as [number, number, number]} castShadow receiveShadow>
          <boxGeometry args={[0.07, 2.9, 0.07]} />
          <meshStandardMaterial color="#1e4970" metalness={0.45} roughness={0.55} />
        </mesh>
      ))}
      {/* 3 orange horizontal beams + wooden pallet decks */}
      {[0.1, 0.96, 1.82].map((y, idx) => (
        <group key={idx} position={[0, y, 0]}>
          <mesh position={[0, 0, 0.28]} castShadow>
            <boxGeometry args={[width + 0.06, 0.08, 0.05]} />
            <meshStandardMaterial color="#d97706" metalness={0.35} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0, -0.28]} castShadow>
            <boxGeometry args={[width + 0.06, 0.08, 0.05]} />
            <meshStandardMaterial color="#d97706" metalness={0.35} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.02, 0]} receiveShadow>
            <boxGeometry args={[width - 0.04, 0.04, 0.54]} />
            <meshStandardMaterial color="#8c6a43" roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const FolderStack: React.FC<{
  readonly position: [number, number, number];
  readonly tidiness: number;
}> = ({ position, tidiness }) => {
  const mess = 1 - Math.max(0, Math.min(1, tidiness));
  const colors = ["#3b82f6", "#ef4444", "#f59e0b", "#14b8a6", "#64748b"];
  return (
    <group position={position}>
      {colors.map((c, i) => (
        <mesh
          key={i}
          position={[mess * (i % 2 === 0 ? 0.04 : -0.035), i * 0.036 + 0.018, mess * (i - 2) * 0.018]}
          rotation={[0, mess * (i % 2 === 0 ? 0.28 : -0.22), 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.26, 0.032, 0.34]} />
          <meshStandardMaterial color={c} roughness={0.72} />
        </mesh>
      ))}
    </group>
  );
};

const AdminDeskUnit: React.FC<{
  readonly position: [number, number, number];
  readonly tidiness: number;
  readonly showChair?: boolean;
  readonly chairLabel?: string;
  readonly monitorOn?: boolean;
}> = ({ position, tidiness, showChair = true, chairLabel, monitorOn = true }) => {
  return (
    <group position={position}>
      {/* Industrial metal-frame desk */}
      <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.38, 0.055, 0.72]} />
        <meshStandardMaterial color="#9aa3ad" roughness={0.72} />
      </mesh>
      {[
        [-0.64, 0.38, -0.3],
        [0.64, 0.38, -0.3],
        [-0.64, 0.38, 0.3],
        [0.64, 0.38, 0.3],
      ].map((lp, idx) => (
        <mesh key={idx} position={lp as [number, number, number]} castShadow>
          <boxGeometry args={[0.05, 0.76, 0.05]} />
          <meshStandardMaterial color="#334155" metalness={0.4} roughness={0.55} />
        </mesh>
      ))}

      {/* Monitor */}
      <group position={[0.05, 0.79, -0.18]}>
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[0.18, 0.02, 0.14]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.12, -0.02]}>
          <boxGeometry args={[0.05, 0.18, 0.04]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.28, 0]} castShadow>
          <boxGeometry args={[0.56, 0.34, 0.032]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.28, 0.018]}>
          <planeGeometry args={[0.51, 0.29]} />
          <meshStandardMaterial
            color={monitorOn ? "#1e293b" : "#0b111a"}
            emissive={monitorOn ? "#38bdf8" : "#000000"}
            emissiveIntensity={monitorOn ? 0.35 : 0}
          />
        </mesh>
      </group>

      {/* Keyboard */}
      <mesh position={[0.05, 0.8, 0.1]} castShadow>
        <boxGeometry args={[0.38, 0.018, 0.13]} />
        <meshStandardMaterial color="#1e293b" roughness={0.55} />
      </mesh>

      {/* Folder stack on left of desk */}
      <FolderStack position={[-0.46, 0.79, 0.02]} tidiness={tidiness} />

      {/* Optional plaque for empty supervisor desk */}
      {chairLabel ? (
        <mesh position={[0.42, 0.83, 0.2]} rotation={[-0.25, 0, 0]} castShadow>
          <boxGeometry args={[0.34, 0.08, 0.05]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} />
        </mesh>
      ) : null}

      {/* Chair */}
      {showChair ? (
        <group position={[0, 0, 0.56]}>
          <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.46, 0.06, 0.46]} />
            <meshStandardMaterial color="#27313d" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.76, 0.21]} castShadow>
            <boxGeometry args={[0.44, 0.56, 0.06]} />
            <meshStandardMaterial color="#27313d" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.23, 0]}>
            <cylinderGeometry args={[0.032, 0.032, 0.42, 10]} />
            <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.24, 0.24, 0.04, 10]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>
        </group>
      ) : null}
    </group>
  );
};

/**
 * Modular 3D Industrial Warehouse Set (NOT an office recolor).
 */
export const WarehouseSet3D: React.FC<WarehouseSetProps> = ({
  tidiness = 0,
  mood = "day",
  showEmptyBossChair = false,
  showPurchasingDesk = false,
  dualDeskMode = false,
  clockProgress = 0.15,
  doorOpenProgress = 0,
}) => {
  const lampIntensity = mood === "night" ? 0.45 : mood === "evening" ? 0.95 : 1.4;
  const lampColor = mood === "night" ? "#93c5fd" : mood === "evening" ? "#fde68a" : "#f8fafc";
  const wallColor = mood === "night" ? "#3b424c" : mood === "evening" ? "#5c6470" : "#707985";

  // Clock hand angles (no digits; purely visual afternoon -> night sweep)
  const hourAngle = -Math.PI * (0.65 + clockProgress * 1.15);
  const minuteAngle = -Math.PI * (0.2 + clockProgress * 6.0);

  return (
    <group>
      {/* Epoxy concrete floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 12]} />
        <meshStandardMaterial color={mood === "night" ? "#474f59" : "#6b737d"} roughness={0.86} />
      </mesh>

      {/* Yellow warehouse safety lane markings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, -1.7]}>
        <planeGeometry args={[10, 0.09]} />
        <meshStandardMaterial color="#eab308" roughness={0.65} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 1.85]}>
        <planeGeometry args={[10, 0.09]} />
        <meshStandardMaterial color="#eab308" roughness={0.65} />
      </mesh>

      {/* Back corrugated industrial wall */}
      <mesh position={[0, 2.3, -3.4]} receiveShadow>
        <planeGeometry args={[14, 5.2]} />
        <meshStandardMaterial color={wallColor} roughness={0.88} />
      </mesh>
      {/* Left & right side walls */}
      <mesh position={[-5.2, 2.3, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[9, 5.2]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      <mesh position={[5.2, 2.3, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[9, 5.2]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>

      {/* Industrial steel ceiling trusses & high-bay lights */}
      {[-1.8, 0.6].map((z, idx) => (
        <mesh key={idx} position={[0, 3.85, z]}>
          <boxGeometry args={[12, 0.16, 0.16]} />
          <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
      {[-2.2, 0, 2.2].map((lx, idx) => (
        <group key={idx} position={[lx, 3.55, -0.5]}>
          <mesh>
            <coneGeometry args={[0.26, 0.22, 12]} />
            <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <sphereGeometry args={[0.1, 10, 10]} />
            <meshStandardMaterial
              color={lampColor}
              emissive={lampColor}
              emissiveIntensity={lampIntensity}
            />
          </mesh>
        </group>
      ))}

      {/* Heavy-duty warehouse racks (left & right of center exit door) */}
      <RackUnit position={[-1.4, 0, -2.55]} width={2.3} />
      <RackUnit position={[1.7, 0, -2.55]} width={1.7} />

      {/* Generic warehouse boxes on racks */}
      {RACK_BOXES_BACK.map((b, idx) => (
        <group key={idx} position={b.pos} rotation={[0, (b.rotY ?? 0) * (1 - tidiness * 0.85), 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={b.size} />
            <meshStandardMaterial color={b.color} roughness={0.86} />
          </mesh>
          {/* Generic color-coded stock label (red = mismatch -> green = tidy) */}
          {b.tagColor ? (
            <mesh position={[0, 0.02, b.size[2] / 2 + 0.004]}>
              <boxGeometry args={[0.12, 0.07, 0.004]} />
              <meshStandardMaterial
                color={tidiness > 0.65 ? "#22c55e" : b.tagColor}
                roughness={0.5}
              />
            </mesh>
          ) : null}
        </group>
      ))}

      {/* Floor stacked boxes near left rack */}
      <mesh position={[-2.9, 0.22, -0.8]} rotation={[0, 0.14 * (1 - tidiness), 0]} castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.44, 0.46]} />
        <meshStandardMaterial color="#b98a56" roughness={0.88} />
      </mesh>
      <mesh position={[-2.86, 0.64, -0.82]} rotation={[0, -0.18 * (1 - tidiness), 0]} castShadow receiveShadow>
        <boxGeometry args={[0.48, 0.4, 0.42]} />
        <meshStandardMaterial color="#c49765" roughness={0.88} />
      </mesh>

      {/* Warehouse Exit Door (center back wall, between racks) */}
      <group position={[0.25, 0, -3.32]}>
        {/* Door frame */}
        <mesh position={[0, 1.15, 0]}>
          <boxGeometry args={[1.1, 2.3, 0.12]} />
          <meshStandardMaterial color="#334155" roughness={0.6} />
        </mesh>
        {/* Warm glow behind door when opening in S6 */}
        {doorOpenProgress > 0.02 ? (
          <mesh position={[0, 1.12, -0.02]}>
            <planeGeometry args={[0.96, 2.18]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fbbf24"
              emissiveIntensity={1.6 * doorOpenProgress}
            />
          </mesh>
        ) : null}
        {/* Door leaf pivoted on left edge */}
        <group position={[-0.48, 0, 0.04]} rotation={[0, -doorOpenProgress * 1.15, 0]}>
          <mesh position={[0.48, 1.12, 0]} castShadow>
            <boxGeometry args={[0.96, 2.2, 0.06]} />
            <meshStandardMaterial color="#475569" roughness={0.65} />
          </mesh>
          <mesh position={[0.84, 1.05, 0.05]}>
            <boxGeometry args={[0.04, 0.16, 0.04]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      </group>

      {/* Wall Clock (no specific numbers — visual sweep afternoon to night) */}
      <group position={[0.25, 2.75, -3.32]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.26, 0.26, 0.05, 24]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <circleGeometry args={[0.22, 24]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.4} />
        </mesh>
        <group position={[0, 0, 0.038]} rotation={[0, 0, hourAngle]}>
          <mesh position={[0, 0.055, 0]}>
            <boxGeometry args={[0.022, 0.11, 0.006]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
        </group>
        <group position={[0, 0, 0.042]} rotation={[0, 0, minuteAngle]}>
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[0.014, 0.16, 0.006]} />
            <meshStandardMaterial color="#ef4444" />
          </mesh>
        </group>
      </group>

      {/* Admin Desk(s) */}
      {dualDeskMode ? (
        <>
          <AdminDeskUnit position={[-0.86, 0, 0.12]} tidiness={1} />
          <AdminDeskUnit position={[0.86, 0, 0.12]} tidiness={1} />
        </>
      ) : (
        <AdminDeskUnit position={[-0.35, 0, 0.15]} tidiness={tidiness} />
      )}

      {/* Optional Empty Supervisor Chair/Desk (Scene 4 metaphor) */}
      {showEmptyBossChair && !dualDeskMode ? (
        <AdminDeskUnit
          position={[1.38, 0, 0.15]}
          tidiness={1}
          showChair
          chairLabel="KEPALA GUDANG"
          monitorOn={false}
        />
      ) : null}

      {/* Optional Purchasing Desk on right (Scene 4 tracking shot) */}
      {showPurchasingDesk && !dualDeskMode ? (
        <AdminDeskUnit position={[2.85, 0, -0.45]} tidiness={0.6} showChair />
      ) : null}
    </group>
  );
};

/**
 * Warm, bright new workplace for Scene 6 & Scene 8 (clear visual contrast from warehouse).
 */
export const NewWorkplaceSet3D: React.FC = () => {
  return (
    <group>
      {/* Warm wood-tone floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color="#c4a682" roughness={0.78} />
      </mesh>
      {/* Bright cream back wall */}
      <mesh position={[0, 2.2, -2.2]} receiveShadow>
        <planeGeometry args={[10, 4.8]} />
        <meshStandardMaterial color="#efe8dc" roughness={0.85} />
      </mesh>
      {/* Warm sunlit window frame */}
      <group position={[1.4, 1.85, -2.14]}>
        <mesh>
          <planeGeometry args={[1.6, 1.4]} />
          <meshStandardMaterial color="#fef9c3" emissive="#fde68a" emissiveIntensity={0.95} />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[1.68, 0.06, 0.05]} />
          <meshStandardMaterial color="#9a7b56" roughness={0.7} />
        </mesh>
      </group>
      {/* Clean wood desk */}
      <mesh position={[0, 0.76, 0.05]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.06, 0.74]} />
        <meshStandardMaterial color="#b88c5a" roughness={0.68} />
      </mesh>
      {[
        [-0.68, 0.38, -0.3],
        [0.68, 0.38, -0.3],
        [-0.68, 0.38, 0.3],
        [0.68, 0.38, 0.3],
      ].map((p, idx) => (
        <mesh key={idx} position={p as [number, number, number]} castShadow>
          <boxGeometry args={[0.05, 0.76, 0.05]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
      ))}
      {/* Clean modern laptop (no logo) */}
      <group position={[0.04, 0.8, -0.06]}>
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.018, 0.25]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.13, -0.12]} rotation={[-0.18, 0, 0]} castShadow>
          <boxGeometry args={[0.38, 0.25, 0.016]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.5} roughness={0.35} />
        </mesh>
      </group>
      {/* Small indoor plant */}
      <group position={[-0.54, 0.79, -0.16]}>
        <mesh position={[0, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.06, 0.14, 12]} />
          <meshStandardMaterial color="#d97757" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.2, 0]} castShadow>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#2f855a" roughness={0.78} />
        </mesh>
      </group>
      {/* Comfortable office chair */}
      <group position={[0, 0, 0.56]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[0.48, 0.07, 0.46]} />
          <meshStandardMaterial color="#334155" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.78, 0.21]} castShadow>
          <boxGeometry args={[0.46, 0.58, 0.07]} />
          <meshStandardMaterial color="#334155" roughness={0.75} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Clean teal/slate studio corner for Ijal Host V2.5 cuts.
 */
export const HostStudioSet3D: React.FC = () => {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.1, -2.0]} receiveShadow>
        <planeGeometry args={[10, 4.6]} />
        <meshStandardMaterial color="#0f172a" roughness={0.88} />
      </mesh>
      {/* Subtle teal studio accent bar */}
      <mesh position={[-1.2, 1.9, -1.94]}>
        <boxGeometry args={[0.08, 1.8, 0.04]} />
        <meshStandardMaterial color="#14b8a6" emissive="#14b8a6" emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[1.2, 1.9, -1.94]}>
        <boxGeometry args={[0.08, 1.8, 0.04]} />
        <meshStandardMaterial color="#14b8a6" emissive="#14b8a6" emissiveIntensity={1.1} />
      </mesh>
      {/* Host desk */}
      <mesh position={[0, 0.74, 0.52]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.06, 0.65]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
    </group>
  );
};
