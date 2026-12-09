/* Chương II (phần A) – Kiến tạo mảng, đứt gãy, núi lửa, sóng địa chấn, đá magma */
import { def, THREE } from './engine.js';
import { CSS2DObject } from 'three/addons/CSS2DRenderer.js';

/* ---------- Tiện ích riêng của tệp ---------- */
const ACC = '#ff9600', MAGMA = '#e8552b';
// gắn mesh vào nhóm (không truyền parent qua o vì mat() lưu khóa bằng JSON)
const put = (g, m) => { g.add(m); return m; };
// lăng trụ: mặt cắt đa giác trong mặt phẳng xy, kéo dài theo z từ z0 đến z1
const prism = (c, g, pts, z0, z1, color, o = {}) => {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const geo = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); geo.translate(0, 0, z0);
  return put(g, c.mesh(geo, color, null, o));
};
// hình phẳng dán lên mặt cắt (nhìn từ +z)
const flat = (c, g, shape, z, color, o = {}) => { const m = put(g, c.mesh(new THREE.ShapeGeometry(shape, 24), color, null, { shadow: false, ...o })); m.position.z = z; return m; };
const ellipse = (cx, cy, rx, ry) => { const s = new THREE.Shape(); s.absellipse(cx, cy, rx, ry, 0, Math.PI * 2); return s; };
const poly = (pts) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* điểm chạm đánh số theo từng chế độ (số bắt đầu lại từ 1 trong mỗi nhóm) */
function spotSet(c, parent) {
  let k = 0, active = null;
  return {
    add(pos, title, html, view) {
      const n = ++k, el = document.createElement('button');
      el.type = 'button'; el.className = 'm3-spot'; el.textContent = n; el.setAttribute('aria-label', `${n}. ${title}`); el.setAttribute('aria-pressed', 'false');
      const obj = new CSS2DObject(el); obj.position.set(...pos); parent.add(obj);
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (active === el) { el.setAttribute('aria-pressed', 'false'); active = null; c.clearSpot(); return; }
        if (active) active.setAttribute('aria-pressed', 'false');
        active = el; el.setAttribute('aria-pressed', 'true'); c.cap(`<b>${n}. ${title}.</b> ${html}`);
        if (view) c.focus(view);
      });
      return obj;
    },
    reset() { if (active) active.setAttribute('aria-pressed', 'false'); active = null; },
  };
}
/* chuyển chế độ: hiện một nhóm, ẩn các nhóm khác */
/* gỡ nhóm cũ, kể cả nhãn HTML của nó */
const drop = (c, g) => { if (!g) return; g.traverse((o) => o.element?.remove()); c.scene.remove(g); };
const showOnly = (groups, i) => groups.forEach((g, j) => { g.visible = j === i; });

/* =====================================================================
   1. Ba kiểu ranh giới mảng
   ===================================================================== */
def('plates', {
  view: { pos: [3.4, 4.4, 10.5], target: [0, -0.6, 0], min: 5, max: 20, shadow: 6 },
  anim: true,
  setup(c) {
    const D = 3, F = D / 2;
    const INFO = [
      '<b>Phân kỳ.</b> Hai mảng tách xa nhau, magma dâng lên tạo vỏ mới: sống núi giữa đại dương, thung lũng tách giãn, giãn đáy đại dương. Bằng chứng: dải dị thường từ đối xứng hai bên sống núi và tuổi đáy đại dương tăng dần khi xa sống núi. Ví dụ: sống núi giữa Đại Tây Dương. Mô hình phóng đại độ dày các lớp.',
      '<b>Hội tụ.</b> Hai mảng tiến lại gần nhau. Mảng đại dương hút chìm dưới mảng lục địa: rãnh sâu, núi lửa, động đất, sóng thần. Ví dụ: Mariana, Nhật Bản, Philippines. Hai mảng lục địa va chạm thì uốn nếp tạo núi như Himalaya.',
      '<b>Chuyển dạng.</b> Hai mảng trượt ngang qua nhau, không tạo hay phá thạch quyển đáng kể. Ứng suất tích tụ rồi giải phóng gây động đất. Ví dụ: đứt gãy San Andreas.',
    ];
    // quyển mềm dùng chung
    const asth = c.box(8, 1.9, D, '#d98b4e', [0, -1.45, 0]);
    c.pick(asth, 'Quyển mềm', 'Lớp manti trên nóng và dẻo, nằm dưới thạch quyển. Các mảng thạch quyển chuyển động tương đối trên quyển mềm, tốc độ điển hình khoảng 2–10 cm/năm.');
    c.ground(-2.42, 24, 0.16);
    const G = [c.group(), c.group(), c.group()];
    const S = G.map((g) => spotSet(c, g));
    const crust = '#4d6f8c', cont = '#8a6a4f', grass = '#6fb64a';

    /* --- Phân kỳ --- */
    const gd = G[0];
    [-1, 1].forEach((s) => {
      const p = put(gd, c.box(3.85, 0.5, D, '#56677a', [s * 2.075, -0.25, 0]));
      c.pick(p, 'Thạch quyển đại dương', 'Vỏ và phần trên của manti tạo thành thạch quyển cứng, bị chia thành các mảng.');
    });
    put(gd, c.box(0.2, 2.35, D, c.mat(MAGMA, { emissive: true, glow: 0.35 }), [0, -1.25, 0]));
    const ridge = put(gd, c.cyl(0.32, 0.32, D, '#3e5f7d', [0, 0, 0], { seg: 24 })); ridge.rotation.x = Math.PI / 2; ridge.scale.set(1, 1, 0.55);
    c.pick(ridge, 'Sống núi giữa đại dương', 'Nơi magma dâng lên giữa hai mảng tách xa, tạo vỏ đại dương mới.');
    const NS = 14, SW = 3.75 / NS, stripes = [];
    for (let i = 0; i < NS; i++) [-1, 1].forEach((s) => {
      const m = put(gd, c.box(SW * 0.96, 0.04, D - 0.02, i % 2 ? '#cfdbe4' : '#5d7c96', [0, 0.02, 0], { shadow: false }));
      stripes.push({ m, i, s });
    });
    put(gd, c.water(8, D, 0.85, { depth: 0.8, opacity: 0.3 }));
    [-1, 1].forEach((s) => {
      c.arrow([s * 1.1, 1.15, 0], [s * 2.7, 1.15, 0], ACC, { r: 0.06, parent: gd });
      const pts = [[s * 3.3, -2.15], [s * 0.8, -2.2], [s * 0.4, -1.45], [s * 0.8, -0.78], [s * 3.3, -0.85]].map(([x, y]) => [x, y, F + 0.03]);
      c.tube(pts, '#b85f2a', { r: 0.028, arrow: true, parent: gd, shadow: false });
      c.flow([[s * 0.04, -2.3, F + 0.04], [s * 0.04, -1.1, F + 0.04], [s * 0.04, -0.05, F + 0.04]], { color: '#ffd27a', count: 6, speed: 0.35, size: 0.045, parent: gd });
    });
    c.label([0, 0.45, -F], 'Sống núi giữa đại dương', { parent: gd, dy: -18 });
    c.label([-3.3, -0.25, F], 'Thạch quyển', { parent: gd, muted: true });
    c.label([-3.3, -1.55, F], 'Quyển mềm', { parent: gd, muted: true });
    c.label([0.75, 0.12, F], 'Trẻ', { parent: gd, muted: true, dy: 16 });
    c.label([3.5, 0.12, F], 'Già', { parent: gd, muted: true, dy: 16 });
    S[0].add([0, 0.4, 0.4], 'Sống núi giữa đại dương', 'Hai mảng tách xa nhau (phân kỳ = “sinh” vỏ). Magma dâng lên ở trục sống núi tạo vỏ mới.');
    S[0].add([0, -1.3, F + 0.05], 'Magma dâng lên', 'Magma từ manti dâng lên ở trục sống núi, nguội đi thành vỏ đại dương mới rồi bị đẩy sang hai bên đều nhau.');
    S[0].add([2.2, 0.1, 0.6], 'Dải dị thường từ đối xứng', 'Các dải đá ghi lại từ trường lúc chúng nguội, đối xứng hai bên sống núi. Đá càng xa trục càng già: tuổi đáy đại dương đối xứng là bằng chứng giãn đáy đại dương. Các dải trong mô hình chỉ để minh họa.');
    S[0].add([-2.6, -1.6, F + 0.05], 'Dòng đối lưu manti', 'Một trong các động lực làm mảng chuyển động, cùng với lực đẩy sống núi và lực hút mảng chìm.');

    /* --- Hội tụ --- */
    const gc = G[1];
    const slab = prism(c, gc, [[-4, 0], [-0.6, 0], [-0.1, -0.15], [1.9, -2.4], [1.3, -2.4], [-0.55, -0.5], [-4, -0.5]], -F - 0.01, F + 0.01, '#56677a');
    c.pick(slab, 'Mảng đại dương hút chìm', 'Mảng đại dương nặng hơn chìm xuống dưới mảng lục địa. Lực hút của mảng chìm cũng là một động lực kéo mảng đi.');
    put(gc, c.box(3.4, 0.03, D, crust, [-2.3, 0.015, 0], { shadow: false }));
    const ct = prism(c, gc, [[-0.05, -0.1], [0.4, 0.5], [4, 0.5], [4, -1.2], [0.9, -1.2]], -F - 0.01, F + 0.01, cont);
    c.pick(ct, 'Mảng lục địa', 'Mảng lục địa nhẹ hơn nên nằm trên, bị nén ép và nâng lên.');
    put(gc, c.box(3.6, 0.04, D + 0.02, grass, [2.2, 0.52, 0], { shadow: false }));
    // núi lửa cắt đôi
    const vh = 1.0, vr = 0.85, vx = 1.9;
    const cone = put(gc, c.mesh(new THREE.ConeGeometry(vr, vh, 40, 1, false, Math.PI / 2, Math.PI), '#7a5a44', [vx, 0.5 + vh / 2, F]));
    c.pick(cone, 'Núi lửa', 'Magma hình thành phía trên mảng chìm dâng lên, tạo dãy núi lửa trên mảng lục địa.');
    flat(c, gc, poly([[vx - vr, 0.5], [vx + vr, 0.5], [vx, 0.5 + vh]]), F + 0.012, '#6b4f3f');
    flat(c, gc, poly([[1.18, -1.4], [1.3, -1.42], [vx + 0.04, 0.5 + vh - 0.05], [vx - 0.04, 0.5 + vh - 0.05]]), F + 0.025, c.mat(MAGMA, { emissive: true, glow: 0.4, side: THREE.DoubleSide }));
    flat(c, gc, ellipse(1.25, -1.45, 0.28, 0.16), F + 0.026, c.mat(MAGMA, { emissive: true, glow: 0.4 }));
    put(gc, c.water(4.4, D, 0.38, { x: -1.8, depth: 0.55, opacity: 0.4 }));
    const quakes = [0.15, 0.35, 0.55, 0.75].map((u) => put(gc, c.sphere(0.07, c.mat('#e5484d', { emissive: true, glow: 0.6 }), [-0.1 + u * 2.0, -0.15 - 1.125 * u * 2.0 - 0.05, F + 0.04], { shadow: false })));
    [-0.9, 0, 0.9].forEach((z) => c.flow([[-3.9, 0.06, z], [-0.6, 0.06, z], [-0.12, -0.1, z], [1.6, -2.05, z]], { color: '#ffffff', emissive: false, count: 8, speed: 0.06, size: 0.05, parent: gc }));
    c.arrow([-3.4, 0.75, 0], [-1.9, 0.75, 0], ACC, { r: 0.06, parent: gc });
    c.arrow([3.7, 1.0, 0], [2.9, 1.0, 0], ACC, { r: 0.06, parent: gc });
    c.label([-2.6, 0.75, -F], 'Mảng đại dương', { parent: gc, dy: -18 });
    c.label([3.3, 0.55, -F], 'Mảng lục địa', { parent: gc, dy: -18 });
    c.label([-0.25, -0.1, F], 'Rãnh đại dương', { parent: gc, dy: 26 });
    c.label([vx, 0.5 + vh, 0], 'Núi lửa', { parent: gc, dy: -22 });
    c.label([-3.3, -1.55, F], 'Quyển mềm', { parent: gc, muted: true });
    S[1].add([0.55, -0.95, F + 0.06], 'Hút chìm', 'Hội tụ = “nuốt” vỏ. Mảng đại dương nặng hơn chìm xuống quyển mềm dưới mảng lục địa.');
    S[1].add([-0.3, 0.05, 0.9], 'Rãnh đại dương', 'Rãnh sâu hình thành nơi mảng bắt đầu chìm. Ví dụ rãnh Mariana.');
    S[1].add([vx, 0.95, F + 0.06], 'Núi lửa', 'Dãy núi lửa trên mảng lục địa phía trên đới hút chìm, như ở Nhật Bản, Philippines.');
    S[1].add([1.0, -1.5, F + 0.06], 'Động đất', 'Động đất tập trung dọc đới hút chìm; động đất dưới biển có thể gây sóng thần.');
    S[1].add([3.3, 0.6, 0.6], 'Lục địa va chạm lục địa', 'Khi hai mảng lục địa va chạm, đá bị uốn nếp và nâng lên tạo núi, ví dụ dãy Himalaya.');

    /* --- Chuyển dạng --- */
    const gt = G[2];
    const pa = c.group(null, gt), pb = c.group(null, gt);
    put(pa, c.box(8, 0.5, F, '#8a6a4f', [0, -0.25, -F / 2])); put(pa, c.box(8, 0.04, F, grass, [0, 0.02, -F / 2], { shadow: false }));
    put(pb, c.box(8, 0.5, F, '#8a6a4f', [0, -0.25, F / 2])); put(pb, c.box(8, 0.04, F, grass, [0, 0.02, F / 2], { shadow: false }));
    c.pick(pa.children[0], 'Mảng phía sau', 'Trượt ngang theo một chiều.'); c.pick(pb.children[0], 'Mảng phía trước', 'Trượt ngang theo chiều ngược lại.');
    put(gt, c.box(8, 0.03, 0.05, '#3a2a20', [0, 0.045, 0], { shadow: false }));
    const roadsA = [], roadsB = [];
    for (let i = 0; i < 4; i++) {
      roadsA.push(put(gt, c.box(0.2, 0.02, F - 0.04, '#f2efe6', [0, 0.05, -F / 2], { shadow: false })));
      roadsB.push(put(gt, c.box(0.2, 0.02, F - 0.04, '#f2efe6', [0, 0.05, F / 2], { shadow: false })));
    }
    const ring = put(gt, c.mesh(new THREE.RingGeometry(0.9, 1, 64), c.mat('#e5484d', { opacity: 0.7, side: THREE.DoubleSide }), [0, 0.07, 0], { shadow: false }));
    ring.rotation.x = -Math.PI / 2; ring.visible = false;
    c.arrow([1.3, 0.45, -0.8], [-1.3, 0.45, -0.8], ACC, { r: 0.06, parent: gt });
    c.arrow([-1.3, 0.45, 0.8], [1.3, 0.45, 0.8], ACC, { r: 0.06, parent: gt });
    c.label([-3.2, 0.05, 0], 'Đứt gãy chuyển dạng', { parent: gt, dy: -20 });
    c.label([-3.3, -1.55, F], 'Quyển mềm', { parent: gt, muted: true });
    S[2].add([-2.2, 0.06, 0], 'Đứt gãy chuyển dạng', 'Chuyển dạng = “cọ xát”: hai mảng trượt ngang qua nhau, không tạo hay phá thạch quyển đáng kể.');
    S[2].add([2.6, 0.06, 0.9], 'Vạch mốc bị xê dịch', 'Đường, hàng rào cắt ngang đứt gãy bị dịch lệch sau mỗi lần hai bên trượt.');
    S[2].add([0, 0.06, 0], 'Động đất', 'Ma sát giữ hai mảng lại, ứng suất tích tụ dần rồi giải phóng đột ngột gây động đất.');
    S[2].add([3.2, 0.06, -0.9], 'Ví dụ', 'Đứt gãy San Andreas.');

    let mode = 0, t = 0, off = 0, slip = 0;
    const set = (i) => { mode = i; S.forEach((s) => s.reset()); showOnly(G, i); c.base(INFO[i]); };
    c.ui.play('Chuyển động');
    c.ui.seg(['Phân kỳ', 'Hội tụ', 'Chuyển dạng'], 0, set);
    set(0);
    return (dt) => {
      t += dt;
      if (mode === 0) stripes.forEach(({ m, i, s }) => { const x = 0.33 + ((i * SW + t * 0.12) % 3.75); m.position.x = s * x; m.visible = x < 3.98; });
      if (mode === 1) quakes.forEach((q, i) => { const k = 1 + 0.6 * Math.max(0, Math.sin(t * 3 + i * 1.7)); q.scale.setScalar(k); });
      if (mode === 2) {
        const p = t % 3;
        if (dt && p > 2.5) { off += dt * 1.6; slip = 1; } else slip = Math.max(0, slip - dt * 2);
        const pos = (i, s) => ((((i * 2 + s * off) % 8) + 8) % 8) - 4;
        roadsA.forEach((r, i) => { r.position.x = pos(i + 0.3, -1); });
        roadsB.forEach((r, i) => { r.position.x = pos(i + 0.3, 1); });
        ring.visible = dt > 0 && p > 2.5; if (ring.visible) { const k = 0.3 + (p - 2.5) * 5; ring.scale.set(k, k, 1); ring.material.opacity = 0.8 * (1 - (p - 2.5) / 0.5); }
        gt.position.set(slip ? (Math.random() - 0.5) * 0.04 * slip : 0, 0, slip ? (Math.random() - 0.5) * 0.04 * slip : 0);
      }
    };
  },
});

/* =====================================================================
   2. Ba loại đứt gãy
   ===================================================================== */
def('faults', {
  view: { pos: [5.2, 4.0, 7.2], target: [0, 0.6, 0], min: 4, max: 15, shadow: 4 },
  anim: true,
  setup(c) {
    const W = 4, D = 3, F = D / 2, X = W / 2;
    const LAY = [[0, 0.35, '#7a6a5a'], [0.35, 0.75, '#c8b48a'], [0.75, 1.1, '#9a7b5f'], [1.1, 1.5, '#d9c9a8'], [1.5, 1.6, '#6fb64a']];
    const TOP = 1.6, S = 0.45;
    const MODES = [
      { name: 'Thuận', xf: (y) => 0.35 - 0.45 * y, dir: new THREE.Vector3(0.45, -1, 0).normalize(), force: 'Kéo giãn', out: true,
        info: '<b>Đứt gãy thuận (tách giãn).</b> Cánh treo hạ xuống so với cánh nằm; mặt trượt nghiêng về cánh sụt. Cơ chế: kéo giãn và sụt lún. Mẹo nhớ: Thuận = Thả.' },
      { name: 'Nghịch', xf: (y) => 0.35 - 0.45 * y, dir: new THREE.Vector3(-0.45, 1, 0).normalize(), force: 'Nén ép', out: false,
        info: '<b>Đứt gãy nghịch (nén ép).</b> Cánh treo nâng lên, đè phủ cánh nằm; có thể thành nghịch chờm. Cơ chế: nén ép và nâng tạo núi. Mẹo nhớ: Nghịch = Nâng.' },
      { name: 'Trượt bằng', xf: () => 0, dir: new THREE.Vector3(0, 0, -1), force: 'Trượt ngang',
        info: '<b>Đứt gãy trượt bằng.</b> Hai cánh dịch chuyển chủ yếu theo phương ngang; trượt bằng phải là thuận chiều kim đồng hồ, trái là ngược chiều. Chuyển dạng là dạng đặc biệt của trượt bằng, gần vuông góc trục sống núi giữa đại dương.' },
    ];
    c.ground(-0.62, 20, 0.18);
    let g = null, hw = null, mode = 0, s = 0.15, sp = null;
    const build = (i) => {
      drop(c, g);
      const m = MODES[i]; g = c.group(); hw = c.group(null, g); const fw = c.group(null, g);
      sp = spotSet(c, g);
      LAY.forEach(([a, b, col]) => {
        prism(c, fw, [[-X, a], [m.xf(a), a], [m.xf(b), b], [-X, b]], -F, F, col);
        prism(c, hw, [[m.xf(a), a], [X, a], [X, b], [m.xf(b), b]], -F, F, col);
      });
      c.pick(fw, i === 2 ? 'Cánh bên trái' : 'Cánh nằm', i === 2 ? 'Một cánh của đứt gãy trượt bằng.' : 'Khối đá nằm dưới mặt trượt.');
      c.pick(hw, i === 2 ? 'Cánh bên phải' : 'Cánh treo', i === 2 ? 'Cánh còn lại, trượt ngang so với cánh kia.' : 'Khối đá nằm trên mặt trượt nghiêng.');
      // đường mốc trên mặt đất
      const xt = m.xf(TOP);
      put(fw, c.box(xt + X, 0.02, 0.16, '#f2efe6', [(-X + xt) / 2, TOP + 0.01, 0], { shadow: false }));
      put(hw, c.box(X - xt, 0.02, 0.16, '#f2efe6', [(X + xt) / 2, TOP + 0.01, 0], { shadow: false }));
      c.tube([[m.xf(0), 0, F + 0.01], [m.xf(TOP), TOP, F + 0.01]], '#3a2a20', { r: 0.014, parent: fw, shadow: false, seg: 8 });
      if (i < 2) {
        const a = m.out ? [[-X - 0.25, 0.8, 0], [-X - 1.05, 0.8, 0], [X + 0.25, 0.8, 0], [X + 1.05, 0.8, 0]] : [[-X - 1.05, 0.8, 0], [-X - 0.25, 0.8, 0], [X + 1.05, 0.8, 0], [X + 0.25, 0.8, 0]];
        c.arrow(a[0], a[1], ACC, { r: 0.06, parent: g }); c.arrow(a[2], a[3], ACC, { r: 0.06, parent: g });
        c.label([m.out ? X + 0.7 : X + 0.65, 1.05, 0], m.force, { parent: g, dy: -10 });
        const mid = new THREE.Vector3((m.xf(0.8) + X) / 2 + 0.3, 0.8, F + 0.02);
        c.arrow(mid.clone().addScaledVector(m.dir, -0.35), mid.clone().addScaledVector(m.dir, 0.35), '#ffffff', { r: 0.035, parent: hw, shadow: false });
        c.label([-X + 0.6, TOP, -F + 0.3], 'Cánh nằm', { parent: fw, dy: -16 });
        c.label([X - 0.6, TOP, -F + 0.3], 'Cánh treo', { parent: hw, dy: -16 });
        sp.add([m.xf(0.55), 0.55, F + 0.02], 'Mặt trượt', 'Mặt đứt gãy nghiêng; khối nằm trên mặt nghiêng gọi là cánh treo, khối nằm dưới là cánh nằm.');
        sp.add([X - 0.5, TOP, 0.6], 'Cánh treo', i === 0 ? 'Hạ xuống so với cánh nằm.' : 'Nâng lên, đè phủ lên cánh nằm; nếu trườn xa thành nghịch chờm.');
        sp.add([-X + 0.6, TOP, 0.6], 'Cánh nằm', 'Khối dưới mặt trượt, đứng yên trong mô hình để dễ so sánh.');
        sp.add([X + 0.65, 0.8, 0], m.force, i === 0 ? 'Lực kéo giãn làm vỏ căng ra, một khối sụt xuống.' : 'Lực nén ép làm vỏ ngắn lại, một khối bị đẩy lên tạo núi.');
      } else {
        c.arrow([-1, TOP + 0.25, -1.1], [-1, TOP + 0.25, 0.3], ACC, { r: 0.05, parent: fw });
        c.arrow([1, TOP + 0.25, 1.1], [1, TOP + 0.25, -0.3], ACC, { r: 0.05, parent: hw });
        c.label([0, TOP, -F], 'Mặt trượt thẳng đứng', { parent: g, dy: -18 });
        sp.add([0, 0.8, F + 0.02], 'Mặt trượt', 'Gần như thẳng đứng; hai cánh chỉ trượt ngang qua nhau.');
        sp.add([1.1, TOP, 0.2], 'Vạch mốc bị lệch', 'Đường cắt ngang đứt gãy bị dịch lệch theo phương ngang.');
        sp.add([-1.3, TOP, -0.8], 'Phải hay trái', 'Trượt bằng phải: thuận chiều kim đồng hồ. Trượt bằng trái: ngược chiều kim đồng hồ.');
        sp.add([-X + 0.2, 0.4, F + 0.02], 'Chuyển dạng', 'Dạng đặc biệt của trượt bằng, gần vuông góc với trục sống núi giữa đại dương nên đáy đại dương có dạng ziczac.');
      }
    };
    const set = (i, user = true) => { mode = i; build(i); s = user ? 0.12 : S * 0.75; if (user) { c.state.playing = true; c.ui.sync(); } c.base(MODES[i].info + ' Kích thước được phóng đại để dễ nhìn.'); };
    c.ui.play('Dịch chuyển');
    c.ui.seg(MODES.map((m) => m.name), 0, set);
    set(0, false);
    return (dt) => {
      if (dt) { if (s >= S - 1e-4) s = 0; s = Math.min(S, s + dt * 0.22); if (s >= S) { c.state.playing = false; c.ui.sync(); } }
      hw.position.copy(MODES[mode].dir).multiplyScalar(s);
    };
  },
});

/* =====================================================================
   3. Hai kiểu phun trào núi lửa (mặt cắt qua tâm núi)
   ===================================================================== */
def('volcano', {
  view: { pos: [6.8, 5.0, 10.6], target: [0, 1.1, -1.0], min: 4, max: 20, shadow: 6 },
  anim: true,
  setup(c) {
    const TY = [
      { H: 1.1, R: 3.4, cr: 0.32, name: 'Tương đối yên tĩnh',
        info: '<b>Phun trào tương đối yên tĩnh.</b> Magma mafic, nghèo SiO₂, độ nhớt thấp nên dễ chảy và khí thoát ra dễ. Sản phẩm chủ yếu là dòng dung nham. Thường gặp ở đới phân kỳ và điểm nóng. Mặt cắt và độ cao được phóng đại.' },
      { H: 2.1, R: 2.3, cr: 0.28, name: 'Phun nổ',
        info: '<b>Phun nổ.</b> Magma giàu SiO₂ hơn, độ nhớt cao nên khó chảy, khí khó thoát làm áp suất tăng rồi nổ. Sản phẩm: tro, bom núi lửa, đá bọt, mảnh vụn. Thường gặp ở đới hút chìm. Nhiều SiO₂ giống “mật ong đặc”, bịt khí lại nên nổ.' },
    ];
    c.ground(-2.22, 24, 0.16);
    let g = null, ash = null, bombs = [], mode = 0, t = 0;
    const hFn = (ty) => { const top = ty.H * Math.pow(1 - ty.cr / ty.R, 1.15); return (x, z) => {
      const r = Math.hypot(x, z); let y = r < ty.R ? ty.H * Math.pow(1 - r / ty.R, 1.15) : 0;
      if (r < ty.cr) y = top - 0.22 * (1 - r / ty.cr) ** 0.6;
      return y + 0.025 * Math.sin(x * 2.1) * Math.cos(z * 1.7);
    }; };
    const build = (i) => {
      drop(c, g);
      const ty = TY[i], h = hFn(ty), top = ty.H * Math.pow(1 - ty.cr / ty.R, 1.15);
      g = c.group(); const sp = spotSet(c, g);
      const ter = c.terrain({ w: 8, d: 4, seg: 140, base: 2.2, pos: [0, 0, -2], side: '#8a6a4f',
        height: (x, z) => h(x, z - 2),
        color: (x, z, y) => (i ? (y > ty.H * 0.72 ? '#8a8580' : y > 0.3 ? '#7a5a44' : '#78b04a') : (y > ty.H * 0.55 ? '#4a3b33' : y > 0.18 ? '#6b4f3f' : '#78b04a')) });
      g.add(ter); c.pick(ter.userData.top, 'Sườn núi lửa', i ? 'Núi dốc, xen các lớp tro và dung nham đặc.' : 'Sườn thoải do dung nham loãng chảy xa.');
      // lò magma và ống dẫn trên mặt cắt
      const hot = c.mat(MAGMA, { emissive: true, glow: 0.45 });
      flat(c, g, ellipse(0, -1.45, 1.35, 0.45), 0.012, hot);
      flat(c, g, poly([[-0.12, -1.1], [0.12, -1.1], [0.08, top - 0.2], [-0.08, top - 0.2]]), 0.013, hot);
      // bọt khí trong ống dẫn
      c.flow([[0, -1.3, 0.03], [0, top - 0.3, 0.03]], { color: '#ffe8b0', count: i ? 9 : 4, speed: i ? 0.18 : 0.4, size: 0.04, parent: g });
      c.label([-1.5, -1.45, 0], 'Lò magma', { parent: g, dx: -30 });
      c.label([0, top + 0.1, -0.3], 'Miệng núi lửa', { parent: g, dy: -20 });
      sp.add([0.7, -1.45, 0.03], 'Lò magma', 'Magma tích tụ dưới núi lửa. ' + (i ? 'Giàu SiO₂ hơn, độ nhớt cao.' : 'Mafic, nghèo SiO₂, độ nhớt thấp.'));
      sp.add([0.12, -0.4, 0.03], 'Ống dẫn và khí', i ? 'Khí khó thoát nên áp suất tăng dần, đến khi thắng sức cản thì phun nổ.' : 'Khí thoát ra dễ nên magma trào ra êm hơn.');
      sp.add([0, top, -0.15], 'Miệng núi lửa', 'Nơi vật liệu núi lửa thoát lên mặt đất.');
      ash = null; bombs = [];
      if (i === 0) {
        [0.35, 1.25, 2.05, 2.8].forEach((a, k) => {
          const pts = []; for (let r = 0.35; r <= ty.R * 0.95; r += 0.15) { const x = r * Math.cos(a), z = -r * Math.sin(a); pts.push([x, h(x, z) + 0.04, z]); }
          c.tube(pts, MAGMA, { r: 0.05, emissive: true, parent: g, shadow: false });
          c.flow(pts, { color: '#ffc46b', count: 9, speed: 0.08 + k * 0.01, size: 0.04, parent: g });
        });
        c.label([2.4 * Math.cos(0.35), h(2.4 * Math.cos(0.35), -2.4 * Math.sin(0.35)), -2.4 * Math.sin(0.35)], 'Dòng dung nham', { parent: g, dy: -18 });
        sp.add([1.7 * Math.cos(1.25), h(1.7 * Math.cos(1.25), -1.7 * Math.sin(1.25)) + 0.05, -1.7 * Math.sin(1.25)], 'Dòng dung nham', 'Sản phẩm chính của kiểu phun yên tĩnh: dung nham loãng chảy thành dòng xa trên sườn thoải.');
        sp.add([-3, 0.1, -1.5], 'Môi trường', 'Đới phân kỳ và điểm nóng.');
      } else {
        const N = 80;
        ash = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), c.mat('#8f8a86', { rough: 1, opacity: 0.85 }), N);
        ash.userData.ph = [...Array(N)].map((_, k) => [Math.random(), Math.random() * Math.PI * 2, 0.6 + Math.random() * 0.6]); ash.userData.top = top; ash.frustumCulled = false; g.add(ash);
        c.pick(ash, 'Cột tro', 'Tro và mảnh vụn bị khí nén đẩy lên cao.');
        bombs = [0.2, 0.9, 1.6, 2.3, 2.9, 1.25].map((a, k) => {
          const m = put(g, c.sphere(0.07, '#3a2f2c', null, { seg: 12 }));
          const r = ty.R * (0.45 + (k % 3) * 0.12), ex = r * Math.cos(a), ez = -r * Math.sin(a);
          m.userData = { a: [0, top, 0], b: [ex, h(ex, ez) + 0.07, ez], ph: k / 6 }; return m;
        });
        c.label([0.6, top + 2.4, 0], 'Tro, bom núi lửa', { parent: g, dx: 40 });
        sp.add([0.25, top + 1.4, 0], 'Tro, bom, đá bọt', 'Sản phẩm của kiểu phun nổ: tro, bom núi lửa, đá bọt, mảnh vụn.');
        sp.add([-3, 0.1, -1.5], 'Môi trường', 'Đới hút chìm.');
      }
    };
    const set = (i) => { mode = i; build(i); c.base(TY[i].info); };
    c.ui.play('Phun trào');
    c.ui.seg(TY.map((x) => x.name), 0, set);
    set(0);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    return (dt) => {
      t += dt;
      if (ash) {
        const top = ash.userData.top;
        ash.userData.ph.forEach(([p, th, sp], k) => {
          const a = (t * 0.22 * sp + p) % 1, rs = 0.12 + a * a * 1.7;
          v.set(rs * Math.cos(th), top + 0.1 + a * 2.7, rs * Math.sin(th)); sc.setScalar(0.08 + a * 0.32);
          m4.compose(v, q, sc); ash.setMatrixAt(k, m4);
        });
        ash.instanceMatrix.needsUpdate = true;
      }
      bombs.forEach((m) => { const { a, b, ph } = m.userData, u = (t * 0.45 + ph) % 1; m.position.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + 4 * 1.3 * u * (1 - u), a[2] + (b[2] - a[2]) * u); });
    };
  },
});

/* =====================================================================
   4. Sóng địa chấn P, S, L
   ===================================================================== */
def('seismic', {
  view: { pos: [2.2, 3.4, 11.2], target: [0.4, -0.5, 0], min: 4, max: 18, shadow: 5 },
  anim: true,
  setup(c) {
    const NX = 26, NY = 7, ZS = [-0.9, 0, 0.9], X0 = -3.25, DX = 0.26, Y0 = -1.4, DY = 0.26, YT = Y0 + (NY - 1) * DY;
    const N = NX * NY * ZS.length;
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 14, 10), c.mat('#ffffff', { rough: 0.7 }), N);
    im.castShadow = true; im.frustumCulled = false; c.scene.add(im);
    c.pick(im, 'Các hạt vật chất', 'Mỗi quả cầu là một phần tử đất đá. Sóng truyền đi nhưng các hạt chỉ dao động quanh chỗ cũ.');
    const base = [];
    for (const z of ZS) for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) base.push([X0 + i * DX, Y0 + j * DY, z, j]);
    c.ground(Y0 - 0.25, 20, 0.16);
    const src = c.sphere(0.16, c.mat('#e5484d', { emissive: true, glow: 0.5 }), [X0 - 0.45, Y0 + 0.5, 0]);
    c.pick(src, 'Chấn tiêu', 'Nơi đá bị phá vỡ, giải phóng năng lượng dưới dạng sóng địa chấn.');
    const st = c.group([X0 + NX * DX + 0.35, YT, 0]);
    put(st, c.cyl(0.04, 0.04, 0.7, '#5c6670', [0, 0.35, 0])); put(st, c.box(0.34, 0.24, 0.3, '#e8eef2', [0, 0.78, 0]));
    c.pick(st.children[1], 'Trạm địa chấn', 'Ghi lại thời điểm các sóng đến: P đến sớm nhất, S đến sau, sóng bề mặt đến sau cùng.');
    c.arrow([-2.2, YT + 0.75, -1.5], [1.8, YT + 0.75, -1.5], ACC, { r: 0.05 });
    c.label([0, YT + 0.75, -1.5], 'Hướng truyền sóng', { dy: -18 });
    c.label([X0 - 0.45, Y0 + 0.5, 0], 'Chấn tiêu', { dy: 26 });
    const stLab = c.label([X0 + NX * DX + 0.35, YT + 0.95, 0], 'Trạm địa chấn', { dy: -14 });
    const lane = ZS.map((z, k) => c.label([X0 - 0.2, YT + 0.1, z], ['P', 'S', 'L'][k], { strong: true, dx: -18 }));
    const liquidX = 1.0;
    const W = [
      { n: 'P (sơ cấp)', v: 1.6, info: '<b>Sóng P (sơ cấp).</b> Sóng nén: các hạt dao động dọc theo hướng truyền, lúc nén lúc giãn. Truyền được trong rắn, lỏng và khí; đến trạm sớm nhất. Mẹo nhớ: P = “Phi trước”.' },
      { n: 'S (thứ cấp)', v: 1.0, info: '<b>Sóng S (thứ cấp).</b> Sóng cắt: các hạt dao động vuông góc với hướng truyền. Chỉ truyền trong chất rắn; đến sau P. Mẹo nhớ: S = “Sau” và chỉ qua Solid.' },
      { n: 'L (bề mặt)', v: 0.8, info: '<b>Sóng L (bề mặt).</b> Lan truyền gần bề mặt, dao động giảm nhanh theo độ sâu. Gây rung lắc mạnh và thiệt hại lớn nhất. Mẹo nhớ: L = “Lắc”.' },
      { n: 'So sánh tốc độ', info: '<b>So sánh.</b> Ba xung sóng xuất phát cùng lúc từ chấn tiêu. P nhanh nhất nên đến trạm trước, rồi đến S, sóng bề mặt đến sau cùng nhưng rung lắc mạnh nhất. Tốc độ trong mô hình chỉ để so sánh thứ tự.' },
    ];
    let mode = 0, liquid = false, t = 0;
    const sp = spotSet(c, c.scene);
    sp.add([X0 - 0.45, Y0 + 0.75, 0], 'Chấn tiêu', 'Nơi phát sinh động đất trong lòng đất. Độ lớn (Mw) là năng lượng giải phóng tại chấn tiêu, mỗi trận chỉ có một giá trị.');
    sp.add([0, YT + 0.4, 0.9], 'Mặt đất', 'Hàng hạt trên cùng là mặt đất. Cường độ rung lắc (thang MMI, 12 cấp I–XII) thay đổi theo khoảng cách, nền đất, địa hình và chất lượng công trình.');
    sp.add([X0 + NX * DX + 0.35, YT + 0.5, 0], 'Trạm địa chấn', 'P đến trạm sớm nhất, S đến sau, sóng bề mặt đến sau cùng.');
    sp.add([liquidX + 1, Y0 + 0.4, 0.9 + 0.1], 'Rắn hay lỏng', 'Bật “Thêm lớp chất lỏng”: sóng P vẫn đi qua, sóng S dừng lại vì chỉ truyền trong chất rắn.');
    const setMode = (i) => { mode = i; t = 4; lane.forEach((l) => l.show(i === 3)); c.base(W[i].info); };
    c.ui.play('Truyền sóng');
    c.ui.seg(W.map((w) => w.n), 0, setMode);
    c.ui.toggle('Thêm lớp chất lỏng', false, (on) => { liquid = on; c.cap(on ? 'Phần bên phải là chất lỏng (màu xanh). Sóng P vẫn truyền qua; sóng S không truyền được vì chất lỏng không chống lại lực cắt.' : W[mode].info); });
    setMode(0);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s1 = new THREE.Vector3(1, 1, 1), col = new THREE.Color();
    const cBase = new THREE.Color('#b08a62'), cTop = new THREE.Color('#79b24a'), cLiq = new THREE.Color('#4aa6e0'), cHot = new THREE.Color(ACC);
    const xEnd = X0 + NX * DX;
    const disp = (type, x, y, phase, amp) => {
      const A = type === 2 ? 0.14 : 0.1, k = 2.4, d = Math.exp((y - YT) / 0.55);
      if (type === 0) return [A * amp * Math.sin(k * x - phase), 0];
      if (type === 1) return [0, A * amp * Math.sin(k * x - phase)];
      return [A * amp * d * Math.cos(k * x - phase), A * amp * d * Math.sin(k * x - phase)];
    };
    let arrived = '';
    return (dt) => {
      t += dt;
      let order = [];
      base.forEach(([x, y, z, j], idx) => {
        const lane = ZS.indexOf(z);
        const type = mode === 3 ? lane : mode, v = [1.6, 1.0, 0.8][type];
        const liq = liquid && x > liquidX;
        let amp, phase;
        if (mode === 3) { const T = 7.5, tc = t % T, xc = X0 + v * tc * 1.1; amp = Math.exp(-(((x - xc) / 0.45) ** 2)); phase = 2.4 * xc; if (xc > xEnd && !order.includes(type)) order.push(type); }
        else { const front = X0 + v * (t % 12); amp = smooth(front, front - 0.6, x) ; phase = 2.4 * v * t * 1.3; }
        if (liq && type === 1) amp = 0;
        if (liq && type === 2) amp *= 0.4;
        const [ux, uy] = disp(type, x, y, phase, amp);
        p.set(x + ux, y + uy, z); m4.compose(p, q, s1); im.setMatrixAt(idx, m4);
        const mag = Math.min(1, Math.hypot(ux, uy) / 0.1);
        col.copy(liq ? cLiq : j === NY - 1 ? cTop : cBase).lerp(cHot, mag * 0.75); im.setColorAt(idx, col);
      });
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      if (mode === 3) { const txt = order.length ? 'Đã đến trạm: ' + order.map((k) => ['P', 'S', 'L'][k]).join(', ') : 'Trạm địa chấn'; if (txt !== arrived) { arrived = txt; stLab.set(txt); } }
      else if (arrived !== 'Trạm địa chấn') { arrived = 'Trạm địa chấn'; stLab.set(arrived); }
      src.scale.setScalar(1 + 0.25 * Math.max(0, Math.sin(t * 5)));
    };
  },
});

/* =====================================================================
   5. Đá xâm nhập & đá phun trào
   ===================================================================== */
def('igneous', {
  view: { pos: [3.0, 2.8, 9.4], target: [0, 0.1, 0], min: 4, max: 18, shadow: 5 },
  anim: true,
  setup(c) {
    const W = 6, D = 3, F = D / 2;
    const GR = [
      { lo: 0, hi: 45, n: 'Siêu mafic', color: 'xanh đen – đen', intr: 'dunit, peridotit', extr: null, pal: ['#33452f', '#56683f', '#1f2a1d', '#6b7a48'] },
      { lo: 45, hi: 52, n: 'Mafic', color: 'đen', intr: 'gabro', extr: 'bazan', pal: ['#2b2b2b', '#454545', '#1a1a1a', '#5c5c58'] },
      { lo: 52, hi: 65, n: 'Trung gian', color: 'xám', intr: 'diorit', extr: 'andezit', pal: ['#9a9a96', '#6c6c6a', '#c9c8c2', '#2e2e2e'] },
      { lo: 65, hi: 101, n: 'Felsic', color: 'sáng màu', intr: 'granit', extr: 'riolit', pal: ['#e9cdb8', '#f3ece4', '#cdb9a6', '#3a3532'] },
    ];
    // đá vây quanh
    [[-2, -1.2, '#8c7a6a'], [-1.2, -0.5, '#a89070'], [-0.5, 0, '#c2a77d'], [0, 0.06, '#6fb64a']].forEach(([a, b, col]) => {
      const m = c.box(W, b - a, D, col, [0, (a + b) / 2, 0]); c.pick(m, 'Đá vây quanh', 'Các lớp đá có trước, magma xâm nhập vào giữa chúng.');
    });
    c.ground(-2.02, 20, 0.16);
    const pluMat = c.mat('#e9cdb8', { fresh: true, rough: 0.9 }), lavMat = c.mat('#2b2b2b', { fresh: true, rough: 0.6 });
    const plu = c.mesh(new THREE.ShapeGeometry(ellipse(-1.3, -1.3, 1.05, 0.5), 32), pluMat); plu.position.z = F + 0.01; plu.castShadow = false;
    c.pick(plu, 'Khối đá xâm nhập', 'Magma kết tinh trong lòng đất, nguội chậm nên tinh thể lớn, kiến trúc hạt trung – thô.');
    const dike = c.mesh(new THREE.ShapeGeometry(poly([[1.0, -2], [1.35, -2], [1.75, 0.06], [1.5, 0.06]])), c.mat(MAGMA, { emissive: true, glow: 0.4 })); dike.position.z = F + 0.012; dike.castShadow = false;
    c.pick(dike, 'Ống dẫn magma', 'Magma đi lên theo khe nứt để phun trào ra mặt đất.');
    const cone = c.cone(0.75, 0.55, '#7a5a44', [1.6, 0.33, 0.4]); c.sphere(0.09, c.mat(MAGMA, { emissive: true, glow: 0.5 }), [1.6, 0.6, 0.4], { shadow: false }); c.pick(cone, 'Miệng phun', 'Magma thoát lên mặt đất thành dung nham.');
    const lavaPts = [[1.4, 0.1, 0.6], [0.6, 0.09, 0.9], [-0.4, 0.09, 0.7], [-1.4, 0.09, 1.0], [-2.4, 0.09, 0.8]];
    const lavaT = c.tube(lavaPts, lavMat, { r: 0.09, shadow: false }); lavaT.scale.y = 0.35; lavaT.position.y = 0.06;
    c.pick(lavaT.children[0], 'Dòng dung nham', 'Magma phun trào ra mặt đất nguội rất nhanh nên tinh thể nhỏ hoặc không kết tinh (thủy tinh).');
    const glowF = c.flow(lavaPts.map(([x, y, z]) => [x, y + 0.04, z]), { color: '#ffb347', count: 10, speed: 0.1, size: 0.04 });

    /* kính lúp với kết cấu tinh thể */
    const mkTex = () => { const cv = document.createElement('canvas'); cv.width = cv.height = 160; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const texA = mkTex(), texB = mkTex();
    const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
    const paint = (tex, n, pal, glass) => {
      const cv = tex.image, ctx = cv.getContext('2d'), S = cv.width, img = ctx.createImageData(S, S), d = img.data;
      let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      const pts = [...Array(n)].map(() => { const r = rnd(); const ci = r < 0.4 ? 0 : r < 0.75 ? 1 : r < 0.9 ? 2 : 3; return [rnd() * S, rnd() * S, hex(pal[ci]), 0.85 + rnd() * 0.3]; });
      const own = new Int32Array(S * S);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        let b = 0, bd = 1e9; for (let k = 0; k < n; k++) { const dx = x - pts[k][0], dy = y - pts[k][1], dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; b = k; } }
        own[y * S + x] = b;
      }
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const i = y * S + x, k = own[i], [rr, gg, bb] = pts[k][2], f = pts[k][3];
        const edge = (x > 0 && own[i - 1] !== k) || (y > 0 && own[i - S] !== k);
        let m = edge && n < 200 ? 0.55 : f;
        let col = [rr * m, gg * m, bb * m];
        if (glass) { const gm = hex(pal[2]); col = col.map((v, j) => v * 0.45 + gm[j] * 0.55 * (0.9 + 0.1 * Math.sin(x * 0.3 + y * 0.2))); }
        d[i * 4] = col[0]; d[i * 4 + 1] = col[1]; d[i * 4 + 2] = col[2]; d[i * 4 + 3] = 255;
      }
      ctx.putImageData(img, 0, 0); tex.needsUpdate = true;
    };
    const lens = (pos, tex, target, title) => {
      const g = c.group(pos);
      const face = c.mesh(new THREE.CircleGeometry(0.52, 48), c.mat('#ffffff', { map: tex, fresh: true, rough: 0.8 })); g.add(face); face.castShadow = false;
      const rim = c.torus(0.54, 0.045, '#e8eef2', null, { seg: 64 }); g.add(rim);
      c.tube([pos, target], '#9aa7ae', { r: 0.012, shadow: false, seg: 8 });
      c.onFrame(() => g.quaternion.copy(c.camera.quaternion));
      c.pick(face, title, '');
      return g;
    };
    const lA = lens([-1.7, 1.55, 1.9], texA, [-1.3, -1.3, F + 0.02], 'Tinh thể lớn');
    const lB = lens([1.9, 1.75, 1.7], texB, [0.6, 0.12, 0.9], 'Hạt mịn, thủy tinh');
    const labA = c.label([-1.7, 2.2, 1.9], 'Xâm nhập · nguội chậm', { dy: -6 });
    const labB = c.label([1.9, 2.4, 1.7], 'Phun trào · nguội nhanh', { dy: -6 });
    c.label([-1.9, -1.3, F], 'Khối xâm nhập', { muted: true });

    const sp = spotSet(c, c.scene);
    sp.add([-0.6, -1.15, F + 0.03], 'Khối xâm nhập', 'Kết tinh trong lòng đất, nguội chậm nên tinh thể lớn, dễ quan sát; kiến trúc hạt trung – thô.', { pos: [-3.6, 1.4, 8.2], target: [-1.4, -0.3, 0.6] });
    sp.add([1.38, -0.9, F + 0.03], 'Ống dẫn magma', 'Magma đi lên theo khe nứt, phun trào ra mặt đất.');
    sp.add([-0.4, 0.15, 0.7], 'Dòng dung nham', 'Kết tinh trên hoặc gần bề mặt, nguội rất nhanh nên tinh thể nhỏ hoặc không kết tinh; kiến trúc hạt mịn hoặc thủy tinh.', { pos: [5.0, 3.6, 8.0], target: [1.2, 0.5, 0.6] });
    sp.add([0, -1.75, F + 0.03], 'Tốc độ nguội', 'Tốc độ nguội của magma quyết định kích thước tinh thể, kiến trúc và cấu tạo đá.');

    let sio2 = 70;
    const update = () => {
      const g = GR.find((x) => sio2 >= x.lo && sio2 < x.hi);
      paint(texA, 34, g.pal, false); paint(texB, 900, g.pal, true);
      pluMat.color.set(g.pal[0]); lavMat.color.set(g.pal[2]);
      labA.set(`Xâm nhập · ${g.intr.split(',')[0]}`); labB.set(g.extr ? `Phun trào · ${g.extr}` : 'Phun trào');
      const pair = g.extr ? `<b>${g.intr[0].toUpperCase() + g.intr.slice(1)}</b> (xâm nhập) ↔ <b>${g.extr[0].toUpperCase() + g.extr.slice(1)}</b> (phun trào), cùng thành phần` : `Ví dụ: ${g.intr}`;
      c.base(`Tốc độ nguội quyết định kích thước tinh thể: nguội chậm trong lòng đất cho tinh thể lớn (đá xâm nhập), nguội rất nhanh trên mặt đất cho hạt mịn hoặc thủy tinh (đá phun trào).<br>SiO₂ <b>${sio2}%</b> → nhóm <b>${g.n}</b>, màu ${g.color}. ${pair}. Càng nhiều SiO₂ càng sáng màu; mốc 45 – 52 – 65.`);
    };
    c.ui.seg(['Xâm nhập', 'Phun trào'], 0, (i) => c.focus(i ? { pos: [5.0, 3.6, 8.0], target: [1.2, 0.5, 0.6] } : { pos: [-3.6, 1.4, 8.2], target: [-1.4, -0.3, 0.6] }));
    c.ui.range('Hàm lượng SiO₂', 40, 75, sio2, (v) => { sio2 = v; update(); }, { unit: '%' });
    update();
  },
});
