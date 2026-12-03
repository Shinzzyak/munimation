// Timeline of "PC 7" (60 s, 9 beats, STORY.md): Bimo on night shift at a warnet,
// PC 7 logs itself in at 03:00, chats as his late brother dika_07, and logs out
// when Bimo lets him go. Camera grammar from the bridge film: symmetric
// smootherstep glides 18-40 f, every hold creeps (push-in 0.15-0.35 %/f),
// reframes bigger than ~half a frame are hard cuts, impacts are 7-frame kicks.
export const FPS = 30;
export const TOTAL = 1800;
export const D0 = 0; // floor level (build.ts imports D0)
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- room constants (metres, y up, floor y = 0) ----------------
// Room: x -5.5..5.5, z -4.5..4.5, height 3.2. PC row on the back wall (z = -3.55).
export const BIMO: V3 = [-0.8, 0.45, 2.3]; // Bimo seated on a chair behind the counter (seat height 0.45), facing the room
export const COUNTER: V3 = [-0.8, 0, 1.85]; // counter front edge
export const CUP1: V3 = [-0.1, 1.02, 1.85]; // Bimo's cup (warm, steam)
export const CUP2: V3 = [0.9, 1.02, 1.85]; // the second cup (ends up empty, cold)
export const PC7: V3 = [3.3, 1.35, -3.55]; // PC 7 screen centre
export const PC_ROW_Z = -3.55;
export const LAMP: V3 = [-1.2, 2.9, 0.8]; // hanging lamp over the counter
export const CLOCK: V3 = [0.4, 2.5, -4.48]; // wall clock (03:00 all through the film)
export const CHAIR7: V3 = [3.3, 0, -2.5]; // the empty chair at PC 7
export const KEYBOARD: V3 = [-0.8, 1.04, 1.95]; // Bimo's keyboard on the counter

// ---------------- shots ----------------
export type Light = "night";
export type ShotDef = { id: number; a: number; b: number; light: Light; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 150, light: "night", tau: (t) => t }, // wide warnet, hook: one screen on at 03:00
  { id: 2, a: 150, b: 300, light: "night", tau: (t) => t }, // two coffees
  { id: 3, a: 300, b: 420, light: "night", tau: (t) => t }, // PC 7 CU: screen on, "is typing..."
  { id: 4, a: 420, b: 600, light: "night", tau: (t) => t }, // chat 1: "masih main game itu?"
  { id: 5, a: 600, b: 750, light: "night", tau: (t) => t }, // chat 2 + SILENCE 1: Bimo freezes
  { id: 6, a: 750, b: 990, light: "night", tau: (t) => t }, // the empty chair (no face shown)
  { id: 7, a: 990, b: 1170, light: "night", tau: (t) => t }, // chat 3 + SILENCE 2: hands stop
  { id: 8, a: 1170, b: 1410, light: "night", tau: (t) => t }, // "boleh. pulang ya, Dik." — logout
  { id: 9, a: 1410, b: TOTAL, light: "night", tau: (t) => t }, // the second cup — EMPTY
];
/** all hard cuts between beats (no crossfades: the room is one place, the cuts are the punctuation) */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- camera ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
/** reference camera ease: symmetric smootherstep (attack = release, ~10 f each on a 23 f move) */
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
/** push-in factor since f0: the subject grows ~rate per frame; `punch` raises it (with 8 f soft edges) for the first n frames */
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
/** dolly push: camera slides toward the look point by factor k */
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });

// ---- framings (f -> camera); each pushes in from the frame its key starts ----
// shot 1 (wide hook): the PC row + clock + PC 7 (its screen flickers on mid-beat, f60-78).
// Look x=1.85 centres the clock (0.4) and PC 7 (3.3) together; fov 54/52 keeps both in frame.
const S1a = (f: number) => dolly([4.6, 1.9, 3.6], [1.85, 1.4, -3.4], pushK(f, 0, 0.002), { fov: 54 });
const S1b = (f: number) => dolly([3.6, 1.8, 2.8], [1.85, 1.35, -3.4], pushK(f, 90, 0.002), { fov: 52 });
// shot 2 (two coffees): wide enough for BOTH cups (1.0 m apart) — camera pulled to the front wall
const S2a = (f: number) => dolly([1.6, 1.6, 4.3], [0.55, 1.0, 1.85], pushK(f, 150, 0.0025), { fov: 48 });
const S2b = (f: number) => dolly([1.3, 1.5, 3.9], [0.55, 1.0, 1.85], pushK(f, 240, 0.002), { fov: 46 });
// shot 3 (PC 7 CU): the glowing screen fills the frame; creep closer as typing starts
const S3a = (f: number) => dolly([2.75, 1.4, -1.4], [3.3, 1.1, -3.55], pushK(f, 300, 0.002), { fov: 36 });
const S3b = (f: number) => dolly([2.9, 1.45, -1.9], [3.3, 1.1, -3.55], pushK(f, 372, 0.0025), { fov: 34 });
// shot 4 (chat 1): MS Bimo — pulled back to ~2.9 m so the 0.5 m cartoon head reads as MS, not a macro
const S4a = (f: number) => dolly([1.3, 1.7, 4.2], [-0.8, 1.35, 2.3], pushK(f, 420, 0.0025), { fov: 40 });
const S4b = (f: number) => dolly([1.1, 1.65, 3.9], [-0.8, 1.4, 2.3], pushK(f, 540, 0.002), { fov: 38, roll: -0.02 });
// shot 5 (chat 2 + silence): CU Bimo's face — ~2.2 m, head ~65 % of frame width
const S5a = (f: number) => dolly([0.4, 1.6, 4.1], [-0.8, 1.4, 2.3], pushK(f, 600, 0.002, 0.006, 35), { fov: 36 });
// shot 6 (the empty chair): pulled back so the chair AND the glowing PC 7 monitor behind it read
const S6a = (f: number) => dolly([1.4, 1.4, -0.4], [3.3, 1.0, -3.0], pushK(f, 750, 0.0015), { fov: 44 });
const S6b = (f: number) => dolly([1.7, 1.35, -0.8], [3.3, 1.0, -3.0], pushK(f, 880, 0.0015), { fov: 42 });
// shot 7 (chat 3 + silence): push-in on the keyboard as Bimo's hands stop — camera right of Bimo
// so his body no longer occludes the left hand; Bimo himself is hidden this beat (world.ts:
// the hands ARE his presence — his face kept intruding at the frame edge from any angle)
const S7a = (f: number) => dolly([0.9, 1.6, 3.4], [-0.5, 1.0, 1.95], pushK(f, 990, 0.002, 0.005, 30), { fov: 40 });
// shot 8 (logout): same framing as shot 3 (visual rhyme) — the screen goes dark
const S8a = (f: number) => dolly([2.75, 1.4, -1.4], [3.3, 1.1, -3.55], pushK(f, 1170, 0.002), { fov: 36 });
// shot 9 (the second cup): long slow creep on the empty cup, sharp to the last frame
const S9a = (f: number) => dolly([1.5, 1.25, 2.9], [0.9, 1.0, 1.85], pushK(f, 1410, 0.002), { fov: 34 });

const CAMS: Record<number, Key[]> = {
  1: [
    { f: 0, s: S1a },
    { f: 90, dur: 30, s: S1b },
  ],
  2: [
    { f: 150, s: S2a },
    { f: 240, dur: 24, s: S2b },
  ],
  3: [
    { f: 300, s: S3a },
    { f: 372, dur: 24, s: S3b },
  ],
  4: [
    { f: 420, s: S4a },
    { f: 540, dur: 24, s: S4b },
  ],
  5: [{ f: 600, s: S5a }],
  6: [
    { f: 750, s: S6a },
    { f: 880, dur: 30, s: S6b },
  ],
  7: [{ f: 990, s: S7a }],
  8: [{ f: 1170, s: S8a }],
  9: [{ f: 1410, s: S9a }],
};

// impact kicks: the image offset flips sign every frame (~3 px at 720p per unit), decays to 0 in
// 7 f, roll +-0.23 deg per unit. Screen-on flicker at f60 (t=2.0, beat 1 hook), logout at f1170.
const KICKS: [number, number][] = [[2.0, 0.4], [39.0, 0.8]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(T(f));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a; // metres at the look distance for 3 px x a
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};
/** frame at which the current key's move has finished (for picking billboard views per key, not per frame) */
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

// ---------------- lens: depth of field + foreground framing ----------------
/** Lens blur per shot (thin lens). cInf = blur-disc radius in px at 1080x1920 for things at infinity; 0 = all sharp.
 *  CU/MS carry the DOF (focus on the eyes / the screen / the cup); wides stay readable. */
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
const bimoEyes = (): V3 => [BIMO[0], 1.45, BIMO[2]];
export const DOF: Dof[] = [
  { f: 0, cInf: 5 }, // wide hook: mild, room readable
  { f: 150, cInf: 8, focus: () => [0.4, 1.0, 1.85] }, // cups
  { f: 300, cInf: 14, focus: () => PC7 }, // PC 7 screen CU
  { f: 420, cInf: 12, focus: bimoEyes }, // MS Bimo
  { f: 600, cInf: 14, focus: bimoEyes }, // CU Bimo's face
  { f: 750, cInf: 10, focus: () => [3.3, 0.7, -2.5] }, // the empty chair
  { f: 990, cInf: 12, focus: () => KEYBOARD }, // keyboard / hands
  { f: 1170, cInf: 14, focus: () => PC7 }, // logout: screen again
  { f: 1410, cInf: 12, focus: () => CUP2 }, // the second cup
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
/** what the lens focuses on (DOF): the DOF table's focus point, else the camera look point */
export const focusAt = (id: number, f: number): V3 => {
  const d = dofAt(f);
  return d.focus ? d.focus(f) : camAt(id, f).look;
};

/** near framing objects: visible while a <= f < b. prop = a prop mesh built by world.ts
 *  (not a Kenney GLB: this interior builds its props from boxes). */
export type Fg = { a: number; b: number; prop: "cupFg" | "phoneFg"; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [
  // beat 2 (cups): a third cup in the bottom-right foreground, close to the lens
  { a: 150, b: 300, prop: "cupFg", pos: [1.35, 1.02, 2.75], s: 1.15, yaw: 0.4 },
  // beat 7 (hands stop): Bimo's phone face-down on the counter, bottom-left foreground
  { a: 990, b: 1170, prop: "phoneFg", pos: [-1.9, 1.03, 2.7], s: 1, yaw: -0.5 },
];
