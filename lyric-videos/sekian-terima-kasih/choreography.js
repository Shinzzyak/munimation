// ============================================================================
// VS CODE LYRIC STUDIO — "Sekian, Terima Kasih" (The Jeblogs x Lealona)
// TikTok remix variant, 21.68s, 2602 frames @120fps. Hand-authored to THIS
// song's Whisper medium word timings (word_timings.json, 34 words, lang id).
//
// LIRIK (3 baris, sesuai audio kiriman Avres — BUKAN lagu resmi utuh):
//   L1  1.72- 9.76  "Cinta boleh saja mati, tapi Rangga punya jalan sendiri"
//   L2  9.76-16.04  "Di salah satu media itu saya dikatain anak haram tau,
//                    karena anak gak pernah ikut kampanye"
//   L3 16.04-19.48  "Tenang saja Pak Prabowo, saya sudah ada di sini"
// Baris 1 dikonfirmasi lirik resmi LRCLIB ("Sekian, Terima Kasih", 298 dtk).
// Baris 2-3 hanya dari transkrip Whisper — DIKONFIRMASI Avres 3 Des 22:35
// ("Oke gas") sebelum choreography ini ditulis.
//
// DIRECTOR'S NOTES:
//   - L1 = hook balada, slow: "mati" ditahan, "Rangga" hero, "sendiri" climax.
//     liveReplace: kode sempat menulis "jalan mati" lalu dikoreksi jadi
//     "jalan sendiri" tepat saat kata "sendiri" dinyanyikan (t=7.96).
//   - L2 = rap cepat (16 kata / 6.28 dtk): token rapat, Copilot ghost di
//     "anak", Error Lens di "dikatain" (kata yang dituduhkan media).
//   - L3 = tenang & tegas: "Pak Prabowo" hero, autocomplete di "sudahAda",
//     "di sini" hero penutup 1.50.
//   - Terminal Dive: `bun run sekian.ts` -> glitch -> `done — 0 errors`.
// BPM 73.47, beatPhase 0.4083 (extract_audio_beats.mjs, 3 Des 22:34).
// ============================================================================

export const META = {
  title: 'sekian.ts',
  artist: 'The Jeblogs x Lealona',
  author: 'SEKIAN, TERIMA KASIH',
  brandTab: 'lealona.ts',
  fnName: 'punyaJalanSendiri',
  width: 1080,
  height: 1920,
  fps: 120,
  duration: 21.68,
  totalFrames: 2602,
  bpm: 73.47,
  beatPhase: 0.4083,
  gitBumpAt: 7.96,
  errorTimes: [12.80],
  clearErrorAt: 20.45,
  fileIcon: 'TS',
  langLabel: 'TypeScript',
  tabIconCol: '#fbbf24',
  tab2IconCol: '#fb7185',
  accentCol: '#fbbf24',
  caretFlare: true,
  termTabs: ['PROBLEMS', 'OUTPUT', 'TERMINAL', 'DEBUG CONSOLE'],
  statusBarBg: '#d4a017',
  statusBranchBg: 'rgba(0,0,0,0.18)',
  statusBarDarkText: true,
  statusBranch: '⎇ main*',
  moodShift: [9.76, 16.04],
  flareWindow: [5.54, 7.96, 13.22, 17.24],
  highlightWord: 'sendiri',
  highlightAt: 7.96,
  blurAmount: 1.45,
  monitorFx: 1.0,
  darkFx: 0.35,
  darkDesat: 0.0,
  camBold: 1.65,
  scrollKeepRow: 14,
  seed: 2026,
};

// Warm Cinema High-Contrast Syntax Palette (Orange / Gold / Coral / Electric Teal)
export const PALETTE = {
  kw: '#ff6b35',
  fn: '#fbbf24',
  obj: '#f8fafc',
  strGold: '#fb7185',
  strGreen: '#34d399',
  teal: '#2dd4bf',
  orange: '#fb923c',
  danger: '#ff4d6d',
  white: '#f1f5f9',
  punct: '#94a3b8',
  brGold: '#fbbf24',
  brViolet: '#f472b6',
  brCyan: '#2dd4bf',
  comment: '#64748b',
  backing: '#fb7185',
  gutter: '#334155',
  gutterAct: '#94a3b8',
};

export const EXPLORER_FILES = [
  { indent: 1, icon: '▾', iconCol: '#fbbf24', name: 'src', col: '#e2e8f0' },
  { indent: 2, icon: 'TS', iconCol: '#fbbf24', name: META.title, col: '#ffffff', active: true, git: 'M' },
  { indent: 2, icon: 'TS', iconCol: '#fb7185', name: META.brandTab, col: '#94a3b8' },
  { indent: 2, icon: 'TS', iconCol: '#2dd4bf', name: 'memories.d.ts', col: '#64748b' },
  { indent: 1, icon: '{}', iconCol: '#fb923c', name: 'package.json', col: '#64748b' },
  { indent: 1, icon: 'M↓', iconCol: '#61afef', name: 'README.md', col: '#64748b' },
];

export const TERMINAL_LOGS = [
  { t0: 12.85, t1: 13.30, prefix: 'error ', pCol: '#ff4d6d', text: 'ln 6: dikatain is not defined', col: '#fca5a5' },
  { t0: 19.80, t1: 20.30, prefix: '~/sekian → ', pCol: '#2dd4bf', text: 'bun run sekian.ts', col: '#ffffff' },
  { t0: 20.45, t1: 20.90, prefix: '✓ ', pCol: '#34d399', text: 'done — 0 errors', col: '#34d399' },
];

export const IMPACT_TIMES = [
  { t: 1.72,  s: 0.95 },
  { t: 3.16,  s: 1.25 },
  { t: 5.54,  s: 1.28 },
  { t: 7.96,  s: 1.38 },
  { t: 12.20, s: 1.24 },
  { t: 13.22, s: 1.30 },
  { t: 15.00, s: 1.30 },
  { t: 17.00, s: 1.40 },
  { t: 19.00, s: 1.50 },
  { t: 20.10, s: 1.40 },
];

export const ERROR_GLITCH_WINDOWS = [
  { t0: 12.78, t1: 12.98, strength: 0.85 },
  { t0: 19.75, t1: 19.95, strength: 0.95 },
];

export const RACK_FOCUS_WINDOWS = [
  { t0: 0.00,  t1: 0.55,  shift: 58.0, mode: 'intro' },
  { t0: 9.80,  t1: 10.80, shift: 64.0 },
  { t0: 19.50, t1: 21.68, shift: 62.0, mode: 'outro' },
];

const tok = (text, color, t0, t1, opts = {}) => ({ text, color, t0, t1, ...opts });

export const LINES = [
  {
    num: '01', indent: 0, cursorColor: '#ff6b35',
    tokens: [
      tok('async ', 'kw', 0.05, 0.20),
      tok('function ', 'kw', 0.20, 0.36),
      tok(META.fnName, 'fn', 0.36, 0.62, { hero: 0.95 }),
      tok('() ', 'brGold', 0.62, 0.70),
      tok('{', 'brViolet', 0.70, 0.76),
    ],
  },
  {
    num: '02', indent: 2, cursorColor: '#fbbf24',
    ghostText: { colStart: 16, text: '"saja mati");', tGhostStart: 2.80, tAccept: 3.16 },
    tokens: [
      tok('cinta', 'obj', 1.72, 2.44),
      tok('.', 'punct', 2.44, 2.48),
      tok('boleh', 'fn', 2.48, 3.10),
      tok('(', 'brGold', 3.10, 3.16),
      tok('"saja mati"', 'strGold', 3.16, 5.00, { hero: 1.25, snapIn: true }),
      tok(');', 'brGold', 5.00, 5.04),
    ],
  },
  {
    num: '03', indent: 2, cursorColor: '#fb7185',
    tooltip: { colStart: 8, text: 'nama: ', typeText: 'Rangga', t0: 5.60, t1: 7.20, borderCol: '#2dd4bf', typeCol: '#fb7185' },
    liveReplace: {
      colStart: 20,
      oldText: '"jalan mati"',
      oldColor: 'orange',
      tOldStart: 7.30,
      tOldEnd: 7.60,
      tSelectStart: 7.70,
      tReplaceAt: 7.96,
    },
    tokens: [
      tok('tapi ', 'kw', 5.26, 5.54),
      tok('rangga', 'obj', 5.54, 6.56, { hero: 1.30 }),
      tok('.', 'punct', 6.56, 6.60),
      tok('punya', 'fn', 6.60, 7.26),
      tok('(', 'brGold', 7.26, 7.30),
      tok('"jalan sendiri"', 'strGold', 7.96, 9.76, { hero: 1.45, snapIn: true, selectAt: 8.40, selectUntil: 9.40, selectCol: '#2dd4bf' }),
      tok(');', 'brGold', 9.76, 9.86),
    ],
  },
  { num: '04', blank: true, indent: 0, tokens: [] },
  {
    num: '05', indent: 2, cursorColor: '#2dd4bf',
    tokens: [
      tok('di', 'obj', 10.37, 10.72),
      tok('.', 'punct', 10.72, 10.74),
      tok('salahSatu', 'fn', 10.74, 11.40),
      tok('(', 'brGold', 11.40, 11.42),
      tok('"media"', 'strGreen', 11.42, 11.80),
      tok(');', 'brGold', 11.80, 11.84),
    ],
  },
  {
    num: '06', indent: 2, cursorColor: '#fbbf24',
    ghostText: { colStart: 22, text: '"anak");', tGhostStart: 12.40, tAccept: 12.76 },
    squiggle: { startChar: 11, endChar: 19, tStart: 12.80, color: '#ff4d6d' },
    badge: { text: '⊗ error: dikatain', tStart: 12.90, color: '#ff4d6d' },
    tokens: [
      tok('itu', 'obj', 11.80, 12.02),
      tok('.', 'punct', 12.02, 12.04),
      tok('saya', 'obj', 12.04, 12.18),
      tok('.', 'punct', 12.18, 12.20),
      tok('dikatain', 'danger', 12.20, 12.74, { hero: 1.20 }),
      tok('(', 'brGold', 12.74, 12.76),
      tok('"anak"', 'strGold', 12.76, 13.22, { snapIn: true, selectAt: 12.80, selectUntil: 13.40, selectCol: '#2dd4bf' }),
      tok(')', 'brGold', 13.20, 13.22),
    ],
  },
  {
    num: '07', indent: 2, cursorColor: '#ff4d6d',
    tokens: [
      tok('haram', 'danger', 13.22, 13.58, { hero: 1.35 }),
      tok('(', 'brGold', 13.58, 13.60),
      tok('"tau"', 'strGreen', 13.60, 13.82),
      tok(')', 'brGold', 13.82, 13.86),
      tok(' && ', 'brGold', 13.86, 13.98),
      tok('karena', 'kw', 13.98, 14.08),
    ],
  },
  {
    num: '08', indent: 2, cursorColor: '#34d399',
    tokens: [
      tok('anak', 'obj', 14.08, 14.22),
      tok('.', 'punct', 14.22, 14.24),
      tok('gak', 'orange', 14.24, 14.34),
      tok('.', 'punct', 14.34, 14.36),
      tok('pernah', 'fn', 14.36, 14.54),
      tok('(', 'brGold', 14.54, 14.56),
      tok('"ikut"', 'strGreen', 14.56, 14.80, { selectAt: 14.60, selectUntil: 15.40, selectCol: '#2dd4bf' }),
      tok(')', 'brGold', 14.78, 14.80),
    ],
  },
  {
    num: '09', indent: 2, cursorColor: '#fbbf24',
    tokens: [
      tok('return ', 'kw', 14.80, 15.00),
      tok('kampanye', 'fn', 15.00, 16.00, { hero: 1.30 }),
      tok('();', 'brGold', 16.00, 16.04),
    ],
  },
  { num: '10', blank: true, indent: 0, tokens: [] },
  {
    num: '11', indent: 2, cursorColor: '#2dd4bf',
    tooltip: { colStart: 14, text: 'kepada: ', typeText: 'Pak Prabowo', t0: 17.10, t1: 18.40, borderCol: '#2dd4bf', typeCol: '#fbbf24' },
    tokens: [
      tok('tenang', 'obj', 16.04, 16.56),
      tok('.', 'punct', 16.56, 16.58),
      tok('saja', 'fn', 16.58, 16.98),
      tok('(', 'brGold', 16.98, 17.00),
      tok('"Pak Prabowo"', 'strGold', 17.00, 17.86, { hero: 1.40, selectAt: 17.30, selectUntil: 18.30, selectCol: '#2dd4bf' }),
      tok(');', 'brGold', 17.86, 17.90),
    ],
  },
  {
    num: '12', indent: 2, cursorColor: '#fbbf24',
    autocomplete: {
      anchorChar: 7,
      tOpen: 18.05,
      tSelect: 18.20,
      tAccept: 18.32,
      items: [
        { kind: 'ƒ', color: '#fbbf24', label: 'sudahAda', sig: 'Hadir' },
        { kind: '□', color: '#2dd4bf', label: 'sudahDiSini', sig: 'Tempat' },
        { kind: '◇', color: '#fb7185', label: 'sudahTenang', sig: 'Tenang' },
      ],
    },
    tokens: [
      tok('saya', 'teal', 18.12, 18.30),
      tok('.', 'punct', 18.30, 18.32),
      tok('sudahAda', 'fn', 18.32, 18.98, { snapIn: true }),
      tok('(', 'brGold', 18.98, 19.00),
      tok('"di sini"', 'strGold', 19.00, 19.48, { hero: 1.50, selectAt: 19.20, selectUntil: 20.40, selectCol: '#2dd4bf' }),
      tok(');', 'brGold', 19.48, 19.52),
    ],
  },
  {
    num: '13', indent: 2, cursorColor: '#ff6b35',
    tokens: [
      tok('}', 'brViolet', 19.60, 19.72),
      tok(' // sekian', 'comment', 19.72, 19.90, { italic: true }),
    ],
  },
];

export const CAMERA_SHOTS = [
  // Act I: wide intro -> header macro -> hook (L1)
  { t: 0.00,  dist: 760, yaw: -0.34, pitch:  0.18, roll: -0.06, fov: 44, trackX: 0.28, panBiasX:  18, panBiasY: -40, curve: 'snapOut' },
  { t: 0.80,  dist: 245, yaw: -0.38, pitch: -0.04, roll: -0.09, fov: 40, trackX: 0.94, panBiasX:  16, panBiasY:   4, curve: 'float' },
  { t: 1.72,  dist: 218, yaw:  0.24, pitch: -0.06, roll:  0.07, fov: 45, trackX: 0.96, panBiasX:  12, panBiasY:   2, curve: 'zolly' },
  { t: 3.16,  dist: 260, yaw: -0.44, pitch:  0.04, roll: -0.10, fov: 39, trackX: 0.92, panBiasX:  18, panBiasY:   0, curve: 'whip' },
  { t: 5.26,  dist: 222, yaw:  0.34, pitch: -0.08, roll:  0.09, fov: 46, trackX: 0.94, panBiasX:  24, panBiasY:   4, curve: 'snapOut' },
  { t: 7.96,  dist: 228, yaw: -0.36, pitch: -0.05, roll: -0.08, fov: 44, trackX: 0.94, panBiasX:  16, panBiasY:   2, curve: 'zolly' },
  // Act II: wide breather -> rap (L2), fast cuts
  { t: 9.80,  dist: 560, yaw:  0.22, pitch:  0.14, roll:  0.04, fov: 42, trackX: 0.40, panBiasX:   0, panBiasY: -24, curve: 'snapOut' },
  { t: 10.37, dist: 262, yaw: -0.40, pitch: -0.02, roll: -0.09, fov: 41, trackX: 0.90, panBiasX:  16, panBiasY:  -8, curve: 'whip' },
  { t: 11.80, dist: 242, yaw:  0.42, pitch: -0.06, roll:  0.10, fov: 40, trackX: 0.94, panBiasX:  12, panBiasY:   0, curve: 'whip' },
  { t: 13.22, dist: 224, yaw: -0.32, pitch: -0.06, roll: -0.08, fov: 47, trackX: 0.95, panBiasX:  16, panBiasY:   4, curve: 'zolly' },
  { t: 14.08, dist: 252, yaw:  0.38, pitch:  0.04, roll:  0.09, fov: 40, trackX: 0.92, panBiasX:  14, panBiasY:   2, curve: 'whip' },
  { t: 15.00, dist: 220, yaw: -0.26, pitch: -0.09, roll: -0.07, fov: 49, trackX: 0.96, panBiasX:  16, panBiasY:   8, curve: 'zolly' },
  // Act III: calm (L3) -> IntelliSense pullback -> closing line
  { t: 16.04, dist: 254, yaw:  0.42, pitch: -0.03, roll:  0.09, fov: 40, trackX: 0.93, panBiasX:  14, panBiasY:   2, curve: 'whip' },
  { t: 17.60, dist: 365, yaw: -0.22, pitch:  0.04, roll: -0.04, fov: 42, trackX: 0.78, panBiasX:  26, panBiasY: -34, curve: 'float' },
  { t: 18.12, dist: 222, yaw: -0.32, pitch: -0.07, roll: -0.08, fov: 46, trackX: 0.95, panBiasX:  16, panBiasY:   4, curve: 'zolly' },
  // Act IV: MANDATORY TERMINAL DIVE ENDING
  { t: 19.60, dist: 268, yaw: -0.22, pitch: -0.04, roll: -0.05, fov: 40, trackX: 0.20, panBiasX: -48, panBiasY: -215, curve: 'whip' },
  { t: 20.45, dist: 248, yaw:  0.14, pitch: -0.02, roll:  0.03, fov: 42, trackX: 0.15, panBiasX: -28, panBiasY: -220, curve: 'float' },
  { t: 21.00, dist: 690, yaw: -0.14, pitch:  0.12, roll: -0.02, fov: 43, trackX: 0.25, panBiasX:  10, panBiasY:  -45, curve: 'snapOut' },
];
