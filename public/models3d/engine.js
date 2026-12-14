/* Bộ dựng mô hình 3D dùng three.js (WebGL).
   Một WebGLRenderer dùng chung cho mọi mô hình: vẽ từng cảnh rồi chép sang canvas 2D của mô hình đó,
   nên trang Sổ tay mở nhiều mô hình cùng lúc vẫn không vượt giới hạn WebGL context. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/CSS2DRenderer.js';
import { LAND } from './land.js';

export { THREE };
const DEFS = new Map();
/** Đăng ký mô hình: def(id, { view, anim, setup(ctx) → frame(dt, ctx)? }) */
export const def = (id, d) => DEFS.set(id, d);

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const V = (a) => (a instanceof THREE.Vector3 ? a.clone() : new THREE.Vector3(...a));
const SVG = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = {
  play: SVG('<polygon points="6 3 20 12 6 21 6 3"/>'),
  pause: SVG('<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>'),
  reset: SVG('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>'),
  plus: SVG('<path d="M5 12h14"/><path d="M12 5v14"/>'),
  minus: SVG('<path d="M5 12h14"/>'),
  prev: SVG('<path d="m15 18-6-6 6-6"/>'),
  next: SVG('<path d="m9 18 6-6-6-6"/>'),
};

/* ---------- Renderer dùng chung ---------- */
let R = null, RW = 0, RH = 0;
function shared() {
  if (R) return R;
  R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.setPixelRatio(1);
  R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.0;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
  R.setClearColor(0x000000, 0); R.localClippingEnabled = true;
  return R;
}
function renderTo(inst) {
  const r = shared(), { w, h } = inst;
  if (w > RW || h > RH) { RW = Math.max(RW, w); RH = Math.max(RH, h); r.setSize(RW, RH, false); }
  r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true);
  r.clear(); r.render(inst.scene, inst.camera);
  const c = inst.ctx2d; c.clearRect(0, 0, w, h);
  c.drawImage(r.domElement, 0, RH - h, w, h, 0, 0, w, h);
  inst.labels.render(inst.scene, inst.camera);
}

/* ---------- Kết cấu bề mặt Trái Đất (vẽ từ đường bờ biển Natural Earth) ---------- */
/* Bản đồ đất liền: xem land.js (Natural Earth) */
export const isLand = (lat, lon) => {
  const { W, H, land } = earthBase();
  const x = Math.floor(((((lon + 90) % 360) + 360) % 360) / 360 * W) % W, y = Math.max(0, Math.min(H - 1, Math.floor((90 - lat) / 180 * H)));
  return land[y * W + x] > 0.5;
};
const texCache = new Map();
/* Bề mặt Trái Đất vẽ trên CPU. Trước đây 2048×1024 mất ~2,2 s và chặn trang; nay 1024×512, phần mặt nạ lục địa
   và nhiễu tính một lần (EARTH_BASE) rồi dùng chung cho mọi kiểu tô màu, phép trộn màu tính bằng số. */
const TW = 1024, TH = 512, TS = 2048 / TW; // TS: giữ nguyên hoa văn nhiễu như bản 2048 px
let EARTH_BASE = null;
function earthBase() {
  if (EARTH_BASE) return EARTH_BASE;
  const W = TW, H = TH;
  // x = (kinh độ + 90)/360·W: khớp UV của SphereGeometry với sph(); vẽ thêm một bản lệch +W để phủ chỗ nối 180°
  const drawLand = (blur) => {
    const m = document.createElement('canvas'); m.width = W; m.height = H;
    const mc = m.getContext('2d', { willReadFrequently: true });
    mc.fillStyle = '#000'; mc.fillRect(0, 0, W, H); mc.filter = blur ? `blur(${blur}px)` : 'none'; mc.fillStyle = '#fff';
    mc.beginPath();
    for (const off of [0, W]) for (const r of LAND) {
      for (let i = 0; i < r.length; i += 2) {
        const x = ((r[i] / 10 + 90) / 360) * W + off, y = ((90 - r[i + 1] / 10) / 180) * H;
        if (i) mc.lineTo(x, y); else mc.moveTo(x, y);
      }
      mc.closePath();
    }
    mc.fill('evenodd');
    const px = mc.getImageData(0, 0, W, H).data, out = new Float32Array(W * H);
    for (let j = 0; j < out.length; j++) out[j] = px[j * 4] / 255;
    return out;
  };
  const land = drawLand(0.6), coast = drawLand(5); // coast: vùng nước nông sáng dần ra xa bờ
  // nhiễu màu tính ở nửa độ phân giải rồi lấy mẫu lại (đủ mịn, nhanh gấp 4 lần)
  const n1 = (x, y) => Math.sin(x * 0.055 + Math.sin(y * 0.035) * 3) * Math.cos(y * 0.065 + Math.sin(x * 0.025) * 2);
  const noise = (x, y) => n1(x, y) * 0.65 + n1(x * 2.7 + 17, y * 2.7 + 9) * 0.35;
  const hw = W / 2, hh = H / 2, nzH = new Float32Array(hw * hh), grH = new Float32Array(hw * hh);
  for (let y = 0; y < hh; y++) for (let x = 0; x < hw; x++) { const X = x * TS * 2, Y = y * TS * 2, j = y * hw + x; nzH[j] = noise(X * 1.7 + 5, Y * 1.7); grH[j] = 1 + noise(X * 3, Y * 3) * 0.05; }
  const nz = new Float32Array(W * H), gr = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const j = (y >> 1) * hw + (x >> 1); nz[y * W + x] = nzH[j]; gr[y * W + x] = grH[j]; }
  return (EARTH_BASE = { W, H, land, coast, nz, gr });
}
const smooth = (a, b, t) => { const k = t <= a ? 0 : t >= b ? 1 : (t - a) / (b - a); return k * k * (3 - 2 * k); };
const hexRGB = (s) => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
/* Thủ đô Hà Nội và hai quần đảo Hoàng Sa, Trường Sa của Việt Nam (vĩ độ, kinh độ): chỉ đánh dấu trên bề mặt, không ghi chữ */
export const VN_MARKS = {
  hanoi: [21.03, 105.85],
  hoangSa: [16.5, 112.0], // trải khoảng 15,7–17,1° B, 111,2–112,9° Đ
  truongSa: [10.0, 114.3], // trải khoảng 6,5–12° B, 111,5–117,8° Đ
};
const texXY = (lat, lon, W, H) => [((((lon + 90) % 360) + 360) % 360) / 360 * W, (90 - lat) / 180 * H];
function paintVN(g, W, H) {
  const k = W / 1024;
  // quần đảo: cụm chấm đảo nhỏ trong vòng nét đứt
  const islands = (lat, lon, rx, ry, dots) => {
    const [x, y] = texXY(lat, lon, W, H);
    g.save(); g.setLineDash([2.5 * k, 2 * k]); g.lineWidth = 1.6 * k; g.strokeStyle = 'rgba(255,255,255,.9)';
    g.beginPath(); g.ellipse(x, y, rx * k, ry * k, 0, 0, Math.PI * 2); g.stroke(); g.restore();
    g.fillStyle = '#f4d35e';
    for (const [dx, dy] of dots) { g.beginPath(); g.arc(x + dx * k, y + dy * k, 1.5 * k, 0, Math.PI * 2); g.fill(); }
  };
  islands(...VN_MARKS.hoangSa, 7, 6, [[-3, -1], [-1, 2], [1, -2], [3, 1], [0, 0], [2, 3]]);
  islands(...VN_MARKS.truongSa, 10, 9, [[-6, 3], [-4, -2], [-2, 4], [0, -4], [1, 1], [3, -1], [4, 4], [6, -3], [-1, -1], [5, 1]]);
  // ngôi sao đỏ viền trắng ở Hà Nội
  const [x, y] = texXY(...VN_MARKS.hanoi, W, H), R = 8 * k, r = R * 0.42;
  g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r : R; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  g.closePath(); g.fillStyle = '#da251d'; g.fill(); g.lineWidth = 1.6 * k; g.strokeStyle = '#ffde00'; g.stroke();
}
/** Kết cấu Trái Đất. color(lat, lon, land) → '#rrggbb' để tô riêng (ví dụ theo sinh đới).
 *  o.latOnly: màu chỉ phụ thuộc vĩ độ và đất/biển, cho phép nhớ màu theo từng hàng ảnh (nhanh hơn nhiều). */
export function earthTexture(key = 'default', color, o = {}) {
  if (texCache.has(key)) return texCache.get(key);
  const { W, H, land: LM, coast, nz, gr } = earthBase();
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(W, H), d = img.data;
  const hexCache = new Map(), rgbOf = (s) => { let c = hexCache.get(s); if (!c) hexCache.set(s, (c = hexRGB(s))); return c; };
  let r = 0, g = 0, b = 0;
  const mixTo = (R, G, B, t) => { r += (R - r) * t; g += (G - g) * t; b += (B - b) * t; };
  for (let y = 0; y < H; y++) {
    const lat = 90 - ((y + 0.5) / H) * 180, alat = Math.abs(lat);
    let rowLand = null, rowSea = null; // màu nhớ theo hàng khi latOnly
    for (let x = 0; x < W; x++) {
      const j = y * W + x, i = j * 4, land = LM[j] > 0.5, vv = land ? 0.5 + LM[j] * 0.5 : coast[j] * 0.5;
      if (color) {
        let c;
        if (o.latOnly) c = land ? (rowLand ||= rgbOf(color(lat, 0, true))) : (rowSea ||= rgbOf(color(lat, 0, false)));
        else c = rgbOf(color(lat, (((x / W) * 360 - 90 + 540) % 360) - 180, land));
        r = c[0]; g = c[1]; b = c[2];
      } else {
        const al = alat + nz[j] * 4;
        if (!land) {
          if (alat > 50) { r = 40; g = 116; b = 170; } else { r = 28; g = 128; b = 196; }
          mixTo(92, 184, 226, smooth(0.25, 0.5, vv)); // nước nông ven bờ sáng hơn
          mixTo(214, 232, 242, smooth(70, 76, al));
        } else {
          const lon = (((x / W) * 360 - 90 + 540) % 360) - 180, t = smooth(40, 60, al), ln = lon + nz[j] * 8;
          r = 104 + (86 - 104) * t; g = 172 + (132 - 172) * t; b = 70 + (78 - 70) * t;
          const desert = smooth(12, 17, al) * (1 - smooth(30, 35, al)) * smooth(-28, -12, ln) * (1 - smooth(50, 66, ln));
          mixTo(214, 186, 124, desert * 0.95);
          mixTo(238, 243, 246, smooth(64, 70, al));
          mixTo(70, 128, 58, smooth(0.55, 0.9, vv) * 0.18); // nội địa đậm hơn một chút
        }
      }
      const k = gr[j]; d[i] = r * k; d[i + 1] = g * k; d[i + 2] = b * k; d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  if (o.vn !== false) paintVN(ctx, W, H);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  texCache.set(key, t); return t;
}
/** điểm trên mặt cầu: lat/lon độ, y hướng lên, lon 0 ở +z, lon dương về +x */
export const sph = (lat, lon, r = 1) => { const a = (lat * Math.PI) / 180, b = (lon * Math.PI) / 180; return new THREE.Vector3(r * Math.cos(a) * Math.sin(b), r * Math.sin(a), r * Math.cos(a) * Math.cos(b)); };

/* ---------- Gắn mô hình vào trang ---------- */
const INST = new Set();
const ease = (x) => 1 - Math.pow(1 - x, 3);

export function mount(host) {
  const id = host.dataset.model, meta = window.MODELS3D.byId(id), d = DEFS.get(id);
  if (!meta || !d) { host.innerHTML = '<p class="m3-cap">Chưa có mô hình này.</p>'; return; }
  host.innerHTML = `<div class="m3-stage"><canvas role="img" aria-label="Mô hình 3D: ${meta.title}. Kéo để xoay."></canvas><div class="m3-labels"></div><div class="m3-tip" hidden></div>
    <div class="m3-tools"><button type="button" class="m3-icon" data-act="in" aria-label="Phóng to">${IC.plus}</button><button type="button" class="m3-icon" data-act="out" aria-label="Thu nhỏ">${IC.minus}</button><button type="button" class="m3-icon" data-act="reset" aria-label="Về góc ban đầu">${IC.reset}</button></div>
    <span class="m3-hint">Kéo để xoay · chạm số để xem chi tiết</span></div><div class="m3-ctrl"></div><div class="m3-cap" aria-live="polite"></div>`;
  const stage = host.querySelector('.m3-stage'), cv = stage.querySelector('canvas'), ctrl = host.querySelector('.m3-ctrl'), capEl = host.querySelector('.m3-cap'), tip = stage.querySelector('.m3-tip');
  const view = { pos: [6, 4, 8], target: [0, 0, 0], fov: 35, min: 2, max: 40, ...(d.view || {}) };

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(view.fov, 4 / 3, 0.05, 500);
  camera.position.copy(V(view.pos));
  const controls = new OrbitControls(camera, cv);
  controls.target.copy(V(view.target)); controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.enablePan = false; controls.enableZoom = false; controls.rotateSpeed = 0.7; controls.zoomSpeed = 0.7;
  controls.minDistance = view.min; controls.maxDistance = view.max;
  if (view.minPolar != null) controls.minPolarAngle = view.minPolar;
  if (view.maxPolar != null) controls.maxPolarAngle = view.maxPolar;
  controls.update();
  // cuộn chuột chỉ phóng to khi đã bấm vào mô hình, tránh kẹt khi cuộn trang
  cv.addEventListener('pointerdown', () => { controls.enableZoom = true; });
  stage.addEventListener('pointerleave', () => { controls.enableZoom = false; tip.hidden = true; });

  // ánh sáng kiểu sa bàn: trời + đèn chính có bóng + đèn phụ
  const hemi = new THREE.HemisphereLight(0xffffff, 0xb8a58c, 1.55); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 2.3); key.position.set(6, 10, 7); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 4;
  const sz = view.shadow || 8; Object.assign(key.shadow.camera, { left: -sz, right: sz, top: sz, bottom: -sz, near: 0.5, far: 60 });
  scene.add(key, key.target);
  const fill = new THREE.DirectionalLight(0xdfe8ff, 0.45); fill.position.set(-6, 3, -5); scene.add(fill);

  const labels = new CSS2DRenderer({ element: stage.querySelector('.m3-labels') });
  const ctx2d = cv.getContext('2d');
  const inst = { host, scene, camera, controls, labels, ctx2d, w: 0, h: 0, visible: false, frame: null, state: { playing: !!d.anim && !reduced() }, picks: [], flows: [], anims: [], spots: [] };

  /* ---- giao diện điều khiển ---- */
  const syncers = [];
  const ui = {
    button(text, fn) { const b = document.createElement('button'); b.type = 'button'; b.className = 'm3-btn'; b.innerHTML = text; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', fn); ctrl.append(b); return b; },
    toggle(text, on, fn) { const b = ui.button(text, () => { on = !on; b.setAttribute('aria-pressed', on); fn(on); }); b.setAttribute('aria-pressed', on); return b; },
    /** nhóm nút chọn một: seg(['A','B'], 0, (i) => …) */
    seg(names, sel, fn) {
      const g = document.createElement('div'); g.className = 'm3-seg'; g.setAttribute('role', 'group'); ctrl.append(g);
      const bs = names.map((n, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'm3-btn'; b.innerHTML = n; b.addEventListener('click', () => set(i, true)); g.append(b); return b; });
      const set = (i, user) => { sel = i; bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); if (user) fn(i); };
      set(sel, false); return { set: (i) => set(i, true), get: () => sel, buttons: bs };
    },
    play(text = 'Chuyển động') {
      const b = ui.button('', () => { inst.state.playing = !inst.state.playing; ui.sync(); }); b.classList.add('m3-play');
      syncers.push(() => { b.innerHTML = inst.state.playing ? `${IC.pause}<span>Dừng</span>` : `${IC.play}<span>${text}</span>`; b.setAttribute('aria-pressed', inst.state.playing); });
      ui.sync(); return b;
    },
    /** thanh trượt: range('Nhãn', min, max, giá trị, fn, { step, unit, stop }) */
    range(label, min, max, val, fn, o = {}) {
      const w = document.createElement('label'); w.className = 'm3-field';
      w.innerHTML = `<span class="m3-flabel">${label}</span><input type="range" class="m3-range" min="${min}" max="${max}" step="${o.step || 1}" value="${val}"><output class="m3-out"></output>`;
      const r = w.querySelector('input'), out = w.querySelector('output');
      const show = () => { out.textContent = o.format ? o.format(Number(r.value)) : `${Number(r.value).toLocaleString('vi-VN')}${o.unit || ''}`; };
      r.addEventListener('input', () => { if (o.stop) { inst.state.playing = false; ui.sync(); } show(); fn(Number(r.value)); });
      show(); ctrl.append(w); return { el: r, set(v) { r.value = v; show(); fn(Number(v)); } };
    },
    /** các bước của một quá trình: steps(['Bước 1', …], (i) => …) */
    steps(names, fn, start = 0) {
      const g = document.createElement('div'); g.className = 'm3-steps';
      g.innerHTML = `<button type="button" class="m3-icon" aria-label="Bước trước">${IC.prev}</button><span class="m3-stepname"></span><button type="button" class="m3-icon" aria-label="Bước sau">${IC.next}</button>`;
      const [pv, nm, nx] = [g.children[0], g.children[1], g.children[2]]; let i = start;
      const go = (k, user = true) => { i = (k + names.length) % names.length; nm.innerHTML = `<b>${i + 1}/${names.length}</b> ${names[i]}`; fn(i, user); };
      pv.addEventListener('click', () => { inst.state.playing = false; ui.sync(); go(i - 1); });
      nx.addEventListener('click', () => { inst.state.playing = false; ui.sync(); go(i + 1); });
      ctrl.append(g); go(start, false); return { go, get: () => i, count: names.length };
    },
    sync() { syncers.forEach((f) => f()); },
  };

  /* ---- chú thích ---- */
  let baseCap = '', activeSpot = null;
  const cap = (html) => { capEl.innerHTML = html; };
  const base = (html) => { baseCap = html; if (!activeSpot) cap(html); };

  /* ---- camera ---- */
  let fly = null;
  const homeView = { pos: V(view.pos), target: V(view.target) };
  const focus = (v, ms = 750) => { fly = { t: 0, ms, p0: camera.position.clone(), t0: controls.target.clone(), p1: V(v.pos), t1: V(v.target || controls.target) }; };
  const zoomBy = (k) => { const dir = camera.position.clone().sub(controls.target); const L = THREE.MathUtils.clamp(dir.length() * k, view.min, view.max); focus({ pos: controls.target.clone().add(dir.setLength(L)), target: controls.target.clone() }, 300); };
  stage.querySelector('.m3-tools').addEventListener('click', (e) => {
    const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return;
    if (a === 'reset') { focus(homeView); clearSpot(); } else zoomBy(a === 'in' ? 0.8 : 1.25);
  });
  cv.addEventListener('dblclick', () => { focus(homeView); clearSpot(); });

  /* ---- chọn vật bằng chuột ---- */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let down = null;
  const hit = (e) => {
    const r = cv.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const vis = inst.picks.filter((p) => p.obj.visible !== false && isShown(p.obj));
    const hits = ray.intersectObjects(vis.map((p) => p.obj), true);
    if (!hits.length) return null;
    let o = hits[0].object; while (o && !o.userData.pick) o = o.parent; return o?.userData.pick || null;
  };
  const isShown = (o) => { let x = o; for (; x.parent; x = x.parent) if (!x.visible) return false; return x === scene; };
  cv.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
  cv.addEventListener('pointermove', (e) => {
    if (e.buttons || !inst.picks.length) return;
    const p = hit(e); cv.style.cursor = p ? 'pointer' : '';
    if (p) { const r = stage.getBoundingClientRect(); tip.hidden = false; tip.textContent = p.title; tip.style.left = `${e.clientX - r.left + 14}px`; tip.style.top = `${e.clientY - r.top + 10}px`; } else tip.hidden = true;
  });
  cv.addEventListener('click', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return;
    const p = hit(e); if (!p) return;
    clearSpot(); cap(`<b>${p.title}.</b> ${p.html}`); p.fn?.();
  });

  /* ---- điểm chạm đánh số ---- */
  function clearSpot() { if (activeSpot) activeSpot.el.setAttribute('aria-pressed', 'false'); activeSpot = null; cap(baseCap); }

  /* ---- vật liệu & khối hình ---- */
  const mcache = new Map();
  const mat = (color, o = {}) => {
    if (color && color.isMaterial) return color;
    const { parent, map, ...ko } = o; const k = JSON.stringify([color, ko, map ? map.uuid : 0]); if (!o.fresh && mcache.has(k)) return mcache.get(k);
    const m = new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.78, metalness: o.metal ?? 0, flatShading: !!o.flat, side: o.side ?? THREE.FrontSide });
    if (o.opacity != null && o.opacity < 1) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = !!o.depthWrite; }
    if (o.emissive) { m.emissive = new THREE.Color(o.emissive === true ? color : o.emissive); m.emissiveIntensity = o.glow ?? 1; }
    if (o.vertexColors) m.vertexColors = true;
    if (o.map) m.map = o.map;
    if (!o.fresh) mcache.set(k, m); return m;
  };
  const place = (mesh, pos, o = {}) => {
    if (pos) mesh.position.copy(V(pos));
    mesh.castShadow = o.shadow !== false && !(o.opacity < 1); mesh.receiveShadow = o.receive !== false;
    (o.parent || scene).add(mesh); return mesh;
  };
  const M = (geo, color, pos, o = {}) => place(new THREE.Mesh(geo, mat(color, o)), pos, o);

  const ctx = {
    THREE, scene, camera, controls, key, hemi, fill, ui, state: inst.state, host, stage,
    cap, base, focus, mat, sph, earthTexture, isLand, V,
    ink: () => getComputedStyle(host).color,
    group(pos, parent) { const g = new THREE.Group(); if (pos) g.position.copy(V(pos)); (parent || scene).add(g); return g; },
    mesh: (geo, color, pos, o) => M(geo, color, pos, o),
    box: (w, h, dd, color, pos, o) => M(new THREE.BoxGeometry(w, h, dd), color, pos, o),
    /** hộp bo góc nhẹ cho cảm giác sa bàn */
    slab(w, h, dd, color, pos, o = {}) {
      const r = Math.min(o.radius ?? 0.06, w / 4, h / 4, dd / 4), s = new THREE.Shape(), x = -w / 2, y = -dd / 2;
      s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + dd - r); s.quadraticCurveTo(x + w, y + dd, x + w - r, y + dd); s.lineTo(x + r, y + dd); s.quadraticCurveTo(x, y + dd, x, y + dd - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
      const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: 0, bevelSegments: 3, curveSegments: 6 });
      g.rotateX(-Math.PI / 2); g.translate(0, -h / 2 + r, 0); return M(g, color, pos, o);
    },
    sphere: (r, color, pos, o = {}) => M(new THREE.SphereGeometry(r, o.seg || 48, Math.round((o.seg || 48) * 0.66)), color, pos, o),
    cyl: (rt, rb, h, color, pos, o = {}) => M(new THREE.CylinderGeometry(rt, rb, h, o.seg || 32, 1, !!o.open), color, pos, o),
    cone: (r, h, color, pos, o = {}) => M(new THREE.ConeGeometry(r, h, o.seg || 24), color, pos, o),
    torus: (R0, r, color, pos, o = {}) => M(new THREE.TorusGeometry(R0, r, 16, o.seg || 96, o.arc || Math.PI * 2), color, pos, o),
    /** quả địa cầu có kết cấu Trái Đất */
    globe(r = 1, o = {}) {
      const m = M(new THREE.SphereGeometry(r, 96, 64), mat(null, { map: o.tex || earthTexture(), rough: 0.9, fresh: true }), o.pos, o); m.material.color.set(0xffffff);
      return m;
    },
    /** địa hình: terrain({ w, d, seg, height(x,z), color(x,z,y) → hex, base, side }) */
    terrain(o) {
      const { w = 10, d: dd = 6, seg = 120, height = () => 0, color = () => '#7cc644', base = 1, side = '#8a6a4f', pos } = o;
      const segZ = Math.round(seg * dd / w), g = new THREE.PlaneGeometry(w, dd, seg, segZ); g.rotateX(-Math.PI / 2);
      const p = g.attributes.position, cols = [], c = new THREE.Color();
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = height(x, z); p.setY(i, y); c.set(color(x, z, y)).convertSRGBToLinear(); cols.push(c.r, c.g, c.b); }
      g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.computeVertexNormals();
      const grp = ctx.group(pos); const top = new THREE.Mesh(g, mat('#ffffff', { vertexColors: true, rough: 0.9 })); top.castShadow = top.receiveShadow = true; grp.add(top);
      // vách mặt cắt bốn phía
      const wall = (pts) => { const sh = new THREE.BufferGeometry(); const v = []; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; v.push(a.x, a.y, a.z, b.x, b.y, b.z, b.x, -base, b.z, a.x, a.y, a.z, b.x, -base, b.z, a.x, -base, a.z); } sh.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); sh.computeVertexNormals(); const m = new THREE.Mesh(sh, mat(o.sideMat || side, { side: THREE.DoubleSide })); m.receiveShadow = true; grp.add(m); };
      const edge = (fx, fz, n) => [...Array(n + 1)].map((_, i) => { const [x, z] = [fx(i / n), fz(i / n)]; return new THREE.Vector3(x, height(x, z), z); });
      wall(edge((t) => -w / 2 + t * w, () => dd / 2, seg)); wall(edge((t) => w / 2 - t * w, () => -dd / 2, seg));
      wall(edge(() => w / 2, (t) => dd / 2 - t * dd, segZ)); wall(edge(() => -w / 2, (t) => -dd / 2 + t * dd, segZ));
      const bot = new THREE.Mesh(new THREE.PlaneGeometry(w, dd), mat(side)); bot.rotation.x = Math.PI / 2; bot.position.y = -base; grp.add(bot);
      grp.userData.top = top; return grp;
    },
    /** mặt nước trong suốt */
    water(w, dd, y, o = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, o.depth || 0.02, dd), mat(o.color || '#2f9fe0', { opacity: o.opacity ?? 0.72, rough: 0.15, metal: 0.05 })); m.position.set(o.x || 0, y - (o.depth || 0.02) / 2, o.z || 0); m.receiveShadow = true; (o.parent || scene).add(m); return m; },
    /** mặt hứng bóng dưới mô hình */
    ground(y = 0, size = 30, opacity = 0.18) { const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShadowMaterial({ opacity })); m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m); return m; },
    /** mũi tên thẳng */
    arrow(from, to, color = '#ff9600', o = {}) {
      const a = V(from), b = V(to), dir = b.clone().sub(a), L = dir.length(), r = o.r || 0.05, hl = Math.min(L * 0.4, o.head || r * 5);
      const g = new THREE.Group(); (o.parent || scene).add(g);
      const m = mat(color, { emissive: o.emissive, glow: 0.25, opacity: o.opacity });
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L - hl, 16), m); shaft.position.y = (L - hl) / 2;
      const head = new THREE.Mesh(new THREE.ConeGeometry(r * 2.6, hl, 20), m); head.position.y = L - hl / 2;
      [shaft, head].forEach((x) => { x.castShadow = o.shadow !== false; g.add(x); });
      g.position.copy(a); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()); return g;
    },
    /** ống cong theo các điểm, có thể có đầu mũi tên */
    tube(points, color = '#ff9600', o = {}) {
      const curve = (points.isCurve || points.getPointAt) ? points : new THREE.CatmullRomCurve3(points.map(V), !!o.closed, 'catmullrom', o.tension ?? 0.5);
      const r = o.r || 0.04, g = new THREE.Group(); (o.parent || scene).add(g);
      const m = mat(color, { emissive: o.emissive, glow: 0.25, opacity: o.opacity });
      const t = new THREE.Mesh(new THREE.TubeGeometry(curve, o.seg || 96, r, 12, !!o.closed), m); t.castShadow = o.shadow !== false; g.add(t);
      if (o.arrow) { const e = curve.getPoint(1), tg = curve.getTangent(1), head = new THREE.Mesh(new THREE.ConeGeometry(r * 2.8, r * 7, 20), m); head.position.copy(e); head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg); g.add(head); }
      g.userData.curve = curve; return g;
    },
    /** hạt chạy dọc đường cong: flow(points, { count, color, size, speed, closed }) */
    flow(points, o = {}) {
      const curve = (points.isCurve || points.getPointAt) ? points : new THREE.CatmullRomCurve3(points.map(V), !!o.closed);
      const n = o.count || 12, im = new THREE.InstancedMesh(new THREE.SphereGeometry(o.size || 0.06, 12, 8), mat(o.color || '#ffc800', { emissive: o.emissive ?? true, glow: 0.35, opacity: o.opacity }), n);
      im.castShadow = false; (o.parent || scene).add(im);
      const f = { mesh: im, curve, n, speed: o.speed ?? 0.15, u: 0, scale: o.scale, update(dt) {
        f.u = (f.u + dt * f.speed) % 1; const m4 = new THREE.Matrix4(), s = new THREE.Vector3();
        for (let i = 0; i < n; i++) { const u = (f.u + i / n) % 1, p = curve.getPointAt(u); const k = f.scale ? f.scale(u) : 1; s.set(k, k, k); m4.compose(p, new THREE.Quaternion(), s); im.setMatrixAt(i, m4); }
        im.instanceMatrix.needsUpdate = true;
      } };
      f.update(0); inst.flows.push(f); return f;
    },
    /** nhãn chữ: label(pos, 'Tên', { muted, behind: [tâm], dx, dy, parent }) */
    label(pos, text, o = {}) {
      const el = document.createElement('div'); el.className = `m3-label${o.muted ? ' is-muted' : ''}${o.strong ? ' is-strong' : ''}`;
      const inner = document.createElement('span'); inner.innerHTML = text; el.append(inner);
      if (o.dx || o.dy) inner.style.transform = `translate(${o.dx || 0}px, ${o.dy || 0}px)`;
      const obj = new CSS2DObject(el); obj.position.copy(V(pos)); obj.center.set(0.5, 0.5); (o.parent || scene).add(obj);
      const L = { obj, el, set(t) { inner.innerHTML = t; }, show(b) { obj.visible = b; } };
      if (o.behind) inst.anims.push(() => { const wp = obj.getWorldPosition(new THREE.Vector3()), c = V(o.behind); el.classList.toggle('is-hidden', wp.clone().sub(c).dot(camera.position.clone().sub(wp)) < 0); });
      return L;
    },
    /** điểm chạm đánh số: spot(pos, 'Tiêu đề', 'giải thích', { view: { pos, target }, behind }) */
    spot(pos, title, html, o = {}) {
      const n = inst.spots.length + 1, el = document.createElement('button'); el.type = 'button'; el.className = 'm3-spot'; el.textContent = n; el.setAttribute('aria-label', `${n}. ${title}`); el.setAttribute('aria-pressed', 'false');
      const obj = new CSS2DObject(el); obj.position.copy(V(pos)); (o.parent || scene).add(obj);
      const s = { n, el, obj, title, html, view: o.view };
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (activeSpot === s) { clearSpot(); return; }
        if (activeSpot) activeSpot.el.setAttribute('aria-pressed', 'false');
        activeSpot = s; el.setAttribute('aria-pressed', 'true'); cap(`<b>${n}. ${title}.</b> ${html}`);
        if (o.view) focus(o.view); o.fn?.();
      });
      el.addEventListener('pointerenter', () => { tip.hidden = true; });
      if (o.behind) inst.anims.push(() => { const wp = obj.getWorldPosition(new THREE.Vector3()), c = V(o.behind); el.classList.toggle('is-hidden', wp.clone().sub(c).dot(camera.position.clone().sub(wp)) < 0); });
      inst.spots.push(s); return s;
    },
    clearSpot,
    /** gắn thông tin khi rê/bấm vào vật: pick(obj, 'Tên', 'giải thích', fn?) */
    pick(obj, title, html, fn) { obj.userData.pick = { title, html, fn }; inst.picks.push({ obj }); return obj; },
    /** đám mây mềm từ nhiều khối cầu */
    cloud(pos, s = 1, color = '#ffffff', o = {}) {
      const g = ctx.group(pos, o.parent);
      [[0, 0, 0, 0.55], [0.55, -0.08, 0.1, 0.42], [-0.55, -0.1, -0.05, 0.42], [0.2, 0.22, -0.1, 0.42], [-0.2, 0.12, 0.25, 0.38]].forEach(([x, y, z, r]) => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(r * s, 24, 16), mat(color, { rough: 1, opacity: o.opacity })); m.position.set(x * s, y * s, z * s); m.castShadow = !(o.opacity < 1); g.add(m);
      });
      return g;
    },
    /** cây thông/cây lá */
    tree(pos, s = 1, leaf = '#3f9a3a', o = {}) {
      const g = ctx.group(pos, o.parent);
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * s, 0.07 * s, 0.35 * s, 8), mat('#7a5232')); t.position.y = 0.175 * s; t.castShadow = true; g.add(t);
      const shape = o.round ? new THREE.SphereGeometry(0.32 * s, 16, 12) : new THREE.ConeGeometry(0.3 * s, 0.8 * s, 12);
      const c = new THREE.Mesh(shape, mat(leaf)); c.position.y = o.round ? 0.6 * s : 0.7 * s; c.castShadow = true; g.add(c);
      return g;
    },
    /** cập nhật mỗi khung hình (kể cả khi dừng): onFrame(fn(dtReal)) */
    onFrame(fn) { inst.anims.push(fn); },
    damp: (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)),
    lerp: THREE.MathUtils.lerp,
  };

  try { inst.frame = d.setup(ctx) || null; } catch (err) { console.error('Mô hình', id, err); capEl.textContent = 'Mô hình này đang lỗi, hãy tải lại trang.'; return; }
  inst.homeView = homeView;
  if (!baseCap && d.desc) base(d.desc);

  const fit = () => {
    const dpr = Math.min(2, devicePixelRatio || 1), cw = stage.clientWidth, ch = stage.clientHeight; if (!cw) return;
    inst.w = Math.round(cw * dpr); inst.h = Math.round(ch * dpr); cv.width = inst.w; cv.height = inst.h;
    const asp = cw / ch; camera.aspect = asp;
    camera.fov = asp < 4 / 3 ? (2 * Math.atan(Math.tan((view.fov * Math.PI) / 360) * (4 / 3) / asp) * 180) / Math.PI : view.fov;
    camera.updateProjectionMatrix(); labels.setSize(cw, ch);
  };
  inst.ro = new ResizeObserver(fit); inst.ro.observe(stage); fit();
  inst.io = new IntersectionObserver(([e]) => { inst.visible = e.isIntersecting; }, { rootMargin: '120px' }); inst.io.observe(host);
  inst.tick = (dtR) => {
    if (fly) { fly.t += dtR * 1000; const k = ease(Math.min(1, fly.t / fly.ms)); camera.position.lerpVectors(fly.p0, fly.p1, k); controls.target.lerpVectors(fly.t0, fly.t1, k); if (k >= 1) fly = null; }
    controls.update();
    const dt = inst.state.playing ? dtR : 0;
    inst.flows.forEach((f) => f.mesh.visible && f.update(dt));
    inst.anims.forEach((f) => f(dtR));
    inst.frame?.(dt, dtR);
  };
  INST.add(inst); start();
}

function dispose(inst) {
  inst.io.disconnect(); inst.ro.disconnect(); inst.controls.dispose();
  inst.scene.traverse((o) => { o.geometry?.dispose(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => x.dispose()); });
  INST.delete(inst);
}

let running = false, last = 0;
function start() { if (running) return; running = true; last = performance.now(); requestAnimationFrame(loop); }
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  for (const inst of INST) {
    if (!inst.host.isConnected) { dispose(inst); continue; }
    if (!inst.visible || document.hidden || !inst.w) continue;
    try { inst.tick(dt); renderTo(inst); } catch (e) { console.error(e); INST.delete(inst); }
  }
  if (INST.size) requestAnimationFrame(loop); else running = false;
}
