import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {
  CLAMP,
  EZ,
  evalCamChain,
  measureTextWidth,
  Tile,
  Trans,
  useF,
} from "../mograph-test/kit";
import {Candle, CREAM, CYAN, DARK, FONT, INK, LIGHT} from "./kit-ps61";

/**
 * scenes2.tsx — Scene 4–7 Ps61Short.
 * S4 375/165, S5 525/165, S6 675/165, S7 825/175. Trans overlap 15.
 * Push-in pelan di tiap scene (R11) agar latar tidak pernah diam.
 */

const CAM_CENTER = "translate(360px, 640px) scale(%S%) translate(-360px, -640px)";

const camStyle = (s: number): React.CSSProperties => ({
  position: "absolute",
  inset: 0,
  transform: CAM_CENTER.replace("%S%", s.toFixed(4)),
});

/** Scene 4 (f390–540 global): 9 candle + checklist 5 hard-gate. Latar CREAM. */
export const Scene4: React.FC = () => {
  const f = useF(375);
  const cam = evalCamChain(f, [{s: 0, e: 165, ds: 0.02, ez: EZ.amSmooth}]);
  const titleOp = interpolate(f, [0, 10], [0, 1], {...CLAMP});

  const heights = [120, 180, 90, 210, 140, 240, 110, 190, 160];
  const ups = [true, true, false, true, false, true, true, false, true];
  const x0 = (720 - (9 * 44 + 8 * 14)) / 2; // (720-508)/2 = 106
  const gates = [
    "EMA 50 searah",
    "ADX ≥ 18",
    "Body ≥ 35%",
    "RSI 28–72",
    "Tidak overextended",
  ];

  return (
    <Trans f={f} dur={165} overlap={15}>
      <AbsoluteFill style={{backgroundColor: CREAM}}>
        <div style={camStyle(cam.s)}>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 210,
              textAlign: "center",
              fontFamily: FONT,
              fontSize: 26,
              letterSpacing: 6,
              color: "rgba(16,20,24,0.55)",
              opacity: titleOp,
            }}
          >
            5 HARD-GATE SEBELUM SINYAL
          </div>
          {heights.map((h, i) => (
            <Candle
              key={i}
              f={f}
              startFrame={10 + i * 5}
              x={x0 + i * 58}
              baselineY={620}
              height={h}
              up={ups[i]}
              width={44}
            />
          ))}
          {gates.map((g, i) => {
            const start = 60 + i * 12;
            const p = interpolate(f, [start, start + 7], [0, 1], {
              easing: EZ.amOut,
              ...CLAMP,
            });
            const bp = interpolate(f, [start + 2, start + 7], [0, 1], {
              easing: EZ.amOut,
              ...CLAMP,
            });
            return (
              <div
                key={g}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 700 + i * 72,
                  width: 720,
                  height: 64,
                  opacity: p,
                  transform: `translateX(${((1 - p) * -20).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 70,
                    top: 16,
                    fontFamily: FONT,
                    fontSize: 30,
                    fontWeight: 700,
                    color: INK,
                  }}
                >
                  {g}
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: 560,
                    top: 12,
                    padding: "8px 18px",
                    borderRadius: 999,
                    backgroundColor: CYAN,
                    fontFamily: FONT,
                    fontSize: 22,
                    fontWeight: 700,
                    color: DARK,
                    opacity: bp,
                    transform: `scale(${(0.7 + 0.3 * bp).toFixed(3)})`,
                  }}
                >
                  LOLOS
                </div>
                {i < gates.length - 1 && (
                  <div
                    style={{
                      position: "absolute",
                      left: 70,
                      right: 70,
                      bottom: 0,
                      height: 1,
                      backgroundColor: "rgba(16,20,24,0.12)",
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Trans>
  );
};

/** Scene 5 (f540–690 global): "A+" slam raksasa + sub skor/risiko. Latar DARK. */
export const Scene5: React.FC = () => {
  const f = useF(525);
  const cam = evalCamChain(f, [{s: 0, e: 165, ds: 0.03, ez: EZ.amSmooth}]);
  const slamP = interpolate(f, [5, 20], [0, 1], {easing: EZ.amOut, ...CLAMP});
  const scale = 2.5 - 1.5 * slamP;
  const subOp = interpolate(f, [30, 45], [0, 1], {...CLAMP});
  const glowX = 360 + Math.sin(f * 0.02) * 140;
  const glowY = 640 + Math.cos(f * 0.015) * 90;
  const bigStyle: React.CSSProperties = {
    position: "absolute",
    left: 0,
    right: 0,
    top: 480,
    textAlign: "center",
    fontFamily: FONT,
    fontSize: 320,
    fontWeight: 800,
    lineHeight: 1,
    transform: `scale(${scale.toFixed(3)})`,
  };

  return (
    <Trans f={f} dur={165} overlap={15}>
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
              "radial-gradient(circle, rgba(34,211,238,0.20), transparent 62%)",
          }}
        />
        <div style={camStyle(cam.s)}>
          {f >= 5 && f < 7 && (
            <div style={{...bigStyle, color: "#8a939c", opacity: 0.3}}>A+</div>
          )}
          {f >= 6 && (
            <div style={{...bigStyle, color: CYAN, opacity: slamP}}>A+</div>
          )}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 880,
              textAlign: "center",
              fontFamily: FONT,
              fontSize: 34,
              fontWeight: 600,
              color: LIGHT,
              opacity: subOp,
            }}
          >
            Skor 4/5 – 5/5 · Risiko 1,35x
          </div>
        </div>
      </AbsoluteFill>
    </Trans>
  );
};

/** Scene 6 (f690–840 global): carousel 3 kartu gaya trading. Latar CREAM. */
export const Scene6: React.FC = () => {
  const f = useF(675);
  const cam = evalCamChain(f, [{s: 0, e: 165, ds: 0.02, ez: EZ.amSmooth}]);
  const titleOp = interpolate(f, [0, 10], [0, 1], {...CLAMP});
  // Strip kiri konstan 8,67 px/f mulai f10; 1120 px (2 pitch) tercapai f≈139.
  const shift = Math.min(1120, Math.max(0, (f - 10) * 8.67));
  const cards = [
    {title: "SCALPING", tf: "M5", risk: "Risiko 0,5–1%"},
    {title: "INTRADAY", tf: "M15", risk: "Risiko 1%"},
    {title: "SWING", tf: "H4", risk: "Risiko 1–1,5%"},
  ];

  return (
    <Trans f={f} dur={165} overlap={15}>
      <AbsoluteFill style={{backgroundColor: CREAM}}>
        <div style={camStyle(cam.s)}>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 180,
              textAlign: "center",
              fontFamily: FONT,
              fontSize: 26,
              letterSpacing: 6,
              color: "rgba(16,20,24,0.55)",
              opacity: titleOp,
            }}
          >
            PILIH GAYAMU
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 320,
              width: 720,
              height: 620,
              transform: `translateX(${(-shift).toFixed(1)}px)`,
            }}
          >
            {cards.map((c, i) => {
              const cardX = i * 560 + (720 - 520) / 2;
              const d = cardX - shift + 260 - 360;
              const rot = Math.max(-3, Math.min(3, (d / 360) * 3));
              const isCenter = Math.abs(d) < 280;
              return (
                <div
                  key={c.title}
                  style={{
                    position: "absolute",
                    left: cardX,
                    top: 0,
                    width: 520,
                    height: 620,
                    opacity: isCenter ? 1 : 0.85,
                    transform: `rotate(${rot.toFixed(2)}deg) scale(${
                      isCenter ? 1.02 : 1
                    })`,
                  }}
                >
                  <Tile
                    width={520}
                    height={620}
                    bg="#ffffff"
                    style={
                      isCenter
                        ? {
                            boxShadow:
                              "0 8px 20px rgba(0,0,0,0.10), 0 28px 60px rgba(0,0,0,0.20), 0 48px 96px rgba(0,0,0,0.14)",
                          }
                        : undefined
                    }
                  >
                    <></>
                  </Tile>
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: 120,
                      textAlign: "center",
                      fontFamily: FONT,
                      fontSize: 40,
                      fontWeight: 700,
                      color: INK,
                    }}
                  >
                    {c.title}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: 220,
                      textAlign: "center",
                      fontFamily: FONT,
                      fontSize: 72,
                      fontWeight: 700,
                      color: CYAN,
                    }}
                  >
                    {c.tf}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: 340,
                      textAlign: "center",
                      fontFamily: FONT,
                      fontSize: 30,
                      color: INK,
                    }}
                  >
                    {c.risk}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </Trans>
  );
};

/** Scene 7 (f840–1000 global): kartu CTA + disclaimer + marquee. Latar DARK. */
export const Scene7: React.FC = () => {
  const f = useF(825);
  const cam = evalCamChain(f, [{s: 0, e: 175, ds: 0.02, ez: EZ.amSmooth}]);
  const pop = interpolate(f, [10, 19], [0, 1], {easing: EZ.amOut, ...CLAMP});
  const discOp = interpolate(f, [40, 55], [0, 1], {...CLAMP});

  const unitText = "PRO STRATEGY V6.1 • ";
  const unitW =
    measureTextWidth(unitText, `400 30px ${FONT}`) + 4 * unitText.length;
  const reps = Math.ceil(1440 / unitW) + 1;
  const marqueeX = -((f * 4) % unitW);

  const cardLines = [
    {text: "2 menit install.", size: 52, weight: 800, color: LIGHT, top: 170},
    {text: "TradingView & Vela", size: 34, weight: 400, color: CYAN, top: 260},
    {text: "Coba dulu di Demo.", size: 34, weight: 400, color: LIGHT, top: 350},
  ];

  return (
    <Trans f={f} dur={175} overlap={15}>
      <AbsoluteFill style={{backgroundColor: DARK}}>
        <div style={camStyle(cam.s)}>
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 340,
              width: 600,
              height: 520,
              opacity: pop,
              transform: `scale(${(0.9 + 0.1 * pop).toFixed(4)})`,
            }}
          >
            <Tile width={600} height={520} bg="#1c232b">
              <></>
            </Tile>
            {cardLines.map((l) => (
              <div
                key={l.text}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: l.top,
                  textAlign: "center",
                  fontFamily: FONT,
                  fontSize: l.size,
                  fontWeight: l.weight,
                  color: l.color,
                }}
              >
                {l.text}
              </div>
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 1020,
              textAlign: "center",
              fontFamily: FONT,
              fontSize: 21,
              color: "rgba(246,242,234,0.55)",
              opacity: discOp,
            }}
          >
            Edukasi &amp; alat bantu analisa — bukan nasihat keuangan.
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 1120,
              whiteSpace: "nowrap",
              fontFamily: FONT,
              fontSize: 30,
              letterSpacing: 4,
              color: "rgba(246,242,234,0.45)",
              transform: `translateX(${marqueeX.toFixed(1)}px)`,
            }}
          >
            {unitText.repeat(reps)}
          </div>
        </div>
      </AbsoluteFill>
    </Trans>
  );
};
