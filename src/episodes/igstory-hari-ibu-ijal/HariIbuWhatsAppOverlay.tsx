import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";

const WA_FONT = `${bodyFont}, "Noto Color Emoji", sans-serif`;

export const IBU_MSG_1 = "Jal, udah makan? Di rumah lagi hujan deras.";
export const IBU_MSG_2 =
  "Jangan terlalu capek ya nak. Kalau kerjaan lagi susah, nggak apa-apa pulang sebentar.";

export const DRAFT_HONEST = "Bu, sebenernya Jal kangen banget sama rumah...";
export const REPLY_FINAL = "Udah Bu, aman kok 😊 Nanti libur Ijal pulang ya.";

const DRAFT_CHARS = Array.from(DRAFT_HONEST);
const REPLY_CHARS = Array.from(REPLY_FINAL);

// Exact timeline constants @ 30fps
export const WA_ENTER_FRAME = 195; // 00:06.5
export const WA_MSG1_FRAME = 210; // 00:07.0
export const WA_MSG2_FRAME = 255; // 00:08.5
export const WA_ZOOM_START_FRAME = 360; // 00:12.0
export const WA_TYPE1_START_FRAME = 366; // 00:12.2
export const WA_TYPE1_END_FRAME = 432; // 00:14.4
export const WA_PAUSE_END_FRAME = 465; // 00:15.5
export const WA_DELETE_END_FRAME = 501; // 00:16.7
export const WA_TYPE2_START_FRAME = 501; // 00:16.7
export const WA_TYPE2_FINISH_FRAME = 556; // ~00:18.53 (2-frame visual settle before send)
export const WA_SEND_FRAME = 558; // 00:18.6
export const WA_EXIT_START_FRAME = 615; // 00:20.5
export const WA_EXIT_END_FRAME = 630; // 00:21.0 (0.5s smooth crossfade)

export type ComposerState = {
  readonly inputText: string;
  readonly isSent: boolean;
  readonly showCursor: boolean;
  readonly sendButtonScale: number;
  readonly hasContent: boolean;
};

export const getComposerState = (frame: number): ComposerState => {
  if (frame < WA_TYPE1_START_FRAME) {
    return {
      inputText: "",
      isSent: false,
      showCursor: frame >= WA_ZOOM_START_FRAME && frame % 16 < 9,
      sendButtonScale: 1,
      hasContent: false,
    };
  }

  // 00:12.2 - 00:14.4: Slowly type honest message
  if (frame < WA_TYPE1_END_FRAME) {
    const progress = (frame - WA_TYPE1_START_FRAME) / (WA_TYPE1_END_FRAME - WA_TYPE1_START_FRAME);
    const count = Math.min(
      DRAFT_CHARS.length,
      Math.max(1, Math.floor(progress * DRAFT_CHARS.length) + 1),
    );
    return {
      inputText: DRAFT_CHARS.slice(0, count).join(""),
      isSent: false,
      showCursor: true,
      sendButtonScale: 1,
      hasContent: true,
    };
  }

  // 00:14.4 - 00:15.5: Hesitation pause, cursor blinks calmly
  if (frame < WA_PAUSE_END_FRAME) {
    return {
      inputText: DRAFT_HONEST,
      isSent: false,
      showCursor: (frame - WA_TYPE1_END_FRAME) % 16 < 9,
      sendButtonScale: 1,
      hasContent: true,
    };
  }

  // 00:15.5 - 00:16.7: Fast backspace character-by-character until strictly empty
  if (frame < WA_DELETE_END_FRAME) {
    const progress = (frame - WA_PAUSE_END_FRAME) / (WA_DELETE_END_FRAME - WA_PAUSE_END_FRAME);
    const eased = Math.pow(Math.max(0, Math.min(1, progress)), 0.85);
    const remaining = Math.max(0, Math.round(DRAFT_CHARS.length * (1 - eased)));
    return {
      inputText: DRAFT_CHARS.slice(0, remaining).join(""),
      isSent: false,
      showCursor: true,
      sendButtonScale: 1,
      hasContent: remaining > 0,
    };
  }

  // 00:16.7 - 00:18.6: Re-type calm reassuring reply (Unicode-safe Array.from slicing)
  if (frame < WA_SEND_FRAME) {
    const progress = Math.min(
      1,
      (frame - WA_TYPE2_START_FRAME) / (WA_TYPE2_FINISH_FRAME - WA_TYPE2_START_FRAME),
    );
    const count = Math.min(REPLY_CHARS.length, Math.floor(progress * REPLY_CHARS.length));
    const pressScale =
      frame >= WA_SEND_FRAME - 2
        ? interpolate(frame, [WA_SEND_FRAME - 2, WA_SEND_FRAME], [1, 0.86], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 1;
    return {
      inputText: REPLY_CHARS.slice(0, count).join(""),
      isSent: false,
      showCursor: true,
      sendButtonScale: pressScale,
      hasContent: count > 0,
    };
  }

  // >= 00:18.6: Immediately clear composer & display strictly ONE sent green bubble
  const releaseScale =
    frame <= WA_SEND_FRAME + 5
      ? interpolate(frame, [WA_SEND_FRAME, WA_SEND_FRAME + 5], [0.86, 1], {
          easing: Easing.out(Easing.back(1.4)),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  return {
    inputText: "",
    isSent: true,
    showCursor: false,
    sendButtonScale: releaseScale,
    hasContent: false,
  };
};

const HeartIcon: React.FC<{ readonly size?: number; readonly color?: string }> = ({
  size = 26,
  color = "#f43f5e",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    style={{ display: "inline-block", verticalAlign: "-3px", flexShrink: 0 }}
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const IncomingBubble: React.FC<{
  readonly text: string;
  readonly timeStr: string;
  readonly enterFrame: number;
  readonly frame: number;
}> = ({ text, timeStr, enterFrame, frame }) => {
  if (frame < enterFrame) return null;
  const local = frame - enterFrame;
  const alpha = interpolate(local, [0, 12], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rise = interpolate(local, [0, 14], [18, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        alignSelf: "flex-start",
        maxWidth: "90%",
        backgroundColor: "#202c33",
        borderRadius: "10px 24px 24px 24px",
        padding: "20px 26px 14px",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.28)",
        border: "1px solid rgba(255, 255, 255, 0.05)",
        opacity: alpha,
        transform: `translateY(${rise}px)`,
      }}
    >
      <div
        style={{
          fontFamily: WA_FONT,
          fontSize: 33,
          fontWeight: 500,
          lineHeight: 1.4,
          color: "#f1f5f9",
          letterSpacing: "0.005em",
        }}
      >
        {text}
      </div>
      <div
        style={{
          fontFamily: monoFont,
          fontSize: 16,
          color: "rgba(203, 213, 225, 0.65)",
          textAlign: "right",
          marginTop: 8,
        }}
      >
        {timeStr}
      </div>
    </div>
  );
};

export const HariIbuWhatsAppOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < WA_ENTER_FRAME - 4 || frame > WA_EXIT_END_FRAME + 2) {
    return null;
  }

  const fadeIn = interpolate(frame, [WA_ENTER_FRAME, WA_ENTER_FRAME + 16], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [WA_EXIT_START_FRAME, WA_EXIT_END_FRAME], [1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = fadeIn * fadeOut;

  // Gentle focus zoom & upward shift entering Scene 03 so composer bar takes quiet center stage
  const scene3Mix = interpolate(frame, [WA_ZOOM_START_FRAME, WA_ZOOM_START_FRAME + 24], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const entryY = interpolate(fadeIn, [0, 1], [28, 0]);
  const cardY = entryY - scene3Mix * 34;
  const cardScale = interpolate(fadeIn, [0, 1], [0.97, 1]) * (1 + scene3Mix * 0.032);

  // Composer fades softly into view starting at Scene 03 (keeping Scene 02 spacious for reading Ibu's bubbles)
  const composerAlpha = interpolate(frame, [WA_ZOOM_START_FRAME - 4, WA_ZOOM_START_FRAME + 12], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const composer = getComposerState(frame);

  // Outgoing bubble entrance animation once sent at 00:18.6 (frame 558)
  const sentLocal = Math.max(0, frame - WA_SEND_FRAME);
  const sentAlpha = composer.isSent
    ? interpolate(sentLocal, [0, 8], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const sentRise = composer.isSent
    ? interpolate(sentLocal, [0, 10], [16, 0], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        top: 316,
        left: 58,
        right: 58,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `translateY(${cardY}px) scale(${cardScale})`,
        transformOrigin: "top center",
        zIndex: 44,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 964,
          backgroundColor: "rgba(11, 20, 26, 0.93)",
          border: "1.5px solid rgba(148, 163, 184, 0.2)",
          borderRadius: 34,
          overflow: "hidden",
          boxShadow: "0 28px 70px rgba(0, 0, 0, 0.58), 0 4px 18px rgba(0, 0, 0, 0.35)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            backgroundColor: "#1f2c34",
            padding: "20px 28px",
            borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 999,
              background: "linear-gradient(145deg, #9f4556 0%, #6d2839 100%)",
              border: "2px solid rgba(254, 226, 226, 0.32)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: displayFont,
              fontSize: 28,
              fontWeight: 700,
              color: "#fff1f2",
              flexShrink: 0,
            }}
          >
            I
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: WA_FONT,
                fontSize: 32,
                fontWeight: 700,
                color: "#f8fafc",
                lineHeight: 1.15,
              }}
            >
              <span>Ibu</span>
              <HeartIcon size={25} color="#f43f5e" />
            </div>
            <div
              style={{
                fontFamily: bodyFont,
                fontSize: 18,
                fontWeight: 500,
                color: "rgba(134, 239, 172, 0.8)",
                letterSpacing: "0.01em",
              }}
            >
              online
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div
          style={{
            padding: "26px 26px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            minHeight: 492,
            background:
              "radial-gradient(circle at 80% 10%, rgba(251, 191, 36, 0.03), transparent 55%), rgba(11, 20, 26, 0.94)",
          }}
        >
          <IncomingBubble
            text={IBU_MSG_1}
            timeStr="20:41"
            enterFrame={WA_MSG1_FRAME}
            frame={frame}
          />
          <IncomingBubble
            text={IBU_MSG_2}
            timeStr="20:41"
            enterFrame={WA_MSG2_FRAME}
            frame={frame}
          />

          {/* Strictly ONE Outgoing Sent Reply Bubble (only rendered at/after frame 558) */}
          {composer.isSent && (
            <div
              style={{
                alignSelf: "flex-end",
                maxWidth: "90%",
                backgroundColor: "#005c4b",
                borderRadius: "24px 10px 24px 24px",
                padding: "20px 26px 14px",
                boxShadow: "0 8px 22px rgba(0, 0, 0, 0.3)",
                border: "1px solid rgba(167, 243, 208, 0.14)",
                opacity: sentAlpha,
                transform: `translateY(${sentRise}px)`,
                marginTop: 6,
              }}
            >
              <div
                style={{
                  fontFamily: WA_FONT,
                  fontSize: 33,
                  fontWeight: 500,
                  lineHeight: 1.4,
                  color: "#f8fafc",
                }}
              >
                {REPLY_FINAL}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: 8,
                  marginTop: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: monoFont,
                    fontSize: 16,
                    color: "rgba(226, 232, 240, 0.78)",
                  }}
                >
                  20:42
                </span>
                {/* Crisp Double Checkmarks (✓✓) */}
                <svg width="26" height="17" viewBox="0 0 26 17" fill="none">
                  <path
                    d="M1.8 9L5.8 13L13.6 3.6"
                    stroke="#7dd3fc"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.8 11.2L11.6 13L19.6 3.6"
                    stroke="#7dd3fc"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Input Composer Bar (kept visible & cleanly empty after send so zero draft lingers) */}
        <div
          style={{
            padding: "16px 22px 20px",
            backgroundColor: "#111b21",
            borderTop: "1px solid rgba(148, 163, 184, 0.12)",
            display: "flex",
            alignItems: "center",
            gap: 14,
            opacity: composerAlpha,
          }}
        >
          <div
            style={{
              flex: 1,
              minHeight: 74,
              backgroundColor: "#2a3942",
              borderRadius: 30,
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              border: composer.hasContent
                ? "1.5px solid rgba(148, 163, 184, 0.28)"
                : "1.5px solid rgba(148, 163, 184, 0.08)",
            }}
          >
            <div
              style={{
                fontFamily: WA_FONT,
                fontSize: 28,
                fontWeight: 500,
                lineHeight: 1.32,
                color: composer.inputText.length > 0 ? "#f1f5f9" : "rgba(148, 163, 184, 0.58)",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                width: "100%",
              }}
            >
              {composer.inputText.length > 0 ? (
                <>
                  {composer.inputText}
                  {composer.showCursor && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 3,
                        height: 30,
                        backgroundColor: "#38bdf8",
                        marginLeft: 2,
                        verticalAlign: "-5px",
                        borderRadius: 2,
                      }}
                    />
                  )}
                </>
              ) : (
                <>
                  {composer.showCursor && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 3,
                        height: 30,
                        backgroundColor: "#38bdf8",
                        marginRight: 4,
                        verticalAlign: "-5px",
                        borderRadius: 2,
                      }}
                    />
                  )}
                  <span>Ketik pesan</span>
                </>
              )}
            </div>
          </div>

          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 999,
              backgroundColor: composer.hasContent ? "#00a884" : "#224a45",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${composer.sendButtonScale})`,
              boxShadow: composer.hasContent ? "0 6px 18px rgba(0, 168, 132, 0.32)" : "none",
              flexShrink: 0,
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13" stroke="#0b141a" strokeWidth="2.3" strokeLinecap="round" />
              <path
                d="M22 2L15 22L11 13L2 9L22 2Z"
                stroke="#0b141a"
                strokeWidth="2.1"
                strokeLinejoin="round"
                fill="#0b141a"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
