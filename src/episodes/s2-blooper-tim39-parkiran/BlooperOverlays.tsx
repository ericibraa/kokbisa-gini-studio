import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";

const IG_SAFE_TOP = 292;
const IG_SAFE_BOTTOM = 384;

/**
 * Persistent smartphone tripod viewfinder HUD across Scenes 1–4.
 * Strictly obeys Instagram Story safe zones (top >= 260px, bottom >= 340px) and remains upright/readable
 * even when the 3D camera tilts 16-20 deg after the tripod gets bumped in Scene 3.
 */
export const PhoneTripodViewfinderOverlay: React.FC<{
  readonly recStartFrame?: number;
  readonly recStopFrame: number;
  readonly blackCutFrame: number;
  readonly subtleTiltDeg?: number;
}> = ({ recStartFrame = 2, recStopFrame, blackCutFrame, subtleTiltDeg = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame >= blackCutFrame) {
    return null;
  }

  const safeFps = fps > 0 ? fps : 30;
  const isRec = frame >= recStartFrame && frame < recStopFrame;
  const elapsedSec = Math.max(0, Math.floor(Math.max(0, frame - recStartFrame) / safeFps));
  const hh = String(Math.floor(elapsedSec / 3600)).padStart(2, "0");
  const mm = String(Math.floor((elapsedSec % 3600) / 60)).padStart(2, "0");
  const ss = String(elapsedSec % 60).padStart(2, "0");
  const blinkOn = Math.floor(frame / 15) % 2 === 0;
  const dotOpacity = isRec ? (blinkOn ? 1 : 0.28) : 0.5;

  const renderTapRipple = (tapFrame: number) => {
    const dt = frame - tapFrame;
    if (dt < 0 || dt > 12) {
      return null;
    }
    const rScale = interpolate(dt, [0, 12], [0.45, 2.1], {
      easing: Easing.out(Easing.cubic),
      extrapolateRight: "clamp",
    });
    const rOpacity = interpolate(dt, [0, 3, 12], [0.95, 0.8, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "58%",
          width: 78,
          height: 78,
          marginLeft: -39,
          marginTop: -39,
          borderRadius: 999,
          border: "4px solid #ffffff",
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          transform: `scale(${rScale})`,
          opacity: rOpacity,
          zIndex: 55,
          pointerEvents: "none",
        }}
      />
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 42,
      }}
    >
      {/* Safe-Zone Bounded Phone Viewfinder Frame (top >= 260px, bottom >= 340px) */}
      <div
        style={{
          position: "absolute",
          top: IG_SAFE_TOP,
          left: 34,
          right: 34,
          bottom: IG_SAFE_BOTTOM,
          transform: subtleTiltDeg !== 0 ? `rotate(${subtleTiltDeg}deg)` : undefined,
        }}
      >
        {/* Ultra-thin 3x3 Rule-of-Thirds Grid (opacity ~0.12) */}
        {[33.33, 66.66].map((pct) => (
          <React.Fragment key={pct}>
            <div
              style={{
                position: "absolute",
                left: `${pct}%`,
                top: 0,
                bottom: 0,
                width: 1,
                backgroundColor: "rgba(255, 255, 255, 0.12)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: `${pct}%`,
                left: 0,
                right: 0,
                height: 1,
                backgroundColor: "rgba(255, 255, 255, 0.12)",
              }}
            />
          </React.Fragment>
        ))}

        {/* Thin 4-Corner Camera Brackets */}
        {[
          { top: 0, left: 0, bt: 2.5, bl: 2.5, br: 0, bb: 0 },
          { top: 0, right: 0, bt: 2.5, br: 2.5, bl: 0, bb: 0 },
          { bottom: 0, left: 0, bb: 2.5, bl: 2.5, bt: 0, br: 0 },
          { bottom: 0, right: 0, bb: 2.5, br: 2.5, bt: 0, bl: 0 },
        ].map((c, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              width: 30,
              height: 30,
              top: c.top,
              left: c.left,
              right: c.right,
              bottom: c.bottom,
              borderTop: c.bt ? `${c.bt}px solid rgba(255,255,255,0.42)` : undefined,
              borderLeft: c.bl ? `${c.bl}px solid rgba(255,255,255,0.42)` : undefined,
              borderRight: c.br ? `${c.br}px solid rgba(255,255,255,0.42)` : undefined,
              borderBottom: c.bb ? `${c.bb}px solid rgba(255,255,255,0.42)` : undefined,
            }}
          />
        ))}

        {/* Top HUD Bar: Left REC + Running Timecode | Right Battery & Format */}
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 20,
            right: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Left: ● REC + 00:00:SS */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "rgba(15, 23, 42, 0.56)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              backdropFilter: "blur(4px)",
              padding: "6px 14px",
              borderRadius: 999,
            }}
          >
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: 999,
                backgroundColor: isRec ? "#ef4444" : "#94a3b8",
                boxShadow: isRec && blinkOn ? "0 0 8px #ef4444" : undefined,
                opacity: dotOpacity,
              }}
            />
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 16,
                fontWeight: 700,
                color: "#f8fafc",
                letterSpacing: "0.08em",
              }}
            >
              {isRec ? "REC" : "STOP"}
            </span>
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 16,
                fontWeight: 700,
                color: "#e2e8f0",
                letterSpacing: "0.06em",
              }}
            >
              {`${hh}:${mm}:${ss}`}
            </span>
          </div>

          {/* Right: Compact Battery Indicator */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: "rgba(15, 23, 42, 0.56)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              backdropFilter: "blur(4px)",
              padding: "6px 12px",
              borderRadius: 999,
            }}
          >
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 14,
                fontWeight: 700,
                color: "#e2e8f0",
              }}
            >
              72%
            </span>
            <svg width="28" height="15" viewBox="0 0 28 15" fill="none">
              <rect
                x="1"
                y="1.5"
                width="22"
                height="12"
                rx="2.5"
                stroke="#f8fafc"
                strokeWidth="1.8"
              />
              <rect x="3.5" y="4" width="13" height="7" rx="1" fill="#4ade80" />
              <rect x="24" y="4.5" width="3" height="6" rx="1" fill="#f8fafc" />
            </svg>
          </div>
        </div>

        {/* Top-Center Compact Pill Tag: NON-CANON • KHUSUS TIM GELUD */}
        <div
          style={{
            position: "absolute",
            top: 66,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "#facc15",
              border: "2.5px solid #1c1917",
              boxShadow: "0 4px 0 #b45309, 0 8px 18px rgba(0, 0, 0, 0.32)",
              borderRadius: 999,
              padding: "5px 16px",
              fontFamily: monoFont,
              fontSize: 16,
              fontWeight: 700,
              color: "#111827",
              letterSpacing: "0.06em",
            }}
          >
            NON-CANON • KHUSUS TIM GELUD
          </div>
        </div>
      </div>

      {renderTapRipple(recStartFrame)}
      {renderTapRipple(recStopFrame)}
    </div>
  );
};

/**
 * 2D cartoon slapstick dust/smoke cloud overlay (pure frame-driven SVG, zero CSS animation drift).
 * Covers the center scuffle area with billowing puffs, comic stars, action lines, and rapid jitter,
 * then lurches sideways to bump the tripod camera at `bumpFrame`.
 */
export const CartoonDustCloudOverlay: React.FC<{
  readonly startFrame: number;
  readonly endFrame: number;
  readonly bumpFrame: number;
}> = ({ startFrame, endFrame, bumpFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame >= endFrame) {
    return null;
  }

  const localF = frame - startFrame;
  const entrySpring = spring({
    frame: localF,
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.65 },
  });
  const baseScale = interpolate(entrySpring, [0, 1], [0.25, 1.0]);

  // Rapid deterministic slapstick jitter (energetic scuffle inside the dust)
  const jitterX = Math.sin(frame * 3.8) * 26 + Math.cos(frame * 6.4) * 16;
  const jitterY = Math.cos(frame * 4.3) * 22 + Math.sin(frame * 6.1) * 14;
  const wobbleRot = Math.sin(frame * 2.5) * 9.0;

  // Decisive sideways lurch when the brawl crashes into the tripod camera (~0:19.0–0:19.5)
  const bumpDelta = frame - bumpFrame;
  const bumpLurch =
    bumpDelta >= -5 && bumpDelta <= 18
      ? Math.sin(
          interpolate(bumpDelta, [-5, 3, 18], [0, Math.PI * 0.5, Math.PI], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        )
      : 0;
  const lurchX = bumpLurch * -250;
  const lurchY = bumpLurch * 125;
  const lurchScale = 1 + bumpLurch * 0.34;
  const lurchRot = bumpLurch * -16;

  // Layered multi-tone cartoon smoke puffs (eliminates flat large white center circle)
  const outerPuffs = [
    { cx: 195, cy: 195, r: 96, fill: "#cbd5e1", stroke: "#1e293b", ph: 0.0, amp: 20, spd: 0.72 },
    { cx: 435, cy: 185, r: 98, fill: "#cbd5e1", stroke: "#1e293b", ph: 1.1, amp: 22, spd: 0.78 },
    { cx: 150, cy: 335, r: 94, fill: "#e2e8f0", stroke: "#1e293b", ph: 2.3, amp: 20, spd: 0.68 },
    { cx: 485, cy: 330, r: 96, fill: "#cbd5e1", stroke: "#1e293b", ph: 3.4, amp: 22, spd: 0.75 },
    { cx: 320, cy: 112, r: 92, fill: "#f1f5f9", stroke: "#1e293b", ph: 1.8, amp: 18, spd: 0.8 },
    { cx: 320, cy: 430, r: 98, fill: "#94a3b8", stroke: "#1e293b", ph: 4.1, amp: 18, spd: 0.7 },
    { cx: 118, cy: 255, r: 76, fill: "#f8fafc", stroke: "#334155", ph: 2.9, amp: 24, spd: 0.85 },
    { cx: 522, cy: 255, r: 78, fill: "#e2e8f0", stroke: "#334155", ph: 4.8, amp: 24, spd: 0.82 },
  ];
  const innerChurnPuffs = [
    { cx: 245, cy: 255, r: 78, fill: "#e2e8f0", stroke: "#475569", ph: 0.4, orbitR: 26, spd: 0.85 },
    { cx: 395, cy: 260, r: 76, fill: "#cbd5e1", stroke: "#475569", ph: 2.1, orbitR: 28, spd: -0.9 },
    { cx: 265, cy: 360, r: 74, fill: "#94a3b8", stroke: "#334155", ph: 3.8, orbitR: 24, spd: 0.95 },
    { cx: 375, cy: 355, r: 78, fill: "#e2e8f0", stroke: "#334155", ph: 5.0, orbitR: 25, spd: -0.82 },
    { cx: 320, cy: 215, r: 72, fill: "#f1f5f9", stroke: "#475569", ph: 1.4, orbitR: 22, spd: 0.92 },
    { cx: 320, cy: 305, r: 66, fill: "#f8fafc", stroke: "#64748b", ph: 2.7, orbitR: 20, spd: -1.0 },
  ];

  const stars = [
    { x: 110, y: 170, s: 1.35, ph: 0.0, color: "#facc15" },
    { x: 530, y: 180, s: 1.4, ph: 1.4, color: "#fb923c" },
    { x: 92, y: 410, s: 1.15, ph: 2.7, color: "#fde047" },
    { x: 545, y: 415, s: 1.3, ph: 3.9, color: "#ef4444" },
    { x: 320, y: 98, s: 1.35, ph: 5.1, color: "#facc15" },
    { x: 205, y: 445, s: 1.1, ph: 4.4, color: "#fb923c" },
  ];

  const burstWords = ["BONK!", "BRUAK!", "DUAR!"];
  const wordIdx = Math.floor(localF / 12) % burstWords.length;
  const wordPulse = Math.abs(Math.sin(localF * 0.48));

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "44%",
        width: 860,
        height: 900,
        marginLeft: -430,
        marginTop: -450,
        transform: `translate(${jitterX + lurchX}px, ${jitterY + lurchY}px) scale(${baseScale * lurchScale}) rotate(${wobbleRot + lurchRot}deg)`,
        pointerEvents: "none",
        zIndex: 36,
      }}
    >
      <svg width="860" height="900" viewBox="0 0 640 580" fill="none">
        {/* Comic Speed / Motion Burst Lines Radiating Outward */}
        {Array.from({ length: 14 }).map((_, idx) => {
          const ang = (idx / 14) * Math.PI * 2 + frame * 0.14;
          const r0 = 195 + ((idx + frame) % 3) * 16;
          const r1 = r0 + 58 + Math.sin(frame * 0.9 + idx) * 20;
          return (
            <line
              key={idx}
              x1={320 + Math.cos(ang) * r0}
              y1={290 + Math.sin(ang) * r0}
              x2={320 + Math.cos(ang) * r1}
              y2={290 + Math.sin(ang) * r1}
              stroke={idx % 2 === 0 ? "#facc15" : "#fb923c"}
              strokeWidth={idx % 2 === 0 ? 8 : 6}
              strokeLinecap="round"
              opacity={0.92}
            />
          );
        })}

        {/* Outer Billowing Cartoon Smoke Silhouette */}
        {outerPuffs.map((p, i) => {
          const ox = Math.sin(frame * p.spd + p.ph) * p.amp;
          const oy = Math.cos(frame * (p.spd * 1.1) + p.ph) * p.amp;
          const pr = p.r + Math.sin(frame * 0.7 + p.ph) * 12;
          return (
            <circle
              key={`outer-${i}`}
              cx={p.cx + ox}
              cy={p.cy + oy}
              r={pr}
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="7"
            />
          );
        })}

        {/* Swirling Inner Layered Puffs (breaks up white center with churning shadow strokes) */}
        {innerChurnPuffs.map((p, i) => {
          const ang = frame * p.spd + p.ph;
          const ox = Math.cos(ang) * p.orbitR;
          const oy = Math.sin(ang) * p.orbitR;
          const pr = p.r + Math.sin(frame * 0.8 + p.ph) * 10;
          return (
            <circle
              key={`inner-${i}`}
              cx={p.cx + ox}
              cy={p.cy + oy}
              r={pr}
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="4.5"
              opacity={0.95}
            />
          );
        })}

        {/* Multiple Comic Action Swirls & Impact Speed Arcs Spinning Inside Smoke */}
        {[
          { x: 225, y: 230, rot: frame * 22, r: 28, c: "#475569" },
          { x: 415, y: 245, rot: -frame * 24, r: 26, c: "#334155" },
          { x: 255, y: 365, rot: -frame * 20, r: 24, c: "#64748b" },
          { x: 395, y: 355, rot: frame * 26, r: 30, c: "#475569" },
        ].map((sw, idx) => (
          <g key={idx} transform={`translate(${sw.x}, ${sw.y}) rotate(${sw.rot})`}>
            <path
              d={`M -${sw.r} 0 A ${sw.r} ${sw.r} 0 1 1 ${sw.r * 0.78} ${sw.r * 0.62}`}
              stroke={sw.c}
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              d={`M -${sw.r * 0.45} -2 A ${sw.r * 0.45} ${sw.r * 0.45} 0 1 1 ${sw.r * 0.35} ${sw.r * 0.35}`}
              stroke="#94a3b8"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* Spiky Comic Starburst Explosion Backing in Center */}
        <g
          transform={`translate(320, 278) rotate(${Math.sin(frame * 0.8) * 10}) scale(${0.92 + wordPulse * 0.16})`}
        >
          <polygon
            points="0,-118 32,-56 104,-86 64,-22 132,10 62,36 96,102 28,62 0,122 -30,62 -98,98 -62,34 -130,8 -62,-24 -102,-88 -30,-56"
            fill="#ef4444"
            stroke="#1c1917"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <polygon
            points="0,-90 22,-42 78,-64 46,-16 98,6 46,26 72,76 20,46 0,92 -22,46 -72,74 -46,24 -96,4 -46,-18 -76,-66 -22,-42"
            fill="#facc15"
            stroke="#1c1917"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Popping 4-Point Comic Stars */}
        {stars.map((st, idx) => {
          const popScale = st.s * (0.6 + Math.abs(Math.sin(frame * 0.52 + st.ph)) * 0.72);
          const rot = frame * (idx % 2 === 0 ? 15 : -17);
          return (
            <g
              key={idx}
              transform={`translate(${st.x + Math.sin(frame * 0.55 + st.ph) * 14}, ${st.y + Math.cos(frame * 0.55 + st.ph) * 14}) rotate(${rot}) scale(${popScale})`}
            >
              <path
                d="M 0 -24 L 6 -6 L 24 0 L 6 6 L 0 24 L -6 6 L -24 0 L -6 -6 Z"
                fill={st.color}
                stroke="#1c1917"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
            </g>
          );
        })}
      </svg>

      {/* Huge Comic Onomatopoeia Burst (BONK! / BRUAK! / DUAR!) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "43%",
          transform: `translate(-50%, -50%) rotate(${Math.sin(frame * 1.05) * 12}deg) scale(${0.92 + wordPulse * 0.28})`,
          backgroundColor: "#facc15",
          border: "5px solid #1c1917",
          boxShadow: "0 8px 0 #b45309, 0 14px 28px rgba(0, 0, 0, 0.35)",
          borderRadius: 20,
          padding: "8px 26px",
          fontFamily: displayFont,
          fontSize: 56,
          fontWeight: 700,
          color: "#111827",
          letterSpacing: "0.04em",
          WebkitTextStroke: "2px #ffffff",
          paintOrder: "stroke fill",
        }}
      >
        {burstWords[wordIdx]}
      </div>
    </div>
  );
};

/**
 * Scene 5 Solid Black Outro Card inside IG Story safe zone.
 * Renders custom vector laughing-tears icon so Linux headless Chromium renders crisply.
 */
export const BlooperOutroCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.6 },
  });
  const scale = interpolate(pop, [0, 1], [0.88, 1.0]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#05070c",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: `${IG_SAFE_TOP}px 72px ${IG_SAFE_BOTTOM}px`,
        zIndex: 65,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 28,
          maxWidth: 880,
        }}
      >
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 60,
            fontWeight: 700,
            lineHeight: 1.18,
            color: "#facc15",
            textShadow: "0 8px 28px rgba(250, 204, 21, 0.25)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <span>CUT! TIM GELUD UDAH PUAS BELOM?</span>
          {/* Custom Crisp Vector Laughing-with-Tears Icon */}
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}
          >
            <circle cx="32" cy="32" r="28" fill="#facc15" stroke="#1c1917" strokeWidth="3.5" />
            <path
              d="M 18 25 Q 23 19 28 25"
              stroke="#1c1917"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 36 25 Q 41 19 46 25"
              stroke="#1c1917"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 19 35 Q 32 51 45 35 Z"
              fill="#7f1d1d"
              stroke="#1c1917"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path d="M 22 36 Q 32 39 42 36" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            {/* Blue Tears of Joy */}
            <path
              d="M 16 28 C 9 30 7 38 12 41 C 16 43 20 37 16 28 Z"
              fill="#38bdf8"
              stroke="#1c1917"
              strokeWidth="2.5"
            />
            <path
              d="M 48 28 C 55 30 57 38 52 41 C 48 43 44 37 48 28 Z"
              fill="#38bdf8"
              stroke="#1c1917"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 30,
            fontWeight: 700,
            color: "#f8fafc",
            backgroundColor: "rgba(30, 41, 59, 0.85)",
            border: "2px solid rgba(255, 255, 255, 0.24)",
            borderRadius: 999,
            padding: "12px 28px",
            letterSpacing: "0.02em",
          }}
        >
          Versi menang elegan ada di Ep 4 →
        </div>
      </div>
    </div>
  );
};
