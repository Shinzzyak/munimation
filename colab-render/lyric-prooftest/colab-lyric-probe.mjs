// Probe (runs ON the Colab lane, cwd /content/lyric-prooftest):
// - starts node server.mjs, waits for http://127.0.0.1:4174/
// - for 3 launch-arg variants (script-exact default, +vulkan, +gl-egl):
//   try launch WITHOUT --no-sandbox first (script-exact), retry WITH it;
//   open STUDIO_URL, wait webContentStudio.ready, read meta.duration,
//   UNMASKED_RENDERER_WEBGL, __seek(5).finite, and a non-blank check
//   (distinct colors in a 54x96 downsample of the stage canvas).
// - collects pageerror/console-error messages (the render script fails
//   hard on ANY of these, so a 404 here is a render-killer).
// Run via `colab exec -s lyric1 -f colab-lyric-probe.mjs --timeout 0`.
// Node resolves 'playwright-core' from ./node_modules (installed by setup).
import { spawn } from 'node:child_process';
import http from 'node:http';
import { chromium } from 'playwright-core';

const ROOT = '/content/lyric-prooftest';
const URL = 'http://127.0.0.1:4174/?capture=1';
const CHROME = '/usr/bin/google-chrome';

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

const variants = [
  { name: 'default(script-exact)', args: ['--enable-webgl', '--enable-gpu', '--ignore-gpu-blocklist'] },
  { name: 'vulkan', args: ['--enable-webgl', '--enable-gpu', '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=vulkan'] },
  { name: 'gl-egl', args: ['--enable-webgl', '--enable-gpu', '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=gl-egl'] },
];

for (const v of variants) {
  const result = { variant: v.name, launchOk: false };
  let browser = null;
  // attempt 0 = script-exact args; attempt 1 = same + --no-sandbox
  for (let attempt = 0; attempt < 2; attempt++) {
    const args = attempt === 0 ? v.args : [...v.args, '--no-sandbox'];
    try {
      browser = await chromium.launch({ headless: true, args, executablePath: CHROME });
      result.launchOk = true;
      result.noSandbox = attempt === 1;
      break;
    } catch (e) {
      result['launchError_attempt' + attempt] = String(e && e.message || e).slice(0, 300);
    }
  }
  if (!browser) { console.log(JSON.stringify(result)); continue; }
  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForFunction(() => window.webContentStudio?.ready === true, null, { timeout: 20000 });
    const info = await page.evaluate(() => {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      let renderer = '(no-webgl)';
      let webgl2 = false;
      if (gl) {
        webgl2 = !!c.getContext('webgl2');
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        renderer = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '(masked)';
      }
      const diag = window.__seek(5);
      const src = document.getElementById('stage');
      const off = document.createElement('canvas');
      off.width = 54; off.height = 96;
      const ctx = off.getContext('2d');
      ctx.drawImage(src, 0, 0, 54, 96);
      const d = ctx.getImageData(0, 0, 54, 96).data;
      const colors = new Set();
      for (let i = 0; i < d.length; i += 4) colors.add((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]);
      return {
        renderer, webgl2,
        metaDuration: Number(window.webContentStudio?.meta?.duration),
        diagFinite: !!diag?.finite,
        dataUrlLen: src.toDataURL('image/png').length,
        distinctColors: colors.size,
      };
    });
    Object.assign(result, info, { consoleErrors: errors });
    await page.close();
  } catch (e) {
    result.pageError = String(e && e.message || e).slice(0, 500);
  } finally {
    await browser.close();
  }
  console.log(JSON.stringify(result));
}

server.kill();
console.log('LYRIC PROBE DONE');
