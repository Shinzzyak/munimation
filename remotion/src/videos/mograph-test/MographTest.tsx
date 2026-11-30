import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { EZ, evalCamChain, Row, Tile, Trans, LiveWaveform, useF } from "./kit";
import { RMS } from "./wave";

const FONT = '"Inter", "DejaVu Sans", sans-serif';
const ACCENT = "#ff5a3c";
const NAVY = "#0e1420";
const PAPER = "#f4f1ea";
const INK = "#111114";

/** Scene A (0–120): hook — kinetic typography + slow push-in. */
const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const cam = evalCamChain(f, [{ s: 0, e: 120, ds: 0.1, ez: EZ.amSmooth }]);
  const glowX = 540 + Math.sin(f * 0.02) * 140;
  const glowY = 420 + Math.cos(f * 0.015) * 90;
  const labelOp = interpolate(f, [100, 112], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <Trans f={f} dur={120} overlap={8}>
      <AbsoluteFill style={{ backgroundColor: NAVY }}>
        <div
          style={{
            position: "absolute",
            left: glowX - 450,
            top: glowY - 450,
            width: 900,
            height: 900,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,90,60,0.28), transparent 62%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translate(540px, 960px) scale(${cam.s.toFixed(4)}) translate(-540px, -960px)`,
          }}
        >
          <Row
            words={["GERAK"]}
            f={f}
            startFrame={8}
            y={600}
            fontSize={160}
            color="#ffffff"
            fontFamily={FONT}
          />
          <Row
            words={["TIDAK", "PERNAH"]}
            f={f}
            startFrame={34}
            y={790}
            fontSize={110}
            color="#ffffff"
            fontFamily={FONT}
          />
          <Row
            words={["BERHENTI"]}
            f={f}
            startFrame={60}
            y={950}
            fontSize={160}
            color={ACCENT}
            fontFamily={FONT}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 130,
            textAlign: "center",
            fontFamily: FONT,
            fontSize: 32,
            letterSpacing: 6,
            color: "rgba(255,255,255,0.6)",
            opacity: labelOp,
          }}
        >
          KINETIC MOGRAPH — TES 12 DETIK
        </div>
      </AbsoluteFill>
    </Trans>
  );
};

/** Scene B (112–240): camera relay — 3 gerakan estafet tumpang tindih. */
const SceneB: React.FC = () => {
  const f = useF(112);
  const cam = evalCamChain(f, [
    { s: 0, e: 60, dx: -600, ds: 0.04, ez: EZ.amTail },
    { s: 40, e: 100, dx: -600, dy: -60, ez: EZ.amMid },
    { s: 86, e: 128, dx: -300, dy: 60, ds: -0.02, ez: EZ.amSym },
  ]);
  const tiles = [
    { left: 150, big: "65%", small: "overlap mulai" },
    { left: 1050, big: "84%", small: "overlap akhir" },
    { left: 1950, big: "V ≠ 0", small: "kecepatan ≠ 0" },
  ];
  return (
    <Trans f={f} dur={128} overlap={8}>
      <AbsoluteFill style={{ backgroundColor: PAPER }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translate(540px, 960px) scale(${cam.s.toFixed(4)}) translate(-540px, -960px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 2700,
              height: 1920,
              transform: `translate(${cam.x.toFixed(1)}px, ${cam.y.toFixed(1)}px)`,
            }}
          >
            {tiles.map((t) => (
              <div key={t.big} style={{ position: "absolute", left: t.left, top: 660 }}>
                <Tile width={560} height={560} bg="#ffffff">
                  <div style={{ textAlign: "center", fontFamily: FONT }}>
                    <div style={{ fontSize: 130, fontWeight: 800, color: INK }}>{t.big}</div>
                    <div style={{ fontSize: 38, color: "#666666", marginTop: 12 }}>{t.small}</div>
                  </div>
                </Tile>
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 380,
            textAlign: "center",
            fontFamily: FONT,
          }}
        >
          <div style={{ fontSize: 58, fontWeight: 800, letterSpacing: 4, color: INK }}>
            KAMERA ESTAFET
          </div>
          <div style={{ fontSize: 38, letterSpacing: 3, color: "#777777", marginTop: 10 }}>
            3 gerak, 0 jeda mati
          </div>
        </div>
      </AbsoluteFill>
    </Trans>
  );
};

/** Scene C (232–360): kontras gelap + waveform + whip settle. */
const SceneC: React.FC = () => {
  const f = useF(232);
  const cam = evalCamChain(f, [
    { s: 0, e: 16, dx: -160, ez: EZ.whip },
    { s: 12, e: 48, dx: 160, ez: EZ.amSmooth },
  ]);
  return (
    <Trans f={f} dur={128} overlap={8}>
      <AbsoluteFill style={{ backgroundColor: INK }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 6px)",
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translate(${cam.x.toFixed(1)}px, ${cam.y.toFixed(1)}px)`,
          }}
        >
          <Row
            words={["MOTION"]}
            f={f}
            startFrame={10}
            y={700}
            fontSize={150}
            color="#ffffff"
            fontFamily={FONT}
          />
          <Row
            words={["ADALAH", "SISTEM"]}
            f={f}
            startFrame={36}
            y={870}
            fontSize={100}
            color={ACCENT}
            fontFamily={FONT}
          />
        </div>
        <LiveWaveform f={f} rms={RMS} dark />
      </AbsoluteFill>
    </Trans>
  );
};

export const MographTest: React.FC = () => {
  return (
    <AbsoluteFill>
      <SceneA />
      <SceneB />
      <SceneC />
    </AbsoluteFill>
  );
};

export const MOGRAPH_TEST_FRAMES = 360;
