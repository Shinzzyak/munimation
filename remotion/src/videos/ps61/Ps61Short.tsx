import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Scene1, Scene2, Scene3 } from "./scenes1";
import { Scene4, Scene5, Scene6, Scene7 } from "./scenes2";
import { WaveBar } from "./kit-ps61";
import { RMS } from "./wave";

export const PS61_FRAMES = 1000;

/**
 * Ps61Short — promo orisinal Pro Strategy V6.1 (XAUUSD), 1000 f @30 fps, 720x1280.
 * Scene: S1 0/90, S2 75/165, S3 225/165, S4 375/165, S5 525/165,
 * S6 675/165, S7 825/175. Trans overlap 15 diurus tiap komponen scene.
 * Waveform cyan top-level di atas semua scene (zIndex 50).
 */
export const Ps61Short: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#101418" }}>
      <Scene1 />
      <Scene2 />
      <Scene3 />
      <Scene4 />
      <Scene5 />
      <Scene6 />
      <Scene7 />
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 50,
          pointerEvents: "none",
        }}
      >
        <WaveBar f={frame} rms={RMS} color="#22d3ee" bottom={28} width={600} />
      </div>
    </AbsoluteFill>
  );
};
