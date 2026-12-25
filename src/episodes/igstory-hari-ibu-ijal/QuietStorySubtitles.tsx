import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { bodyFont } from "../../shared/lib/fonts";

export type SubtitleWord = {
  readonly text: string;
  readonly startMs: number;
  readonly endMs: number;
};

export type SubtitleCue = {
  readonly id: string;
  readonly startFrame: number;
  readonly endFrame: number;
  readonly words: readonly SubtitleWord[];
  /** Vertical position from top in pixels (strictly inside IG Story safe zone Y: 250–1600px). */
  readonly topPx: number;
  /** Optional explicit phrase chunks (indices of words) so lines break naturally & cleanly. */
  readonly chunks: readonly (readonly [number, number])[];
  readonly fontSize?: number;
};

export const QuietStorySubtitles: React.FC<{
  readonly cues: readonly SubtitleCue[];
}> = ({ cues }) => {
  const frame = useCurrentFrame();

  const activeCue = cues.find((c) => frame >= c.startFrame - 2 && frame <= c.endFrame + 16);
  if (!activeCue) return null;

  const localMs = ((frame - activeCue.startFrame) / 30) * 1000;
  const { words, chunks, topPx, fontSize = 35 } = activeCue;

  let activeChunkIdx = -1;
  for (let i = 0; i < chunks.length; i++) {
    const [sIdx, eIdx] = chunks[i];
    const first = words[sIdx];
    const last = words[eIdx];
    if (!first || !last) continue;
    const nextChunk = chunks[i + 1];
    const nextStart = nextChunk && words[nextChunk[0]] ? words[nextChunk[0]].startMs : last.endMs + 420;
    const showFrom = i === 0 ? -80 : first.startMs - 55;
    const showTo = i === chunks.length - 1 ? last.endMs + 460 : Math.min(nextStart - 55, last.endMs + 320);
    if (localMs >= showFrom && localMs <= showTo) {
      activeChunkIdx = i;
      break;
    }
  }

  if (activeChunkIdx === -1) return null;

  const [sIdx, eIdx] = chunks[activeChunkIdx];
  const chunkWords = words.slice(sIdx, eIdx + 1);
  const cFirst = chunkWords[0];
  const cLast = chunkWords[chunkWords.length - 1];
  if (!cFirst || !cLast) return null;

  const fadeIn = interpolate(localMs, [cFirst.startMs - 80, cFirst.startMs + 160], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutEnd = activeChunkIdx === chunks.length - 1 ? cLast.endMs + 460 : cLast.endMs + 280;
  const fadeOut = interpolate(localMs, [fadeOutEnd - 220, fadeOutEnd], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);
  if (opacity <= 0.01) return null;

  const riseY = interpolate(fadeIn, [0, 1], [6, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: topPx,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "center",
        zIndex: 50,
        pointerEvents: "none",
        opacity,
        transform: `translateY(${riseY}px)`,
      }}
    >
      <div
        style={{
          maxWidth: 910,
          backgroundColor: "rgba(6, 9, 17, 0.56)",
          borderRadius: 20,
          padding: "14px 28px",
          textAlign: "center",
          backdropFilter: "blur(6px)",
          boxShadow: "0 10px 28px rgba(0, 0, 0, 0.36)",
          border: "1px solid rgba(255, 250, 240, 0.08)",
        }}
      >
        <div
          style={{
            fontFamily: bodyFont,
            fontSize,
            fontWeight: 600,
            lineHeight: 1.4,
            letterSpacing: "0.005em",
            textShadow: "0 2px 10px rgba(0, 0, 0, 0.92), 0 1px 3px rgba(0, 0, 0, 0.98)",
          }}
        >
          {chunkWords.map((w, idx) => {
            const isActive = localMs >= w.startMs - 20 && localMs <= w.endMs + 90;
            const isPast = localMs > w.endMs + 90;
            return (
              <span
                key={`${activeCue.id}-${sIdx + idx}`}
                style={{
                  color: isActive ? "#fef3c7" : isPast ? "#faf6ef" : "rgba(250, 246, 239, 0.86)",
                }}
              >
                {idx === 0 ? w.text : ` ${w.text}`}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
