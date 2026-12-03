// Contact-sheet QA for lyric-rangga (LOCAL, SwiftShader stills).
// Starts server.mjs, seeks to 12 time points, screenshots #stage, tiles them.
// Run: node qa-sheet.mjs  (cwd ~/workspace/lyric-rangga)
// Requires: playwright-core (VansRouter node_modules), chrome-headless-shell.
import { spawn, spawnSync } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = '/home/hatch/workspace/lyric-rangga';
const QA_DIR = path.join(ROOT, 'qa');
fs.mkdirSync(QA_DIR, { recursive: true });
const URL = 'http://127.0.0.1:4174/?capture=1';
const PW = '/home/hatch/workspace/VansRouter/node_modules/playwright-core/index.mjs';
const CHROME = '/home/hatch/workspace/remotion/browser/chrome-headless-shell-linux64/chrome-headless-shell';

const TIMES = [0.50, 2.00, 4.00, 6.00, 8.50, 10.80, 12.50, 13.50, 15.30, 17.40, 18.60, 20.30];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitHttp(url, timeoutMs = 15000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    try {
      await new Promise((res, rej) => {
        const q = http.get(url, (r) => { r.resume(); res(r.statusCode); });
        q.on('error', rej);
        q.setTimeout(2000, () => { q.destroy(); rej(new Error('timeout')); });
      });
      return true;
    } catch { await sleep(500); }
  }
  return false;
}

const server = spawn('node', ['server.mjs'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
let serverLog = '';
server.stdout.on('data', (d) => { serverLog += d.toString(); });
server.stderr.on('data', (d) => { serverLog += d.toString(); });
const up = await waitHttp('http://127.0.0.1:4174/', 15000);
console.log(JSON.stringify({ serverUp: up, serverLog: serverLog.slice(-300) }));
if (!up) { server.kill(); process.exit(1); }

const pwMod = await import(pathToFileURL(PW).href);
const { chromium } = pwMod;
const browser = await chromium.launch({
  headless: true,
  args: ['--enable-webgl', '--enable-gpu', '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'],
  executablePath: CHROME,
});

try {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForFunction(() => window.webContentStudio?.ready === true, null, { timeout: 20000 });
  const meta = await page.evaluate(() => ({
    duration: Number(window.webContentStudio?.meta?.duration),
    totalFrames: Number(window.webContentStudio?.meta?.totalFrames),
    title: window.webContentStudio?.meta?.title,
  }));
  console.log(JSON.stringify({ meta }));

  for (const t of TIMES) {
    const diag = await page.evaluate((tt) => window.__seek(tt), t);
    if (!diag?.finite) throw new Error('Non-finite at t=' + t);
    await sleep(400);
    const name = `frame-t${t.toFixed(2).replace('.', 'p')}.png`;
    await page.locator('#stage').screenshot({ path: path.join(QA_DIR, name) });
    console.log(`shot t=${t} finite=${diag.finite}`);
  }
  console.log(JSON.stringify({ consoleErrors: errors }));
} finally {
  await browser.close();
  server.kill();
}

// Tile 6x2 contact sheet with ffmpeg (scale each to 360x640 first).
const files = TIMES.map((t) => path.join(QA_DIR, `frame-t${t.toFixed(2).replace('.', 'p')}.png`));
const sheet = path.join(QA_DIR, 'contact-sheet.png');
const res = spawnSync('ffmpeg', [
  '-y', '-v', 'error',
  ...files.flatMap((f) => ['-i', f]),
  '-filter_complex',
  `${files.map((_, i) => `[${i}:v]scale=360:640[v${i}]`).join(';')};` +
  `[v0][v1][v2][v3][v4][v5]xstack=inputs=6:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|w0+w1+w2+w3_0|w0+w1+w2+w3+w4_0[top];` +
  `[v6][v7][v8][v9][v10][v11]xstack=inputs=6:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|w0+w1+w2+w3_0|w0+w1+w2+w3+w4_0[bot];` +
  `[top][bot]vstack=inputs=2[out]`,
  '-map', '[out]', sheet,
], { encoding: 'utf8' });
console.log(JSON.stringify({ sheet, ffmpegStatus: res.status, ffmpegErr: (res.stderr || '').slice(-500) }));
console.log('QA SHEET DONE');
