// "PC 7": one warnet room at 03:00 as a three.js scene — floor, walls, window with rain,
// a row of PC stations (PC 7's screen is a live chat canvas), the counter with two coffees,
// the hanging lamp, the wall clock (03:00 all through the film), and Bimo as one lit billboard.
// update(id, f, camera) poses everything for shot `id` at frame f (pure function of id + f).
import * as THREE from "three";
import { Batch, boxGeo, V, lam } from "./build";
import { ctex, planksHD, beamHD, stoneHD } from "./paint";
import { Pen, bodyFront, fxContact, SKIN, Outfit, Expr } from "./toon";
import { LIGHTS, LOOK } from "./lights";
import { TONE, CHAR, untone } from "./shade";
import { NOINK } from "./ink";
import { Pool, Actor, Fx, blinkAt } from "./cast";
import { FPS, BIMO, CUP1, CUP2, PC7, LAMP, CLOCK, KEYBOARD, camAt, FOREGROUND } from "./story";

// ---------------- Bimo ----------------
const BIMO_OUTFIT: Outfit = { jacket: "#2e3440", pants: "#23262e", boots: "#1a1a1a", hat: "hair", hair: "#1a1512", skin: SKIN, build: "adult" };
const tier = (d: number): [number, number, number] =>
  d < 3.2 ? [1800, 3000, 3.0] : d < 6.5 ? [1080, 1800, 1.8] : d < 16 ? [480, 800, 0.8] : [240, 400, 0.4];
/** Bimo's expression / gaze per beat (t = seconds). Look: -1 down/left, 0 straight, 1 toward the screen. */
const bimoMood = (id: number, t: number): { expr: Expr; look: number; headTilt: number } => {
  switch (id) {
    case 1: return { expr: "neutral", look: 0, headTilt: 0 };
    case 2: return { expr: "neutral", look: 0, headTilt: 0.1 }; // pouring, head slightly down
    case 3: return { expr: "neutral", look: 1, headTilt: 0 };
    case 4: return { expr: "nervous", look: 1, headTilt: 0 };
    case 5: return { expr: t < 21.5 ? "nervous" : "shock", look: 1, headTilt: 0 };
    case 6: return { expr: "neutral", look: 0, headTilt: 0 };
    case 7: return { expr: "nervous", look: -1, headTilt: 0.12 }; // staring at the keyboard
    case 8: return { expr: "relief", look: 0, headTilt: 0 };
    default: return { expr: "neutral", look: 0, headTilt: 0 };
  }
};

// ---------------- chat on the PC 7 screen (diegetic: content inside the world, not a caption) ----------------
// Schedule (seconds): screen flickers on at 10.0, lines type in, Bimo's reply at 39.5, logout fade 41.2-42.0.
const CHAT_W = 512, CHAT_H = 320;
const typeIn = (text: string, t: number, t0: number, cps: number) => {
  const n = Math.max(0, Math.min(text.length, Math.floor((t - t0) * cps)));
  return text.slice(0, n);
};
const wrap2 = (s: string, n: number): [string, string] => {
  if (s.length <= n) return [s, ""];
  const cut = s.lastIndexOf(" ", n);
  return [s.slice(0, cut), s.slice(cut + 1)];
};

type Place = { key: string; draw: (p: Pen) => void; x: number; y: number; z: number; scale?: number; mirror?: boolean; yaw?: number; size?: [number, number, number] };
type FxPlace = { key: string; cw: number; ch: number; draw: (p: Pen) => void; x: number; y: number; z: number; w: number; h: number; flat?: boolean; rot?: number; soft?: boolean };

export class World {
  root = new THREE.Group();
  private pool = new Pool();
  private actors: Actor[] = [];
  private fxs: Fx[] = [];
  private hemi: THREE.HemisphereLight; private sun: THREE.DirectionalLight;
  private fog = new THREE.Fog("#0d1220", 6, 26);
  private chatCv: HTMLCanvasElement; private chatTex: THREE.CanvasTexture; private screenMat: THREE.MeshBasicMaterial;
  private rainTex: THREE.Texture;
  private fgs: { o: THREE.Object3D; a: number; b: number }[] = [];
  private frustum = new THREE.Frustum();
  private m4 = new THREE.Matrix4(); private v = new THREE.Vector3(); private sph = new THREE.Sphere();

  constructor() {
    const R = this.root;
    // ---- lights: the hanging lamp is the key ("sun"), cool hemisphere fill ----
    this.hemi = new THREE.HemisphereLight("#20283d", "#1a1410", 0.35);
    this.sun = new THREE.DirectionalLight("#ffb46a", 2.2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.position.set(-4, 6, 3);
    this.sun.target.position.set(0, 1, -1);
    R.add(this.hemi, this.sun, this.sun.target);

    // ---- room (static batch) ----
    const b = new Batch();
    const floorM = lam("pc7floor", () => ({ map: planksHD(), color: "#9a8a76" }));
    const wallM = lam("pc7wall", () => ({ map: stoneHD("pc7wall", ["#5a5348", "#524c42", "#645c50", "#4c463c"], "#3a352c") }));
    const ceilM = lam("pc7ceil", () => ({ color: "#4a4640" }));
    const deskM = lam("pc7desk", () => ({ map: beamHD(), color: "#7a5c40" }));
    const counterM = lam("pc7counter", () => ({ map: beamHD(), color: "#8a6a48" }));
    const darkM = lam("pc7dark", () => ({ color: "#232028" }));
    const chairM = lam("pc7chair", () => ({ color: "#3a3340" }));
    b.add(boxGeo(V(-5.5, -0.1, -4.5), V(5.5, 0, 4.5), 2), floorM);
    b.add(boxGeo(V(-5.5, 0, -4.6), V(5.5, 3.2, -4.5), 2), wallM); // back wall (PC row)
    b.add(boxGeo(V(-5.6, 0, -4.5), V(-5.5, 3.2, 4.5), 2), wallM); // left wall
    b.add(boxGeo(V(5.5, 0, -4.5), V(5.6, 3.2, 4.5), 2), wallM); // right wall (window is a plane on it)
    b.add(boxGeo(V(-5.5, 0, 4.5), V(5.5, 3.2, 4.6), 2), wallM); // front wall (behind the cameras)
    b.add(boxGeo(V(-5.5, 3.2, -4.5), V(5.5, 3.3, 4.5), 2), ceilM);
    // counter (cashier desk Bimo sits behind)
    b.add(boxGeo(V(-2.6, 0, 1.7), V(1.0, 1.0, 2.1), 1), counterM);
    b.add(boxGeo(V(-2.7, 1.0, 1.65), V(1.1, 1.04, 2.15), 1), counterM);
    // Bimo's chair (behind the counter, seat at 0.45 — his actor card sits on it)
    b.add(boxGeo(V(BIMO[0] - 0.25, 0.42, BIMO[2] - 0.25), V(BIMO[0] + 0.25, 0.5, BIMO[2] + 0.25), 0), chairM);
    b.add(boxGeo(V(BIMO[0] - 0.25, 0.5, BIMO[2] + 0.28), V(BIMO[0] + 0.25, 1.05, BIMO[2] + 0.36), 0), chairM);
    b.add(boxGeo(V(BIMO[0] - 0.22, 0, BIMO[2] - 0.2), V(BIMO[0] - 0.18, 0.42, BIMO[2] + 0.2), 0), darkM);
    b.add(boxGeo(V(BIMO[0] + 0.18, 0, BIMO[2] - 0.2), V(BIMO[0] + 0.22, 0.42, BIMO[2] + 0.2), 0), darkM);
    // Bimo's keyboard on the counter
    b.add(boxGeo(V(KEYBOARD[0] - 0.28, 1.04, KEYBOARD[2] - 0.1), V(KEYBOARD[0] + 0.28, 1.07, KEYBOARD[2] + 0.1)), darkM);
    // PC stations: desk + monitor + keyboard + chair, x = -3.3, -1.1, 1.1, 3.3 (PC 7)
    for (const x of [-3.3, -1.1, 1.1, 3.3]) {
      b.add(boxGeo(V(x - 0.95, 0.72, -3.95), V(x + 0.95, 0.78, -3.15), 1), deskM);
      b.add(boxGeo(V(x - 0.9, 0, -3.9), V(x - 0.82, 0.72, -3.2), 1), deskM);
      b.add(boxGeo(V(x + 0.82, 0, -3.9), V(x + 0.9, 0.72, -3.2), 1), deskM);
      b.add(boxGeo(V(x - 0.31, 0.82, -3.6), V(x + 0.31, 1.24, -3.54), 0), darkM); // monitor body
      b.add(boxGeo(V(x - 0.25, 0.76, -3.3), V(x + 0.25, 0.79, -3.12), 0), darkM); // keyboard slab
      b.add(boxGeo(V(x - 0.25, 0.42, -2.75), V(x + 0.25, 0.5, -2.25), 0), chairM); // chair seat
      b.add(boxGeo(V(x - 0.25, 0.5, -2.78), V(x + 0.25, 1.05, -2.7), 0), chairM); // chair back
      b.add(boxGeo(V(x - 0.22, 0, -2.7), V(x - 0.18, 0.42, -2.3), 0), darkM);
      b.add(boxGeo(V(x + 0.18, 0, -2.7), V(x + 0.22, 0.42, -2.3), 0), darkM);
    }
    b.build(R);

    // ---- dark monitor screens (PC 4/5/6): unlit planes ----
    const offMat = new THREE.MeshBasicMaterial({ color: "#0a0d0c" });
    for (const x of [-3.3, -1.1, 1.1]) {
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.36), offMat);
      s.position.set(x, 1.03, -3.53);
      R.add(s);
    }

    // ---- PC 7 screen: live chat canvas (emissive via colour > 1 so bloom catches it) ----
    this.chatCv = document.createElement("canvas");
    this.chatCv.width = CHAT_W; this.chatCv.height = CHAT_H;
    this.chatTex = new THREE.CanvasTexture(this.chatCv);
    this.chatTex.colorSpace = THREE.SRGBColorSpace;
    this.screenMat = new THREE.MeshBasicMaterial({ map: this.chatTex });
    this.screenMat.color.setRGB(0.1, 0.1, 0.1);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.36), this.screenMat);
    screen.position.set(PC7[0], PC7[1] - 0.32, -3.53);
    R.add(screen);

    // ---- window with rain (right wall) ----
    this.rainTex = ctex("pc7rain", 256, 512, (g, r) => {
      const gr = g.createLinearGradient(0, 0, 0, 512);
      gr.addColorStop(0, "#0d1526"); gr.addColorStop(1, "#070a12");
      g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
      g.strokeStyle = "rgba(160,190,230,0.35)"; g.lineWidth = 2;
      for (let i = 0; i < 26; i++) {
        const x = r() * 256, y = r() * 512, len = 20 + r() * 40;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6, y + len); g.stroke();
      }
    });
    this.rainTex.wrapS = this.rainTex.wrapT = THREE.RepeatWrapping;
    const win = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.4), new THREE.MeshBasicMaterial({ map: this.rainTex }));
    win.position.set(5.48, 1.9, -1.0); win.rotation.y = -Math.PI / 2;
    win.layers.set(NOINK);
    R.add(win);
    // window frame
    const frameM = lam("pc7frame", () => ({ color: "#2c2620" }));
    const fb = new Batch();
    fb.add(boxGeo(V(5.44, 1.16, -2.56), V(5.52, 1.24, 0.56), 0), frameM);
    fb.add(boxGeo(V(5.44, 2.56, -2.56), V(5.52, 2.64, 0.56), 0), frameM);
    fb.add(boxGeo(V(5.44, 1.16, -2.56), V(5.52, 2.64, -2.48), 0), frameM);
    fb.add(boxGeo(V(5.44, 1.16, 0.48), V(5.52, 2.64, 0.56), 0), frameM);
    fb.add(boxGeo(V(5.44, 1.86, -2.56), V(5.52, 1.94, 0.56), 0), frameM);
    fb.build(R);

    // ---- wall clock (03:00, static — the whole film is 3 AM) ----
    const clockTex = ctex("pc7clock", 256, 256, (g) => {
      g.fillStyle = "#0d1220"; g.beginPath(); g.arc(128, 128, 126, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#e8e6df"; g.lineWidth = 5; g.beginPath(); g.arc(128, 128, 122, 0, Math.PI * 2); g.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        g.beginPath(); g.moveTo(128 + Math.cos(a) * 104, 128 + Math.sin(a) * 104); g.lineTo(128 + Math.cos(a) * 114, 128 + Math.sin(a) * 114); g.lineWidth = i % 3 === 0 ? 7 : 3; g.stroke();
      }
      g.strokeStyle = "#e8e6df"; g.lineWidth = 9; g.lineCap = "round";
      g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 62, 128); g.stroke(); // hour hand -> 3
      g.lineWidth = 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 128 - 88); g.stroke(); // minute hand -> 12
      g.fillStyle = "#e8e6df"; g.beginPath(); g.arc(128, 128, 8, 0, Math.PI * 2); g.fill();
    });
    const clock = new THREE.Mesh(new THREE.CircleGeometry(0.28, 40), new THREE.MeshBasicMaterial({ map: clockTex }));
    clock.position.set(CLOCK[0], CLOCK[1], CLOCK[2]);
    clock.layers.set(NOINK);
    R.add(clock);

    // ---- poster on the left wall ----
    const posterTex = ctex("pc7poster", 256, 384, (g) => {
      g.fillStyle = "#1c222c"; g.fillRect(0, 0, 256, 384);
      g.strokeStyle = "#cfe8d8"; g.lineWidth = 6; g.strokeRect(10, 10, 236, 364);
      g.fillStyle = "#cfe8d8"; g.font = "bold 44px monospace"; g.textAlign = "center";
      g.fillText("WARNET", 128, 110);
      g.font = "bold 64px monospace"; g.fillText("24 JAM", 128, 200);
      g.font = "24px monospace"; g.fillStyle = "#8a97a8"; g.fillText("BUKA TERUS", 128, 260);
      g.fillText("KOPI • MIE • GAME", 128, 300);
    });
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.35), new THREE.MeshBasicMaterial({ map: posterTex }));
    poster.position.set(-5.47, 1.9, 0.5); poster.rotation.y = Math.PI / 2;
    poster.layers.set(NOINK);
    R.add(poster);

    // ---- hanging lamp over the counter (emissive bulb -> bloom) ----
    const lampM = lam("pc7lamp", () => ({ color: "#2a4a3a" }));
    const lb = new Batch();
    lb.add(boxGeo(V(LAMP[0] - 0.015, 2.95, LAMP[2] - 0.015), V(LAMP[0] + 0.015, 3.2, LAMP[2] + 0.015), 0), darkM);
    lb.build(R);
    const shadeGeo = new THREE.ConeGeometry(0.28, 0.22, 24, 1, true);
    const shade = new THREE.Mesh(shadeGeo, lampM);
    shade.position.set(LAMP[0], LAMP[1], LAMP[2]);
    R.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.3, 1.2) }));
    bulb.position.set(LAMP[0], LAMP[1] - 0.1, LAMP[2]);
    bulb.layers.set(NOINK);
    R.add(bulb);

    // ---- coffee cups on the counter (cylinders + handles) ----
    // CUP1 has coffee (dark disc); CUP2 is EMPTY — no disc, so the payoff shot (beat 9) reads "kosong".
    const cupM = lam("pc7cup", () => ({ color: "#d8cfc0" }));
    const cb = new Batch();
    for (const [i, c] of [CUP1, CUP2].entries()) {
      const cup = new THREE.CylinderGeometry(0.045, 0.038, 0.09, 20);
      cb.add(cup, cupM, new THREE.Matrix4().makeTranslation(c[0], c[1] + 0.045, c[2]));
      if (i === 0) {
        const coffee = new THREE.CylinderGeometry(0.04, 0.04, 0.012, 20);
        cb.add(coffee, lam("pc7coffee", () => ({ color: "#3a2415" })), new THREE.Matrix4().makeTranslation(c[0], c[1] + 0.088, c[2]));
      }
      cb.add(boxGeo(V(c[0] + 0.038, c[1] + 0.02, c[2] - 0.01), V(c[0] + 0.052, c[1] + 0.07, c[2] + 0.01), 0), cupM);
    }
    cb.build(R);

    // ---- foreground props (toggled per FOREGROUND ranges) ----
    const cupFg = new THREE.Group();
    const cg = new THREE.CylinderGeometry(0.05, 0.042, 0.1, 20);
    const cm = new THREE.Mesh(cg, cupM); cm.position.y = 0.05; cm.castShadow = true;
    cupFg.add(cm);
    cupFg.visible = false;
    R.add(cupFg);
    const phoneFg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.32), darkM);
    phoneFg.castShadow = true; phoneFg.visible = false;
    R.add(phoneFg);
    for (const fg of FOREGROUND) {
      const o = fg.prop === "cupFg" ? cupFg : phoneFg;
      o.position.set(fg.pos[0], fg.pos[1], fg.pos[2]);
      o.rotation.y = fg.yaw ?? 0;
      o.scale.setScalar(fg.s ?? 1);
      this.fgs.push({ o, a: fg.a, b: fg.b });
    }
  }

  private actor(i: number) { while (this.actors.length <= i) this.actors.push(new Actor(this.root)); return this.actors[i]; }
  private fx(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  /** draw the PC 7 chat into the screen canvas for story time t (seconds). Returns screen brightness 0..1.
   *  Screen flickers ON at t=2.0 (beat 1 hook — STORY.md beat 1 already shows "1 layar nyala"). */
  private drawChat(t: number): number {
    const g = this.chatCv.getContext("2d")!;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = "#14231b"; g.fillRect(0, 0, CHAT_W, CHAT_H);
    if (t < 2.0) return 0; // off: standby dot only
    const flick = t < 2.6 ? (Math.sin(t * 40) > -0.2 ? 1 : 0.25) : 1;
    if (flick < 1) { g.fillStyle = `rgba(207,232,216,${0.1 * flick})`; g.fillRect(0, 0, CHAT_W, CHAT_H); return flick * 0.4; }
    let fade = 1;
    if (t >= 41.2) fade = Math.max(0, 1 - (t - 41.2) / 0.8); // logout fade
    if (fade <= 0) return 0;
    g.globalAlpha = fade;
    // header
    g.fillStyle = "#1a2f24"; g.fillRect(0, 0, CHAT_W, 44);
    g.fillStyle = "#7ddba8"; g.beginPath(); g.arc(28, 22, 7, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#cfe8d8"; g.font = "bold 22px monospace"; g.textAlign = "left";
    g.fillText("dika_07", 46, 30);
    g.fillStyle = "#5a6a60"; g.font = "16px monospace"; g.fillText("online", 430, 29);
    // chat lines (typed progressively)
    const lines: { text: string; t0: number; cps: number; me: boolean }[] = [
      { text: "masih main game itu?", t0: 14.0, cps: 14, me: false },
      { text: "lu yang tiap malem nyeduhin kopi dua gelas, kan?", t0: 20.0, cps: 13, me: false },
      { text: "gw udah boleh pulang belum?", t0: 33.0, cps: 14, me: false },
      { text: "boleh. pulang ya, Dik.", t0: 39.5, cps: 14, me: true },
    ];
    let y = 78;
    g.font = "20px monospace";
    for (const ln of lines) {
      const shown = typeIn(ln.text, t, ln.t0, ln.cps);
      if (!shown) continue;
      const [l1, l2] = wrap2(shown, 30);
      const h = l2 ? 66 : 38;
      const w = Math.max(g.measureText(l1).width, g.measureText(l2).width) + 24;
      const x = ln.me ? CHAT_W - 16 - w : 16;
      g.fillStyle = ln.me ? "#3a2c14" : "#1d3a2a";
      g.beginPath();
      g.roundRect(x, y, w, h, 10);
      g.fill();
      g.fillStyle = ln.me ? "#ffd9a0" : "#b8f0cd";
      g.fillText(l1, x + 12, y + 26);
      if (l2) g.fillText(l2, x + 12, y + 54);
      y += h + 12;
    }
    // typing dots while a line is being typed
    const typing = (t >= 10.6 && t < 14) || (t >= 15.8 && t < 20) || (t >= 24 && t < 33) || (t >= 35.2 && t < 39.5);
    if (typing) {
      const active = Math.floor(t * 3) % 3;
      for (let i = 0; i < 3; i++) {
        g.fillStyle = i === active ? "rgba(207,232,216,0.95)" : "rgba(207,232,216,0.35)";
        g.beginPath(); g.arc(30 + i * 20, y + 12, 5, 0, Math.PI * 2); g.fill();
      }
    }
    g.globalAlpha = 1;
    return fade;
  }

  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / FPS, L = LIGHTS.night, K = LOOK.night;
    // ---- camera ----
    const c = camAt(id, f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = 0.2; cam.far = 1500; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const focus = V(...c.look), dist = cam.position.distanceTo(focus);
    cam.layers.enable(NOINK);
    // ---- light rig: lamp key (fixed — the lamp is in the room), two-tone uniforms, shadow fit ----
    this.hemi.color.set(L.sky); this.hemi.groundColor.set(L.ground); this.hemi.intensity = L.hemiI;
    this.sun.color.set(L.sunCol); this.sun.intensity = L.sunI;
    const Rr = Math.max(8, Math.min(14, dist * 1.15 + 7));
    const sc = this.sun.shadow.camera;
    sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 1; sc.far = 40; sc.updateProjectionMatrix();
    this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...K.bounce); TONE.uSat.value = K.sat;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad;
    CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    // ---- fog (dark, room-scale) ----
    untone(L.fog, this.fog.color); this.fog.near = L.fogNear; this.fog.far = L.fogFar;
    scene.fog = this.fog; scene.background = null;
    // ---- rain falls on the window ----
    this.rainTex.offset.y = -t * 0.08;
    // ---- PC 7 screen: redraw chat, drive the emissive colour (bloom catches values > 1) ----
    const bright = this.drawChat(t);
    this.chatTex.needsUpdate = true;
    this.screenMat.color.setRGB(0.15 + 2.2 * bright, 0.15 + 2.6 * bright, 0.15 + 2.3 * bright);
    // ---- foreground props ----
    for (const g of this.fgs) g.o.visible = f >= g.a && f < g.b;
    // ---- cast ----
    const places: Place[] = [];
    const fxs: FxPlace[] = [];
    const mood = bimoMood(id, t);
    const showBimo = id !== 6 && id !== 7 && id !== 9; // beat 6 is the empty chair, beat 7 is the keyboard CU (hands only — his face kept intruding at the frame edge), beat 9 is the cup CU
    if (showBimo) {
      const d = cam.position.distanceTo(new THREE.Vector3(BIMO[0], BIMO[1] + 1.2, BIMO[2]));
      const [w, h, k] = tier(d);
      const blink = blinkAt(t, 7);
      places.push({
        key: `B|${mood.expr}|${mood.look}|${mood.headTilt}|${blink}|${w}`,
        x: BIMO[0], y: BIMO[1], z: BIMO[2],
        yaw: Math.atan2(cam.position.x - BIMO[0], cam.position.z - BIMO[2]),
        draw: (p) => bodyFront(p, BIMO_OUTFIT, { mode: "sit", expr: mood.expr, look: mood.look, blink, headTilt: mood.headTilt, light: -0.9, seed: 3, facing: 0 }),
        size: [w, h, k],
      });
      // soft contact blob under his chair (counter hides the legs; the blob grounds the seat)
      fxs.push({ key: "blob|contact|#33333f", cw: 128, ch: 128, draw: (p) => fxContact(p, "#33333f"), x: BIMO[0], y: 0.022, z: BIMO[2], w: 1.1, h: 0.85, flat: true });
    }
    // steam over the cups (soft cards sitting right on the cup rims; cup 2 goes cold in beat 9 — the payoff shot)
    const steamDraw = (seed: number) => (p: Pen) => {
      p.g.strokeStyle = "rgba(232,230,223,0.4)"; p.g.lineWidth = 3; p.g.lineCap = "round";
      for (let i = 0; i < 3; i++) {
        const x = 60 + i * 40 + Math.sin(t * 1.4 + seed + i) * 6;
        p.g.beginPath(); p.g.moveTo(x, 120); p.g.bezierCurveTo(x + 10, 80, x - 8, 50, x + 4, 12); p.g.stroke();
      }
    };
    if (id !== 9) {
      fxs.push({ key: `steam1|${Math.floor(t * 2)}`, cw: 160, ch: 140, draw: steamDraw(1), x: CUP1[0], y: CUP1[1] + 0.15, z: CUP1[2], w: 0.16, h: 0.14, soft: true });
      fxs.push({ key: `steam2|${Math.floor(t * 2)}`, cw: 160, ch: 140, draw: steamDraw(5), x: CUP2[0], y: CUP2[1] + 0.15, z: CUP2[2], w: 0.16, h: 0.14, soft: true });
    } else {
      fxs.push({ key: `steam1|${Math.floor(t * 2)}`, cw: 160, ch: 140, draw: steamDraw(1), x: CUP1[0], y: CUP1[1] + 0.15, z: CUP1[2], w: 0.16, h: 0.14, soft: true });
    }
    // typing hands over the keyboard (beats 7-8): Bimo's hands freeze mid-type, then pull back
    if (id === 7 || id === 8) {
      const lift = id === 8 ? 0.05 : 0;
      fxs.push({
        key: `hands|${id}`, cw: 600, ch: 300,
        draw: (p) => {
          p.poly([[60, 240], [540, 240], [540, 280], [60, 280]], "#232028", 8); // keyboard strip
          for (const hx of [180, 420]) {
            p.ell(hx, 150, 70, 55, "#ffe2c2", 10); // palm
            for (let i = 0; i < 4; i++) p.line([[hx - 45 + i * 30, 110], [hx - 45 + i * 30, 78]], "#ffe2c2", 16); // fingers
          }
        },
        x: KEYBOARD[0], y: KEYBOARD[1] + 0.05 + lift, z: KEYBOARD[2], w: 0.62, h: 0.31, flat: true, rot: 0,
      });
    }
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    let ai = 0;
    const used: Actor[] = [];
    for (const p of places) {
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y + 1.1, p.z), 3.5))) continue;
      const a = this.actor(ai++);
      const [w, h, k] = p.size ?? [300, 500, 0.5];
      a.r = this.pool.req(p.key, w, h, k, p.draw);
      a.mesh.visible = true;
      a.mesh.position.set(p.x, p.y, p.z);
      a.mesh.rotation.set(0, p.yaw ?? Math.atan2(cam.position.x - p.x, cam.position.z - p.z), 0);
      a.mesh.scale.set(1, 1, 1);
      used.push(a);
    }
    for (let i = ai; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    let fi = 0;
    const fused: Fx[] = [];
    for (const p of fxs) {
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y, p.z), Math.max(p.w, p.h)))) continue;
      const e = this.fx(fi++);
      e.r = this.pool.req(p.key, p.cw, p.ch, 1, p.draw);
      e.use(!!p.soft);
      e.mesh.visible = true;
      e.mesh.position.set(p.x, p.y, p.z);
      if (p.flat) e.mesh.rotation.set(-Math.PI / 2, 0, p.rot ?? 0);
      else { e.mesh.quaternion.copy(cam.quaternion); e.mesh.rotateZ(p.rot ?? 0); }
      e.mesh.scale.set(p.w, p.h, 1);
      fused.push(e);
    }
    for (let i = fi; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    this.pool.flush();
    for (const a of used) a.bind();
    for (const e of fused) e.bind();
    return focus;
  }
}
