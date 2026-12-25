import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import React, { useMemo } from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { bodyFont, displayFont } from "../lib/fonts";
import { useViewport } from "../lib/viewport";

export type SpeakerCaptionToken = Caption & {
  readonly speaker?: string;
};

const normalizeCaptionWord = (word: string): string =>
  word
    .trim()
    .toLowerCase()
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");

type TaggedPage = {
  readonly page: ReturnType<typeof createTikTokStyleCaptions>["pages"][number];
  readonly speaker?: string;
};

function computePhraseEmphasisSet(
  captions: SpeakerCaptionToken[],
  phrases: readonly string[] = [],
): Set<number> {
  const highlightedIndices = new Set<number>();
  if (phrases.length === 0 || captions.length === 0) {
    return highlightedIndices;
  }

  const normalizedTokens = captions.map((c) => normalizeCaptionWord(c.text));
  const parsedPhrases = phrases
    .map((p) =>
      p
        .split(/\s+/)
        .map((w) => normalizeCaptionWord(w))
        .filter(Boolean),
    )
    .filter((words) => words.length > 0);

  for (const words of parsedPhrases) {
    for (let i = 0; i <= normalizedTokens.length - words.length; i++) {
      let matched = true;
      for (let j = 0; j < words.length; j++) {
        if (normalizedTokens[i + j] !== words[j]) {
          matched = false;
          break;
        }
      }
      if (matched) {
        for (let j = 0; j < words.length; j++) {
          highlightedIndices.add(i + j);
        }
      }
    }
  }
  return highlightedIndices;
}

function buildSpeakerSafePages(
  captions: SpeakerCaptionToken[],
  emphasisPhrases?: readonly string[],
  phraseColor = "#fbbf24",
): { pages: TaggedPage[]; tokenColorMap: Map<string, string> } {
  const phraseSet = computePhraseEmphasisSet(captions, emphasisPhrases);
  const tokenColorMap = new Map<string, string>();
  captions.forEach((cap, idx) => {
    if (phraseSet.has(idx)) {
      tokenColorMap.set(`${cap.startMs}-${cap.endMs}-${normalizeCaptionWord(cap.text)}`, phraseColor);
    }
  });

  // Split into contiguous speaker segments first so two characters never share one subtitle line
  const segments: { speaker?: string; tokens: Caption[] }[] = [];
  for (const cap of captions) {
    const last = segments[segments.length - 1];
    if (last && last.speaker === cap.speaker) {
      last.tokens.push(cap);
    } else {
      segments.push({ speaker: cap.speaker, tokens: [cap] });
    }
  }

  const tagged: TaggedPage[] = [];
  for (const seg of segments) {
    const { pages } = createTikTokStyleCaptions({
      captions: seg.tokens,
      combineTokensWithinMilliseconds: 950,
      breakOnSilenceAfterMilliseconds: 420,
    });
    for (const page of pages) {
      tagged.push({ page, speaker: seg.speaker });
    }
  }
  return { pages: tagged, tokenColorMap };
}

const FloatingCaptionsInner: React.FC<{
  readonly captions: SpeakerCaptionToken[];
  readonly highlightColor?: string;
  readonly spokenColor?: string;
  readonly emphasisWords?: Record<string, string>;
  readonly emphasisPhrases?: readonly string[];
  readonly emphasisPhraseColor?: string;
  readonly showSpeakerLabel?: boolean;
  readonly speakerColors?: Record<string, string>;
  readonly hiddenSpeakers?: string[];
  readonly style?: React.CSSProperties;
}> = ({
  captions,
  highlightColor = "#fbbf24",
  spokenColor,
  emphasisWords,
  emphasisPhrases,
  emphasisPhraseColor = "#fbbf24",
  showSpeakerLabel = false,
  speakerColors,
  hiddenSpeakers = ["Narator"],
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isLandscape } = useViewport();
  const currentMs = (frame / fps) * 1000;

  const { pages: taggedPages, tokenColorMap } = useMemo(
    () => buildSpeakerSafePages(captions, emphasisPhrases, emphasisPhraseColor),
    [captions, emphasisPhrases, emphasisPhraseColor],
  );

  const activeEntry = useMemo(() => {
    for (let i = 0; i < taggedPages.length; i++) {
      const entry = taggedPages[i];
      const nextEntry = taggedPages[i + 1];
      const lastToken = entry.page.tokens[entry.page.tokens.length - 1];
      const lastTokenEndMs = lastToken ? lastToken.toMs + 320 : entry.page.startMs + entry.page.durationMs + 200;
      const speakerWillChange = Boolean(nextEntry && nextEntry.speaker !== entry.speaker);
      const pageEndMs = nextEntry
        ? Math.min(
            entry.page.startMs + entry.page.durationMs + (speakerWillChange ? 120 : 200),
            nextEntry.page.startMs - (speakerWillChange ? 140 : 15),
            lastTokenEndMs,
          )
        : Math.min(entry.page.startMs + entry.page.durationMs + 380, lastTokenEndMs + 60);
      if (currentMs >= entry.page.startMs && currentMs <= pageEndMs) {
        return {
          page: entry.page,
          speaker: entry.speaker,
          pageStartFrame: Math.floor((entry.page.startMs / 1000) * fps),
        };
      }
    }
    return null;
  }, [currentMs, fps, taggedPages]);

  const localFrame = activeEntry ? Math.max(0, frame - activeEntry.pageStartFrame) : 0;
  const popScale = interpolate(localFrame, [0, 5], [0.9, 1], {
    easing: Easing.spring({ damping: 16, stiffness: 280, mass: 0.55 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const popOpacity = interpolate(localFrame, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (!activeEntry) {
    return null;
  }

  const rawSpeaker = showSpeakerLabel ? activeEntry.speaker : undefined;
  const speakerName =
    rawSpeaker && !hiddenSpeakers.includes(rawSpeaker) ? rawSpeaker : undefined;
  const accentColor = speakerName ? (speakerColors?.[speakerName] ?? "#fbbf24") : undefined;

  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 110,
        bottom: 365,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 45,
        ...(isLandscape
          ? {
              left: 200,
              right: 200,
              top: "auto",
              bottom: 50,
            }
          : style),
      }}
    >
      <div
        style={{
          transform: `scale(${popScale})`,
          opacity: popOpacity,
          textAlign: "center",
          lineHeight: 1.2,
          maxWidth: isLandscape ? 1360 : 860,
          padding: "4px 12px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: isLandscape ? 8 : 13,
        }}
      >
        {speakerName && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              backgroundColor: "rgba(15, 23, 42, 0.86)",
              border: `2px solid ${accentColor}`,
              borderRadius: 999,
              padding: isLandscape ? "3px 14px" : "4px 16px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.45)",
            }}
          >
            <span
              style={{
                fontFamily: bodyFont,
                fontSize: isLandscape ? 19 : 22,
                fontWeight: 800,
                color: "#f8fafc",
                letterSpacing: "0.03em",
              }}
            >
              {speakerName}
            </span>
          </div>
        )}

        <div>
          <span
            style={{
              fontFamily: displayFont,
              fontSize: isLandscape ? 46 : 54,
              fontWeight: 700,
              letterSpacing: "0.01em",
              WebkitTextStroke: isLandscape ? "8px #0f172a" : "10px #0f172a",
              paintOrder: "stroke fill",
              textShadow: "0 4px 12px rgba(0, 0, 0, 0.96), 0 8px 24px rgba(0, 0, 0, 0.88)",
            }}
          >
            {activeEntry.page.tokens.map((token, idx) => {
              const cleanWord = normalizeCaptionWord(token.text);
              const emphasisHex =
                emphasisWords?.[cleanWord] ??
                tokenColorMap.get(`${token.fromMs}-${token.toMs}-${cleanWord}`);
              const isSpoken = currentMs >= token.fromMs && currentMs <= token.toMs + 70;
              const activeColor = spokenColor ?? highlightColor;
              const wordColor = emphasisHex
                ? emphasisHex
                : isSpoken
                  ? activeColor
                  : "#ffffff";
              return (
                <span
                  key={`${token.fromMs}-${idx}`}
                  style={{
                    color: wordColor,
                    textShadow: emphasisHex
                      ? "0 0 18px rgba(251, 191, 36, 0.55), 0 6px 16px rgba(0, 0, 0, 0.85)"
                      : undefined,
                  }}
                >
                  {token.text}
                </span>
              );
            })}
          </span>
        </div>
      </div>
    </div>
  );
};

export const FloatingCaptions = Interactive.create({
  Component: FloatingCaptionsInner,
  layout: "none",
  schema: {
    highlightColor: {
      type: "color",
      default: "#fbbf24",
      description: "Active spoken word color",
    },
  },
});
