/* Chương V – Sinh quyển */
import { def, THREE } from './engine.js';

const ACC = '#ff9600';
const mixHex = (a, b, k) => { const c = new THREE.Color(a).lerp(new THREE.Color(b), k); return `#${c.getHexString()}`; };

/* ===== Các sinh đới ===== */
def('biomes', {
  view: { pos: [2.2, 1.5, 5.9], target: [0, -0.05, 0], min: 2.8, max: 10, shadow: 2 },
  anim: true,
  setup(c) {
    const B = [
      ['Đồng rêu', 60, 75, '#a9b59a', 'Vùng cận cực lạnh giá, mùa sinh trưởng ngắn: rêu, địa y, cây bụi thấp.'],
      ['Rừng lá kim', 50, 60, '#2f6b3a', 'Mùa đông dài và lạnh: thông, vân sam, linh sam.'],
      ['Rừng lá rộng', 40, 50, '#6aa84f', 'Rừng lá rộng rụng lá ôn đới: bốn mùa rõ, cây rụng lá vào mùa đông.'],
      ['Thảo nguyên', 30, 40, '#c8bf72', 'Thảo nguyên ôn đới: khí hậu khô hơn, cỏ chiếm ưu thế.'],
      ['Sa mạc', 20, 30, '#e3c486', 'Rất khô, mưa rất ít.'],
      ['Savan', 10, 20, '#b3bb52', 'Savan nhiệt đới: đồng cỏ xen cây thưa.'],
      ['Rừng mưa nhiệt đới', 0, 10, '#1f7a3a', 'Quanh xích đạo, nóng ẩm, thảm thực vật rậm rạp.'],
    ];
    const band = (lat) => B.findIndex(([, lo, hi]) => Math.abs(lat) >= lo && Math.abs(lat) < hi);
    const tex = (sel) => c.earthTexture(`biomes-${sel}`, (lat, lon, land) => {
      if (!land) return Math.abs(lat) > 68 ? '#c8e2f0' : '#2a86c4';
      if (Math.abs(lat) >= 75) return '#eef3f6';
      const i = band(lat), col = i < 0 ? '#a9b59a' : B[i][3];
      return sel < 0 || i === sel ? col : mixHex(col, '#c9ccc6', 0.72);
    }, { latOnly: true }); // màu chỉ theo vĩ độ
    const earth = c.globe(1.3, { tex: tex(-1) });
    const spin = c.group(); spin.add(earth); earth.position.set(0, 0, 0);
    const eq = c.torus(1.312, 0.006, '#8b97a0', [0, 0, 0], { shadow: false }); eq.rotation.x = Math.PI / 2;
    c.label(c.sph(0, 20, 1.34), 'Xích đạo', { muted: true, behind: [0, 0, 0] });
    c.pick(earth, 'Quả địa cầu theo sinh đới', 'Màu đất liền theo sinh đới, chia đơn giản theo vĩ độ.');
    const base = 'Đi từ cực về xích đạo: Đồng rêu → Rừng lá kim → Rừng lá rộng → Thảo nguyên → Sa mạc/Savan → Rừng mưa nhiệt đới. Sinh đới do khí hậu, địa hình và đất quyết định; mỗi sinh đới có thảm thực vật ưu thế và động vật riêng. Mô hình chia đơn giản theo vĩ độ, thực tế ranh giới uốn lượn theo địa hình và khoảng cách tới biển.';
    c.base(base);
    [[0, 67, 20], [1, 55, 45], [4, 25, 25], [6, 4, 50]].forEach(([i, lat, lon]) => c.spot(c.sph(lat, lon, 1.32), B[i][0], B[i][4], { parent: spin, behind: [0, 0, 0] }));
    c.ui.play('Tự quay');
    c.ui.seg(['Tất cả', ...B.map((b) => b[0])], 0, (k) => {
      const sel = k - 1; earth.material.map = tex(sel); earth.material.needsUpdate = true;
      c.clearSpot(); c.cap(sel < 0 ? base : `<b>${B[sel][0]}.</b> ${B[sel][4]} Khoảng vĩ độ ${B[sel][1]}–${B[sel][2]}° trong mô hình đơn giản.`);
    });
    c.ground(-1.4, 8, 0.15);
    return (dt) => { spin.rotation.y += dt * 0.25; };
  },
});

/* ===== Chu trình carbon ===== */
def('carbon', {
  view: { pos: [7.2, 6.4, 12.2], target: [0, 1.1, 0.2], min: 6, max: 24, shadow: 7 },
  anim: true,
  setup(c) {
    const H = (x, z) => {
      const land = 0.25 + 0.14 * Math.sin(x * 1.3) * Math.cos(z * 1.1);
      const k = THREE.MathUtils.smoothstep(x, 0.4, 1.6);
      return land * (1 - k) + -0.55 * k;
    };
    c.terrain({ w: 10, d: 6, seg: 120, height: H, color: (x, z, y) => (y > 0.12 ? '#6fae4a' : y > -0.08 ? '#d9c48a' : '#9c8a6a'), base: 0.9, side: '#7a5a40' });
    c.water(4.4, 6, 0.04, { x: 2.8, depth: 0.62 });
    const at = (x, z, dy = 0) => [x, H(x, z) + dy, z];
    const TREES = [[-4.1, -1.6], [-3.3, 0.7], [-4.2, 1.6], [-2.3, -1.3], [-2.2, 0.5], [-3.2, -0.4]];
    const trees = TREES.map(([x, z]) => c.tree(at(x, z), 1.25, '#3f8a3a'));
    const stumps = TREES.slice(3).map(([x, z]) => { const s = c.cyl(0.08, 0.1, 0.16, '#8a6244', at(x, z, 0.08)); s.visible = false; return s; });
    // con hươu đơn giản
    const deer = c.group(at(-0.9, 1.2));
    [[0, 0.42, 0, 0.26, [1.5, 0.9, 0.8]], [0.38, 0.66, 0, 0.13, [1, 1, 1]]].forEach(([x, y, z, r, s]) => { const m = c.sphere(r, '#a8774f', [x, y, z], { parent: deer, seg: 20 }); m.scale.set(...s); });
    [[-0.22, 0.2, 0.1], [-0.22, 0.2, -0.1], [0.2, 0.2, 0.1], [0.2, 0.2, -0.1]].forEach((p) => c.cyl(0.03, 0.03, 0.4, '#7a5232', p, { parent: deer, seg: 8 }));
    c.pick(deer, 'Động vật', 'Hô hấp: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP, trả CO₂ về khí quyển.');
    // nấm – sinh vật phân hủy
    const fungi = c.group(at(-1.3, -0.4));
    [[0, 0], [0.18, 0.1], [-0.12, 0.14]].forEach(([x, z], i) => { const s = 0.8 - i * 0.2; c.cyl(0.035 * s, 0.045 * s, 0.22 * s, '#efe6d2', [x, 0.11 * s, z], { parent: fungi, seg: 10 }); const cap = c.sphere(0.11 * s, '#b4553a', [x, 0.22 * s, z], { parent: fungi, seg: 16 }); cap.scale.y = 0.6; });
    c.pick(fungi, 'Vi sinh vật & nấm phân hủy', 'Phân hủy xác và chất thải hữu cơ, trả CO₂ về khí quyển.');
    trees.forEach((t) => c.pick(t, 'Cây xanh', 'Quang hợp: 6CO₂ + 6H₂O + ánh sáng → C₆H₁₂O₆ + 6O₂. Rừng là bể hấp thụ carbon.'));
    // Mặt Trời
    c.sphere(0.4, '#ffd34d', [-4.2, 4.1, -2.6], { emissive: true, glow: 1, shadow: false });
    // nhà máy (chỉ khi có con người)
    const factory = c.group(at(0.1, -1.9)); factory.visible = false;
    c.slab(1.2, 0.7, 0.8, '#a4abb1', [0, 0.35, 0], { parent: factory });
    c.cyl(0.11, 0.14, 1.3, '#b5473a', [0.35, 1.35, 0.1], { parent: factory, seg: 16 });
    c.pick(factory, 'Nhà máy', 'Đốt nhiên liệu hóa thạch làm tăng CO₂ khí quyển.');
    // đồng hồ CO₂ khí quyển
    const gx = -4.45, gz = 2.45, gy = H(gx, gz);
    c.slab(0.6, 0.12, 0.6, '#d8dcdf', [gx, gy + 0.06, gz]);
    c.cyl(0.2, 0.2, 2.4, '#dfe7ec', [gx, gy + 1.32, gz], { opacity: 0.28, open: true, side: THREE.DoubleSide, shadow: false });
    const fill = c.cyl(0.15, 0.15, 1, '#9aa4ab', [gx, gy + 0.12, gz], { seg: 24, fresh: true }); fill.geometry.translate(0, 0.5, 0); fill.position.y = gy + 0.12;
    const gLabel = c.label([gx, gy + 2.7, gz], 'CO₂ khí quyển');
    // dòng carbon
    const SKY = 3.6, GREEN = '#4f9a2e';
    const photo = TREES.map(([x, z], i) => c.flow([[x + 0.3, SKY, z], [x + 0.1, H(x, z) + 1.6, z]], { count: 4, color: GREEN, size: 0.07, speed: 0.22 + i * 0.01 }));
    c.flow([at(-2.2, 0.5, 1.4), [-2.0, SKY, 0.7]], { count: 4, color: ACC, size: 0.07, speed: 0.2 });
    c.flow([at(-0.9, 1.2, 0.8), [-0.7, SKY, 1.4]], { count: 4, color: ACC, size: 0.07, speed: 0.2 });
    c.flow([at(-1.3, -0.4, 0.3), [-1.1, SKY, -0.4]], { count: 4, color: ACC, size: 0.07, speed: 0.2 });
    c.flow([[2.2, SKY, 0.4], [2.3, 0.05, 0.4]], { count: 5, color: '#2f80b0', size: 0.07, speed: 0.2 });
    c.flow([[3.7, 0.05, -0.6], [3.6, SKY, -0.6]], { count: 5, color: ACC, size: 0.07, speed: 0.2 });
    const smoke = c.flow([at(0.45, -1.8, 2.05), [0.9, 2.8, -1.6], [1.6, SKY + 0.4, -1.2]], { count: 9, color: '#5b6168', size: 0.11, speed: 0.25, emissive: false, scale: (u) => 0.6 + u });
    smoke.mesh.visible = false;
    c.label([-3.0, 3.0, -0.6], 'Quang hợp', { dx: -40 });
    c.label([-1.6, 2.7, 0.6], 'Hô hấp');
    c.label([-1.2, 1.2, -0.4], 'Phân hủy', { dx: 46 });
    c.label([3.0, 2.2, 0], 'Trao đổi với đại dương');
    const fLabel = c.label(at(0.45, -1.9, 2.3), 'Đốt nhiên liệu hóa thạch', { dy: -12 }); fLabel.show(false);
    // điểm chạm
    c.spot(at(-3.3, 0.7, 1.4), 'Quang hợp', '6CO₂ + 6H₂O + ánh sáng → C₆H₁₂O₆ + 6O₂. Quang năng → hóa năng; cây lấy CO₂ từ khí quyển tạo chất hữu cơ và O₂.');
    c.spot(at(-0.9, 1.2, 0.9), 'Hô hấp', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP. Hai phương trình là ảnh gương của nhau: sản phẩm quang hợp là nguyên liệu hô hấp và ngược lại.');
    c.spot(at(-1.3, -0.4, 0.5), 'Phân hủy', 'Vi khuẩn và nấm phân giải chất hữu cơ phức tạp thành CO₂, H₂O, muối khoáng, tái tuần hoàn vật chất.');
    c.spot([3.0, 0.1, 1.6], 'Bể hấp thụ carbon', 'Rừng, đất ngập nước, đại dương lưu trữ carbon. Hệ sinh thái suy thoái biến thành nguồn phát thải CO₂, CH₄.');
    c.spot([-4.2, 3.6, -2.6], 'Vật chất và năng lượng', 'Vật chất (C, O, H₂O) tuần hoàn khép kín giữa sinh vật và môi trường. Năng lượng đi một chiều: Mặt Trời → sinh vật sản xuất → tiêu thụ → phân hủy → nhiệt.');
    const base = 'Carbon đi vòng: <b>quang hợp</b> đưa CO₂ vào cây; <b>hô hấp</b> và <b>phân hủy</b> trả CO₂ về khí quyển; đại dương hòa tan và giải phóng CO₂. “Vật chất đi vòng tròn, năng lượng đi đường thẳng.” Rừng, đất ngập nước và đại dương là các bể hấp thụ carbon.';
    const hum = '<b>Con người:</b> đốt nhiên liệu hóa thạch và phá rừng làm tăng CO₂ khí quyển, giảm cố định carbon → thúc đẩy biến đổi khí hậu. Bảo vệ rừng → tăng quang hợp → giảm CO₂. Cột CO₂ chỉ minh họa xu hướng, không theo số liệu.';
    c.base(base);
    let human = false, co2 = 0.35;
    c.ui.play();
    c.ui.toggle('Hoạt động của con người', false, (on) => {
      human = on; c.clearSpot(); c.base(on ? hum : base);
      factory.visible = on; smoke.mesh.visible = on; fLabel.show(on);
      trees.forEach((t, i) => { if (i >= 3) t.visible = !on; }); stumps.forEach((s) => (s.visible = on));
      photo.forEach((f, i) => { if (i >= 3) f.mesh.visible = !on; });
    });
    c.ground(-0.92, 24, 0.16);
    return (dt, dtR) => {
      co2 = c.damp(co2, human ? 0.92 : 0.35, 0.8, dtR);
      fill.scale.y = 0.15 + 2.1 * co2;
      fill.material.color.set(human ? ACC : '#9aa4ab');
      gLabel.set(human ? 'CO₂ khí quyển tăng' : 'CO₂ khí quyển');
    };
  },
});

/* ===== Phân hủy hiếu khí & kỵ khí ===== */
def('decompose', {
  view: { pos: [0.9, 4.8, 12], target: [0.6, 1.2, 0], min: 4, max: 18, shadow: 6 },
  anim: true,
  setup(c) {
    c.slab(10, 0.4, 4.4, '#cfc6b4', [0, -0.2, 0], { radius: 0.12 });
    // đống ủ compost (hiếu khí)
    const heap = c.group([-2.6, 0, 0]);
    const mound = c.sphere(1, '#6b4f35', [0, 0, 0], { parent: heap, seg: 40 }); mound.scale.set(1.4, 0.75, 1.1);
    for (let i = 0; i < 26; i++) { const a = i * 2.39, r = 0.25 + (i % 5) * 0.22, y = Math.sqrt(Math.max(0, 1 - (r / 1.35) ** 2)) * 0.72; c.sphere(0.07, i % 3 ? '#8a6b3c' : '#7a8f3a', [Math.cos(a) * r, y, Math.sin(a) * r * 0.8], { parent: heap, seg: 10 }); }
    c.pick(heap, 'Đống ủ compost', 'Phân hủy hiếu khí: có O₂, chất hữu cơ + O₂ → CO₂ + H₂O + nhiệt. Nhanh, hiệu suất cao, ít mùi.');
    const aero = [
      c.flow([[-4.6, 2.4, 0.6], [-3.4, 1.2, 0.4], [-2.9, 0.6, 0.3]], { count: 5, color: '#6fb6e0', size: 0.07, speed: 0.22 }),
      c.flow([[-0.6, 2.3, -0.6], [-1.6, 1.1, -0.4], [-2.2, 0.6, -0.3]], { count: 5, color: '#6fb6e0', size: 0.07, speed: 0.22 }),
      c.flow([[-2.6, 0.75, 0], [-2.4, 1.8, 0.1], [-2.2, 3.0, 0]], { count: 6, color: ACC, size: 0.07, speed: 0.25 }),
      c.flow([[-3.1, 0.6, 0.3], [-3.2, 1.7, 0.4], [-3.4, 2.8, 0.4]], { count: 5, color: ACC, size: 0.06, speed: 0.22 }),
    ];
    c.label([-4.2, 2.3, 0.6], 'O₂ từ không khí', { muted: true });
    c.label([-2.3, 3.2, 0], 'CO₂ + H₂O + nhiệt');
    // hầm ủ kỵ khí (cắt nửa phía trước để nhìn vào trong)
    const dig = c.group([2.4, 0, 0]);
    const cut = [new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)];
    const wall = c.mesh(new THREE.CylinderGeometry(1.15, 1.15, 1.8, 48, 1, true), c.mat('#b9c0c5', { side: THREE.DoubleSide, fresh: true }), [0, 0.9, 0], { parent: dig });
    const dome = c.mesh(new THREE.SphereGeometry(1.15, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), c.mat('#b9c0c5', { side: THREE.DoubleSide, fresh: true }), [0, 1.8, 0], { parent: dig });
    const slurry = c.mesh(new THREE.CylinderGeometry(1.1, 1.1, 1.25, 48), c.mat('#5a4630', { fresh: true }), [0, 0.63, 0], { parent: dig });
    [wall, dome, slurry].forEach((m) => { m.material.clippingPlanes = cut.map((p) => p.clone().translate(new THREE.Vector3(2.4, 0, 0))); m.material.clipShadows = true; });
    // nắp mặt cắt
    const capMat = c.mat('#4a3a28', { side: THREE.DoubleSide });
    const cutFace = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.25), capMat); cutFace.position.set(0, 0.63, 0); dig.add(cutFace);
    c.pick(dig, 'Hầm ủ kỵ khí', 'Không có O₂ (như bùn đáy, bãi chôn lấp, hầm biogas). Sản phẩm là biogas (CH₄, CO₂).');
    const pipe = c.tube([[2.4, 2.9, 0], [2.4, 3.2, 0], [3.4, 3.2, 0], [4.2, 3.2, 0], [4.2, 1.1, 0]], '#8b949b', { r: 0.06, tension: 0 });
    const stove = c.group([4.2, 0, 0]);
    c.cyl(0.32, 0.36, 0.9, '#6d757b', [0, 0.45, 0], { parent: stove, seg: 24 });
    const flame = c.cone(0.16, 0.42, '#4a90d9', [0, 1.12, 0], { parent: stove, emissive: true, glow: 0.8, shadow: false });
    c.pick(stove, 'Bếp dùng biogas', 'Thu hồi năng lượng từ khí metan.');
    const COLS = ['#c9a27a', '#e4d36a', '#cfd8a0', '#8fd0f0'];
    const bubbles = [-0.6, -0.2, 0.25, 0.65].map((x, i) => c.flow([[x, 0.1, 0.06], [x + 0.05, 1.2, 0.06], [x * 0.5, 2.3, 0.06]], { count: 4, color: COLS[0], size: 0.07, speed: 0.18 + i * 0.02, parent: dig }));
    const gas = c.flow(pipe.userData.curve.getSpacedPoints(40), { count: 7, color: COLS[3], size: 0.07, speed: 0.25 }); gas.mesh.visible = false;
    const stageLabel = c.label([2.4, 3.6, 0], '', { strong: true });
    const STAGES = [
      ['Thủy phân', 'Vi khuẩn thủy phân cắt polymer (cellulose, protein, lipid) thành chất hòa tan.', 'Polymer → chất hòa tan'],
      ['Tạo axit', 'Vi khuẩn tạo axit (Acidogenic) tạo axit hữu cơ, rượu, CO₂, H₂.', 'Axit hữu cơ, rượu, CO₂, H₂'],
      ['Tạo acetate', 'Vi khuẩn tạo acetate (Acetogenic) tạo acetate, CO₂, H₂.', 'Acetate, CO₂, H₂'],
      ['Sinh metan', 'Vi khuẩn sinh metan (Methanogenic archaea) tạo CH₄, thành phần chính của biogas (CH₄, CO₂).', 'Biogas: CH₄, CO₂'],
    ];
    let stage = 0, mode = 0;
    const showStage = (i) => {
      stage = i; bubbles.forEach((b) => b.mesh.material.color.set(COLS[i]));
      gas.mesh.visible = i === 3; flame.visible = i === 3; stageLabel.set(STAGES[i][2]);
    };
    const AERO = 'Phân hủy <b>hiếu khí</b> cần O₂: chất hữu cơ + O₂ → CO₂ + H₂O + nhiệt. Nhanh, hiệu suất cao, ít mùi; dùng để ủ compost, bùn hoạt tính.';
    const ANA = 'Phân hủy <b>kỵ khí</b> không có O₂ (bùn đáy, bãi chôn lấp, hầm biogas), qua 4 nhóm vi sinh vật và tạo biogas (CH₄, CO₂). Dùng xử lý chất thải nồng độ cao và thu hồi năng lượng. Bấm mũi tên để đi qua 4 giai đoạn.';
    c.base('Phân hủy sinh học chuyển chất hữu cơ phức tạp thành chất vô cơ, hữu cơ đơn giản nhờ vi khuẩn, nấm, động vật đất và enzyme, giúp tái tuần hoàn vật chất. Bên trái là ủ hiếu khí, bên phải là hầm kỵ khí được cắt nửa để nhìn vào trong.');
    const seg = c.ui.seg(['Hiếu khí', 'Kỵ khí'], -1, (i) => {
      mode = i; c.clearSpot(); c.base(i ? ANA : AERO);
      c.focus(i ? { pos: [4.2, 3.6, 6.2], target: [2.8, 1.3, 0] } : { pos: [-1.4, 3.4, 5.8], target: [-2.6, 0.9, 0] });
      aero.forEach((f) => (f.mesh.visible = true));
    });
    const steps = c.ui.steps(STAGES.map((s) => s[0]), (i, user) => {
      showStage(i);
      if (user) { if (mode !== 1) seg.set(1); c.cap(`<b>Giai đoạn ${i + 1}: ${STAGES[i][0]}.</b> ${STAGES[i][1]}`); }
    });
    c.ui.play();
    c.spot([-2.6, 0.9, 0.6], 'Hiếu khí', 'Có O₂. Sản phẩm: CO₂ + H₂O + nhiệt. Nhanh, hiệu suất cao, ít mùi.');
    c.spot([-1.4, 0.3, 1.0], 'Ứng dụng hiếu khí', 'Ủ compost, xử lý nước thải bằng bùn hoạt tính.');
    c.spot([2.4, 0.7, 0.05], 'Kỵ khí', 'Không có O₂, qua 4 nhóm vi sinh vật: thủy phân → tạo axit → tạo acetate → sinh metan.');
    c.spot([4.2, 1.6, 0], 'Biogas', 'Sản phẩm cuối là biogas (CH₄, CO₂), dùng để thu hồi năng lượng. Thách thức: phát thải CO₂, CH₄ nếu không quản lý chất thải hiệu quả.');
    c.ground(-0.41, 20, 0.16);
    showStage(0);
    let acc = 0;
    return (dt) => { acc += dt; if (acc > 3.2) { acc = 0; steps.go((steps.get() + 1) % 4, false); } };
  },
});

/* ===== Chuỗi thức ăn & tháp năng lượng ===== */
def('foodweb', {
  view: { pos: [6.8, 5.6, 11.6], target: [0.5, 1.3, 0], min: 5, max: 20, shadow: 6 },
  anim: true,
  setup(c) {
    const T = [
      { name: 'Sinh vật sản xuất', w: 6, col: '#7cb653', info: 'Thực vật, tảo quang hợp: quang năng → hóa năng, tạo chất hữu cơ và O₂ cho sự sống.' },
      { name: 'Sinh vật tiêu thụ bậc 1', w: 4.4, col: '#b8c98a', info: 'Động vật ăn thực vật, nhận năng lượng từ sinh vật sản xuất.' },
      { name: 'Sinh vật tiêu thụ bậc 2', w: 2.9, col: '#d6c79a', info: 'Động vật ăn thịt bắt sinh vật tiêu thụ bậc 1.' },
      { name: 'Sinh vật tiêu thụ bậc cao', w: 1.6, col: '#e2d6bd', info: 'Đứng đầu chuỗi thức ăn.' },
    ];
    const TH = 0.55;
    const tiers = T.map((t, i) => {
      const s = c.slab(t.w, TH, t.w * 0.7, t.col, [0, TH / 2 + i * TH, 0], { radius: 0.08 });
      c.pick(s, t.name, t.info); return s;
    });
    const top = (i) => (i + 1) * TH;
    // sinh vật
    for (let k = 0; k < 9; k++) { const a = k * 0.7; c.tree([Math.cos(a) * 2.5 + (k % 2) * 0.2, top(0), Math.sin(a) * 1.7], 0.7, '#3f8a3a', { round: k % 3 === 0 }); }
    const rabbit = (p, par) => { const g = c.group(p, par); const b = c.sphere(0.2, '#c9b9a3', [0, 0.2, 0], { parent: g, seg: 16 }); b.scale.set(1.3, 1, 1); c.sphere(0.12, '#c9b9a3', [0.24, 0.34, 0], { parent: g, seg: 14 }); [-0.04, 0.04].forEach((z) => c.cyl(0.025, 0.03, 0.2, '#c9b9a3', [0.22, 0.52, z], { parent: g, seg: 6 })); return g; };
    [[-1.5, 0.6], [0.4, -0.8], [1.5, 0.4]].forEach(([x, z]) => rabbit([x, top(1), z]));
    const fox = (p) => { const g = c.group(p); const b = c.sphere(0.24, '#c07a45', [0, 0.3, 0], { parent: g, seg: 16 }); b.scale.set(1.6, 0.9, 0.9); const h = c.cone(0.13, 0.36, '#c07a45', [0.48, 0.38, 0], { parent: g }); h.rotation.z = -Math.PI / 2; const t = c.cone(0.1, 0.45, '#e9e2d6', [-0.5, 0.32, 0], { parent: g }); t.rotation.z = Math.PI / 2.4; [[-0.2, 0.08], [0.2, 0.08], [-0.2, -0.08], [0.2, -0.08]].forEach(([x, z]) => c.cyl(0.03, 0.03, 0.22, '#7a4a2a', [x, 0.11, z], { parent: g, seg: 6 })); return g; };
    fox([-0.5, top(2), 0.2]);
    const hawk = c.group([0, top(3), 0]);
    const hb = c.sphere(0.18, '#6d5a48', [0, 0.25, 0], { parent: hawk, seg: 16 }); hb.scale.set(1.4, 1, 1);
    [-1, 1].forEach((s) => { const w = c.box(0.5, 0.03, 0.22, '#5a4a3a', [0, 0.3, s * 0.3], { parent: hawk }); w.rotation.x = s * 0.25; });
    c.sphere(0.1, '#e9e2d6', [0.26, 0.34, 0], { parent: hawk, seg: 12 });
    // sinh vật phân hủy (nấm trên lớp đất bên cạnh tháp)
    const soil = c.slab(1.8, 0.25, 1.6, '#6b4f35', [4.4, 0.125, 0.4], { radius: 0.06 });
    c.pick(soil, 'Sinh vật phân hủy', 'Vi khuẩn và nấm phân giải xác, chất thải thành chất vô cơ trả lại môi trường cho sinh vật sản xuất.');
    [[4.1, 0.2], [4.6, 0.6], [4.5, 0]].forEach(([x, z], i) => { const s = 1 - i * 0.2; c.cyl(0.06 * s, 0.07 * s, 0.35 * s, '#efe6d2', [x, 0.25 + 0.17 * s, z], { seg: 10 }); const cp = c.sphere(0.18 * s, '#b4553a', [x, 0.25 + 0.35 * s, z], { seg: 16 }); cp.scale.y = 0.55; });
    // Mặt Trời và dòng năng lượng một chiều
    const sun = c.sphere(0.45, '#ffd34d', [-3.8, 3.9, -1.2], { emissive: true, glow: 1, shadow: false });
    c.pick(sun, 'Mặt Trời', 'Nguồn năng lượng của sinh quyển: bức xạ Mặt Trời → quang hợp → các bậc dinh dưỡng.');
    const energy = c.group();
    c.arrow([-3.4, 3.5, -1.0], [-2.3, top(0) + 0.6, -0.6], ACC, { r: 0.05, parent: energy });
    for (let i = 0; i < 3; i++) c.arrow([T[i].w / 2 - 0.15, top(i) + 0.15, 0.9 - i * 0.1], [T[i + 1].w / 2 - 0.2, top(i + 1) + 0.25, 0.7 - i * 0.1], ACC, { r: 0.045, parent: energy });
    const heat = c.group();
    for (let i = 0; i < 4; i++) c.arrow([-T[i].w / 2 + 0.1, top(i) - 0.2, 0], [-T[i].w / 2 - 0.8, top(i) + 0.15, -0.3], '#d65a4a', { r: 0.035, parent: heat, opacity: 0.9 });
    const eFlows = [c.flow([[-3.4, 3.5, -1.0], [-2.3, top(0) + 0.6, -0.6]], { count: 4, color: '#ffd34d', size: 0.06, speed: 0.3 })];
    // vòng vật chất tuần hoàn
    const matter = c.group();
    const loop = [[0, top(3) + 0.3, -0.6], [2.2, 2.0, -0.9], [4.2, 0.6, 0.2], [3.4, 0.3, 1.6], [1.5, top(0) + 0.1, 1.9], [-0.5, top(0) + 0.15, 1.6]];
    const mt = c.tube(loop, '#4f9a2e', { r: 0.03, parent: matter, arrow: true, opacity: 0.85 });
    const mFlow = c.flow(mt.userData.curve.getSpacedPoints(60), { count: 8, color: '#4f9a2e', size: 0.06, speed: 0.12, parent: matter }); matter.visible = false; mFlow.mesh.visible = false;
    c.label([-3.8, 4.4, -1.2], 'Mặt Trời', { muted: true, dy: -20 });
    const lE = c.label([2.6, 1.7, 0.9], 'Năng lượng một chiều');
    const lH = c.label([-3.1, 1.6, -0.3], 'Nhiệt thoát ra', { muted: true });
    const lM = c.label([3.6, 1.6, -0.4], 'Vật chất tuần hoàn'); lM.show(false);
    c.label([4.4, 0.25, 1.4], 'Sinh vật phân hủy', { muted: true, dy: 20 });
    T.forEach((t, i) => c.spot([t.w / 2 - 0.1, top(i) - TH / 2, t.w * 0.35], t.name, t.info, { view: { pos: [3.2 + i * 0.2, top(i) + 2.2, 5.2 - i * 0.4], target: [0, top(i), 0] } }));
    const base = 'Hệ sinh thái gồm sinh vật sản xuất, sinh vật tiêu thụ và sinh vật phân hủy. <b>Năng lượng đi một chiều</b>: Mặt Trời → sinh vật sản xuất → sinh vật tiêu thụ → sinh vật phân hủy → nhiệt. <b>Vật chất (C, O, H₂O) tuần hoàn</b> khép kín giữa sinh vật và môi trường. Độ rộng mỗi bậc chỉ để minh họa, không theo số liệu.';
    c.base(base);
    c.ui.seg(['Dòng năng lượng', 'Chu trình vật chất'], 0, (i) => {
      energy.visible = heat.visible = i === 0; eFlows.forEach((f) => (f.mesh.visible = i === 0)); lE.show(i === 0); lH.show(i === 0);
      matter.visible = i === 1; mFlow.mesh.visible = i === 1; lM.show(i === 1);
      c.clearSpot(); c.base(i === 0 ? base : '<b>Vật chất tuần hoàn:</b> xác, chất thải của mọi bậc được sinh vật phân hủy chuyển thành chất vô cơ, trả lại đất, nước, không khí để sinh vật sản xuất dùng lại. Tổng khối lượng vật chất không đổi, là cơ sở để hệ sinh thái tự phục hồi và ổn định.');
    });
    c.ui.steps(T.map((t) => t.name), (i, user) => {
      if (!user) return;
      c.clearSpot(); c.cap(`<b>Bậc ${i + 1}: ${T[i].name}.</b> ${T[i].info}`);
      c.focus({ pos: [3.2 + i * 0.2, top(i) + 2.2, 5.2 - i * 0.4], target: [0, top(i), 0] });
    });
    c.ui.play();
    c.ground(0, 24, 0.16);
    return (dt) => { hawk.position.y = top(3) + 0.04 * Math.sin(performance.now() / 600); hawk.rotation.y += dt * 0.3; };
  },
});
