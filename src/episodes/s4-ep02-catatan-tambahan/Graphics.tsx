import { displayFont, bodyFont, monoFont } from "../../shared/lib/fonts";
import { S3HookHeadline } from "../../shared/components/Season3Overlays";
import { interview, logIn, logOut, reply, send } from "../../data/s4_ep2";
import { progress as p } from "../../shared/three/universe/blocking";

const paper = {
  position: "absolute" as const,
  left: 70,
  right: 146,
  borderRadius: 32,
  boxShadow: "0 16px 42px #0b142c66",
  fontFamily: bodyFont,
  fontWeight: 800,
  color: "#142136",
  background: "#fff9e9",
};
const rows = [
  "14 Okt • 21:40 — Rekap Divisi B",
  "21 Okt • 22:15 — Revisi Slide Tender",
  "03 Nov • 20:50 — Laporan Bulanan",
];
export function LogTambahanOverlay() {
  return (
    <div
      style={{
        ...paper,
        top: 502,
        overflow: "hidden",
        transform: "rotate(-1deg)",
      }}
    >
      <div
        style={{
          background: "#135c60",
          color: "#fff6d5",
          fontFamily: displayFont,
          fontSize: 47,
          padding: "37px 38px",
        }}
      >
        LOG KERJAAN TAMBAHAN — LOLE
      </div>
      {rows.map((row) => (
        <div
          key={row}
          style={{
            fontSize: 42,
            borderBottom: "3px solid #dfddc9",
            padding: "38px 30px",
            letterSpacing: -1.2,
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{ fontFamily: monoFont, fontSize: 38, color: "#a33f2b" }}
          >
            {row.slice(0, 14)}
          </span>
          {row.slice(14)}
        </div>
      ))}
    </div>
  );
}
export function Morning({ f }: { f: number }) {
  if (f < 75)
    return (
      <>
        <div
          style={{
            position: "absolute",
            inset: "0 0 auto",
            height: 523,
            background: "linear-gradient(#081326cf,transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 139,
            left: 97,
            padding: "11px 26px",
            fontFamily: bodyFont,
            fontWeight: 800,
            fontSize: 31,
            letterSpacing: 2,
            color: "#ffeaa9",
            background: "#19243a",
            borderRadius: 16,
          }}
        >
          SEHARI SEBELUM KESAKSIAN
        </div>
        <div
          style={{
            position: "absolute",
            top: 222,
            width: 790,
            transformOrigin: "top left",
            transform: "scale(1.31)",
          }}
        >
          <S3HookHeadline
            text={"BOS NYURUH LOLE\nBOHONG SAAT AUDIT"}
            exitFrame={75}
            top={0}
            centered
          />
        </div>
      </>
    );
  if (f >= logIn && f < logOut) return <LogTambahanOverlay />;
  if (f >= interview && f < 619)
    return (
      <div
        style={{
          ...paper,
          top: 1095,
          padding: "37px 44px",
          borderLeft: "17px solid #147766",
          opacity: 1 - p(f, 613, 619),
          transform:
            "translateY(" + (-36 + 36 * p(f, interview, interview + 6)) + "px)",
        }}
      >
        <div style={{ color: "#197260", fontSize: 34, letterSpacing: 2 }}>
          EMAIL MASUK
        </div>
        <div
          style={{ fontFamily: displayFont, fontSize: 62, margin: "10px 0" }}
        >
          Undangan Interview Final
        </div>
        <div style={{ fontSize: 42 }}>Lamaran #2 dari 3</div>
      </div>
    );
  return null;
}
export function Messages({ f }: { f: number }) {
  if (f >= send + 12) return null;
  const sent = f >= send;
  const draft = reply.slice(
    0,
    Math.floor(
      reply.length * Math.max(0, Math.min(1, (f - 109) / (send - 121))),
    ),
  );
  return (
    <div
      style={{
        ...paper,
        top: 124,
        overflow: "hidden",
        fontSize: 44,
        lineHeight: 1.18,
        background: "#dfede9",
      }}
    >
      <div
        style={{
          background: "#0c5c59",
          color: "#fff",
          padding: "20px 33px",
          fontFamily: displayFont,
          fontSize: 47,
        }}
      >
        Pak Hendra
      </div>
      <div
        style={{
          padding: "21px 26px",
          margin: "21px 116px 21px 23px",
          borderRadius: "3px 23px 23px",
          background: "white",
        }}
      >
        Ingat ya, Le. Besok kita satu suara.
      </div>
      {f >= 99 && (
        <div
          style={{
            margin: "0 19px 23px 84px",
            background: sent ? "#a6edbf" : "#fff",
            borderRadius: 24,
            padding: "18px 23px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div style={{ flex: 1 }}>
            {draft}
            {!sent && <span style={{ color: "#0c806b" }}>|</span>}
          </div>
          {sent ? (
            <div style={{ fontSize: 33, color: "#116855" }}>✓✓</div>
          ) : (
            <svg
              width="67"
              height="67"
              viewBox="0 0 64 64"
              style={{
                transform: "scale(" + (1 - 0.17 * p(f, send - 5, send)) + ")",
              }}
            >
              <circle cx="32" cy="32" r="32" fill="#08776a" />
              <path d="M16 15L53 32L16 49L20 35L39 32L20 29Z" fill="white" />
            </svg>
          )}
        </div>
      )}
    </div>
  );
}
