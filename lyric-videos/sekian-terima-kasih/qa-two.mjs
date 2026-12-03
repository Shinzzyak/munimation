// Follow-up stills: outro sharpness check at t=20.60 (done line) and t=21.30 (pull-out).
import { spawn } from 'node:child_process';
import http from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = '/home/hatch/workspace/lyric-rangga';
const QA_DIR = path.join(ROOT, 'qa');
const URL = 'http://127.0.0.1:4174/?capture=1';
const PW = '/home/hatch/workspace/VansRouter/node_modules/playwright-core/index.mjs';
const CHROME = '/home/hatch/workspace/remotion/browser/chrome-headless-shell-linux64/chrome-headless-shell';
const TIMES = [20.60, 21.30];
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
const up = await waitHttp('http://127.0.0.1:4174/', 15000);
console.log(JSON.stringify({ serverUp: up }));
if (!up) { server.kill(); process.exit(1); }

const pwMod = await import(pathToFileURL(PW).href);
const browser = await pwMod.chromium.launch({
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
  for (const t of TIMES) {
    const diag = await page.evaluate((tt) => window.__seek(tt), t);
    if (!diag?.finite) throw new Error('Non-finite at t=' + t);
    await sleep(400);
    await page.locator('#stage').screenshot({ path: path.join(QA_DIR, `frame-t${t.toFixed(2).replace('.', 'p')}.png`) });
    console.log(`shot t=${t} finite=${diag.finite}`);
  }
  console.log(JSON.stringify({ consoleErrors: errors }));
} finally {
  await browser.close();
  server.kill();
}
console.log('OUTRO STILLS DONE');
