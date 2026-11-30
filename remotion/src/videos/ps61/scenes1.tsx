import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {
  CLAMP,
  EZ,
  evalCamChain,
  measureTextWidth,
  Trans,
  useF,
} from "../mograph-test/kit";
import {
  CREAM,
  CYAN,
  DARK,
  DotsMorph,
  FONT,
  INK,
  RED,
  Strike,
  TypePill,
  WordRow,
} from "./kit-ps61";

/**
 * scenes1.tsx — Scene 1–3 Ps61Short.
 * S1 0/90 (DARK, R12), S2 75/165 (CREAM, R2+R1), S3 225/165 (DARK, R3+R5).
 * Trans overlap 15. Push-in pelan di tiap scene (R11) agar latar tidak
 * pernah diam. Palet + font dari ./kit-ps61 (kontrak bersama).
 */

const CAM_CENTER = "translate(360px, 640px) scale(%S%) translate(-360px, -640px)";

const camStyle = (s: number): React.CSSProperties => ({
  position: "absolute",
  inset: 0,
  transform: CAM_CENTER.replace("%S%", s.toFixed(4)),
});

/** Scene 1 (f0–90 global): DotsMorph 4 titik -> "V6.1" + eyebrow. Latar DARK. */
export const Scene1: React.FC = () => {
  const f = useF(0);
  const cam = evalCamChain(f, [{s: 0, e: 90, ds: 0.03, ez: EZ.amSmooth}]);
  const glowX = 360 + Math.sin(f * 0.02) * 60;
  const glowY = 500 + Math.cos(f * 0.015) * 40;
  const eyebrowOp = interpolate(f, [70, 90], [0, 1], {...CLAMP});

  return (
    <Trans f={f} dur={90} overlap={15}>
      <AbsoluteFill style={{backgroundColor: DARK}}>
        <div
          style={{
            position: "absolute",
            left: glowX - 450,
            top: glowY - 450,
            width: 900,
            height: 900,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(34,211,238,0.14), transparent 62%)",
          }}
        />
        <div style={camStyle(cam.s)}>
          <DotsMorph f={f} startFrame={0} />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 700,
              textAlign: "center",
              fontFamily: FONT,
              fontSize: 30,
              letterSpacing: 8,
              color: "rgba(246,242,234,0.65)",
              opacity: eyebrowOp,
            }}
          >
            PRO STRATEGY
          </div>
        </div>
      </AbsoluteFill>
    </Trans>
  );
};

/** Scene 2 (f90–240 global): headline kata-per-kata + coret "sendirian?". Latar CREAM. */
export const Scene2: React.FC = () => {
  const f = useF(75);
  const cam = evalCamChain(f, [{s: 0, e: 165, ds: 0.03, ez: EZ.amSmooth}]);

  // Posisi headline dihitung dari lebar terukur (fontSpec sama dengan spek):
  // total = w1 + w2 + w3 + 2*gap (gap WordRow 20px), baris terpusat di 720.
  // FIX 2026-11-30 (koordinator): fontSize 64 -> 48. Di 64px total terukur
  // 906,8px > kanvas 720px — kata terpotong di tepi (stills f180). Di 48px
  // total ~680px, muat satu baris dengan margin ~20px tiap sisi.
  const fontSpec = `800 48px ${FONT}`;
  const w1 = measureTextWidth("Satu", fontSpec);
  const w2 = measureTextWidth("indikator", fontSpec);
  const w3 = measureTextWidth("sendirian?", fontSpec);
  const gap = 20;
  const totalW = w1 + w2 + w3 + gap * 2;
  const x1 = (720 - totalW) / 2;
  const x2 = x1 + w1 + gap;
  const x3 = x2 + w2 + gap;

  // Tiap kata di WordRow sendiri; canvasWidth dipilih agar kata mendarat
  // tepat di x target (WordRow memusatkan kata di canvasWidth/2).
  const closingOp = interpolate(f, [90, 105], [0, 1], {...CLAMP});

  return (
    <Trans f={f} dur={165} overlap={15}>
      <AbsoluteFill style={{backgroundColor: CREAM}}>
        <div style={camStyle(cam.s)}>
          <WordRow
            words={["Satu"]}
            f={f}
            startFrame={0}
            stagger={12}
            dur={9}
            y={560}
            fontSize={48}
            color={INK}
            canvasWidth={2 * x1 + w1}
          />
          <WordRow
            words={["indikator"]}
            f={f}
            startFrame={12}
            stagger={12}
            dur={9}
            y={560}
            fontSize={48}
            color={INK}
            canvasWidth={2 * x2 + w2}
          />
          <WordRow
            words={["sendirian?"]}
            f={f}
            startFrame={24}
            stagger={12}
            dur={9}
            y={560}
            fontSize={48}
            color={INK}
            canvasWidth={2 * x3 + w3}
          />
          <Strike
            f={f}
            startFrame={48}
            x={x3}
            y={560 + 48 * 0.55}
            width={w3}
            color={RED}
            thickness={8}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 700,
              textAlign: "center",
              fontFamily: FONT,
              fontSize: 40,
              fontWeight: 700,
              color: CYAN,
              opacity: closingOp,
            }}
          >
            Butuh konfluensi.
          </div>
        </div>
      </AbsoluteFill>
    </Trans>
  );
};

/** Scene 3 (f240–390 global): TypePill + 5 chip pop stagger. Latar DARK. */
export const Scene3: React.FC = () => {
  const f = useF(225);
  const cam = evalCamChain(f, [{s: 0, e: 165, ds: 0.02, ez: EZ.amSmooth}]);

  const row1 = ["SMC", "Fibo OTE", "Storyline H4"];
  const row2 = ["Asia Sweep", "Volume POC"];
  const chipGap = 20;
  const chipW = (label: string, fs: number) =>
    measureTextWidth(label, `700 ${fs}px ${FONT}`) + 56; // padding 28px kiri+kanan
  const rowW = (labels: string[], fs: number) =>
    labels.reduce((a, l) => a + chipW(l, fs), 0) + chipGap * (labels.length - 1);
  // Total baris harus < 680px; kalau melebihi, turunkan fontSize ke 26.
  const chipFs = rowW(row1, 28) > 680 || rowW(row2, 28) > 680 ? 26 : 28;

  const renderRow = (labels: string[], y: number, startIdx: number) => {
    const total = rowW(labels, chipFs);
    let cursorX = (720 - total) / 2;
    return labels.map((label, j) => {
      const globalIdx = startIdx + j;
      const start = 65 + globalIdx * 10;
      const p = interpolate(f, [start, start + 5], [0, 1], {
        easing: EZ.amOut,
        ...CLAMP,
      });
      const x = cursorX;
      cursorX += chipW(label, chipFs) + chipGap;
      if (p <= 0.001) return null;
      return (
        <div
          key={label}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: chipW(label, chipFs),
            height: 64,
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#1c232b",
            border: "2px solid rgba(34,211,238,0.5)",
            borderRadius: 999,
            fontFamily: FONT,
            fontSize: chipFs,
            fontWeight: 700,
            color: CYAN,
            whiteSpace: "nowrap",
            opacity: p,
            transform: `scale(${(0.7 + 0.3 * p).toFixed(4)})`,
            transformOrigin: "center",
          }}
        >
          {label}
        </div>
      );
    });
  };

  return (
    <Trans f={f} dur={165} overlap={15}>
      <AbsoluteFill style={{backgroundColor: DARK}}>
        <div style={camStyle(cam.s)}>
          <TypePill
            f={f}
            startFrame={8}
            text="SMC + OTE + Asia + POC"
            x={50}
            y={520}
            width={620}
            fontSize={34}
          />
          {renderRow(row1, 680, 0)}
          {renderRow(row2, 790, 3)}
        </div>
      </AbsoluteFill>
    </Trans>
  );
};
