import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawn, spawnSync } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const CHROME = process.env.CHROME || undefined;
const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 24;
const DUR = 12.0;
const TOTAL = Math.round(FPS * DUR); // 288 frames
const OUT_FINAL = path.resolve(process.env.OUT_MP4 || 'out/cartoon_2d_hd.mp4');

await fs.mkdir(path.dirname(OUT_FINAL), { recursive: true });

// 1. Generate 3-layer procedural audio
spawnSync('python3', ['mix_audio.py'], { stdio: 'inherit', check: true });

// 2. Render 288 frames @ 24fps 1080x1920 via headless Canvas 2D
const browser = await puppeteer.launch({
  headless: true,
  executablePath: CHROME,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

let encoder = null;
let ffErr = '';
try {
  const page = await browser.newPage();
  await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 });
  const fileUrl = pathToFileURL(path.resolve('index.html')).href;
  await page.goto(fileUrl, { waitUntil: 'load' });
  await page.waitForFunction(() => window.READY === true, { timeout: 15000 });

  const ffArgs = [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(FPS), '-vcodec', 'mjpeg', '-i', 'pipe:0',
    '-i', 'mix.wav',
    '-map', '0:v:0', '-map', '1:a:0',
    '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv',
    '-c:v', 'libx264', '-profile:v', 'high', '-level:v', '4.2', '-preset', 'medium', '-crf', '16',
    '-maxrate', '15M', '-bufsize', '24M',
    '-g', '48', '-keyint_min', '48', '-sc_threshold', '0', '-bf', '2',
    '-x264-params', 'aq-mode=3:aq-strength=1.1:deblock=-1,-1:colorprim=bt709:transfer=bt709:colormatrix=bt709',
    '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
    '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-ac', '2',
    '-map_metadata', '-1', '-movflags', '+faststart', '-brand', 'isom',
    '-shortest',
    OUT_FINAL,
  ];

  encoder = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'ignore', 'pipe'] });
  encoder.stderr.on('data', (d) => { ffErr += d.toString(); });
  const done = new Promise((res) => encoder.on('close', (code) => res(code)));

  const t0 = performance.now();
  for (let f = 0; f < TOTAL; f++) {
    const t = f / FPS;
    const b64 = await page.evaluate((sec) => {
      window.renderAt(sec);
      return document.getElementById('stage').toDataURL('image/jpeg', 0.96).split(',')[1];
    }, t);
    const buf = Buffer.from(b64, 'base64');
    if (!encoder.stdin.write(buf)) await new Promise((r) => encoder.stdin.once('drain', r));
    if ((f + 1) % 72 === 0 || f === TOTAL - 1) {
      const el = (performance.now() - t0) / 1000;
      console.log(`Rendered ${f + 1}/${TOTAL} (${(((f + 1) / TOTAL) * 100).toFixed(0)}%) | ${el.toFixed(1)}s | ${((f + 1) / el).toFixed(1)} fps`);
    }
  }
  encoder.stdin.end();
  const code = await done;
  if (code !== 0) throw new Error('FFmpeg failed: ' + ffErr);
  console.log('DONE -> ' + OUT_FINAL);
} finally {
  await browser.close();
}
