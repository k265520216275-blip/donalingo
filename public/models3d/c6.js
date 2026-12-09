/* Chương VI – Tác động của con người tới môi trường */
import { def, THREE } from './engine.js';
import { CSS2DObject } from 'three/addons/CSS2DRenderer.js';

const ACC = '#ff9600';
const col = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, k)));
const lv = (v) => (v < 34 ? 'ít' : v < 67 ? 'vừa' : 'nhiều');
// số ngẫu nhiên cố định để cảnh luôn giống nhau
const rnd = (s) => () => ((s = (s * 9301 + 49297) % 233280) / 233280);
const dropGeo = (o) => o.traverse((x) => x.geometry?.dispose());

/* Điểm chạm theo từng chế độ: chỉ hiện nhóm đang dùng, đánh số lại 1..n */
function spotSet(c) {
  let act = null, baseHtml = '';
  const all = [];
  const clear = () => { if (act) act.el.setAttribute('aria-pressed', 'false'); act = null; c.cap(baseHtml); };
  c.stage.querySelector('canvas').addEventListener('dblclick', () => { if (act) act.el.setAttribute('aria-pressed', 'false'); act = null; });
  c.stage.querySelector('[data-act="reset"]')?.addEventListener('click', () => { if (act) act.el.setAttribute('aria-pressed', 'false'); act = null; });
  return {
    add(pos, title, html, o = {}) {
      const el = document.createElement('button'); el.type = 'button'; el.className = 'm3-spot'; el.setAttribute('aria-pressed', 'false');
      const obj = new CSS2DObject(el); obj.position.copy(c.V(pos)); c.scene.add(obj); obj.visible = false;
      const s = { el, obj, title, html, group: o.group ?? 0 };
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (act === s) { clear(); return; }
        if (act) act.el.setAttribute('aria-pressed', 'false');
        act = s; el.setAttribute('aria-pressed', 'true'); c.cap(`<b>${el.textContent}. ${title}.</b> ${html}`);
        if (o.view) c.focus(o.view);
      });
      all.push(s); return s;
    },
    show(group) {
      if (act) { act.el.setAttribute('aria-pressed', 'false'); act = null; }
      let n = 0; all.forEach((s) => { s.obj.visible = s.group === group; if (s.obj.visible) { n += 1; s.el.textContent = n; s.el.setAttribute('aria-label', `${n}. ${s.title}`); } });
    },
    base(html) { baseHtml = html; c.base(html); if (!act) c.cap(html); },
  };
}

/* ===== Con người biến đổi địa hình ===== */
def('landuse', {
  view: { pos: [7.4, 7.6, 10.6], target: [0, 0.2, 0.3], min: 6, max: 24, shadow: 7 },
  anim: true,
  setup(c) {
    const MODES = [
      { name: 'Khai thác mỏ', fixName: 'Phục hồi sinh thái',
        info: '<b>Khai thác khoáng sản</b>: khai thác lộ thiên bóc lớp phủ, san đồi, tạo hố sâu và bãi thải; khai thác hầm lò gây sụt lún bề mặt.',
        fix: '<b>Quy hoạch & quản lý khai thác, phục hồi sinh thái</b>: trồng lại thảm thực vật trên hố mỏ và bãi thải.' },
      { name: 'Đô thị hóa', fixName: 'Hồ điều hòa, cây xanh',
        info: '<b>Đô thị hóa & hạ tầng</b>: san lấp, bê tông hóa, lấp sông hồ → mất vùng thấm → ngập úng đô thị.',
        fix: '<b>Thích ứng dựa vào tự nhiên</b>: giữ hồ điều hòa, mảng xanh và mặt thấm để nước mưa có chỗ chứa và thấm xuống.' },
      { name: 'Phá rừng', fixName: 'Bảo vệ, trồng lại rừng',
        info: '<b>Phá rừng & dùng đất sai</b>: mất thảm thực vật → xói mòn, rửa trôi; trượt lở, lũ quét. Đất bị cuốn xuống làm sông đục.',
        fix: '<b>Bảo vệ thảm thực vật</b>: rừng giữ đất, giảm xói mòn và dòng bùn đổ xuống sông.' },
      { name: 'Hồ chứa & thủy điện', fixName: 'Quan trắc & cảnh báo sớm',
        info: '<b>Hồ chứa & thủy điện</b>: bồi lắng ở thượng lưu, xói lở ở hạ lưu (“trên bồi – dưới xói”); tải trọng nước có thể kích thích động đất.',
        fix: '<b>Quan trắc & cảnh báo sớm</b>: theo dõi mực nước, bồi lắng, xói lở và địa chấn quanh hồ để cảnh báo kịp thời.' },
    ];
    let mode = 0, fix = false, scene = null;
    const S = spotSet(c);
    const H0 = (x, z) => 0.25 + 2.0 * Math.exp(-((x + 1.8) ** 2 + (z + 0.9) ** 2) / 3.2) + 0.5 * Math.exp(-((x + 4) ** 2 + (z - 0.4) ** 2) / 1.5) - 0.38 * Math.exp(-((z - 1.6) ** 2) / 0.1);
    const pitR = (x, z) => Math.hypot(x + 1.4, z + 0.5);
    const inCity = (x, z) => x > 0.4 && z > -2.7 && z < 0.95;
    const scar = (x, z) => { const ax = -1.8, az = -0.9, bx = -1.1, bz = 1.1, t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2))); return Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)); };
    const height = (x, z) => {
      let y = H0(x, z);
      if (mode === 0) {
        const r = pitR(x, z); if (r < 1.15) y = Math.min(y, 0.3 + Math.floor(r / 0.23) * 0.36);
        y += 0.75 * Math.exp(-((x - 1.0) ** 2 + (z + 1.7) ** 2) / 0.45);
        y -= 0.4 * Math.exp(-((x - 3.0) ** 2 + (z - 0.1) ** 2) / 0.3);
      }
      if (mode === 1 && inCity(x, z)) y = 0.3;
      return y;
    };
    const color = (x, z, y) => {
      const nearRiver = Math.abs(z - 1.6) < 0.42;
      if (nearRiver) return mode === 3 && x > -0.4 && !fix ? '#9a6a45' : '#c9b48a';
      if (mode === 0) {
        const r = pitR(x, z);
        if (r < 1.15) return fix ? (Math.floor(r / 0.23) % 2 ? '#7fb04f' : '#6fa446') : (Math.floor(r / 0.23) % 2 ? '#b8865a' : '#a5774e');
        if (Math.hypot(x - 1, z + 1.7) < 0.75) return fix ? '#86b157' : '#8d8a82';
      }
      if (mode === 1 && inCity(x, z)) return '#b9bcbf';
      if (mode === 2 && !fix) { if (scar(x, z) < 0.32 && y > 0.3) return '#8c6240'; if (y > 0.6) return '#a9825a'; }
      return y > 1.3 ? '#5f9446' : y > 0.6 ? '#6aa34a' : '#7db552';
    };
    // nước, dòng chảy cố định
    const river = c.water(9.96, 0.7, 0.1, { z: 1.6, color: '#2f9fe0' });
    const riverDown = c.water(5.3, 0.7, 0.1, { x: 2.33, z: 1.6, color: '#2f9fe0' }); riverDown.visible = false;
    const lakeGeo = new THREE.PlaneGeometry(4.35, 2.2); lakeGeo.rotateX(-Math.PI / 2);
    const lake = new THREE.Mesh(lakeGeo, c.mat('#2f9fe0', { opacity: 0.75, rough: 0.15 })); lake.position.set(-2.75, 0.4, 1.45); lake.receiveShadow = true; c.scene.add(lake);
    const silt = new THREE.Mesh(new THREE.CircleGeometry(0.7, 32).rotateX(-Math.PI / 2), c.mat('#9a7a55')); silt.position.set(-1.2, 0.12, 1.6); silt.scale.set(1.3, 1, 0.55); c.scene.add(silt);
    const riverFlow = c.flow([[-4.9, 0.13, 1.6], [0, 0.13, 1.55], [4.9, 0.13, 1.62]], { count: 14, color: '#d8f0ff', size: 0.04, speed: 0.05, emissive: false });
    const mudPts = [[-1.8, H0(-1.8, -0.9) + 0.1, -0.9], [-1.55, H0(-1.55, -0.2) + 0.08, -0.2], [-1.3, H0(-1.3, 0.6) + 0.08, 0.6], [-1.1, 0.16, 1.4], [0.5, 0.14, 1.6], [3, 0.14, 1.62], [4.9, 0.14, 1.6]];
    const mud = c.flow(mudPts, { count: 18, color: '#8a5a32', size: 0.07, speed: 0.07, emissive: false });
    const spill = c.flow([[-0.4, 0.62, 1.6], [-0.05, 0.45, 1.6], [0.25, 0.16, 1.6], [1.6, 0.13, 1.6]], { count: 8, color: '#d8f0ff', size: 0.05, speed: 0.3, emissive: false });
    // đập
    const dam = c.slab(0.35, 0.9, 1.6, '#c4c4c0', [-0.4, 0.33, 1.6], { radius: 0.04 });
    c.pick(dam, 'Đập thủy điện', 'Ngăn dòng chảy tạo hồ chứa: thượng lưu bồi lắng, hạ lưu xói lở.');
    const mast = c.group([0.6, 0.3, 0.6]);
    c.cyl(0.03, 0.03, 1.1, '#9aa0a6', [0, 0.55, 0], { parent: mast });
    c.sphere(0.09, ACC, [0, 1.12, 0], { parent: mast, emissive: true, glow: 0.4 });
    const dyn = c.group();

    const rebuild = () => {
      if (scene) { c.scene.remove(scene); dropGeo(scene); }
      dyn.clear();
      scene = c.terrain({ w: 10, d: 6, seg: 140, height, color, base: 0.9, side: '#8a6a4f' });
      c.pick(scene.userData.top, 'Địa hình', 'Hình thái bề mặt cùng các yếu tố tự nhiên tạo nên diện mạo không gian của lãnh thổ.');
      const R = rnd(11);
      // rừng trên đồi
      for (let i = 0; i < 70; i++) {
        const x = -4.6 + R() * 5.2, z = -2.8 + R() * 3.7, y = height(x, z);
        if (Math.abs(z - 1.6) < 0.6 || y < 0.35) continue;
        if (mode === 0 && !fix && (pitR(x, z) < 1.25 || Math.hypot(x - 1, z + 1.7) < 0.8)) continue;
        if (mode === 0 && fix && pitR(x, z) < 1.15 && R() < 0.4) continue;
        if (mode === 2 && !fix) { if (R() < 0.85) { c.cyl(0.05, 0.06, 0.08, '#8a6342', [x, y + 0.04, z], { parent: dyn, seg: 8 }); continue; } }
        c.tree([x, y - 0.02, z], 0.75 + R() * 0.35, R() < 0.5 ? '#3f8a3a' : '#4d9a40', { parent: dyn });
      }
      if (mode === 1) {
        const RB = rnd(5);
        for (let x = 0.9; x < 4.7; x += 0.62) for (let z = -2.35; z < 0.7; z += 0.62) {
          const park = fix && Math.hypot(x - 2.4, z + 0.8) < 0.8;
          if (park || RB() < 0.15) continue;
          const h = 0.25 + RB() * 0.9; c.box(0.42, h, 0.42, RB() < 0.5 ? '#e9e3d8' : '#d9d3c7', [x, 0.3 + h / 2, z], { parent: dyn });
        }
        if (fix) {
          const pond = new THREE.Mesh(new THREE.CircleGeometry(0.55, 40).rotateX(-Math.PI / 2), c.mat('#2f9fe0', { opacity: 0.85, rough: 0.15 })); pond.position.set(2.4, 0.315, -0.8); dyn.add(pond);
          const grass = new THREE.Mesh(new THREE.CircleGeometry(0.8, 40).rotateX(-Math.PI / 2), c.mat('#7db552')); grass.position.set(2.4, 0.305, -0.8); grass.receiveShadow = true; dyn.add(grass);
          [[1.75, -0.4], [3.05, -1.2], [1.9, -1.35], [3.0, -0.3]].forEach(([x, z]) => c.tree([x, 0.3, z], 0.6, '#4d9a40', { parent: dyn, round: true }));
        } else {
          [[1.2, -0.3, 0.9, 0.25], [2.55, -1.05, 0.7, 0.3], [3.8, -0.4, 0.6, 0.22], [2.1, 0.45, 1.0, 0.2]].forEach(([x, z, w, d]) => {
            const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), c.mat('#4a9fd6', { opacity: 0.8, rough: 0.1 })); p.position.set(x, 0.31, z); dyn.add(p);
          });
        }
      }
      // nước và dòng
      const dammed = mode === 3;
      lake.visible = silt.visible = dam.visible = dammed; mast.visible = dammed && fix;
      river.visible = !dammed; riverDown.visible = dammed; spill.mesh.visible = dammed;
      riverFlow.mesh.visible = !dammed;
      mud.mesh.visible = mode === 2 && !fix;
      const brown = mode === 2 && !fix;
      [river, riverDown].forEach((w) => w.material.color.copy(col('#2f9fe0', '#9c8466', brown ? 1 : 0)));
      S.show(mode);
      S.base(`${MODES[mode].info} ${fix ? MODES[mode].fix : ''}<br>Mô hình sa bàn, độ cao phóng đại để dễ nhìn. Hậu quả chung: suy giảm tài nguyên đất, gia tăng thiên tai, suy thoái hệ sinh thái, ảnh hưởng nơi ở và sinh kế.`);
    };

    // điểm chạm cho từng chế độ
    S.add([-1.4, 0.75, -0.5], 'Hố khai thác lộ thiên', 'Bóc lớp phủ, san đồi, tạo hố sâu nhiều bậc; mất đất và thảm thực vật.', { group: 0 });
    S.add([1.0, 1.15, -1.7], 'Bãi thải', 'Đất đá bóc ra được đổ thành bãi thải, thay đổi hình thái địa hình.', { group: 0 });
    S.add([3.0, 0.2, 0.1], 'Khai thác hầm lò', 'Khai thác dưới lòng đất gây sụt lún bề mặt.', { group: 0 });
    S.add([2.6, 1.5, -1.6], 'San lấp, bê tông hóa', 'San lấp mặt bằng và bê tông hóa làm mất vùng thấm, nước mưa không thấm xuống được.', { group: 1 });
    S.add([1.2, 0.45, -0.3], 'Ngập úng đô thị', 'Lấp sông hồ, mất vùng thấm → nước mưa đọng lại gây ngập úng.', { group: 1 });
    S.add([-1.75, 2.45, -0.9], 'Mất thảm thực vật', 'Phá rừng làm đất trống, dễ bị xói mòn và rửa trôi.', { group: 2 });
    S.add([-1.35, 1.2, 0.4], 'Trượt lở, lũ quét', 'Sườn đồi mất rừng dễ trượt lở; nước mưa tập trung nhanh gây lũ quét.', { group: 2 });
    S.add([2.5, 0.35, 1.6], 'Sông đục bùn', 'Đất bị rửa trôi đổ xuống sông, bồi lấp lòng sông.', { group: 2 });
    S.add([-1.3, 0.55, 1.6], 'Thượng lưu: bồi lắng', 'Hồ chứa làm dòng chảy chậm lại, phù sa lắng đọng ở lòng hồ.', { group: 3 });
    S.add([1.6, 0.35, 1.95], 'Hạ lưu: xói lở', 'Nước sau đập thiếu phù sa nên xói lở mạnh lòng và bờ sông.', { group: 3 });
    S.add([-3.2, 0.6, 2.0], 'Tải trọng nước', 'Khối nước lớn của hồ chứa đè lên nền đá, có thể kích thích động đất.', { group: 3 });

    const seg = c.ui.seg(MODES.map((m) => m.name), 0, (i) => { mode = i; fixBtn.innerHTML = `Biện pháp: ${MODES[i].fixName.toLowerCase()}`; rebuild(); });
    const fixBtn = c.ui.toggle(`Biện pháp: ${MODES[0].fixName.toLowerCase()}`, false, (on) => { fix = on; rebuild(); });
    c.ui.play('Dòng chảy');
    rebuild();
    c.ground(-0.92, 30, 0.2);
    return () => { seg.get(); };
  },
});

/* ===== Mưa axit ===== */
def('acidrain', {
  view: { pos: [7.2, 6.4, 12.6], target: [0, 1.7, -0.3], min: 6, max: 24, shadow: 7 },
  anim: true,
  setup(c) {
    let dirt = 1, clean = false;
    const h = (x, z) => 0.2 - 0.45 * Math.max(0, 1 - ((x - 2.7) / 1.6) ** 2 - ((z + 0.7) / 1.1) ** 2);
    const land = c.terrain({ w: 10, d: 5, seg: 120, height: h, color: (x, z, y) => (Math.abs(z - 1.85) < 0.32 && x < 1.4 ? '#5d6166' : y < 0.12 ? '#c9b48a' : '#7db552'), base: 0.8 });
    c.pick(land.userData.top, 'Mặt đất', 'Mưa axit làm đất suy thoái; axit hòa tan kim loại trong đất có thể gây ô nhiễm nước ngầm.');
    const lakeGeo = new THREE.PlaneGeometry(3.3, 2.3).rotateX(-Math.PI / 2);
    const lakeMat = c.mat('#2f9fe0', { opacity: 0.8, rough: 0.12, fresh: true });
    const lake = new THREE.Mesh(lakeGeo, lakeMat); lake.position.set(2.7, 0.12, -0.7); c.scene.add(lake);
    c.pick(lake, 'Hồ', 'Nước bị axit hóa gây hại cho thủy sinh; axit hòa tan kim loại gây ô nhiễm nước ngầm.');
    // nhà máy
    const fac = c.group([-3.6, 0.2, -1.1]);
    c.slab(1.7, 1.0, 1.1, '#b8bcc0', [0, 0.5, 0], { parent: fac });
    c.slab(0.9, 0.6, 1.1, '#a7abb0', [1.25, 0.3, 0], { parent: fac });
    [[-0.45, -0.2], [0.35, -0.2]].forEach(([x, z]) => c.cyl(0.13, 0.17, 1.6, '#c96a4d', [x, 1.8, z], { parent: fac }));
    c.pick(fac, 'Nhà máy', 'Công nghiệp đốt nhiên liệu hóa thạch thải SO₂, NOx vào khí quyển.');
    // xe trên đường
    const cars = [0, 1, 2].map((i) => { const g = c.group(); c.slab(0.55, 0.22, 0.28, ['#e06a4f', '#4a90d9', '#f2c14e'][i], [0, 0.17, 0], { parent: g, radius: 0.05 }); c.slab(0.3, 0.14, 0.24, '#e9eef2', [-0.03, 0.34, 0], { parent: g, radius: 0.04 }); c.pick(g, 'Giao thông', 'Khí thải xe chứa NOx, góp phần tạo mưa axit.'); return g; });
    // rừng
    const leaf = c.mat('#3f8a3a', { fresh: true });
    const R = rnd(3);
    for (let i = 0; i < 16; i++) { const x = -0.6 + R() * 1.7, z = -2.2 + R() * 2.2; const t = c.tree([x, 0.2, z], 0.8 + R() * 0.3, '#3f8a3a'); t.children[1].material = leaf; }
    // tượng đá vôi
    const st = c.group([3.9, 0.2, 1.2]), stone = c.mat('#e8e2d2', { fresh: true });
    c.cyl(0.38, 0.42, 0.28, '#cfc8b8', [0, 0.14, 0], { parent: st });
    c.mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.8, 20), stone, [0, 0.68, 0], { parent: st });
    c.mesh(new THREE.SphereGeometry(0.17, 24, 16), stone, [0, 1.23, 0], { parent: st });
    st.scale.setScalar(0.75); c.pick(st, 'Tượng đá vôi', 'Đá vôi, đá cẩm thạch (CaCO₃) bị mưa axit bào mòn; kim loại bị ăn mòn.');
    // mây
    const cloudMat = c.mat('#ffffff', { rough: 1, fresh: true });
    const cl = c.cloud([1.7, 3.9, -0.5], 1.25); cl.traverse((o) => { if (o.isMesh) o.material = cloudMat; });
    c.pick(cl, 'Mây', 'SO₂, NOx hòa vào hơi nước trong mây tạo axit.');
    // khói và mưa
    const smokeS = () => 0.35 + 0.65 * dirt;
    [[-4.05, -1.3], [-3.25, -1.3]].forEach(([x, z], i) => { const f = c.flow([[x, 2.7, z], [x + 0.5, 3.4, z + 0.2], [0.2, 4.0, -0.4], [1.2, 4.0, -0.5]], { count: 10, color: '#7a7f86', size: 0.1, speed: 0.12 + i * 0.02, emissive: false }); f.scale = smokeS; });
    const carSmoke = c.flow([[-1.6, 0.4, 1.85], [-1.0, 1.6, 1.3], [0, 3.2, 0.2], [1.2, 3.8, -0.3]], { count: 8, color: '#7a7f86', size: 0.08, speed: 0.13, emissive: false }); carSmoke.scale = smokeS;
    const rain = [];
    [[0.2, -1.4], [0.8, -0.6], [1.6, -1.2], [2.3, -0.6], [3.0, -0.9], [2.6, 0.2], [1.2, 0.4], [3.6, 0.6]].forEach(([x, z], i) => rain.push(c.flow([[x, 3.4, z], [x, 0.15, z]], { count: 3, color: '#c3d33a', size: 0.045, speed: 0.9 + (i % 3) * 0.1, emissive: false })));
    const rainMat = rain[0].mesh.material;
    // nhãn & điểm chạm
    c.label([-3.6, 3.0, -1.3], 'SO₂, NOx', { dy: -14 });
    const cloudLab = c.label([1.7, 4.6, -0.5], 'Mây chứa axit', { muted: true });
    c.spot([-3.6, 1.4, -0.5], 'Nguồn phát thải', 'Đốt nhiên liệu hóa thạch, công nghiệp, giao thông thải SO₂, NOx. Nguồn tự nhiên: cháy rừng, núi lửa.');
    c.spot([1.7, 3.5, 0.3], 'Tạo axit trong nước mưa', 'SO₂, NOx gặp hơi nước trong khí quyển → axit trong nước mưa.');
    c.spot([0.3, 1.3, -1.0], 'Thực vật', 'Đất suy thoái, cây chậm lớn, ăn mòn lớp phủ lá.');
    c.spot([2.7, 0.3, -0.2], 'Nước & đất', 'Axit hóa hồ → hại thủy sinh; hòa tan kim loại → ô nhiễm nước ngầm.');
    c.spot([3.9, 1.3, 1.2], 'Công trình', 'Bào mòn đá vôi, đá cẩm thạch (CaCO₃), ăn mòn kim loại. Ví dụ: tượng ở lâu đài Westphalia (Đức) bị bào mòn gần hết chi tiết từ 1908 đến 1968.');
    const bad = 'Đốt nhiên liệu hóa thạch, công nghiệp, giao thông thải <b>SO₂, NOx</b> → tạo axit trong nước mưa. Mưa axit gây hại cho con người (viêm da, bệnh hô hấp), thực vật, nước, đất và công trình. Bấm các số để xem từng tác hại.';
    const good = 'Giảm phát thải SO₂, NOx từ nhà máy và phương tiện → nước mưa bớt tính axit, hồ, rừng và công trình được bảo vệ.';
    c.ui.play('Chuyển động');
    c.ui.toggle('Giảm phát thải SO₂, NOx', false, (on) => { clean = on; c.base(on ? good : bad); cloudLab.set(on ? 'Mây' : 'Mây chứa axit'); });
    c.base(bad);
    c.ground(-0.82, 30, 0.2);
    let u = 0;
    return (dt, dtR) => {
      u += dt * 0.12;
      cars.forEach((g, i) => { const k = (u + i / 3) % 1; g.position.set(-4.6 + k * 5.8, 0.2, 1.85 + (i % 2 ? 0.1 : -0.1)); });
      dirt = c.damp(dirt, clean ? 0 : 1, 2, dtR);
      cloudMat.color.copy(col('#ffffff', '#8f969e', dirt));
      rainMat.color.copy(col('#4aa8e8', '#c3d33a', dirt));
      lakeMat.color.copy(col('#2f9fe0', '#6fae9c', dirt));
      leaf.color.copy(col('#3f8a3a', '#9a9a3a', dirt));
      stone.color.copy(col('#ece6d6', '#c9c1ad', dirt));
    };
  },
});

/* ===== Tầng ozone ===== */
def('ozone', {
  view: { pos: [6.4, -3.4, 7.6], target: [0, -0.5, 0], min: 4, max: 16, shadow: 3 },
  anim: true,
  setup(c) {
    let hole = 18, step = 0;
    const earth = c.globe(1.5); earth.castShadow = false;
    c.pick(earth, 'Trái Đất', 'Tia UV lọt xuống mặt đất nhiều hơn ở nơi tầng ozone bị suy giảm.');
    const shellMat = c.mat('#2dd4bf', { opacity: 0.22, rough: 0.6, side: THREE.DoubleSide, fresh: true });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(1.78, 72, 48), shellMat); c.scene.add(shell);
    c.pick(shell, 'Tầng ozone', 'Ozon O₃ hấp thụ mạnh tia UV, tập trung ở độ cao khoảng 20–25 km, bảo vệ sự sống.');
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.018, 8, 96), c.mat('#a855f7', { emissive: true, glow: 0.4 })); rim.rotation.x = Math.PI / 2; c.scene.add(rim);
    const rays = c.group();
    const RAYS = [[-82, 10], [-76, 80], [-72, -50], [-80, 200], [-60, 25], [-55, 120], [-48, -30], [-40, 60], [-35, 160], [-25, -80], [-66, -120], [-86, 120]];
    const cl = c.flow(new THREE.EllipseCurve(0, 0, 1, 1).getPoints(40).map((p) => [p.x, 0, p.y]), { count: 6, color: '#5ec26a', size: 0.05, speed: 0.18, closed: true });
    const clGroup = c.group(); clGroup.add(cl.mesh);
    const build = () => {
      const a = (hole * Math.PI) / 180;
      shell.geometry.dispose(); shell.geometry = new THREE.SphereGeometry(1.78, 72, 48, 0, Math.PI * 2, 0, Math.PI - a);
      const rr = 1.79 * Math.sin(a); rim.scale.set(rr, rr, 1); rim.position.y = -1.79 * Math.cos(a); rim.visible = hole > 1;
      clGroup.position.y = -1.6 * Math.cos(a) - 0.05; const k = Math.max(0.3, rr * 0.9); clGroup.scale.set(k, 1, k); clGroup.visible = hole > 1;
      dropGeo(rays); rays.clear();
      for (const [la, lo] of RAYS) {
        const p = c.sph(la, lo, 1), through = la < -90 + hole;
        c.arrow(p.clone().multiplyScalar(3.2), p.clone().multiplyScalar(through ? 1.53 : 1.84), '#a855f7', { r: through ? 0.025 : 0.018, opacity: through ? 1 : 0.55, parent: rays, shadow: false });
      }
    };
    const STEPS = [
      ['CFC → Cl• + gốc CF', 'Tia UV phân hủy CFC trên tầng bình lưu, giải phóng gốc Cl•.'],
      ['Cl• + O₃ → O₂ + ClO•', 'Gốc Cl• phá một phân tử ozon.'],
      ['ClO• + O → O₂ + Cl•', 'Cl• được tái sinh và tiếp tục phá ozon.'],
      ['2ClO• → Cl‑O‑O‑Cl → Cl• + ClOO•', 'Cl• đóng vai trò như chất xúc tác: một nguyên tử Cl có thể phá hủy rất nhiều phân tử O₃.'],
    ];
    const update = () => c.base(`Tầng ozone hấp thụ tia UV. ${hole > 1 ? 'Lỗ thủng ở vùng Nam Cực để tia UV lọt xuống mặt đất nhiều hơn.' : 'Không có CFC: tầng ozone còn nguyên.'} Chấm xanh lá là gốc Cl•.<br><b>Bước ${step + 1}/4:</b> ${STEPS[step][0]}. ${STEPS[step][1]}<br>Độ dày tầng ozone và kích thước lỗ thủng được phóng to để dễ nhìn.`);
    c.ui.play('Tự quay');
    c.ui.range('Lượng CFC', 0, 30, hole, (v) => { hole = v; build(); update(); }, { format: (v) => (v < 2 ? 'không' : lv((v / 30) * 100)) });
    const st = c.ui.steps(STEPS.map((s) => s[0]), (i) => { step = i; update(); });
    c.label(c.sph(25, 40, 1.8), 'Tầng ozone', { behind: [0, 0, 0] });
    c.label(c.sph(-58, 25, 3.25), 'Tia UV', { muted: true });
    c.spot(c.sph(10, 30, 1.8), 'Tầng ozone', 'Ozon O₃ hấp thụ mạnh tia UV, tập trung khoảng 20–25 km. Tầng ozone chặn phần lớn UV trước khi tới mặt đất.', { behind: [0, 0, 0] });
    c.spot([0, -1.62, 0.25], 'Lỗ thủng ozone · Nam Cực', 'Chỉ một lượng nhỏ CFC cũng gây thủng ozone → tăng UV tới mặt đất.');
    c.spot(c.sph(-30, -60, 1.52), 'Tia UV bị chặn', 'Ở nơi tầng ozone còn nguyên, tia UV bị hấp thụ trước khi xuống mặt đất.', { behind: [0, 0, 0] });
    c.spot(c.sph(-70, 90, 2.0), 'Cl• tái sinh', 'Cl• phá O₃ xong lại được giải phóng để phá tiếp, như một chất xúc tác.', { behind: [0, 0, 0] });
    build(); update();
    let acc = 0;
    return (dt) => {
      earth.rotation.y += dt * 0.2;
      acc += dt; if (acc > 3) { acc = 0; st.go(st.get() + 1); }
    };
  },
});

/* ===== Hiệu ứng nhà kính ===== */
def('greenhouse', {
  view: { pos: [6.2, 5.0, 14.4], target: [0, 3.0, 0], min: 6, max: 26, shadow: 7 },
  anim: true,
  setup(c) {
    let sun = 50, ghg = 50, alb = 30, T = 0.5;
    const target = () => Math.max(0.08, Math.min(1, 0.5 + 0.22 * ((sun - 50) / 50) + 0.34 * ((ghg - 50) / 50) - 0.3 * ((alb - 30) / 70)));
    const surfMat = c.mat('#6aa84a', { fresh: true });
    const surf = c.slab(8, 0.7, 3, surfMat, [0, -0.35, 0], { radius: 0.08 });
    c.pick(surf, 'Bề mặt Trái Đất', 'Hấp thụ ánh sáng Mặt Trời, nóng lên rồi phát bức xạ hồng ngoại (sóng dài).');
    const airMat = c.mat('#9fb4c4', { opacity: 0.12, rough: 0.9, fresh: true, depthWrite: false });
    const air = c.box(7.9, 3.3, 2.9, airMat, [0, 1.7, 0], { shadow: false });
    c.pick(air, 'Lớp khí nhà kính', 'CO₂, CH₄, N₂O, F‑gases hấp thụ và phát lại hồng ngoại, giữ năng lượng lại gần bề mặt.');
    const SUN = new THREE.Vector3(-3.6, 6.6, -0.6);
    const sunM = c.sphere(0.5, '#ffc800', SUN, { emissive: true, glow: 0.9, shadow: false });
    c.pick(sunM, 'Mặt Trời', 'Bức xạ Mặt Trời là sóng màu vàng, bước sóng ngắn.');
    // tia nắng: 5 tia, một phần phản xạ theo albedo
    const solar = [-2.6, -1.2, 0.2, 1.6, 3.0].map((x, i) => {
      const g = new THREE.Vector3(x, 0.02, -0.5 + (i % 2) * 0.8);
      const inRay = c.tube([SUN, g], '#ffc800', { r: 0.02, opacity: 0.5, shadow: false });
      const inF = c.flow([SUN, g], { count: 4, color: '#ffc800', size: 0.07, speed: 0.35 });
      const up = g.clone().add(new THREE.Vector3(1.4, 7.2, 0));
      const refF = c.flow([g, up], { count: 4, color: '#ffe680', size: 0.06, speed: 0.35 });
      const refR = c.tube([g, up], '#ffe680', { r: 0.015, opacity: 0.45, shadow: false });
      return { refF, refR, inRay, inF };
    });
    // hồng ngoại: đường lượn sóng, bị giữ lại hoặc thoát ra
    const wavy = (a, b, amp = 0.12, waves = 4, n = 40) => { const d = b.clone().sub(a), perp = new THREE.Vector3(-d.y, d.x, 0).normalize(); return [...Array(n + 1)].map((_, i) => { const f = i / n; return a.clone().addScaledVector(d, f).addScaledVector(perp, Math.sin(f * waves * Math.PI * 2) * amp); }); };
    const ir = [-2.9, -1.6, -0.3, 1.0, 2.3].map((x, j) => {
      const z = 0.6 - (j % 2) * 0.5, a = new THREE.Vector3(x, 0.05, z), top = new THREE.Vector3(x + 0.4, 3.3, z);
      const up = wavy(a, top), back = wavy(top, new THREE.Vector3(x + 0.9, 0.05, z)).slice(1), out = wavy(top, new THREE.Vector3(x + 0.6, 6.6, z)).slice(1);
      const keep = [...up, ...back], esc = [...up, ...out];
      const kT = c.tube(keep, '#ff4b4b', { r: 0.014, opacity: 0.45, shadow: false, seg: 200 }), eT = c.tube(esc, '#ff4b4b', { r: 0.014, opacity: 0.45, shadow: false, seg: 200 });
      const kF = c.flow(keep, { count: 5, color: '#ff4b4b', size: 0.065, speed: 0.16 }), eF = c.flow(esc, { count: 5, color: '#ff4b4b', size: 0.065, speed: 0.16 });
      return { kT, eT, kF, eF };
    });
    // nhiệt kế
    const th = c.group([4.6, 0, 0.6]);
    c.mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.6, 24).translate(0, 1.8, 0), c.mat('#e6edf2', { opacity: 0.35, rough: 0.2 }), [0, 0, 0], { parent: th, shadow: false });
    const bulb = c.sphere(0.27, '#ff4b4b', [0, 0, 0], { parent: th });
    const merc = c.mesh(new THREE.CylinderGeometry(0.11, 0.11, 1, 20).translate(0, 0.5, 0), '#ff4b4b', [0, 0.1, 0], { parent: th });
    c.pick(bulb, 'Nhiệt độ bề mặt', 'Tăng khi ánh sáng Mặt Trời mạnh hơn hoặc khí nhà kính nhiều hơn; giảm khi albedo (phản xạ) tăng.');
    // cột tỷ lệ phát thải (bảng bài c6l4)
    const SH = [['CO₂ nhiên liệu hóa thạch & công nghiệp', 65, ACC], ['CO₂ lâm nghiệp & sử dụng đất', 11, '#ffb75e'], ['CH₄', 16, '#8d96a0'], ['N₂O', 6, '#b0b7be'], ['F‑gases', 2, '#d2d7dc']];
    const bar = c.group([-4.7, 0, 0.6]); let y0 = 0;
    SH.forEach(([n, v, color]) => { const hh = (v / 100) * 3.2; const m = c.box(0.42, hh - 0.02, 0.42, color, [0, y0 + hh / 2, 0], { parent: bar }); c.pick(m, `${n}: ${v}%`, 'Tỷ lệ phát thải khí nhà kính toàn cầu. CO₂ cộng lại 65% + 11% = 76%, khoảng 3/4.'); y0 += hh; });
    c.label([-4.7, 3.45, 0.6], 'Phát thải', { muted: true });
    c.label([4.6, 3.85, 0.6], 'Nhiệt độ', { muted: true });
    c.label(SUN, 'Sóng ngắn', { dy: -30 });
    c.label([1.6, 1.6, 0.6], 'Hồng ngoại · sóng dài', { muted: true, dx: 60 });
    c.spot([-1.9, 3.0, -0.5], 'Ánh sáng Mặt Trời', 'Bức xạ sóng ngắn (vàng) xuyên qua khí quyển tới bề mặt.');
    c.spot([-0.3, 0.25, 0.6], 'Bề mặt nóng lên', 'Bề mặt hấp thụ → nóng lên → phát hồng ngoại (sóng dài, đỏ).');
    c.spot([0.6, 3.3, 1.45], 'Khí nhà kính', 'Hấp thụ và phát lại hồng ngoại → năng lượng bị giữ lại → nhiệt độ bề mặt tăng. Tăng số lớp hấp thụ hồng ngoại làm nhiệt độ tăng.');
    c.spot([2.4, 0.3, -1.4], 'Phản xạ (albedo)', 'Albedo tăng → phản xạ nhiều hơn, hấp thụ ít hơn → nhiệt độ giảm. Phá rừng, đô thị hóa làm thay đổi albedo.');
    c.spot([-4.7, 2.2, 1.0], 'Tỷ lệ phát thải', 'CO₂ (nhiên liệu hóa thạch & công nghiệp) 65%, CO₂ (lâm nghiệp & sử dụng đất) 11%, CH₄ 16%, N₂O 6%, F‑gases 2%.');
    const update = () => {
      const d = target() - 0.5;
      c.base(`Ánh sáng Mặt Trời (sóng ngắn, vàng) xuyên khí quyển → bề mặt hấp thụ, nóng lên → phát <b>hồng ngoại</b> (sóng dài, đỏ) → <b>khí nhà kính hấp thụ và phát lại</b> → năng lượng bị giữ lại. Ánh sáng <b>${lv(sun)}</b>, khí nhà kính <b>${lv(ghg)}</b>, albedo <b>${lv(alb)}</b> → nhiệt độ bề mặt <b>${d > 0.06 ? 'cao hơn' : d < -0.06 ? 'thấp hơn' : 'ở mức ban đầu'}</b>. Đây là mô hình trực quan, không phải số liệu quan trắc; mỗi lần chỉ nên đổi một yếu tố.`);
      const nRef = Math.round((alb / 100) * 5), nBack = Math.round((ghg / 100) * 5);
      solar.forEach((s, i) => { s.refF.mesh.visible = s.refR.visible = i < nRef; });
      ir.forEach((r, j) => { const k = j < nBack; r.kT.visible = r.kF.mesh.visible = k; r.eT.visible = r.eF.mesh.visible = !k; });
      airMat.opacity = 0.06 + (ghg / 100) * 0.26;
      surfMat.color.copy(col('#5e9e3e', '#e8eef2', alb / 100));
      sunM.scale.setScalar(0.75 + sun / 200);
    };
    c.ui.play('Chuyển động');
    c.ui.range('Ánh sáng Mặt Trời', 0, 100, sun, (v) => { sun = v; update(); }, { format: lv });
    c.ui.range('Khí nhà kính', 0, 100, ghg, (v) => { ghg = v; update(); }, { format: lv });
    c.ui.range('Phản xạ (albedo)', 0, 100, alb, (v) => { alb = v; update(); }, { format: lv });
    update();
    c.ground(-0.72, 30, 0.2);
    return (dt, dtR) => {
      T = c.damp(T, target(), 1.5, dtR);
      merc.scale.y = 0.3 + 3.1 * T;
    };
  },
});

/* ===== Phú dưỡng & khuếch đại sinh học ===== */
def('pollution', {
  view: { pos: [5.4, 5.6, 8.4], target: [0.4, 0.4, 0], min: 5, max: 20, shadow: 6 },
  anim: true,
  setup(c) {
    let mode = 0, step = 0;
    const S = spotSet(c);
    const bowl = (x, z) => Math.max(0, 1 - ((x - 1.8) / 2.4) ** 2 - ((z + 0.1) / 1.7) ** 2);
    const height = (x, z) => 0.3 - 0.65 * bowl(x, z) + 0.25 * Math.exp(-((x + 3.6) ** 2 + (z + 2.2) ** 2) / 2);
    const field = (x, z) => x < -0.9 && z > -1.6;
    const land = c.terrain({ w: 10, d: 6, seg: 130, height, base: 0.9, color: (x, z, y) => {
      if (y < 0.2 && bowl(x, z) > 0.05) return '#bfae86';
      if (field(x, z)) return ['#9cc35a', '#c9b36a', '#86b54e'][Math.floor((z + 3) / 0.55) % 3];
      return '#7db552';
    } });
    c.pick(land.userData.top, 'Lưu vực hồ', 'Nước mưa chảy tràn từ đồng ruộng, khu dân cư mang theo chất ô nhiễm xuống hồ.');
    const lakeMat = c.mat('#2f9fe0', { opacity: 0.8, rough: 0.12, fresh: true });
    const lake = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 3.5).rotateX(-Math.PI / 2), lakeMat); lake.position.set(1.8, 0.14, -0.1); c.scene.add(lake);
    c.pick(lake, 'Hồ', 'Hệ sinh thái nước; chất lượng nước thể hiện qua DO (oxy hòa tan), BOD, COD.');
    // nhà nông trại & cây
    const farm = c.group([-3.9, 0.3, -2.3]);
    c.slab(0.8, 0.5, 0.6, '#e9e3d8', [0, 0.25, 0], { parent: farm }); c.cone(0.55, 0.35, '#c96a4d', [0, 0.67, 0], { parent: farm, seg: 4 });
    [[-2.6, -2.5], [-0.4, -2.5], [4.3, -2.4], [4.4, 1.9], [-0.2, 2.4]].forEach(([x, z]) => c.tree([x, height(x, z), z], 0.8, '#4d9a40', { round: true }));
    // --- chế độ phú dưỡng ---
    const eut = c.group();
    const runPts = [[-2.8, 0.36, 0.6], [-1.6, 0.36, 0.4], [-0.5, 0.3, 0.1], [0.4, 0.17, -0.1], [1.4, 0.16, -0.1]];
    const run = c.flow(runPts, { count: 12, color: ACC, size: 0.06, speed: 0.12, parent: eut });
    const run2 = c.flow([[-2.9, 0.36, -1.2], [-1.5, 0.34, -1.0], [-0.2, 0.22, -0.7], [0.9, 0.16, -0.5]], { count: 10, color: ACC, size: 0.06, speed: 0.1, parent: eut });
    const R = rnd(21), ALG = 90;
    const algae = new THREE.InstancedMesh(new THREE.CircleGeometry(0.09, 10).rotateX(-Math.PI / 2), c.mat('#4f9a2c', { rough: 0.9 }), ALG);
    const algPos = [...Array(ALG)].map(() => { let x, z; do { x = 1.8 + (R() - 0.5) * 4.2; z = -0.1 + (R() - 0.5) * 3; } while (bowl(x, z) < 0.25); return [x, z, 0.6 + R() * 0.8]; });
    eut.add(algae);
    const bubbles = [];
    for (let i = 0; i < 6; i++) { const x = 0.8 + i * 0.4, z = -0.6 + (i % 2) * 0.8; bubbles.push(c.flow([[x, -0.2, z], [x, 0.14, z]], { count: 3, color: '#ffffff', size: 0.035, speed: 0.35 + i * 0.03, emissive: false, parent: eut })); }
    const fish = [...Array(5)].map((_, i) => { const g = c.group(null, eut); c.mesh(new THREE.SphereGeometry(0.12, 16, 12).scale(1.6, 0.7, 0.6), '#f2a65a', [0, 0, 0], { parent: g }); c.cone(0.08, 0.14, '#f2a65a', [-0.24, 0, 0], { parent: g, seg: 8 }).rotation.z = Math.PI / 2; g.userData.ph = i * 1.3; return g; });
    // --- chế độ khuếch đại sinh học ---
    const bio = c.group(); bio.visible = false;
    const TIERS = [
      { x: -1.2, h: 0.25, name: 'Tảo, phù du', n: 2 },
      { x: 0.4, h: 0.55, name: 'Cá nhỏ', n: 5 },
      { x: 2.0, h: 0.85, name: 'Cá lớn', n: 10 },
      { x: 3.6, h: 1.15, name: 'Chim, con người', n: 18 },
    ];
    const tz = -2.15, toxMat = c.mat('#6b3fa0', { rough: 0.6 });
    TIERS.forEach((t, i) => {
      const top = 0.3 + t.h, ped = c.slab(1.1, t.h, 0.95, '#d9d3c7', [t.x, 0.3 + t.h / 2, tz], { parent: bio, radius: 0.05 });
      const org = c.group([t.x, top, tz], bio);
      if (i === 0) [[0, 0.1, 0], [0.18, 0.08, 0.12], [-0.16, 0.09, -0.1], [0.05, 0.12, -0.2]].forEach(([x, y, z]) => c.sphere(0.09, '#58a33a', [x, y, z], { parent: org, seg: 16 }));
      if (i === 1 || i === 2) { const s = i === 1 ? 0.7 : 1.1; c.mesh(new THREE.SphereGeometry(0.17 * s, 20, 14).scale(1.7, 0.75, 0.6), i === 1 ? '#9fb4c4' : '#6f8796', [0, 0.18 * s, 0], { parent: org }); c.cone(0.12 * s, 0.2 * s, i === 1 ? '#9fb4c4' : '#6f8796', [-0.34 * s, 0.18 * s, 0], { parent: org, seg: 8 }).rotation.z = Math.PI / 2; }
      if (i === 3) { c.mesh(new THREE.SphereGeometry(0.2, 20, 14).scale(1.4, 0.9, 0.8), '#eef1f3', [0, 0.28, 0], { parent: org }); c.sphere(0.12, '#eef1f3', [0.28, 0.45, 0], { parent: org }); c.cone(0.04, 0.16, ACC, [0.43, 0.45, 0], { parent: org, seg: 8 }).rotation.z = -Math.PI / 2; [[-0.06, 0.04], [0.06, 0.04]].forEach(([x]) => c.cyl(0.015, 0.015, 0.14, ACC, [x, 0.07, 0], { parent: org, seg: 6 })); }
      const RT = rnd(7 + i);
      for (let k = 0; k < t.n; k++) { const a = RT() * Math.PI * 2, r = 0.25 + RT() * 0.18; c.sphere(0.035, toxMat, [Math.cos(a) * r, 0.1 + RT() * 0.45, Math.sin(a) * r], { parent: org, seg: 10 }); }
      c.pick(ped, t.name, i < 3 ? 'Chất độc tích lũy trong cơ thể và được chuyển lên bậc trên khi bị ăn.' : 'Sinh vật đầu chuỗi, kể cả con người, bị ảnh hưởng nặng nhất.');
      c.label([t.x, 0.3, tz + 0.48], t.name, { dy: 14, muted: true, parent: bio });
      if (i < 3) c.arrow([t.x + 0.4, top + 0.35, tz], [TIERS[i + 1].x - 0.4, 0.3 + TIERS[i + 1].h + 0.35, tz], ACC, { r: 0.03, parent: bio });
    });
    const toxIn = c.flow([[-3.8, 0.9, -1.0], [-2.6, 0.5, -1.6], [-1.6, 0.45, -2.1]], { count: 6, color: '#6b3fa0', size: 0.05, speed: 0.15, parent: bio });
    // điểm chạm
    S.add([-2.2, 0.55, 0.0], 'Đồng ruộng bón phân', 'Lạm dụng phân bón làm mất cân bằng chu trình N, P; phần dư bị nước mưa rửa trôi xuống hồ.', { group: 0 });
    S.add([1.6, 0.45, 0.6], 'Phú dưỡng', 'N và P dư thừa trong nước gây phú dưỡng: tảo phát triển mạnh phủ mặt hồ.', { group: 0 });
    S.add([2.6, 0.25, -0.9], 'Oxy hòa tan (DO)', 'DO là lượng O₂ hòa tan tự do (nguồn: khí quyển + quang hợp). DO giảm → thiếu oxy, chất lượng nước giảm.', { group: 0 });
    S.add([3.4, 0.4, 0.8], 'Suy thoái hệ sinh thái nước', 'Phú dưỡng và ô nhiễm làm suy thoái hệ sinh thái nước, giảm sinh trưởng, sinh sản của sinh vật.', { group: 0 });
    S.add([-2.6, 1.0, -1.6], 'Chất độc vào nước', 'Chất khó phân hủy, kim loại nặng, vi nhựa từ nguồn ô nhiễm đi vào môi trường nước.', { group: 1 });
    S.add([-1.2, 1.15, -2.15], 'Tích lũy trong sinh vật', 'Chất độc tích lũy trong cơ thể sinh vật bậc thấp.', { group: 1 });
    S.add([2.0, 2.1, -2.15], 'Tăng qua từng bậc', 'Chất độc tích lũy và tăng nồng độ qua từng bậc chuỗi thức ăn.', { group: 1 });
    S.add([3.6, 2.3, -2.15], 'Đầu chuỗi bị nặng nhất', 'Sinh vật đầu chuỗi, kể cả con người, bị ảnh hưởng nặng nhất. Tác động lâu dài của vi nhựa vẫn đang được nghiên cứu.', { group: 1 });

    const STEPS = [
      ['Phân bón chứa N, P bị rửa trôi xuống hồ', 'Nước mưa chảy tràn qua đồng ruộng mang theo phần phân bón dư thừa.'],
      ['N, P dư thừa → tảo phát triển mạnh', 'Hiện tượng phú dưỡng: tảo phủ dày mặt hồ, nước đổi màu xanh đục.'],
      ['Tảo chết, vi sinh vật phân hủy dùng nhiều O₂', 'Lượng O₂ vi sinh vật cần để phân hủy chất hữu cơ (BOD) tăng → DO giảm.'],
      ['Thiếu oxy → hệ sinh thái nước suy thoái', 'DO thấp làm cá và thủy sinh chết, hệ sinh thái nước suy thoái.'],
    ];
    const bioCap = '<b>Khuếch đại sinh học:</b> chất độc tích lũy và tăng nồng độ qua từng bậc chuỗi thức ăn → sinh vật đầu chuỗi (kể cả con người) bị nặng nhất. Chấm tím là chất độc; số chấm chỉ minh họa xu hướng tăng, không phải số đo.';
    const eutCap = () => `<b>Bước ${step + 1}/4:</b> ${STEPS[step][0]}. ${STEPS[step][1]}<br>Con người tác động tới thủy quyển: ô nhiễm nguồn nước, phú dưỡng và suy thoái hệ sinh thái nước.`;
    const seg = c.ui.seg(['Phú dưỡng', 'Khuếch đại sinh học'], 0, (i) => {
      mode = i; eut.visible = i === 0; bio.visible = i === 1; stepsEl.style.display = i === 0 ? '' : 'none';
      S.show(i); S.base(i === 0 ? eutCap() : bioCap);
      c.focus(i === 0 ? { pos: [5.4, 5.6, 8.4], target: [0.4, 0.4, 0] } : { pos: [3.6, 3.6, 6.8], target: [1.2, 0.9, -1.6] });
    });
    c.ui.play('Chuyển động');
    const st = c.ui.steps(STEPS.map((s) => s[0]), (i) => { step = i; if (mode === 0) S.base(eutCap()); });
    const stepsEl = c.host.querySelector('.m3-steps');
    S.show(0); S.base(eutCap());
    c.ground(-0.92, 30, 0.2);
    let bloom = 0, acc = 0, t = 0;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3();
    return (dt, dtR) => {
      t += dt;
      if (mode === 0) { acc += dt; if (acc > 3.5) { acc = 0; st.go(st.get() + 1); } }
      bloom = c.damp(bloom, [0.1, 0.75, 1, 0.9][step], 2, dtR);
      algPos.forEach(([x, z, s], i) => { const k = Math.max(0, Math.min(1, bloom * 1.6 - (i / ALG) * 0.8)) * s; sc.set(k + 0.001, 1, k + 0.001); p.set(x, 0.145, z); m4.compose(p, q, sc); algae.setMatrixAt(i, m4); });
      algae.instanceMatrix.needsUpdate = true;
      lakeMat.color.copy(col('#2f9fe0', '#5f9a52', bloom * 0.8));
      [run, run2].forEach((f) => { f.mesh.visible = step <= 1; });
      bubbles.forEach((b, i) => { b.mesh.visible = i < [6, 4, 2, 0][step]; });
      fish.forEach((g, i) => {
        const dead = step === 3 && i < 4, a = g.userData.ph + t * 0.5;
        if (dead) { g.position.set(1.0 + i * 0.55, 0.16, -0.9 + (i % 2) * 1.2); g.rotation.set(Math.PI, 0, 0); }
        else { g.position.set(1.8 + Math.cos(a) * (0.9 + i * 0.12), 0.0, -0.1 + Math.sin(a) * (0.6 + i * 0.08)); g.rotation.set(0, -a - Math.PI / 2, 0); }
      });
      seg.get();
    };
  },
});
