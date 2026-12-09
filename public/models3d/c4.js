/* Chương IV – Khí quyển */
import { def, THREE } from './engine.js';

const WARM = '#ff9600';
/* mặt phẳng nhìn từ trên: φ tăng = ngược chiều kim đồng hồ */
const pol = (r, f, y) => [r * Math.cos(f), y, -r * Math.sin(f)];
const noCull = (f) => { f.mesh.frustumCulled = false; return f; };
const fmt = (x, d = 1) => x.toLocaleString('vi-VN', { maximumFractionDigits: d });

/* ===== Thành phần không khí khô ===== */
def('aircomp', {
  view: { pos: [3.4, 3.3, 8.2], target: [0.7, 0.5, 0], min: 4, max: 16, shadow: 4 }, anim: true,
  setup(c) {
    const GAS = {
      N2: ['N₂', '#5b9fd6', 'Nitơ chiếm 78,09% không khí khô, nhiều nhất trong các khí.'],
      O2: ['O₂', '#e8624f', 'Oxy chiếm 20,95% không khí khô. O₂ đạt khoảng 20,94% từ 400–600 triệu năm trước.'],
      Ar: ['Ar', '#9d82d6', 'Argon chiếm 0,93%, gần hết phần khoảng 1% còn lại.'],
      H2O: ['H₂O', '#7fcbe6', 'Hơi nước có trong khí quyển nguyên thủy.'],
      CO2: ['CO₂', '#7d858d', 'CO₂ có nhiều trong khí quyển nguyên thủy; ngày nay chỉ khoảng 0,03%.'],
      CH4: ['CH₄', '#c9a35a', 'Metan, một khí tính khử của khí quyển nguyên thủy.'],
      NH3: ['NH₃', '#93c26f', 'Amoniac, một khí tính khử của khí quyển nguyên thủy.'],
      H2S: ['H₂S', '#e0c752', 'Hydro sunfua, một khí tính khử của khí quyển nguyên thủy.'],
      HHe: ['H, He', '#f1f3f5', 'Hydro và heli, các khí nhẹ của khí quyển nguyên thủy.'],
    };
    const MAT = Object.fromEntries(Object.entries(GAS).map(([k, [, col]]) => [k, c.mat(col, { fresh: true, rough: 0.45 })]));
    Object.values(MAT).forEach((m) => { m.transparent = true; });
    let seed = 11; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const STAGE = [
      shuffle([...Array(100)].map((_, i) => ['H2O', 'CO2', 'CH4', 'NH3', 'H2S', 'HHe'][i % 6])),
      shuffle([...Array(100)].map((_, i) => (i < 45 ? ['H2O', 'CO2', 'CH4', 'NH3', 'H2S', 'HHe'][i % 6] : i < 75 ? 'N2' : 'O2'))),
      shuffle([...Array(100)].map((_, i) => (i < 78 ? 'N2' : i < 99 ? 'O2' : 'Ar'))),
    ];
    const cube = c.group([-0.9, 0.3, 0]);
    const geo = new THREE.SphereGeometry(0.2, 24, 16);
    const balls = [...Array(100)].map((_, i) => {
      const m = new THREE.Mesh(geo, MAT.N2); m.castShadow = true;
      m.position.set(((i % 5) - 2) * 0.47, (Math.floor(i / 25) - 1.5) * 0.47, ((Math.floor(i / 5) % 5) - 2) * 0.47);
      cube.add(m); c.pick(m, 'N₂', ''); return m;
    });
    let stage = 2, hi = null;
    const applyHi = () => Object.entries(MAT).forEach(([k, m]) => { const on = !hi || hi === k; m.opacity = on ? 1 : 0.1; m.depthWrite = on; });
    const legend = (kinds) => kinds.map((k) => `<span style="color:${GAS[k][1]}">●</span> ${GAS[k][0]}`).join(' · ');
    const CAPS = [
      `<b>Khí quyển nguyên thủy</b> có tính <b>khử</b>: H, He, H₂O, CO₂, CH₄, NH₃, H₂S… không có O₂ tự do, chưa có ozon. Màu chỉ minh họa các khí có mặt, không theo tỉ lệ thật.<br>${legend(['HHe', 'H2O', 'CO2', 'CH4', 'NH3', 'H2S'])}`,
      `<b>Khí quyển chuyển hóa</b>: quang hóa (2H₂O → 2H₂ + O₂), quang hợp (2–3 tỷ năm trước) và oxy hóa các khí khử làm O₂ xuất hiện dần. Màu chỉ minh họa, không theo tỉ lệ thật.<br>${legend(['N2', 'O2', 'H2O', 'CO2'])}`,
      `<b>Khí quyển ngày nay</b> có tính <b>oxy hóa</b>, có lớp ozon. Mỗi quả cầu là 1% không khí khô: <b>78 N₂ – 21 O₂ – 1 Ar</b>. CO₂ chỉ khoảng 0,03% nên nhỏ hơn một quả cầu.<br>${legend(['N2', 'O2', 'Ar'])}`,
    ];
    const apply = () => balls.forEach((b, i) => { const k = STAGE[stage][i]; b.material = MAT[k]; b.userData.pick = { title: GAS[k][0], html: GAS[k][2] }; });
    c.ui.play('Tự quay');
    let seg = null;
    c.ui.steps(['Khí quyển nguyên thủy', 'Khí quyển chuyển hóa', 'Khí quyển ngày nay'], (i) => { stage = i; apply(); seg?.set(0); c.clearSpot(); c.base(CAPS[i]); }, 2);
    seg = c.ui.seg(['Tất cả', 'N₂', 'O₂', 'Ar'], 0, (i) => { hi = [null, 'N2', 'O2', 'Ar'][i]; applyHi(); });
    apply(); c.base(CAPS[2]);

    // cột khí quyển: homosphere 0–25 km, heterosphere > 25 km (thang 25 km ↔ 1,6 đơn vị)
    const X = 2.5, y0 = -0.9, km = (h) => y0 + (h / 25) * 1.6;
    const glass = c.cyl(0.55, 0.55, 3.2, '#dfe8ee', [X, y0 + 1.6, 0], { opacity: 0.14, shadow: false, seg: 48 });
    c.pick(glass, 'Cột khí quyển', 'Thành phần thay đổi theo độ cao: dưới khoảng 25 km xáo trộn đều, trên 25 km phân lớp theo khối lượng phân tử.');
    c.cyl(0.58, 0.58, 0.02, '#8a959e', [X, km(25), 0], { shadow: false });
    c.cyl(0.565, 0.565, km(25) - km(20), '#4fc3b0', [X, (km(20) + km(25)) / 2, 0], { opacity: 0.35, shadow: false });
    c.slab(1.5, 0.12, 1.5, '#cfc7b8', [X, y0 - 0.06, 0]);
    const mix = [...Array(34)].map((_, i) => { const m = c.sphere(0.055, i % 5 === 0 ? GAS.O2[1] : GAS.N2[1], [X, km(2 + rnd() * 21), 0], { seg: 12, shadow: false }); m.userData.v = [rnd() * 6.28, rnd() * 6.28, 0.2 + rnd() * 0.3]; return m; });
    const upper = [...Array(22)].map((_, i) => { const h = 27 + (i / 22) * 21, light = h > 38; return c.sphere(light ? 0.045 : 0.055, light ? GAS.HHe[1] : (i % 3 ? GAS.N2[1] : GAS.O2[1]), [X + (rnd() - 0.5) * 0.7, km(h), (rnd() - 0.5) * 0.7], { seg: 12, shadow: false }); });
    c.label([X, y0 - 0.1, 0.8], 'Homosphere 0–25 km', { dy: 16 });
    c.label([X, y0 + 3.2, 0], 'Heterosphere > 25 km', { dy: -18 });
    c.spot([-0.9, 1.45, 0], 'Không khí khô', 'Chiếm khoảng 99% thành phần: N₂ 78,09%, O₂ 20,95%, Ar 0,93%, CO₂ khoảng 0,03%. Mẹo nhớ “78 – 21 – 1”.');
    c.spot([-2.1, 0.3, 1.2], 'CO₂ rất ít nhưng quan trọng', 'Khoảng 0,03%, cần cho quang hợp và là khí nhà kính quan trọng. Ngoài ra còn hơi nước (biến đổi mạnh, tạo mây mưa) và sol khí (tán xạ bức xạ, làm nhân ngưng kết).');
    c.spot([X + 0.4, km(16), 0.4], 'Homosphere', 'Từ 0 đến khoảng 25 km, xáo trộn rối chiếm ưu thế nên thành phần tương đối đồng nhất.');
    c.spot([X, (km(20) + km(25)) / 2, -0.56], 'Ozon O₃', 'Hấp thụ mạnh tia UV, tập trung ở độ cao 20–25 km.');
    c.spot([X, km(42), -0.56], 'Heterosphere', 'Trên 25 km, khí phân bố theo khối lượng phân tử; các khí nhẹ như H₂, He chiếm ưu thế ở trên cao.');
    c.ground(-1.0, 14, 0.16);
    let t = 0;
    return (dt) => {
      cube.rotation.y += dt * 0.3; t += dt;
      mix.forEach((m) => { const [a, b, s] = m.userData.v; m.position.x = X + Math.sin(t * s * 3 + a) * 0.38; m.position.z = Math.cos(t * s * 2.4 + b) * 0.38; });
    };
  },
});

/* ===== Gió biển – gió đất ===== */
def('seabreeze', {
  view: { pos: [1.0, 5.4, 13.6], target: [0, 1.1, 0], min: 6, max: 22, shadow: 7 }, anim: true,
  setup(c) {
    const H = (x, z) => {
      if (x < -0.5) return 0.16 + 0.07 * Math.sin(x * 1.7 + z * 1.3) + 0.45 * Math.exp(-((x + 3.7) ** 2 + (z + 1.2) ** 2) / 1.6);
      if (x < 0.5) return THREE.MathUtils.lerp(0.16, -0.45, (x + 0.5));
      return -0.45 + 0.03 * Math.sin(x * 2 + z);
    };
    const col = (x, z, y) => (y > 0.08 ? (y > 0.4 ? '#6e9e4a' : '#7cb552') : y > -0.12 ? '#d9c48e' : '#c2b083');
    c.terrain({ w: 10, d: 5, seg: 100, height: H, color: col, base: 0.8, side: '#8f7158' });
    c.water(5.4, 5, 0, { x: 2.3, depth: 0.5, opacity: 0.55 });
    [[-4.2, 1.4], [-2.6, -1.6], [-1.6, 1.5], [-3.2, 1.9], [-4.4, -0.2]].forEach(([x, z], i) => c.tree([x, H(x, z), z], 0.9, i % 2 ? '#3f8f3c' : '#4c9a3a', { round: i % 2 === 0 }));
    const hx = -1.6, hz = 0.2; c.slab(0.8, 0.5, 0.7, '#ece6d8', [hx, H(hx, hz) + 0.25, hz]); c.cone(0.62, 0.4, '#c8553d', [hx, H(hx, hz) + 0.7, hz], { seg: 4 }).rotation.y = Math.PI / 4;
    const sun = c.sphere(0.4, '#ffc94a', [-3.4, 4.2, -2.2], { emissive: true, glow: 1.2, shadow: false });
    const moon = c.sphere(0.3, '#d9dee4', [3.4, 4.2, -2.2], { emissive: true, glow: 0.6, shadow: false });
    // vòng hoàn lưu: ban ngày sát mặt từ biển vào đất, bốc lên trên đất, quay ra biển trên cao, chìm xuống trên biển
    const loop = (z) => [[3.0, 0.35, z], [0.4, 0.38, z], [-2.2, 0.55, z], [-2.9, 1.5, z], [-2.3, 2.5, z], [0.3, 2.75, z], [2.6, 2.5, z], [3.25, 1.4, z]];
    const sets = [0, 1].map((night) => {
      const g = c.group(), fl = [];
      [-1.3, 0, 1.3].forEach((z) => {
        const pts = night ? loop(z).reverse() : loop(z);
        c.tube(pts, '#9aa6b0', { closed: true, r: 0.012, opacity: 0.45, parent: g, shadow: false });
        fl.push(noCull(c.flow(pts, { closed: true, count: 9, size: 0.065, color: WARM, speed: 0.07, parent: g })));
      });
      const a = night ? c.arrow([-1.6, 0.7, 2.05], [1.4, 0.45, 2.05], WARM, { r: 0.05, parent: g }) : c.arrow([1.6, 0.45, 2.05], [-1.4, 0.7, 2.05], WARM, { r: 0.05, parent: g });
      a.castShadow = false;
      return { g, fl };
    });
    const wind = c.label([0, 0.6, 2.1], '', { strong: true, dy: 26 });
    const lowL = c.label([0, 3.1, 0], 'Áp thấp', { muted: true }), highL = c.label([0, 3.1, 0], 'Áp cao', { muted: true });
    const landL = c.label([-2.8, 0.3, 2.5], '', { dy: 18 }), seaL = c.label([2.8, 0.05, 2.5], '', { dy: 18 });
    const sp = [
      c.spot([-3.4, 0.6, 0.6], 'Mặt đất', 'Ban ngày mặt đất hấp thụ bức xạ, nóng nhanh hơn biển. Ban đêm mặt đất phát bức xạ sóng dài, nguội nhanh hơn biển.'),
      c.spot([3.0, 0.1, 0.8], 'Biển', 'Nước nóng lên và nguội đi chậm hơn đất: ban ngày biển mát hơn (áp cao), ban đêm biển còn ấm (áp thấp).'),
      c.spot([-2.9, 1.6, -1.3], 'Không khí bốc lên', 'Không khí trên vùng nóng hơn bốc lên, tạo áp thấp ở sát mặt; trên cao không khí tỏa sang phía bên kia rồi chìm xuống ở vùng mát hơn.'),
      c.spot([0.4, 0.45, -1.3], 'Gió sát mặt đất', 'Gió thổi từ nơi áp cao về nơi áp thấp: ban ngày là gió biển thổi vào đất, ban đêm là gió đất thổi ra biển.'),
      c.spot([0.3, 2.8, 1.3], 'Hoàn lưu địa phương', 'Quy mô vừa và nhỏ, do địa hình và điều kiện bề mặt chi phối. Ứng dụng trong quy hoạch đô thị và đánh giá phát tán ô nhiễm cục bộ.'),
    ];
    const CAP = [
      '<b>Ban ngày:</b> đất hấp thụ bức xạ, nóng nhanh hơn biển → không khí trên đất bốc lên, tạo áp thấp; biển mát hơn, áp cao → <b>gió biển</b> thổi từ biển vào đất. Trên cao không khí quay ra biển rồi chìm xuống. Chiều cao vòng hoàn lưu được phóng to để dễ nhìn.',
      '<b>Ban đêm:</b> đất phát bức xạ sóng dài, nguội nhanh hơn biển → áp cao trên đất; biển còn ấm, không khí bốc lên, áp thấp → <b>gió đất</b> thổi từ đất ra biển. Đây là một kiểu hoàn lưu địa phương do điều kiện bề mặt chi phối.',
    ];
    let night = 0, nk = 0;
    const set = (i) => {
      night = i; sets.forEach((s, j) => { s.g.visible = j === i; s.fl.forEach((f) => { f.mesh.visible = j === i; }); });
      wind.set(i ? 'Gió đất: đất → biển' : 'Gió biển: biển → đất');
      lowL.obj.position.set(i ? 2.9 : -2.9, 3.15, 0); highL.obj.position.set(i ? -2.9 : 2.9, 3.15, 0);
      landL.set(i ? 'Đất nguội nhanh' : 'Đất nóng nhanh'); seaL.set(i ? 'Biển còn ấm' : 'Biển mát hơn');
      sp[2].obj.position.set(i ? 3.2 : -2.9, 1.6, -1.3);
      c.base(CAP[i]);
    };
    c.ui.play();
    c.ui.seg(['Ban ngày', 'Ban đêm'], 0, set);
    set(0);
    c.pick(sun, 'Mặt Trời', 'Ban ngày mặt đất hấp thụ bức xạ Mặt Trời và nóng lên nhanh.');
    c.ground(-0.85, 18, 0.15);
    const kc = new THREE.Color();
    c.onFrame((dt) => {
      nk = c.damp(nk, night, 4, dt);
      c.key.intensity = THREE.MathUtils.lerp(2.3, 0.7, nk); c.hemi.intensity = THREE.MathUtils.lerp(1.55, 0.75, nk);
      c.key.color.copy(kc.set('#ffffff').lerp(new THREE.Color('#9fb4ff'), nk));
      sun.visible = nk < 0.5; moon.visible = nk >= 0.5;
    });
  },
});

/* ===== Cấu trúc cơn bão ===== */
def('typhoon', {
  view: { pos: [0.4, 8.6, 11.2], target: [0, 0.2, 0], min: 5, max: 22, shadow: 7 }, anim: true,
  setup(c) {
    let v = 30;
    const CAT = [[10.8, 'Chưa đạt áp thấp nhiệt đới'], [17.2, 'Áp thấp nhiệt đới'], [24.5, 'Bão nhiệt đới'], [32.7, 'Bão mạnh'], [Infinity, 'Bão rất mạnh']];
    const cat = () => CAT.find(([m]) => v < m)[1];
    const sea = c.cyl(6.2, 6.2, 0.3, '#2b74a8', [0, -0.15, 0], { seg: 96 }); sea.material.roughness = 0.35;
    c.pick(sea, 'Mặt biển', 'Bão hình thành và mạnh lên trên vùng biển nhiệt đới nóng ẩm, gió ẩm bị hút vào vùng áp thấp ở tâm.');
    const storm = c.group();
    const ARMS = 4, PER = 46, CDO = 36, WALL = 30, N = ARMS * PER + CDO + WALL;
    const puffMat = c.mat('#f4f7f9', { fresh: true, rough: 1 });
    const puffs = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), puffMat, N);
    puffs.castShadow = true; puffs.frustumCulled = false; storm.add(puffs);
    let seed = 5; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const J = [...Array(N)].map(() => [rnd(), rnd(), rnd()]);
    const build = () => {
      const k = THREE.MathUtils.clamp((v - 8) / 37, 0, 1), tight = 0.4 + 0.45 * k, m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
      let n = 0;
      for (let a = 0; a < ARMS; a++) for (let i = 0; i < PER; i++, n++) {
        const [j1, j2, j3] = J[n], r = 1.25 + i * (3.9 / PER) + j1 * 0.12, f = (a * Math.PI) / 2 - tight * r + (j2 - 0.5) * 0.18;
        const sc = (0.36 - i * 0.0055) * (0.55 + 0.45 * k) * (0.8 + j3 * 0.4);
        p.set(...pol(r, f, 0.95 - i * 0.008 + j3 * 0.06)); s.set(sc, sc * 0.42, sc); m4.compose(p, q, s); puffs.setMatrixAt(n, m4);
      }
      for (let i = 0; i < CDO; i++, n++) { const [j1, j2, j3] = J[n], r = 1.0 + j1 * 0.55, f = (i / CDO) * Math.PI * 2 + j2 * 0.2, sc = (0.36 + j3 * 0.12) * (0.5 + 0.5 * k); p.set(...pol(r, f, 1.05 + j3 * 0.08)); s.set(sc, sc * 0.45, sc); m4.compose(p, q, s); puffs.setMatrixAt(n, m4); }
      for (let i = 0; i < WALL; i++, n++) { const [j1, , j3] = J[n], f = (i / WALL) * Math.PI * 2, sc = (0.2 + j3 * 0.06) * (0.5 + 0.5 * k); p.set(...pol(0.62 + j1 * 0.06, f, 0.25 + (i % 3) * 0.3)); s.set(sc, sc * 1.1, sc); m4.compose(p, q, s); puffs.setMatrixAt(n, m4); }
      puffs.instanceMatrix.needsUpdate = true;
      flows.forEach((f) => { f.speed = 0.04 + 0.1 * k; });
      catL.set(`${cat()} · ${fmt(v)} m/s`);
      c.base(`Bão là vùng <b>áp thấp ở trung tâm</b>, gió xoáy mạnh và mưa lớn. Gió ẩm bị hút vào tâm, xoáy ngược chiều kim đồng hồ (Bắc bán cầu), bốc lên ở thành mắt bão rồi tỏa ra ở trên cao. <b>Mắt bão</b> rộng khoảng 30–40 km. Kích thước được thu nhỏ để vừa khung.<br>Gió cực đại <b>${fmt(v)} m/s → ${cat()}</b>. Mốc phân cấp: 10,8 → 17,2 (ngưỡng bão) → 24,5 → 32,7 m/s.`);
    };
    c.pick(puffs, 'Mây bão', 'Mây dày xếp thành các dải xoắn quanh tâm; gần tâm là thành mắt bão với mây cao, mưa lớn.');
    const flows = [...Array(6)].map((_, a) => {
      const b = (a / 6) * Math.PI * 2, P = [];
      for (let r = 5; r >= 0.7; r -= 0.25) P.push(pol(r, b + 0.55 * (5 - r), 0.14));
      P.push(pol(0.62, b + 0.55 * 4.35 + 0.3, 0.7), pol(0.68, b + 0.55 * 4.35 + 0.5, 1.3));
      for (let r = 1.0; r <= 4.4; r += 0.4) P.push(pol(r, b + 0.55 * 4.35 + 0.5 - 0.22 * (r - 0.68), 1.45));
      return noCull(c.flow(P, { count: 7, size: 0.055, color: WARM, speed: 0.1 }));
    });
    const catL = c.label([0, 2.3, 0], '', { strong: true, dy: -10 });
    c.ui.play();
    c.ui.range('Gió cực đại', 8, 45, v, (x) => { v = x; build(); }, { step: 0.1, format: (x) => `${fmt(x)} m/s` });
    c.spot([0, 0.05, 0], 'Mắt bão', 'Rộng khoảng 30–40 km, là vùng áp thấp ở trung tâm, tương đối lặng gió.');
    c.spot(pol(0.64, 0.9, 0.95), 'Thành mắt bão', 'Vòng mây dày bao quanh mắt bão, nơi không khí bốc lên mạnh; gió mạnh và mưa lớn nhất.');
    c.spot(pol(3.4, 1.5 - 0.8 * 3.4, 1.0), 'Dải mây xoắn', 'Các dải mây mưa xoắn vào tâm. Bão mạnh hơn thì dải mây cuộn chặt và dày hơn.');
    c.spot(pol(4.2, -0.4, 0.2), 'Gió xoáy vào tâm', 'Gió sát mặt biển xoáy ngược chiều kim đồng hồ ở Bắc bán cầu và hội tụ vào vùng áp thấp.');
    c.spot([2.2, 2.3, 0], 'Phân cấp bão', 'Áp thấp nhiệt đới 10,8–17,2 m/s; bão nhiệt đới 17,2–24,4; bão mạnh 24,5–32,6; bão rất mạnh từ 32,7 m/s. Ngưỡng bão là 17,2 m/s (khoảng 62 km/h).');
    build();
    c.ground(-0.31, 20, 0.15);
    let rot = 0;
    return (dt) => { const k = THREE.MathUtils.clamp((v - 8) / 37, 0, 1); rot += dt * (0.12 + 0.6 * k); storm.rotation.y = rot; };
  },
});

/* ===== Khối khí lạnh và khối khí nóng ===== */
def('airmass', {
  view: { pos: [0.4, 5.4, 15], target: [0.3, 1.4, 0], min: 6, max: 24, shadow: 7 }, anim: true,
  setup(c) {
    const left = c.slab(5.4, 0.5, 4, '#e6edf2', [-2.9, -0.25, 0], { radius: 0.08 });
    const right = c.slab(5.4, 0.5, 4, '#7cb24f', [2.6, -0.25, 0], { radius: 0.08 });
    left.material = c.mat('#e6edf2', { fresh: true }); right.material = c.mat('#7cb24f', { fresh: true });
    const massMat = c.mat('#5ba7e0', { fresh: true, opacity: 0.2 });
    const mass = c.box(4.4, 2.3, 3.4, massMat, [-2.9, 1.15, 0]);
    c.arrow([-3.6, 2.75, 0], [-0.4, 2.75, 0], WARM, { r: 0.06 });
    const flowsC = [], flowsW = [];
    [0.5, 1.2, 1.9].forEach((y) => [-1, 0.2, 1.2].forEach((z) => {
      flowsC.push(noCull(c.flow([[-4.6, y, z], [1.0, y * 0.9, z]], { count: 3, size: 0.06, color: '#5ba7e0', speed: 0.12, emissive: false })));
      flowsW.push(noCull(c.flow([[-4.6, y, z], [1.0, y * 0.9, z]], { count: 3, size: 0.06, color: '#ef8a3c', speed: 0.12, emissive: false })));
    }));
    // trường hợp 1: đối lưu mạnh, mây tích – vũ tích, mưa rào
    const gc = c.group();
    c.cloud([2.6, 1.35, 0], 0.8, '#eef2f5', { parent: gc }); c.cloud([2.7, 2.05, 0.1], 0.75, '#eef2f5', { parent: gc }); c.cloud([2.6, 2.75, 0], 0.7, '#e8edf1', { parent: gc });
    const anvil = c.cyl(1.6, 1.0, 0.28, '#e8edf1', [2.65, 3.35, 0], { parent: gc }); anvil.scale.z = 0.7;
    c.pick(anvil, 'Mây vũ tích', 'Đối lưu mạnh đưa không khí ẩm lên cao, tạo mây tích, vũ tích, gây mưa rào và giông.');
    const fc = [1.4, 3.8].map((x) => noCull(c.flow([[x, 0.05, 0.6], [x + 0.2, 1.4, 0.5], [x - 0.1, 3.0, 0.4]], { count: 4, size: 0.06, color: WARM, speed: 0.2, parent: gc })));
    const rain = [...Array(6)].map((_, i) => noCull(c.flow([[1.9 + i * 0.25, 1.0, -0.6 + (i % 3) * 0.6], [1.9 + i * 0.25, 0.02, -0.6 + (i % 3) * 0.6]], { count: 2, size: 0.035, color: '#2f86c9', speed: 0.6, emissive: false, parent: gc })));
    // trường hợp 2: nghịch nhiệt, mây tầng, sương mù
    const gw = c.group();
    const stratus = c.box(5, 0.22, 3.4, '#cfd6dc', [2.6, 1.6, 0], { opacity: 0.85, parent: gw });
    c.pick(stratus, 'Mây tầng', 'Khí quyển bền vững, không đối lưu: mây trải thành tầng phẳng.');
    const fog = c.box(5.2, 0.55, 3.6, '#ffffff', [2.6, 0.28, 0], { opacity: 0.38, parent: gw, shadow: false });
    c.pick(fog, 'Sương mù', 'Khối khí nóng bị mặt đệm lạnh làm lạnh từ đáy, hơi nước ngưng tụ sát mặt đất thành sương mù.');
    // biểu đồ nhiệt độ theo độ cao (phía sau)
    const chart = c.group([2.9, 0.05, -2.25]);
    c.tube([[0, 0, 0], [0, 3.3, 0]], '#7b8790', { r: 0.018, arrow: true, parent: chart, shadow: false });
    c.tube([[0, 0, 0], [2.2, 0, 0]], '#7b8790', { r: 0.018, arrow: true, parent: chart, shadow: false });
    c.label([0, 3.55, 0], 'Độ cao', { muted: true, parent: chart });
    c.label([2.2, 0, 0], 'Nhiệt độ', { muted: true, parent: chart, dy: 16 });
    const profs = [0, 1].map((i) => {
      const g = c.group(null, chart);
      const pts = i ? [[0.6, 0.02, 0], [1.6, 0.9, 0], [1.4, 1.9, 0], [0.8, 3.0, 0]] : [[2.0, 0.02, 0], [1.4, 1.1, 0], [0.4, 3.0, 0]];
      c.tube(pts, '#e5533d', { r: 0.04, parent: g, tension: 0.2, shadow: false });
      const l = c.label([1.7, i ? 0.9 : 1.3, 0], i ? 'Lớp nghịch nhiệt' : 'Giảm nhanh theo độ cao', { parent: g, dx: -84 });
      return { g, l };
    });
    const massL = c.label([-2.9, 2.35, 1.7], '', { strong: true }), sceneL = c.label([2.6, 3.7, 0], '');
    const CAP = [
      '<b>Khối khí lạnh đến vùng nóng</b> (vĩ độ cao → vĩ độ thấp): mặt đệm nóng sưởi khối khí từ đáy → gradient nhiệt đứng lớn → <b>đối lưu mạnh</b> → mây tích, vũ tích, mưa rào, giông. Nơi đến bị lạnh đi.',
      '<b>Khối khí nóng đến vùng lạnh</b> (vĩ độ thấp → vĩ độ cao): mặt đệm lạnh làm khối khí lạnh đi từ đáy → gradient nhỏ, <b>nghịch nhiệt</b>, khí quyển bền vững → mây tầng, sương mù. Nơi đến được sưởi ấm.',
    ];
    const set = (i) => {
      left.material.color.set(i ? '#d9bf86' : '#e6edf2'); right.material.color.set(i ? '#cfdde6' : '#7cb24f');
      massMat.color.set(i ? '#ef8a3c' : '#5ba7e0');
      gc.visible = !i; gw.visible = !!i;
      [...fc, ...rain].forEach((f) => { f.mesh.visible = !i; });
      flowsC.forEach((f) => { f.mesh.visible = !i; }); flowsW.forEach((f) => { f.mesh.visible = !!i; });
      massL.set(i ? 'Khối khí nóng' : 'Khối khí lạnh');
      sceneL.set(i ? 'Mây tầng, sương mù' : 'Mây tích, vũ tích, mưa rào'); sceneL.obj.position.set(2.6, i ? 2.0 : 3.75, 0);
      profs.forEach((p, j) => { p.g.visible = j === i; p.l.show(j === i); });
      c.base(CAP[i]);
    };
    c.pick(mass, 'Khối khí', 'Khối không khí hình thành trên một đới địa lý xác định nên có đặc tính riêng: nhiệt độ, độ ẩm, tầm nhìn, mật độ.');
    c.ui.play();
    c.ui.seg(['Khối khí lạnh → vùng nóng', 'Khối khí nóng → vùng lạnh'], 0, set);
    c.spot([-2.9, 1.3, 1.7], 'Nguồn gốc khối khí', 'Theo nguồn gốc có 4 loại: Bắc/Nam Cực (A) rất lạnh, khô; Ôn đới/Cực (P) lạnh; Nhiệt đới (T) nóng; Xích đạo (E) nóng, rất ẩm. Mẹo nhớ A – P – T – E.');
    c.spot([2.6, 0.05, 1.8], 'Mặt đệm nơi đến', 'Khối khí lạnh đến vùng nóng được sưởi từ đáy; khối khí nóng đến vùng lạnh bị làm lạnh từ đáy.');
    c.spot([1.5, 1.2, 1.4], 'Hiện tượng thời tiết', 'Lạnh đi xuống, nóng từ đáy → bốc lên → giông. Nóng đi lên, lạnh từ đáy → đè lặng → sương mù.');
    c.spot([2.9, 2.2, -2.25], 'Gradient nhiệt đứng', 'Khối khí lạnh: gradient nhiệt đứng lớn, đối lưu mạnh. Khối khí nóng: gradient nhỏ, có lớp nghịch nhiệt, khí quyển bền vững.');
    c.spot([-4.8, 0.05, 1.8], 'Lưu ý', 'Không xác định bản chất khối khí chỉ dựa vào mặt đệm hiện tại; cần xét nguồn gốc, hoàn lưu và quá trình di chuyển.');
    set(0);
    c.ground(-0.52, 20, 0.15);
  },
});

/* ===== Nhiệt độ sát đất ngày & đêm, nghịch nhiệt ===== */
def('inversion', {
  view: { pos: [0.8, 4.4, 13.4], target: [0.3, 1.5, 0], min: 5, max: 22, shadow: 6 }, anim: true,
  setup(c) {
    const H = (x, z) => 0.05 * Math.sin(x * 1.1 + z * 0.9) + 0.03 * Math.cos(x * 2.3 - z);
    c.terrain({ w: 9, d: 5, seg: 90, height: H, color: (x, z, y) => (y > 0.03 ? '#86b85a' : '#7aae50'), base: 0.5, side: '#8f7158' });
    [[-3.6, -1.6], [-2.8, 1.5], [-3.9, 0.9], [3.6, -1.7], [3.9, 1.6]].forEach(([x, z], i) => c.tree([x, H(x, z), z], 0.85, '#468f3c', { round: i % 2 === 1 }));
    const hx = -2.2, hz = -0.6; c.slab(0.8, 0.5, 0.7, '#ece6d8', [hx, 0.25, hz]); c.cone(0.62, 0.4, '#c8553d', [hx, 0.7, hz], { seg: 4 }).rotation.y = Math.PI / 4;
    const sun = c.sphere(0.4, '#ffc94a', [-3.2, 4.3, -2.2], { emissive: true, glow: 1.2, shadow: false });
    const moon = c.sphere(0.3, '#d9dee4', [-3.2, 4.3, -2.2], { emissive: true, glow: 0.6, shadow: false });
    // cột không khí: các lớp tô màu theo nhiệt độ
    const CX = -0.4, NL = 12, LH = 0.27;
    const layers = [...Array(NL)].map((_, i) => { const m = c.cyl(0.85, 0.85, LH * 0.82, c.mat('#ffffff', { fresh: true, opacity: 0.55 }), [CX, 0.15 + i * LH, 0], { shadow: false, seg: 48 }); return m; });
    layers.forEach((m) => c.pick(m, 'Lớp không khí', 'Màu cam là ấm, xanh là lạnh. So sánh nhiệt độ các lớp theo độ cao giữa ban ngày và ban đêm.'));
    const COLD = new THREE.Color('#5b8fd6'), HOT = new THREE.Color('#f08a3c');
    const Tday = (h) => 1 - 0.75 * h; // h: 0..1
    const Tnight = (h) => (h < 0.35 ? 0.08 + (0.72 - 0.08) * (h / 0.35) : 0.72 - 0.5 * ((h - 0.35) / 0.65));
    // biểu đồ nhiệt độ theo độ cao
    const chart = c.group([1.6, 0.15, 0]);
    c.tube([[0, 0, 0], [0, 3.4, 0]], '#7b8790', { r: 0.018, arrow: true, parent: chart, shadow: false });
    c.tube([[0, 0, 0], [2.3, 0, 0]], '#7b8790', { r: 0.018, arrow: true, parent: chart, shadow: false });
    c.label([0, 3.65, 0], 'Độ cao', { muted: true, parent: chart });
    c.label([2.55, 0, 0], 'Nhiệt độ', { muted: true, parent: chart, dx: 28 });
    const NP = 24, dots = [...Array(NP)].map(() => c.sphere(0.045, '#e5533d', [0, 0, 0], { parent: chart, seg: 12, shadow: false }));
    const lineGeo = new THREE.BufferGeometry(); lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(NP * 3), 3));
    const line = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: '#e5533d' })); chart.add(line);
    const invL = c.label([0, 0, 0], 'Lớp nghịch nhiệt', { parent: chart, dx: 70 });
    // bức xạ: ban ngày tia nắng xuống, ban đêm hồng ngoại đi lên
    const gDay = c.group(), gNight = c.group();
    [[-1.8, -1.4], [0.6, -1.6], [3, -1.2]].forEach(([x, z]) => c.arrow([-3.0, 4.0, -2.1], [x, 0.12, z], '#f2b632', { r: 0.03, parent: gDay, shadow: false }));
    [-3.6, -2.6, -1.7, 4.1].forEach((x, i) => {
      const P = [...Array(16)].map((_, k) => [x + Math.sin(k * 0.9) * 0.12, 0.1 + k * 0.17, 1.3 - (i % 2) * 2.4]);
      c.tube(P, '#e5533d', { r: 0.025, arrow: true, parent: gNight, shadow: false });
    });
    const thermals = [-1.6, 0.8].map((x) => noCull(c.flow([[x, 0.1, 1.1], [x + 0.3, 1.2, 1.0], [x - 0.1, 2.4, 0.9], [x + 0.2, 3.2, 0.9]], { count: 5, size: 0.06, color: WARM, speed: 0.18 })));
    const radL = c.label([0, 0, 0], '');
    const CAP = [
      '<b>Ban ngày:</b> mặt đất hấp thụ bức xạ và nóng lên → không khí sát đất nóng mạnh → nhiệt độ <b>giảm</b> theo độ cao, đối lưu <b>tăng</b>. Biên độ nhiệt ngày của không khí nhỏ hơn của mặt đất.',
      '<b>Ban đêm:</b> mặt đất phát bức xạ sóng dài và nguội đi → không khí sát đất lạnh trước → nhiệt độ <b>tăng</b> theo độ cao ở lớp dưới: <b>nghịch nhiệt</b>; đối lưu <b>giảm</b>. Độ dày lớp nghịch nhiệt trong mô hình chỉ để minh họa.',
    ];
    let night = 0, nk = 0;
    const set = (i) => {
      night = i; gDay.visible = !i; gNight.visible = !!i;
      radL.set(i ? 'Phát bức xạ sóng dài' : 'Hấp thụ bức xạ'); radL.obj.position.set(i ? -2.6 : -1.2, i ? 2.9 : 2.4, i ? -1.1 : -1.6);
      c.base(CAP[i]);
    };
    c.ui.play('Đối lưu');
    c.ui.seg(['Ban ngày', 'Ban đêm'], 0, set);
    c.spot([2.2, 0.1, 1.9], 'Mặt đất', 'Ban ngày hấp thụ bức xạ nên nóng lên; ban đêm phát bức xạ sóng dài nên nguội đi.');
    c.spot([CX + 0.85, 0.3, 0], 'Không khí sát đất', 'Ban ngày nóng mạnh; ban đêm lạnh trước các lớp phía trên.');
    c.spot([1.6, 2.4, 0], 'Nhiệt độ theo độ cao', 'Ban ngày nhiệt độ giảm theo độ cao. Ban đêm xuất hiện nghịch nhiệt: nhiệt độ tăng theo độ cao ở lớp sát đất.');
    c.spot([-1.6, 1.7, 1.05], 'Đối lưu', 'Ban ngày đối lưu tăng vì không khí sát đất nóng bốc lên; ban đêm đối lưu giảm.');
    c.spot([CX, 3.5, 0], 'Biên độ nhiệt', 'Biên độ nhiệt ngày của không khí nhỏ hơn của mặt đất; phụ thuộc vĩ độ, mùa, lượng mây, mặt trải dưới, địa hình, thảm thực vật, độ cao.');
    set(0);
    c.ground(-0.52, 20, 0.15);
    const kc = new THREE.Color(), tmp = new THREE.Color();
    c.onFrame((dt) => {
      nk = c.damp(nk, night, 3, dt);
      const T = (h) => THREE.MathUtils.lerp(Tday(h), Tnight(h), nk);
      layers.forEach((m, i) => m.material.color.copy(tmp.copy(COLD).lerp(HOT, T((i + 0.5) / NL))));
      const pos = lineGeo.attributes.position;
      dots.forEach((d, i) => { const h = i / (NP - 1), x = 0.2 + T(h) * 1.9, y = 0.05 + h * 3.1; d.position.set(x, y, 0); pos.setXYZ(i, x, y, 0); });
      pos.needsUpdate = true;
      invL.obj.position.set(0.2 + T(0.35) * 1.9, 0.05 + 0.35 * 3.1, 0); invL.show(nk > 0.6);
      thermals.forEach((f) => { f.mesh.visible = nk < 0.4; });
      c.key.intensity = THREE.MathUtils.lerp(2.3, 0.7, nk); c.hemi.intensity = THREE.MathUtils.lerp(1.55, 0.75, nk);
      c.key.color.copy(kc.set('#ffffff').lerp(new THREE.Color('#9fb4ff'), nk));
      sun.visible = nk < 0.5; moon.visible = nk >= 0.5;
    });
  },
});

/* ===== Điện gió & tải trọng gió ===== */
def('windturbine', {
  view: { pos: [-8.8, 5.0, 10.8], target: [0.4, 2.9, 0], min: 5, max: 24, shadow: 7 }, anim: true,
  setup(c) {
    const H = (x, z) => 0.25 * Math.sin(x * 0.6 + 1) * Math.cos(z * 0.7) + 0.15 * Math.exp(-((x - 3) ** 2 + (z - 1.5) ** 2) / 3);
    c.terrain({ w: 11, d: 6, seg: 100, height: H, color: (x, z, y) => (y > 0.2 ? '#77ad4c' : '#82b956'), base: 0.6, side: '#8f7158' });
    const y0 = H(0, 0);
    const tower = c.group([0, y0, 0]);
    const mast = c.cyl(0.08, 0.15, 4.2, '#e9eef1', [0, 2.1, 0], { parent: tower });
    const nac = c.slab(1.0, 0.36, 0.42, '#e3e9ed', [0.18, 4.3, 0], { parent: tower, radius: 0.1 });
    const hub = c.sphere(0.16, '#f4f7f9', [-0.38, 4.3, 0], { parent: tower });
    const rotor = c.group([-0.42, 4.3, 0], tower);
    const bladeGeo = new THREE.BoxGeometry(0.05, 2.3, 0.22, 1, 12, 1); bladeGeo.translate(0, 1.2, 0);
    const bp = bladeGeo.attributes.position; for (let i = 0; i < bp.count; i++) { const t = (bp.getY(i) - 0.05) / 2.3; bp.setZ(i, bp.getZ(i) * (1 - 0.65 * t) + 0.03 * t); } bladeGeo.computeVertexNormals();
    const blades = [0, 1, 2].map((k) => { const b = c.mesh(bladeGeo, '#f4f7f9', null, { parent: rotor }); b.rotation.x = (k * 2 * Math.PI) / 3; return b; });
    c.pick(mast, 'Tháp tuabin', 'Gió là tải trọng động: tạo lực cản, lực nâng, mômen xoắn. Gió giật gây tải lặp, dao động, mỏi vật liệu.');
    c.pick(nac, 'Máy phát điện', 'Đặt trong vỏ sau rôto; biến cơ năng quay thành điện năng.');
    blades.forEach((b) => c.pick(b, 'Rôto khí động học', 'Cánh quạt nhận động năng của gió và quay. Công suất phụ thuộc mạnh vào diện tích rôto, vận tốc gió và độ cao tuabin.'));
    c.pick(hub, 'Rôto khí động học', 'Cánh quạt nhận động năng của gió và quay.');
    // nhà dùng điện
    const hx = 3.6, hz = 1.8, hy = H(hx, hz);
    c.slab(1.0, 0.6, 0.8, '#ece6d8', [hx, hy + 0.3, hz]); c.cone(0.78, 0.45, '#c8553d', [hx, hy + 0.82, hz], { seg: 4 }).rotation.y = Math.PI / 4;
    const winMat = c.mat('#ffc94a', { fresh: true, emissive: true, glow: 0 });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.24), winMat); win.position.set(hx, hy + 0.35, hz + 0.41); c.scene.add(win);
    c.tube([[0.1, y0 + 0.05, 0.1], [1.8, H(1.8, 1) + 0.05, 1], [hx - 0.5, hy + 0.05, hz]], '#4b5258', { r: 0.02, shadow: false });
    const winds = [];
    [3.2, 3.9, 4.6, 5.3].forEach((y) => [-1.2, 0.2, 1.3].forEach((z) => winds.push(noCull(c.flow([[-5.2, y, z], [4.8, y, z]], { count: 3, size: 0.045, color: '#8fcdee', emissive: false, speed: 0.1 })))));
    const readL = c.label([0, 5.9, 0], '', { strong: true });
    let v = 8, gust = false, t = 0, ang = 0, ve = v;
    const update = () => {
      const r = (v / 5) ** 2;
      readL.set(v ? `Gió ${fmt(ve)} m/s · áp suất động gấp ${fmt((ve / 5) ** 2)} lần gió 5 m/s` : 'Không có gió');
      c.base(`Chuỗi chuyển hóa: chuyển động của không khí → động năng của gió → <b>rôto khí động học</b> → <b>máy phát điện</b> → điện năng.<br>Gió <b>${fmt(v)} m/s</b>: áp suất động gấp <b>${fmt(r)} lần</b> so với gió 5 m/s, vì áp suất động tăng theo <b>bình phương vận tốc</b>.${gust ? ' Gió giật tạo tải lặp → dao động → mỏi vật liệu, giảm tuổi thọ; tần số gió gần tần số riêng của công trình → cộng hưởng.' : ''} Kích thước tuabin được thu nhỏ.`);
    };
    c.ui.play('Quay');
    c.ui.range('Tốc độ gió', 0, 25, v, (x) => { v = x; update(); }, { unit: ' m/s' });
    c.ui.toggle('Gió giật', false, (on) => { gust = on; update(); });
    c.spot([-4.6, 4.2, -1.2], 'Chuyển động của không khí', 'Nguồn năng lượng tái tạo được bổ sung liên tục. Gió ngoài khơi mạnh và ổn định hơn trên đất liền.');
    c.spot([-2.0, 4.6, 0.9], 'Động năng của gió', 'Gió mang động năng; áp suất động tăng theo bình phương vận tốc gió nên gió mạnh gấp đôi cho áp suất gấp bốn.');
    c.spot([-0.5, 4.3 + y0 + 0.35, 0.3], 'Rôto khí động học', 'Cánh quạt chuyển động năng của gió thành chuyển động quay. Công suất phụ thuộc mạnh vào diện tích rôto, vận tốc gió, độ cao tuabin.');
    c.spot([0.6, 4.3 + y0 + 0.3, -0.25], 'Máy phát điện', 'Biến cơ năng quay thành điện năng. Khi phát điện, điện gió không phát thải trực tiếp khí nhà kính, SOx, NOx.');
    c.spot([hx, hy + 1.2, hz], 'Điện năng', 'Điện đến nơi sử dụng. Thách thức của năng lượng tái tạo: phụ thuộc thời tiết, cần tích trữ và lưới điện thông minh.');
    update();
    c.ground(-0.62, 22, 0.15);
    let acc = 0;
    return (dt) => {
      t += dt;
      ve = gust && v ? Math.max(0, v * (1 + 0.35 * Math.sin(t * 2.3) * Math.sin(t * 0.7 + 1))) : v;
      ang += dt * ve * 0.14; rotor.rotation.x = ang;
      tower.rotation.z = gust ? Math.sin(t * 9) * 0.004 * (ve / 10) : 0;
      winds.forEach((f) => { f.speed = ve * 0.012; f.mesh.visible = ve > 0; });
      winMat.emissiveIntensity = Math.min(1.4, ve / 8);
      acc += dt; if (gust && acc > 0.25) { acc = 0; readL.set(v ? `Gió ${fmt(ve)} m/s · áp suất động gấp ${fmt((ve / 5) ** 2)} lần gió 5 m/s` : 'Không có gió'); }
    };
  },
});
