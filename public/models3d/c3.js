/* Chương III – Thủy quyển (kèm hai mô hình khí quyển của Chương IV: atmos, circulation) */
import { def, THREE } from './engine.js';

const ACC = '#ff9600', WATER = '#2f9fe0', DROP = '#7cc8f2';
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const bump = (x, z, cx, cz, r) => Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (r * r));
/** chỉ gắn một hàm cập nhật cho đối tượng */
const sun = (c, pos, r = 0.42) => c.sphere(r, '#ffc93c', pos, { emissive: true, glow: 1.2, shadow: false });

/* ===== Vòng tuần hoàn nước, nước mặt & nước ngầm ===== */
def('watercycle', {
  view: { pos: [2.2, 5.4, 12.6], target: [0, 1.25, 0], min: 7, max: 22, shadow: 7 }, anim: true,
  setup(c) {
    const W = 10, D = 4, SHORE = 1.2;
    const H = (x, z) => {
      const land = 0.35 + 2.1 * bump(x, z, -3.5, -0.4, 1.25) + 0.5 * bump(x, z, -1.6, -1.3, 1.1);
      const river = 0.22 * bump(z, 0, 0.15 * Math.sin(x * 1.3), 0, 0.28) * smooth(-3, -1.5, x);
      const l = land - river, sea = -0.9;
      return THREE.MathUtils.lerp(l, sea, smooth(SHORE - 0.6, SHORE + 0.6, x));
    };
    const col = (x, z, y) => (y < -0.05 ? '#d8c28c' : y < 0.12 ? '#cdb77e' : y > 1.85 ? '#eef3f6' : y > 1.15 ? '#8d927e' : '#74b843');
    c.terrain({ w: W, d: D, seg: 140, height: H, color: col, base: 1.6, side: '#8f6c4f' });
    // mặt cắt phía trước: tầng chứa nước ngầm và đá nền
    const aquifer = c.box(5.9, 0.34, 0.03, '#4f8fc0', [-2.05, -0.62, D / 2 + 0.02], { shadow: false });
    c.box(10, 0.5, 0.03, '#77797d', [0, -1.33, D / 2 + 0.02], { shadow: false });
    c.pick(aquifer, 'Tầng chứa nước ngầm', 'Nước nằm trong lỗ rỗng của đất, khe nứt của đá, do nước mưa và nước mặt thấm xuống.');
    const sea = c.water(W / 2 - SHORE + 0.2, D, 0, { x: (W / 2 + SHORE - 0.2) / 2, depth: 0.9, opacity: 0.68 });
    c.pick(sea, 'Biển – đại dương', 'Nơi nước bốc hơi nhiều nhất và là nơi nước sông, nước ngầm cuối cùng đổ về.');
    // sông
    const riverPts = [];
    for (let x = -3; x <= SHORE + 0.4; x += 0.25) { const z = 0.15 * Math.sin(x * 1.3); riverPts.push([x, Math.max(H(x, z), 0) + 0.04, z]); }
    const river = c.tube(riverPts, WATER, { r: 0.07, shadow: false });
    c.pick(river.children[0], 'Sông', 'Nước mặt chảy trên bề mặt về biển.');
    [[-1.2, -1.5], [-0.5, -1.4], [-2.2, 1.3], [-1.4, 1.5], [-0.2, 1.2], [-4.4, 1.4]].forEach(([x, z], i) => c.tree([x, H(x, z), z], 0.8, i % 2 ? '#3f8f3a' : '#4d9a35'));
    sun(c, [4.2, 5.2, -1.6]);
    const cloudSea = c.cloud([2.8, 3.3, 0], 0.95), cloudLand = c.cloud([-2.6, 3.7, -0.3], 1.05, '#e3eaf0');
    c.pick(cloudSea.children[0], 'Mây', 'Hơi nước ngưng tụ thành mây.');
    c.pick(cloudLand.children[0], 'Mây trên đất liền', 'Gió đưa mây vào đất liền, gặp núi thì cho mưa.');
    // dòng chảy
    const F = {
      evap: [[1.9, 0.05, -0.7], [2.9, 0.05, 0.3], [3.8, 0.05, -0.2]].map((p, i) => c.flow([p, [p[0] + 0.1, 1.5, p[2]], [2.7 + i * 0.2, 2.8, 0]], { count: 5, color: '#cfeafb', size: 0.06, speed: 0.22 })),
      wind: [c.flow([[2.2, 4.0, 0], [0.4, 4.2, -0.1], [-1.6, 4.2, -0.2]], { count: 6, color: ACC, size: 0.055, speed: 0.18 })],
      rain: [...Array(6)].map((_, i) => { const x = -3.6 + i * 0.4, z = -0.7 + (i % 3) * 0.45; return c.flow([[x, 3.2, z], [x, H(x, z) + 0.05, z]], { count: 3, color: WATER, size: 0.05, speed: 0.6 }); }),
      surf: [c.flow(riverPts, { count: 10, color: '#eaf6fd', size: 0.05, speed: 0.12 })],
      infil: [-1.9, -0.8].map((x) => c.flow([[x, H(x, 1.6), D / 2 + 0.06], [x, -0.6, D / 2 + 0.06]], { count: 4, color: '#9fd3f5', size: 0.06, speed: 0.3 })),
      ground: [c.flow([[-4.3, -0.62, D / 2 + 0.06], [-1, -0.62, D / 2 + 0.06], [1.3, -0.75, D / 2 + 0.06]], { count: 8, color: '#eaf6fd', size: 0.05, speed: 0.06 })],
    };
    c.label([3.6, 1.4, 0], 'Bốc hơi', { muted: true });
    c.label([0.3, 4.4, -0.1], 'Gió đưa hơi nước vào đất liền', { muted: true, dy: -14 });
    c.label([-3.9, 2.4, -0.4], 'Mưa', { muted: true, dx: -30 });
    c.label([-3.2, -0.62, D / 2 + 0.05], 'Tầng chứa nước ngầm');
    c.spot([2.9, 1.0, 0.4], 'Bốc hơi', 'Nắng làm nước biển bốc hơi. Hơi nước bay lên cao.');
    c.spot([2.8, 3.95, 0.3], 'Ngưng tụ và gió', 'Hơi nước ngưng tụ thành mây; gió đưa mây từ biển vào đất liền.');
    c.spot([-3.1, 2.9, 0.2], 'Mưa', 'Mây gặp núi, nước rơi xuống thành mưa.');
    c.spot([-0.4, 0.55, 0.1], 'Nước mặt', '<b>Nước mặt</b> (sông, hồ, suối, đầm lầy, đại dương) tiếp xúc trực tiếp với khí quyển: nhiều O₂ hòa tan, thường đục (phù sa, sét, hữu cơ), nhiệt độ thay đổi theo thời tiết và mùa, ít khoáng chất hơn.');
    c.spot([-1.4, -0.62, D / 2 + 0.08], 'Nước ngầm', '<b>Nước ngầm</b> nằm trong lỗ rỗng của đất, khe nứt của đá, hình thành do nước mưa và nước mặt thấm xuống: trong, nhiệt độ ổn định (tầng sâu 7–12°C), ít O₂, nhiều khoáng chất, có thể chứa sắt, mangan, asen.');
    const all = 'Nước bốc hơi từ biển, ngưng tụ thành mây, gió đưa vào đất liền rồi mưa xuống. Một phần chảy trên mặt thành sông về biển, một phần thấm xuống thành nước ngầm và chảy chậm ra biển. Mặt cắt phía trước cho thấy tầng chứa nước ngầm; địa hình được vẽ thu nhỏ, không theo tỉ lệ.';
    c.ui.play();
    const show = (keys) => Object.entries(F).forEach(([k, fs]) => fs.forEach((f) => { f.mesh.visible = !keys || keys.includes(k); }));
    c.ui.seg(['Toàn bộ', 'Nước mặt', 'Nước ngầm'], 0, (i) => {
      show([null, ['evap', 'wind', 'rain', 'surf'], ['rain', 'infil', 'ground']][i]);
      river.visible = i !== 2; aquifer.material.opacity = 1;
      c.clearSpot();
      c.base(i === 0 ? all : i === 1 ? 'Nước mặt chảy trên bề mặt: mưa xuống núi, gom thành sông rồi đổ ra biển. Nước mặt tiếp xúc trực tiếp với khí quyển nên nhiều O₂ hòa tan, thường đục và nhiệt độ đổi theo thời tiết, theo mùa.' : 'Nước mưa và nước mặt thấm xuống, nằm trong lỗ rỗng của đất và khe nứt của đá, rồi chảy chậm ra biển. Nước ngầm trong, nhiệt độ ổn định, ít O₂, nhiều khoáng chất.');
      if (i === 2) c.focus({ pos: [-0.5, 1.2, 9], target: [-1.2, -0.4, 1] }); else c.focus({ pos: [2.2, 5.4, 12.6], target: [0, 1.25, 0] });
    });
    c.base(all);
    c.ground(-1.62, 30, 0.18);
  },
});

/* ===== Thủy triều ===== */
def('tides', {
  view: { pos: [0.4, 6.2, 7.4], target: [0.4, -0.2, 0], min: 3.5, max: 16, shadow: 6 }, anim: true,
  setup(c) {
    let spin = 0, moonA = 0.4, last = -1, upd = 0;
    const earth = c.globe(1);
    const obs = c.sphere(0.06, '#e5484d', [0, 0, 0], { parent: earth, shadow: false }); obs.position.copy(c.sph(10, 0, 1.01));
    const bulgeG = c.group();
    const bulge = c.sphere(1, WATER, null, { parent: bulgeG, opacity: 0.3, seg: 64, shadow: false }); bulge.scale.set(1.32, 1.1, 1.1);
    c.pick(bulge, 'Lớp nước bị kéo phình', 'Lực hút của Mặt Trăng kéo nước đại dương thành hai chỗ phình. Độ phình được phóng đại rất nhiều để dễ nhìn.');
    const moon = c.sphere(0.3, '#c9cbcf', [0, 0, 0], { rough: 0.95 });
    c.pick(moon, 'Mặt Trăng', 'Lực hút của Mặt Trăng là nguyên nhân chính gây thủy triều.');
    c.pick(earth, 'Trái Đất', 'Trái Đất tự quay một vòng mỗi ngày, mang điểm quan sát đi qua các chỗ phình.');
    const line = c.tube([[1.5, 0, 0], [4.3, 0, 0]], '#9aa3ab', { r: 0.012, parent: bulgeG, shadow: false });
    c.spot([1.36, 0.12, 0], 'Phình về phía Mặt Trăng', 'Nước đại dương bị lực hút của Mặt Trăng kéo phình ra ở phía hướng về Mặt Trăng.', { parent: bulgeG });
    c.spot([-1.36, 0.12, 0], 'Phình ở phía đối diện', 'Phía đối diện cũng có một chỗ phình. Hai chỗ phình nên một ngày có 2 lần nước lên.', { parent: bulgeG });
    c.spot([0, 0.13, 0], 'Điểm quan sát', 'Điểm đỏ quay theo Trái Đất. Khi đi qua chỗ phình thì nước lên, đi qua chỗ thắt thì nước xuống.', { parent: obs });
    c.spot([4.5, 0.42, 0], 'Mặt Trăng', 'Mặt Trăng quay chậm quanh Trái Đất nên hai chỗ phình cũng dịch chậm theo.', { parent: bulgeG });
    c.label([4.5, -0.5, 0], 'Mặt Trăng', { parent: bulgeG, muted: true });
    const md = () => new THREE.Vector3(Math.cos(moonA), 0, -Math.sin(moonA));
    const update = () => {
      const p = obs.getWorldPosition(new THREE.Vector3()).setY(0).normalize(), cs = p.dot(md()), level = cs * cs;
      const hours = Math.floor(((((spin / (2 * Math.PI)) * 24) % 24) + 24) % 24), rising = level > last; last = level;
      c.base(`Lực hút của Mặt Trăng kéo nước đại dương thành <b>hai chỗ phình</b>: một phía hướng về Mặt Trăng, một phía đối diện. Trái Đất tự quay nên trong một ngày điểm đỏ đi qua 2 chỗ phình → <b>2 lần nước lên, 2 lần nước xuống</b>: đó là bán nhật triều. Có nơi chỉ 1 lần (nhật triều) hoặc hỗn hợp. Độ phình được phóng đại.<br><b>Đã quay khoảng ${hours} giờ</b> · nước tại điểm đỏ đang <b>${level > 0.85 ? 'ở mức cao' : level < 0.15 ? 'ở mức thấp' : rising ? 'lên' : 'xuống'}</b>.`);
    };
    c.ui.play('Trái Đất tự quay');
    const hr = c.ui.range('Giờ trong ngày', 0, 24, 0, (v) => { spin = (v / 24) * 2 * Math.PI; update(); }, { stop: true, unit: ' giờ' });
    c.ground(-1.15, 20, 0.12);
    update();
    return (dt) => {
      spin += dt * 0.9; moonA += (dt * 0.9) / 27.3;
      earth.rotation.y = spin; bulgeG.rotation.y = moonA;
      moon.position.copy(md().multiplyScalar(4.5));
      upd += dt; if (upd > 0.25) { upd = 0; update(); if (dt) hr.el.value = Math.floor(((spin / (2 * Math.PI)) * 24) % 24); }
      if (!dt) { /* khi dừng vẫn cập nhật vị trí Mặt Trăng */ }
      void line;
    };
  },
});

/* ===== Độ muối & thành phần ion ===== */
def('salinity', {
  view: { pos: [0.6, 4.6, 13], target: [0, 1.6, 0], min: 5, max: 20, shadow: 5 },
  setup(c) {
    const S = 0.08; // chiều cao cho mỗi ‰
    c.slab(8, 0.3, 3.2, '#d9d3c4', [0, -0.15, 0], { radius: 0.12 });
    // Góc nhìn 1: độ muối các nơi
    const g1 = c.group();
    const COLS = [
      { n: 'Ngoài đại dương', lo: 33, hi: 38, x: -2.4, col: '#1f78b4', info: 'Độ muối ngoài đại dương khoảng 33–38‰.' },
      { n: 'Biển Đông', lo: 33, hi: 35, x: 0, col: '#2f9fe0', info: 'Độ muối Biển Đông khoảng 33–35‰.' },
      { n: 'Cửa sông', lo: 15, hi: 20, x: 2.4, col: '#8fcbef', info: 'Cửa sông nhạt nhất, khoảng 15–20‰ (gần bằng nửa nước biển) vì nước sông đổ vào.' },
    ];
    COLS.forEach((k) => {
      const glass = c.cyl(0.62, 0.62, 3.4, '#dfe9ef', [k.x, 1.7, 0], { parent: g1, opacity: 0.22, seg: 48, shadow: false });
      const base = c.cyl(0.58, 0.58, k.lo * S, k.col, [k.x, (k.lo * S) / 2, 0], { parent: g1, seg: 48, rough: 0.3 });
      const range = c.cyl(0.58, 0.58, (k.hi - k.lo) * S, k.col, [k.x, k.lo * S + ((k.hi - k.lo) * S) / 2, 0], { parent: g1, seg: 48, opacity: 0.45, rough: 0.3 });
      [glass, base, range].forEach((m) => c.pick(m, `${k.n}: ${k.lo}–${k.hi}‰`, k.info));
      c.label([k.x, -0.1, 1.2], `${k.n} · ${k.lo}–${k.hi}‰`, { parent: g1 });
    });
    const ref = c.box(7.2, 0.025, 0.025, ACC, [0, 35 * S, 0.7], { parent: g1, shadow: false });
    c.pick(ref, 'Nước biển tiêu chuẩn', 'Độ muối nước biển tiêu chuẩn khoảng 35‰, xấp xỉ 35 g muối trong 1 lít nước biển.');
    c.label([3.75, 35 * S, 0.7], '35‰', { parent: g1, strong: true, dx: 18 });
    c.spot([-2.4, 38 * S + 0.25, 0], 'Độ muối là gì', 'Độ muối (S‰) là khối lượng chất rắn hòa tan trong 1 kg nước biển, tính theo phần nghìn. Nước biển tiêu chuẩn khoảng 35‰.', { parent: g1 });
    c.spot([0, 35 * S + 0.35, 0], 'Bốc hơi làm mặn hơn', 'Bốc hơi tăng thì độ muối tăng: “nắng thì mặn”.', { parent: g1 });
    c.spot([2.4, 20 * S + 0.3, 0], 'Mưa và nước sông làm nhạt', 'Mưa và nước sông đổ vào tăng thì độ muối giảm: “mưa thì nhạt”. Vì vậy cửa sông nhạt nhất.', { parent: g1 });
    c.spot([-3.6, 0.3, 1.2], 'Nguồn muối', 'Muối trong biển đến từ lục địa, núi lửa dưới biển và sinh vật.', { parent: g1 });
    // Góc nhìn 2: thành phần ion (cột xếp chồng, tổng 100%)
    const g2 = c.group(); g2.visible = false;
    const IONS = [['Cl⁻', 55.9, '#2f9fe0'], ['Na⁺', 30.59, '#7cc8f2'], ['SO₄²⁻', 7.69, '#f2c14e'], ['Mg²⁺', 3.72, '#8fbf5a'], ['Khác', 100 - 55.9 - 30.59 - 7.69 - 3.72, '#b9bec4']];
    const TOT = 3.2, RC = 0.62, LY = [null, null, TOT * 0.93, TOT + 0.3, TOT + 0.65]; let y = 0;
    IONS.forEach(([n, p, col], i) => {
      const h = (p / 100) * TOT;
      const m = c.cyl(RC, RC, h - 0.01, col, [0, y + h / 2, 0], { parent: g2, seg: 64, rough: 0.6 });
      c.pick(m, `${n} · ${i < 4 ? p.toLocaleString('vi-VN') + '%' : 'phần còn lại'}`, i < 4 ? `${n} chiếm ${p.toLocaleString('vi-VN')}% các ion chủ yếu trong nước biển.` : 'Các ion khác: K⁺, Ca²⁺, HCO₃⁻, Br⁻…');
      const ly = LY[i] ?? y + h / 2, from = [RC * 0.7, y + h / 2, RC * 0.7], to = [1.5, ly, 0.6];
      c.tube([from, to], '#9aa3ab', { r: 0.008, parent: g2, shadow: false });
      c.label(to, i < 4 ? `${n} · ${p.toLocaleString('vi-VN')}%` : 'Khác: K⁺, Ca²⁺, HCO₃⁻, Br⁻…', { parent: g2, dx: 8, muted: i === 4 }).el.firstChild.style.setProperty('translate', '50% 0');
      y += h;
    });
    c.spot([-RC - 0.1, ((55.9 + 30.59) / 100) * TOT, 0.3], 'Cl⁻ + Na⁺ ≈ 86%', 'Hai ion Cl⁻ và Na⁺ chiếm khoảng 86% nên nước biển chủ yếu là muối ăn NaCl.', { parent: g2 });
    c.spot([-RC - 0.1, 0.4, 0.3], 'Thứ tự', 'Thứ tự các ion chủ yếu: Cl > Na > SO₄ > Mg (“Cô Nàng Sợ Muối”).', { parent: g2 });
    c.spot([-RC - 0.1, TOT + 0.1, 0.3], 'Cân bằng cacbonat', 'Ca(HCO₃)₂ ⇌ CO₂ + H₂O + CaCO₃: một phần cacbon chuyển thành CaCO₃ lắng đọng thành trầm tích cacbonat.', { parent: g2 });
    const T1 = 'Ba cột so sánh độ muối: phần đậm là mức thấp, phần nhạt là khoảng dao động. Vạch cam là nước biển tiêu chuẩn 35‰. Bấm vào cột hoặc số để đọc.';
    const T2 = 'Cột cao 100% chia theo tỉ lệ các ion chủ yếu trong nước biển: Cl⁻ 55,9%, Na⁺ 30,59%, SO₄²⁻ 7,69%, Mg²⁺ 3,72%, còn lại là K⁺, Ca²⁺, HCO₃⁻, Br⁻…';
    c.ui.seg(['Độ muối các nơi', 'Thành phần ion'], 0, (i) => { g1.visible = i === 0; g2.visible = i === 1; c.clearSpot(); c.base(i ? T2 : T1); c.focus(i ? { pos: [0.9, 2.8, 7.6], target: [0.7, 1.7, 0] } : { pos: [0.4, 3.6, 9.5], target: [0, 1.5, 0] }); });
    c.base(T1);
    c.ground(-0.3, 20, 0.15);
  },
});

/* ===== Thủy điện tích năng ===== */
def('hydropower', {
  view: { pos: [1.5, 6, 10.5], target: [0, 0.6, 0], min: 6, max: 20, shadow: 7 }, anim: true,
  setup(c) {
    const W = 10, D = 5;
    const H = (x, z) => {
      const plateau = 0.35 + 1.6 * smooth(1.2, -1.6, x) + 0.6 * bump(x, z, -4.2, -1.6, 1.2);
      return plateau - 0.55 * smooth(1.3, 0.6, Math.hypot(x + 3.1, z + 0.3)) - 0.5 * smooth(1.6, 0.8, Math.hypot(x - 3, z - 0.2));
    };
    const col = (x, z, y) => (y < 0.12 ? '#cdb77e' : y > 1.3 && y < 1.6 ? '#b7ad8a' : '#78b947');
    c.terrain({ w: W, d: D, seg: 140, height: H, color: col, base: 1, side: '#8f6c4f' });
    let level = 0.5, gen = true;
    const upper = c.water(2.6, 2.6, 1.55, { x: -3.1, z: -0.3, depth: 0.5 });
    const lower = c.water(3.2, 3.2, 0.12, { x: 3, z: 0.2, depth: 0.5 });
    c.pick(upper, 'Hồ trên', 'Nước ở hồ trên có thế năng lớn.');
    c.pick(lower, 'Hồ dưới', 'Nước sau khi qua tua bin chảy xuống hồ dưới.');
    const PATH = [[-2.0, 1.55, 0.6], [-1.2, 1.4, 0.9], [-0.2, 0.95, 1.1], [0.9, 0.55, 1.1], [1.7, 0.3, 0.9]];
    const pipe = c.tube(PATH, '#9aa3ab', { r: 0.09 });
    const house = c.slab(0.9, 0.55, 0.7, '#e7e3da', [1.0, 0.6, 1.1], { radius: 0.05 });
    c.box(0.95, 0.06, 0.75, '#b5483c', [1.0, 0.9, 1.1]);
    c.pick(house, 'Nhà máy (tua bin – máy phát)', 'Nước chảy qua tua bin quay máy phát điện. Khi tích năng, máy chạy ngược thành bơm.');
    c.pick(pipe.children[0], 'Đường ống áp lực', 'Dẫn nước giữa hồ trên và hồ dưới.');
    // cột điện
    const tower = (x, z) => { c.cyl(0.03, 0.05, 1.1, '#6b7177', [x, H(x, z) + 0.55, z], { seg: 6 }); c.box(0.5, 0.04, 0.04, '#6b7177', [x, H(x, z) + 1.05, z]); };
    tower(2.4, 2); tower(3.8, 2.1);
    const wire = c.tube([[1.45, 0.9, 1.3], [2.4, H(2.4, 2) + 1.05, 2], [3.8, H(3.8, 2.1) + 1.05, 2.1]], '#4b5258', { r: 0.012, shadow: false });
    void wire;
    [[-4.3, 1.4], [-1.6, -1.8], [-4.4, -0.1], [0.2, -1.9]].forEach(([x, z], i) => c.tree([x, H(x, z), z], 0.8, i % 2 ? '#3f8f3a' : '#4d9a35'));
    const down = c.flow(PATH, { count: 10, color: DROP, size: 0.07, speed: 0.35 });
    const up = c.flow([...PATH].reverse(), { count: 10, color: DROP, size: 0.07, speed: 0.25 }); up.mesh.visible = false;
    const power = c.flow([[1.45, 0.9, 1.3], [2.4, H(2.4, 2) + 1.05, 2], [3.8, H(3.8, 2.1) + 1.05, 2.1]], { count: 6, color: ACC, size: 0.05, speed: 0.5 });
    const powerIn = c.flow([[3.8, H(3.8, 2.1) + 1.05, 2.1], [2.4, H(2.4, 2) + 1.05, 2], [1.45, 0.9, 1.3]], { count: 6, color: ACC, size: 0.05, speed: 0.5 }); powerIn.mesh.visible = false;
    const lab = c.label([3.1, 2.2, 2.1], 'Điện lên lưới', { muted: true });
    c.label([-3.1, 2.1, -0.3], 'Hồ trên', { muted: true });
    c.label([3, 0.55, 0.2], 'Hồ dưới', { muted: true });
    c.spot([-1.1, 1.75, 0.9], 'Thủy điện', 'Khai thác thế năng và động năng của nước để phát điện: nước từ hồ trên chảy qua đường ống, làm quay tua bin.');
    c.spot([1.0, 1.25, 1.1], 'Thủy điện tích năng', 'Lưu trữ điện quy mô lớn: khi lưới thừa điện thì bơm nước lên hồ trên, khi cần thì xả xuống phát điện. Hỗ trợ tích hợp điện gió và điện mặt trời.');
    c.spot([3.8, 2.5, 2.1], 'Ý nghĩa bền vững', 'Năng lượng tái tạo, tăng an ninh năng lượng, giảm phát thải.');
    c.spot([3, 0.6, -1.2], 'Năng lượng biển', 'Thủy quyển còn cho năng lượng biển: thủy triều, sóng, hải lưu, nhiệt đại dương.');
    const T = [
      '<b>Phát điện:</b> nước từ hồ trên chảy qua đường ống xuống tua bin, máy phát tạo ra điện đưa lên lưới; mực hồ trên hạ dần. Thủy điện khai thác thế năng và động năng của nước.',
      '<b>Tích năng:</b> khi lưới thừa điện (ví dụ điện gió, điện mặt trời lúc cao điểm phát), máy chạy ngược thành bơm, đưa nước lên hồ trên để cất giữ năng lượng; mực hồ trên dâng lên.',
    ];
    c.ui.play();
    c.ui.seg(['Phát điện', 'Tích năng'], 0, (i) => {
      gen = i === 0; down.mesh.visible = power.mesh.visible = gen; up.mesh.visible = powerIn.mesh.visible = !gen;
      lab.set(gen ? 'Điện lên lưới' : 'Điện thừa từ lưới'); c.clearSpot(); c.base(T[i]);
    });
    c.base(T[0]);
    c.ground(-1.02, 30, 0.18);
    return (dt) => {
      level = THREE.MathUtils.clamp(level + (gen ? -1 : 1) * dt * 0.05, 0, 1);
      if (level <= 0 || level >= 1) level = gen ? (level <= 0 ? 1 : level) : (level >= 1 ? 0 : level);
      upper.position.y = 1.1 + 0.25 * level; lower.position.y = -0.08 - 0.12 * level;
    };
  },
});

/* ===== Các tầng khí quyển ===== */
def('atmos', {
  view: { pos: [4, 3.8, 15.5], target: [0.4, 2.9, 0], min: 7, max: 26, shadow: 6 },
  setup(c) {
    const R0 = 7, Z = 1.2, A0 = (72 * Math.PI) / 180, A1 = (108 * Math.PI) / 180;
    const L = [
      { n: 'Tầng đối lưu', h: '0 – 15 km', t: 1.1, c: '#f2c14e', d: '~80% khối lượng khí quyển; nhiệt độ giảm ~0,67°C/100 m; xáo trộn mạnh; nơi hình thành thời tiết.' },
      { n: 'Tầng bình lưu', h: '15 – 50/60 km', t: 1.2, c: '#5cc49b', d: 'Nhiệt độ tăng theo độ cao; lớp ozon 18–30 km (đậm đặc nhất 20–25 km) hấp thụ tia UV.' },
      { n: 'Tầng trung lưu', h: '50 – 80 km', t: 0.9, c: '#79aee6', d: 'Nhiệt độ giảm theo độ cao; loạn lưu mạnh.' },
      { n: 'Tầng nhiệt', h: '80 – 500 km', t: 1.2, c: '#e48bb8', d: 'Nhiệt độ tăng theo độ cao; hấp thụ bức xạ (O₂ → O); không khí bị ion hóa.' },
      { n: 'Tầng ngoài', h: '> 500 km', t: 0.9, c: '#a99be3', d: 'Không khí rất loãng; nhiều hạt dạng ion.' },
    ];
    const sector = (r0, r1, col, o = {}) => {
      const s = new THREE.Shape(); s.absarc(0, 0, r1, A0, A1, false); s.absarc(0, 0, r0, A1, A0, true);
      const g = new THREE.ExtrudeGeometry(s, { depth: 2 * (o.z || Z), bevelEnabled: false, curveSegments: 48 }); g.translate(0, -R0, -(o.z || Z));
      return c.mesh(g, c.mat(col, { fresh: true, rough: 0.85, opacity: o.opacity }), null, o);
    };
    const ground = sector(R0 - 0.8, R0, '#8f6c4f');
    const grass = sector(R0 - 0.04, R0 + 0.01, '#74b843', { z: Z + 0.005 });
    c.pick(ground, 'Mặt đất', 'Mặt đất sưởi ấm tầng đối lưu từ dưới lên, nên càng lên cao càng lạnh.'); void grass;
    let acc = 0, sel = -1;
    L.forEach((l, i) => { l.r0 = R0 + acc; acc += l.t; l.r1 = R0 + acc; l.m = sector(l.r0, l.r1, l.c, { opacity: i === 4 ? 0.5 : 0.92, shadow: false }); c.pick(l.m, `${l.n} (${l.h})`, l.d, () => setSel(i)); });
    const oz0 = L[1].r0 + (3 / 35) * L[1].t, oz1 = L[1].r0 + (15 / 35) * L[1].t;
    const oz = sector(oz0, oz1, '#1f8f6a', { z: Z + 0.02, shadow: false });
    c.pick(oz, 'Lớp ozon 18–30 km', 'Lớp ozon hấp thụ tia UV của Mặt Trời, làm tầng bình lưu nóng lên theo độ cao và bảo vệ sự sống.');
    const setSel = (i) => { sel = i; L.forEach((l, j) => { l.m.material.opacity = sel < 0 || sel === j ? (j === 4 ? 0.5 : 0.92) : 0.18; l.m.material.transparent = true; }); };
    // đường nhiệt độ: giảm – tăng – giảm – tăng
    const y = (k, f) => L[k].r0 + f * L[k].t - R0;
    const T = [[0.5, 0], [-1.5, y(0, 1)], [0.1, y(1, 1)], [-2.2, y(2, 1)], [1.4, y(3, 0.85)]];
    const path = new THREE.CurvePath(); path.isCurve = true;
    for (let i = 0; i < T.length - 1; i++) path.add(new THREE.LineCurve3(new THREE.Vector3(T[i][0], T[i][1], Z + 0.08), new THREE.Vector3(T[i + 1][0], T[i + 1][1], Z + 0.08)));
    const temp = c.tube(path, '#e5484d', { r: 0.045, arrow: true, seg: 160 });
    c.pick(temp.children[0], 'Đường nhiệt độ', 'Nhiệt độ đi theo kiểu zig‑zag: giảm – tăng – giảm – tăng.');
    const P = (r, a) => [r * Math.cos(a), r * Math.sin(a) - R0, Z];
    L.forEach((l, i) => c.label(P((l.r0 + l.r1) / 2, A0 + 0.01), `${l.n} · ${l.h}`, { dx: 12, dy: 0, muted: sel >= 0 && sel !== i }).el.firstChild.style.setProperty('translate', '50% 0'));
    c.label(P((oz0 + oz1) / 2, A1 - 0.02), 'Lớp ozon 18–30 km', { dx: -40 });
    L.forEach((l, i) => c.spot(P((l.r0 + l.r1) / 2, (A0 + A1) / 2 + 0.06), l.n, `<b>${l.h}.</b> ${l.d}`, { fn: () => setSel(i) }));
    c.ui.toggle('Đường nhiệt độ', true, (on) => { temp.visible = on; });
    c.ui.button('Hiện tất cả các tầng', () => { setSel(-1); c.clearSpot(); });
    c.base('Thứ tự từ dưới lên: Đối lưu – Bình lưu – Trung lưu – Nhiệt – Ngoài. Đường đỏ là nhiệt độ: giảm – tăng – giảm – tăng (zig‑zag). Độ dày các tầng được vẽ không theo tỉ lệ. Bấm vào một tầng hoặc số để xem riêng tầng đó.');
    c.ground(-0.85, 30, 0.15);
  },
});

/* ===== Hoàn lưu khí quyển & lực Coriolis ===== */
def('circulation', {
  view: { pos: [6.4, 2.6, 6.4], target: [0, 0, 0], min: 5, max: 16, shadow: 3.5 }, anim: true,
  setup(c) {
    const R = 2, LC = 35;
    const earth = c.globe(R);
    c.pick(earth, 'Trái Đất', 'Bề mặt Trái Đất với các đai khí áp và gió thổi từ áp cao về áp thấp.');
    // đai khí áp
    const belts = c.group();
    [[0, '#e5484d'], [30, '#2f86c9'], [-30, '#2f86c9'], [60, ACC], [-60, ACC]].forEach(([la, col]) => {
      const r = R * Math.cos((la * Math.PI) / 180) + 0.015;
      const t = c.torus(r, 0.018, col, [0, R * Math.sin((la * Math.PI) / 180), 0], { parent: belts, shadow: false }); t.rotation.x = Math.PI / 2;
    });
    // vòng hoàn lưu
    const CELLS = [[0, 30, -1, 'Hadley'], [30, 60, 1, 'Ferrel'], [60, 90, -1, 'Cực'], [-30, 0, 1, 'Hadley'], [-60, -30, -1, 'Ferrel'], [-90, -60, 1, 'Cực']];
    const cells = c.group();
    CELLS.forEach(([a, b, dir, n], i) => {
      let pts = [...Array(40)].map((_, k) => { const u = (k / 40) * Math.PI * 2, m = (a + b) / 2, hl = ((b - a) / 2) * 0.82; return c.sph(m + hl * Math.cos(u), LC, R + 0.32 + 0.2 * Math.sin(u)); });
      if (dir < 0) pts = pts.reverse();
      const curve = new THREE.CatmullRomCurve3(pts, true); curve.isCurve = true;
      const tb = c.tube(curve, '#eef2f5', { r: 0.015, parent: cells, shadow: false, opacity: 0.8 });
      c.flow(curve, { count: 6, color: '#ffffff', size: 0.05, speed: 0.12, parent: cells });
      c.pick(tb.children[0], `Vòng ${n}`, n === 'Hadley' ? 'Không khí nóng ẩm bốc lên ở xích đạo, lên cao chảy về phía cực, chìm xuống ở khoảng 30° rồi quay về xích đạo sát mặt đất.' : n === 'Ferrel' ? 'Vòng giữa khoảng 30° và 60°; sát mặt đất gió thổi về phía cực.' : 'Không khí lạnh chìm ở cực, sát mặt đất thổi về khoảng 60°.');
      if (i < 3) c.label(c.sph((a + b) / 2, LC, R + 0.75), n, { parent: cells, behind: [0, 0, 0], muted: true });
    });
    // gió bề mặt: có và không có Coriolis
    const windOn = c.group(), windOff = c.group(); windOff.visible = false;
    for (let L0 = -180; L0 < 180; L0 += 40) {
      for (const s of [1, -1]) {
        [[[25, L0 + 10], [8, L0 - 6]], [[35, L0 - 10], [55, L0 + 6]], [[80, L0 + 14], [64, L0 - 10]]].forEach(([[la0, lo0], [la1, lo1]]) => {
          const mk = (g, d0, d1) => { const pts = [...Array(7)].map((_, i) => c.sph(s * (la0 + ((la1 - la0) * i) / 6), d0 + ((d1 - d0) * i) / 6, R + 0.04)); c.tube(pts, ACC, { r: 0.016, arrow: true, parent: g, shadow: false }); };
          mk(windOn, lo0, lo1); mk(windOff, L0, L0);
        });
      }
    }
    c.label(c.sph(16, LC + 55, R + 0.05), 'Tín phong Đông Bắc', { behind: [0, 0, 0] });
    c.label(c.sph(45, LC + 55, R + 0.05), 'Gió Tây', { behind: [0, 0, 0] });
    c.spot(c.sph(0, LC - 40, R + 0.03), 'Áp thấp xích đạo · ITCZ', 'Không khí nóng ẩm bốc lên ở xích đạo, nơi tín phong hai bán cầu hội tụ → mây, mưa rào, giông.', { behind: [0, 0, 0] });
    c.spot(c.sph(30, LC - 40, R + 0.03), 'Áp cao chí tuyến', 'Không khí chìm xuống ở khoảng 30° tạo đai áp cao.', { behind: [0, 0, 0] });
    c.spot(c.sph(60, LC - 40, R + 0.03), 'Áp thấp ôn đới', 'Đai áp thấp khoảng 60°, nơi gió Tây gặp gió Đông cực.', { behind: [0, 0, 0] });
    c.spot(c.sph(15, LC + 20, R + 0.05), 'Lực Coriolis', 'Lực Coriolis làm gió lệch phải ở bán cầu Bắc, lệch trái ở bán cầu Nam, nên tín phong thổi theo hướng Đông Bắc (BBC) và Đông Nam (NBC). Coriolis bằng 0 ở xích đạo và lớn nhất ở cực.', { behind: [0, 0, 0] });
    c.ui.play();
    c.ui.toggle('Lực Coriolis', true, (on) => { windOn.visible = on; windOff.visible = !on; c.clearSpot(); c.base(on ? BASE : OFF); });
    c.ui.toggle('Vòng hoàn lưu', true, (on) => { cells.visible = on; });
    c.ui.toggle('Đai khí áp', true, (on) => { belts.visible = on; });
    const BASE = 'Không khí nóng ẩm bốc lên ở xích đạo (ITCZ), chìm xuống ở khoảng 30° tạo đai áp cao. Lực Coriolis làm gió lệch <b>phải ở bán cầu Bắc</b>, <b>trái ở bán cầu Nam</b>, nên tín phong thổi theo hướng Đông Bắc (BBC) và Đông Nam (NBC). Vòng hoàn lưu vẽ cao hơn thực tế để dễ nhìn.';
    const OFF = 'Tắt Coriolis: gió chỉ thổi thẳng từ áp cao về áp thấp theo kinh tuyến. Bật lại để thấy gió bị lệch phải ở bán cầu Bắc, lệch trái ở bán cầu Nam.';
    c.base(BASE);
    c.ground(-2.1, 20, 0.12);
  },
});
