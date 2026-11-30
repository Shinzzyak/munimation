import React from 'react';
import {interpolate} from 'remotion';
import {CLAMP, EZ, measureTextWidth} from '../mograph-test/kit';

export const DARK = '#101418';
export const CREAM = '#f6f2ea';
export const CYAN = '#22d3ee';
export const GREEN = '#10b080';
export const RED = '#e04040';
export const INK = '#101418';
export const LIGHT = '#f6f2ea';

export const FONT = '"Inter", "DejaVu Sans", sans-serif';

/**
 * Strike (R1): garis coret merah untuk kata negatif.
 * Digambar kiri -> kanan dalam 10 frame, lalu tahan (scene yang mengatur keluarnya).
 */
export const Strike: React.FC<{
  f: number;
  startFrame: number;
  x: number;
  y: number;
  width: number;
  color?: string;
  thickness?: number;
}> = ({f, startFrame, x, y, width, color = RED, thickness = 8}) => {
  const w = interpolate(f, [startFrame, startFrame + 10], [0, width], {
    easing: EZ.amOut,
    ...CLAMP,
  });
  if (w <= 0.01) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: thickness,
        borderRadius: thickness / 2,
        backgroundColor: color,
        pointerEvents: 'none',
      }}
    />
  );
};

/**
 * TypePill (R3): pill ketik, 1 karakter per 2 frame.
 * Kursor "|" berkedip tiap 15 frame selama mengetik, hilang saat selesai.
 * Saat selesai, border pill ber-glow cyan (fade-in 10 frame).
 */
export const TypePill: React.FC<{
  f: number;
  startFrame: number;
  text: string;
  x?: number;
  y?: number;
  width?: number;
  fontSize?: number;
}> = ({f, startFrame, text, x, y = 560, width, fontSize = 40}) => {
  const elapsed = f - startFrame;
  const n = Math.max(0, Math.min(text.length, Math.floor(elapsed / 2)));
  const typing = n < text.length;
  const cursorOn = Math.floor(Math.max(0, elapsed) / 15) % 2 === 0;
  const doneFrame = startFrame + text.length * 2;
  const glow = interpolate(f, [doneFrame, doneFrame + 10], [0, 1], {...CLAMP});
  const fontSpec = `700 ${fontSize}px ${FONT}`;
  const pillWidth =
    width ?? measureTextWidth(text, fontSpec) + 56 + 7; // padding + ruang kursor
  const left = x ?? (720 - pillWidth) / 2;
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top: y,
        width: pillWidth,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1c232b',
        border: '2px solid rgba(34,211,238,0.6)',
        borderRadius: 999,
        padding: '16px 28px',
        boxShadow:
          glow > 0.01
            ? `0 0 ${(24 * glow).toFixed(1)}px rgba(34,211,238,${(0.8 * glow).toFixed(3)})`
            : undefined,
        pointerEvents: 'none',
      }}
    >
      <span
        style={{
          fontFamily: FONT,
          fontSize,
          fontWeight: 700,
          color: LIGHT,
          whiteSpace: 'nowrap',
        }}
      >
        {text.slice(0, n)}
      </span>
      {typing && (
        <span
          style={{
            display: 'inline-block',
            width: 3,
            height: Math.round(fontSize * 1.1),
            marginLeft: 4,
            backgroundColor: CYAN,
            opacity: cursorOn ? 1 : 0,
          }}
        />
      )}
    </div>
  );
};

/**
 * Candle (R4): satu candle chart — rect body + wick.
 * Muncul scaleY 0 -> 1 dari baseline dalam 5 frame.
 */
export const Candle: React.FC<{
  f: number;
  startFrame: number;
  x: number;
  baselineY: number;
  height: number;
  up: boolean;
  width?: number;
}> = ({f, startFrame, x, baselineY, height, up, width = 44}) => {
  const p = interpolate(f, [startFrame, startFrame + 5], [0, 1], {
    easing: EZ.amOut,
    ...CLAMP,
  });
  const color = up ? GREEN : RED;
  const wickH = height * 1.4;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        transform: `scaleY(${p.toFixed(4)})`,
        transformOrigin: `${x + width / 2}px ${baselineY}px`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: x + width / 2 - 1.5,
          top: baselineY - wickH,
          width: 3,
          height: wickH,
          backgroundColor: color,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: x,
          top: baselineY - height,
          width,
          height,
          backgroundColor: color,
        }}
      />
    </div>
  );
};

/**
 * DotsMorph (R12): 4 titik tersebar -> konvergen 45f ke satu garis horizontal
 * di tengah (y=560) -> morph 39f menjadi marka teks "V6.1".
 */
export const DotsMorph: React.FC<{f: number; startFrame: number}> = ({
  f,
  startFrame,
}) => {
  const lf = f - startFrame;
  const p1 = interpolate(lf, [0, 45], [0, 1], {easing: EZ.amMid, ...CLAMP});
  const p2 = interpolate(lf, [45, 84], [0, 1], {easing: EZ.amOut, ...CLAMP});
  const dots = [
    {sx: 180, sy: 380, ex: 300, color: CYAN},
    {sx: 540, sy: 380, ex: 380, color: GREEN},
    {sx: 180, sy: 740, ex: 460, color: RED},
    {sx: 540, sy: 740, ex: 540, color: CREAM},
  ];
  const dotScale = 1 - p2;
  const dotOpacity = 1 - p2;
  const textScale = 0.8 + 0.2 * p2;
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {dots.map((d, i) => {
        const cx = d.sx + (d.ex - d.sx) * p1;
        const cy = d.sy + (560 - d.sy) * p1;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: cx - 13,
              top: cy - 13,
              width: 26,
              height: 26,
              borderRadius: '50%',
              backgroundColor: d.color,
              opacity: dotOpacity,
              transform: `scale(${dotScale.toFixed(4)})`,
            }}
          />
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 560,
          textAlign: 'center',
          fontFamily: FONT,
          fontSize: 120,
          fontWeight: 800,
          color: LIGHT,
          opacity: p2,
          transform: `translateY(-50%) scale(${textScale.toFixed(4)})`,
          whiteSpace: 'nowrap',
        }}
      >
        V6.1
      </div>
    </div>
  );
};

/**
 * WaveBar (R11): waveform bawah layar sepanjang video.
 * Prinsip sama seperti LiveWaveform di kit (polyline sinus + amp dari rms[f],
 * 44 titik), tapi lebar default 600, stroke CYAN, bottom 28, zIndex 50.
 * f = frame GLOBAL (0-999); indeks rms di-clamp.
 */
export const WaveBar: React.FC<{
  f: number;
  rms: number[];
  color?: string;
  bottom?: number;
  width?: number;
}> = ({f, rms, color = CYAN, bottom = 28, width = 600}) => {
  const idx = Math.max(0, Math.min(rms.length - 1, f));
  const amp = rms[idx] ?? 0.2;
  const count = 44;
  const h = 44;
  const pts: string[] = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const x = t * width;
    const env = Math.sin(t * Math.PI);
    const wave =
      Math.sin(i * 1.65 + f * 0.65) * 0.6 + Math.cos(i * 2.9 - f * 0.9) * 0.4;
    const y = h / 2 + wave * env * amp * 19;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`}>
        <polyline
          points={pts.join(' ')}
          fill="none"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/**
 * WordRow (R2 eksak): seperti Row di kit, tapi masuk blur 8px / naik 8px
 * (bukan 14px/18px), durasi 9f, stagger default 12f.
 * Satu warna per Row. Layout: total lebar dihitung di awal, baris
 * diposisikan dari tengah — tanpa re-center dinamis.
 */
export const WordRow: React.FC<{
  words: string[];
  f: number;
  startFrame: number;
  stagger?: number;
  dur?: number;
  y: number;
  fontSize: number;
  color: string;
  fontFamily?: string;
  canvasWidth?: number;
}> = ({
  words,
  f,
  startFrame,
  stagger = 12,
  dur = 9,
  y,
  fontSize,
  color,
  fontFamily = FONT,
  canvasWidth = 720,
}) => {
  const fontWeight = 700;
  const gap = 20;
  const fontSpec = `${fontWeight} ${fontSize}px ${fontFamily}`;
  const widths = words.map((w) => measureTextWidth(w, fontSpec));
  const totalW =
    widths.reduce((a, b) => a + b, 0) + gap * Math.max(0, words.length - 1);
  let cursorX = (canvasWidth - totalW) / 2;
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {words.map((word, i) => {
        const p = interpolate(
          f,
          [startFrame + i * stagger, startFrame + i * stagger + dur],
          [0, 1],
          {easing: EZ.amOut, ...CLAMP}
        );
        const x = cursorX;
        cursorX += widths[i] + gap;
        if (p <= 0.001) return null;
        const blur = (1 - p) * 8;
        const ty = (1 - p) * 8;
        return (
          <span
            key={`${word}-${i}`}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              fontFamily,
              fontSize,
              fontWeight,
              color,
              whiteSpace: 'nowrap',
              opacity: p,
              filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
              transform: `translateY(${ty.toFixed(1)}px)`,
              transformOrigin: 'left center',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
