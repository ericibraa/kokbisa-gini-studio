import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";
import { useViewport } from "../../shared/lib/viewport";

export { Part2ClockHud as Part5ClockHud, PartBadgeHud } from "../kar02-lembur-janji/Part2Overlays";
export { PhoneChatOverlay, type PhoneChatMessage } from "../kar03-berhenti-rajin/Part3Overlays";

/** Bold gold/dark top HookBanner compliant with 9:16 safe zone, appearing cleanly at frame 0. */
export const Part5HookBanner: React.FC<{
  readonly text?: string;
  readonly endFrame?: number;
}> = ({
  text = "AKHIRNYA ANAK RAJIN ANGKAT BICARA",
  endFrame = 105,
}) => {
  const frame = useCurrentFrame();
  const { isLandscape, isFullMovie } = useViewport();
  if (isFullMovie || frame > endFrame) {
    return null;
  }

  const popScale = interpolate(frame, [0, 4], [0.92, 1.0], {
    easing: Easing.out(Easing.back(1.35)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [endFrame - 6, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 32 : 175,
        left: isLandscape ? 160 : 56,
        right: isLandscape ? 160 : 56,
        display: "flex",
        justifyContent: "center",
        opacity: fadeOut,
        transform: `scale(${popScale})`,
        zIndex: 52,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "#0f172a",
          border: "4px solid #facc15",
          borderRadius: 20,
          padding: isLandscape ? "10px 24px" : "14px 28px",
          boxShadow: "0 8px 0 #b45309, 0 20px 38px rgba(0, 0, 0, 0.78)",
          textAlign: "center",
          maxWidth: isLandscape ? 780 : 920,
        }}
      >
        {!isFullMovie && (
          <div
            style={{
              display: "inline-block",
              backgroundColor: "#facc15",
              color: "#111827",
              fontFamily: monoFont,
              fontSize: isLandscape ? 14 : 16,
              fontWeight: 800,
              letterSpacing: "0.1em",
              padding: "3px 14px",
              borderRadius: 999,
              marginBottom: isLandscape ? 6 : 8,
            }}
          >
            PART 5 • FINALE ARC 1
          </div>
        )}
        <span
          style={{
            display: "block",
            fontFamily: displayFont,
            fontSize: isLandscape ? 30 : 40,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.08,
            letterSpacing: "0.015em",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};

export type EvidenceCardSpec = {
  readonly id: string;
  readonly iconKind: "doc" | "chart_drop";
  readonly title: string;
  readonly subtitle: string;
  readonly enterFrame: number;
  readonly exitFrame: number;
};

/** Left-top safe-zone evidence card overlay backed by custom SVG icons (no OS emoji). */
export const EvidenceToastOverlay: React.FC<{
  readonly cards: readonly EvidenceCardSpec[];
}> = ({ cards }) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();

  const visibleCards = cards.filter(
    (c) => frame >= c.enterFrame && frame <= c.exitFrame + 6,
  );
  if (visibleCards.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 116 : 225,
        left: isLandscape ? 48 : 56,
        right: isLandscape ? "auto" : 130,
        width: isLandscape ? 540 : undefined,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        zIndex: 48,
        pointerEvents: "none",
      }}
    >
      {visibleCards.map((card) => {
        const localF = frame - card.enterFrame;
        const opacityIn = interpolate(localF, [0, 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const opacityOut = interpolate(frame, [card.exitFrame - 6, card.exitFrame], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const slideX = interpolate(localF, [0, 8], [-28, 0], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const isDanger = card.iconKind === "chart_drop";

        return (
          <div
            key={card.id}
            style={{
              opacity: opacityIn * opacityOut,
              transform: `translateX(${slideX}px)`,
              backgroundColor: "rgba(15, 23, 42, 0.94)",
              border: `2.5px solid ${isDanger ? "#ef4444" : "#38bdf8"}`,
              borderLeftWidth: 7,
              borderRadius: 16,
              padding: "14px 18px",
              boxShadow: "0 16px 32px rgba(0, 0, 0, 0.55)",
              display: "flex",
              alignItems: "center",
              gap: 14,
              maxWidth: 760,
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                backgroundColor: isDanger
                  ? "rgba(239, 68, 68, 0.16)"
                  : "rgba(56, 189, 248, 0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {isDanger ? (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 7l6 6 4-4 8 8"
                    stroke="#ef4444"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 17h5v-5"
                    stroke="#ef4444"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"
                    stroke="#38bdf8"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path d="M14 2v6h6" stroke="#38bdf8" strokeWidth="2.2" strokeLinejoin="round" />
                  <path d="M8 13h8M8 17h5" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              )}
            </div>
            <div>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#f8fafc",
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontFamily: bodyFont,
                  fontSize: 19,
                  fontWeight: 600,
                  color: isDanger ? "#fca5a5" : "#bae6fd",
                  marginTop: 3,
                }}
              >
                {card.subtitle}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** 3.5s elegant black-screen quote interlude before the post-credit walkout. */
export const QuoteEndCard: React.FC<{
  readonly tamatAppearFrame?: number;
}> = ({ tamatAppearFrame = 40 }) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();

  const bgOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const quoteOpacity = interpolate(frame, [4, 19], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const quoteLift = interpolate(frame, [4, 19], [14, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tamatOpacity = interpolate(frame, [tamatAppearFrame, tamatAppearFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#090d16",
        opacity: bgOpacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isLandscape ? "0 240px" : "0 105px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          opacity: quoteOpacity,
          transform: `translateY(${quoteLift}px)`,
          fontFamily: bodyFont,
          fontSize: isLandscape ? 48 : 40,
          maxWidth: isLandscape ? 1240 : undefined,
          fontWeight: 600,
          color: "#f8fafc",
          lineHeight: 1.45,
          letterSpacing: "0.01em",
        }}
      >
        &ldquo;Tahu kapan harus pergi juga bagian dari menghargai diri sendiri.&rdquo;
      </div>

      <div
        style={{
          marginTop: isLandscape ? 42 : 36,
          opacity: tamatOpacity,
          fontFamily: displayFont,
          fontSize: isLandscape ? 30 : 26,
          fontWeight: 800,
          color: "#facc15",
          letterSpacing: "0.25em",
        }}
      >
        TAMAT.
      </div>
    </div>
  );
};

/** Clean cardless lower-center closing text over PostCreditExitScene within vertical 9:16 safe zone. */
export const PostCreditCreditOverlay: React.FC<{
  readonly teaserAppearFrame?: number;
}> = ({ teaserAppearFrame = 110 }) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();

  const teaserOpacity = interpolate(frame, [teaserAppearFrame, teaserAppearFrame + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const liftY = interpolate(frame, [teaserAppearFrame, teaserAppearFrame + 24], [12, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (frame < teaserAppearFrame) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: isLandscape ? 160 : 64,
        right: isLandscape ? 160 : 64,
        bottom: isLandscape ? 64 : 245,
        display: "flex",
        justifyContent: "center",
        textAlign: "center",
        opacity: teaserOpacity,
        transform: `translateY(${liftY}px)`,
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontFamily: bodyFont,
          fontSize: isLandscape ? 36 : 32,
          fontWeight: 700,
          fontStyle: "italic",
          color: "#fafaf9",
          letterSpacing: "0.02em",
          WebkitTextStroke: "6px rgba(15, 23, 42, 0.92)",
          paintOrder: "stroke fill",
          textShadow: "0 4px 18px rgba(15, 23, 42, 0.72)",
        }}
      >
        Sampai ketemu di babak baru...
      </span>
    </div>
  );
};
