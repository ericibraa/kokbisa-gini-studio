import { AbsoluteFill, useCurrentFrame } from "remotion";
import { displayFont, bodyFont } from "../../shared/lib/fonts";
import {
  letter,
  proof,
  auditProof,
  hold,
  flashback,
  morning,
} from "../../data/s4_ep3";
export function Graphics() {
  const f = useCurrentFrame();
  if (f < 76)
    return (
      <AbsoluteFill
        style={{
          background: "linear-gradient(#060e20dd,transparent 38%)",
          textAlign: "center",
          display: "block",
          paddingTop: 153,
          fontFamily: displayFont,
          fontSize: 77,
          fontWeight: 700,
          color: "white",
          lineHeight: 1.01,
          WebkitTextStroke: "12px #0b1324",
          paintOrder: "stroke fill",
          textShadow: "0 8px 18px #020617",
        }}
      >
        DIPAKSA JADI
        <br />
        <span style={{ color: "#fde047" }}>KAMBING HITAM</span>
        <br />
        OM SENDIRI
      </AbsoluteFill>
    );

  if (f < 162)
    return (
      <div
        style={{
          position: "absolute",
          top: 117,
          left: 78,
          fontFamily: displayFont,
          fontSize: 43,
          fontWeight: 700,
          color: "#aae6ff",
          borderLeft: "9px solid #aae6ff",
          padding: "14px 25px",
          background: "#0b1629ed",
          borderRadius: 12,
        }}
      >
        RUANG AUDIT • PAGI INI
      </div>
    );
  const night = f >= flashback && f < flashback + 78;
  if (night || (f >= morning && f < morning + 70)) {
    const accent = night ? "#ffd483" : "#aae6ff";
    return (
      <div
        style={{
          position: "absolute",
          top: 133,
          left: 78,
          padding: "19px 30px 22px",
          fontFamily: displayFont,
          fontWeight: 700,
          borderLeft: "10px solid " + accent,
          borderRadius: 13,
          background: "#0b1629ed",
          lineHeight: 1.06,
        }}
      >
        <div
          style={{ fontSize: night ? 69 : 50, color: night ? accent : "white" }}
        >
          {night ? "SEMALAM" : "KEMBALI KE RUANG AUDIT"}
        </div>
        <div
          style={{ fontSize: night ? 44 : 60, color: night ? "white" : accent }}
        >
          {night ? "SEBELUM VERIFIKASI" : "PAGI INI"}
        </div>
      </div>
    );
  }
  if (f >= letter && f < letter + hold)
    return (
      <div
        style={{
          position: "absolute",
          top: 408,
          left: 78,
          width: 857,
          background: "#fff6df",
          color: "#18243a",
          fontFamily: bodyFont,
          padding: "58px 60px",
          boxSizing: "border-box",
          borderRadius: 10,
          boxShadow: "0 20px 50px #0007",
          transform: "rotate(-1.7deg)",
        }}
      >
        <div
          style={{
            fontSize: 43,
            fontWeight: 800,
            borderBottom: "6px double #424d62",
            paddingBottom: 25,
            letterSpacing: 2,
          }}
        >
          SURAT KLARIFIKASI
        </div>
        <div
          style={{
            fontWeight: 700,
            fontSize: 57,
            lineHeight: 1.34,
            marginTop: 42,
          }}
        >
          Saya mengakui angka efisiensi{" "}
          <span style={{ color: "#ac3424" }}>+38%</span> murni kelalaian ketik
          pribadi
        </div>
        <div
          style={{
            margin: "109px 0 0 auto",
            width: 305,
            borderTop: "3px solid #656773",
            paddingTop: 12,
            fontSize: 31,
            textAlign: "center",
          }}
        >
          Raka
        </div>
      </div>
    );
  if ([proof, auditProof].some((t) => f >= t && f < t + hold))
    return (
      <div
        style={{
          position: "absolute",
          top: 535,
          left: 88,
          width: 834,
          fontFamily: bodyFont,
          borderRadius: 38,
          boxShadow: "0 22px 70px #02061788",
          overflow: "hidden",
          background: "#e6efe7",
        }}
      >
        <div
          style={{
            color: "white",
            fontWeight: 800,
            fontSize: 50,
            padding: "35px 48px",
            background: "#095f58",
          }}
        >
          Pak Hendra
        </div>
        <div
          style={{
            margin: "42px 66px 48px 36px",
            fontSize: 61,
            lineHeight: 1.29,
            padding: "32px 40px",
            borderRadius: "0 32px 32px",
            color: "#132335",
            background: "#fff",
            fontWeight: 700,
          }}
        >
          Pasang aja <span style={{ color: "#ad3924" }}>38%</span>, besok urusan
          gampang.
        </div>
      </div>
    );
  return null;
}
