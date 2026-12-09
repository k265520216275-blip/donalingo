/* Chương II (phần b) – Khoáng vật, đá, than, phong hóa */
import { def, THREE } from './engine.js';

const ACC = '#ff9600';
// tạo khối bằng helper rồi chuyển vào nhóm (không truyền parent vào helper khối)
const put = (g, m) => { g.add(m); return m; };
// hiện/ẩn mềm một nhóm bằng tỉ lệ
const fade = (c, g, on, dt, k = 9) => { const s = c.damp(g.scale.x, on ? 1 : 0.001, k, dt); g.scale.setScalar(s); g.visible = s > 0.02; };
const rnd = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

/* ================= Mạng tinh thể ================= */
def('crystal', {
  view: { pos: [4.4, 3.6, 5.6], target: [0, 0.7, 0], min: 3.5, max: 14, shadow: 3 }, anim: true,
  setup(c) {
    const STEPS = ['Nguyên tử liên kết', 'Cấu trúc tinh thể', 'Khoáng vật', 'Đá', 'Vỏ Trái Đất'];
    const INFO = [
      'Các nguyên tử (hoặc ion) liên kết với nhau. Đây là bậc đầu tiên của chuỗi phân cấp vật chất.',
      '<b>Tinh thể</b>: nguyên tử, ion hoặc phân tử sắp xếp <b>theo quy luật</b> trong không gian. Hình là mạng lập phương, kiểu sắp xếp của muối ăn (halit). Cấu trúc tinh thể quyết định tính chất vật lý của khoáng vật.',
      '<b>Khoáng vật</b>: chất vô cơ, tự nhiên, thường rắn, có <b>thành phần hóa học xác định</b> và <b>cấu trúc tinh thể có trật tự</b>. 6 tính chất vật lý: tỉ trọng, cát khai và vết vỡ, độ cứng, độ trong suốt, màu, ánh.',
      '<b>Đá</b> là tập hợp một hay nhiều khoáng vật. Mỗi hạt màu trong khối là một khoáng vật khác nhau.',
      'Các loại đá cấu tạo nên <b>vỏ Trái Đất</b>. Thạch quyển gồm vỏ Trái Đất và phần trên của manti trên.',
    ];
    let step = 1;
    const G = STEPS.map(() => c.group());

    // 0. hai nguyên tử
    const pairA = put(G[0], c.sphere(0.42, '#6fae6a', [-0.45, 0.6, 0]));
    put(G[0], c.sphere(0.28, '#ece6da', [0.5, 0.6, 0]));
    const bond0 = put(G[0], c.cyl(0.06, 0.06, 0.6, '#b3aa9c', [0.05, 0.6, 0])); bond0.rotation.z = Math.PI / 2;
    c.pick(pairA, 'Nguyên tử liên kết', INFO[0]);

    // 1. mạng tinh thể lập phương 4×4×4
    const lat = c.group(); G[1].add(lat);
    const N = 4, s = 0.62, off = ((N - 1) * s) / 2;
    const gA = new THREE.SphereGeometry(0.21, 28, 18), gB = new THREE.SphereGeometry(0.13, 24, 16);
    const mA = c.mat('#6fae6a', { rough: 0.5 }), mB = c.mat('#ece6da', { rough: 0.5 }), mBond = c.mat('#b3aa9c', { rough: 0.6 });
    const gBond = new THREE.CylinderGeometry(0.035, 0.035, s, 10);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (let k = 0; k < N; k++) {
      const odd = (i + j + k) % 2, m = new THREE.Mesh(odd ? gA : gB, odd ? mA : mB);
      m.position.set(i * s - off, j * s - off, k * s - off); m.castShadow = true; lat.add(m);
      [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(([a, b, d]) => {
        if (i + a >= N || j + b >= N || k + d >= N) return;
        const bo = new THREE.Mesh(gBond, mBond); bo.position.set((i + a / 2) * s - off, (j + b / 2) * s - off, (k + d / 2) * s - off);
        if (a) bo.rotation.z = Math.PI / 2; if (d) bo.rotation.x = Math.PI / 2; bo.castShadow = true; lat.add(bo);
      });
    }
    lat.position.y = 0.75;
    c.pick(lat, 'Cấu trúc tinh thể', INFO[1]);
    // mặt cát khai
    const cleave = c.group(); lat.add(cleave); cleave.visible = false;
    const pm = c.mat(ACC, { opacity: 0.22, side: THREE.DoubleSide });
    [-1, 0, 1].forEach((t) => {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), pm); p.position.x = t * s; p.rotation.y = Math.PI / 2; cleave.add(p);
    });
    [-1, 1].forEach((t) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), pm); p.position.y = t * s; p.rotation.x = Math.PI / 2; cleave.add(p); });

    // 2. hạt khoáng vật lập phương
    const grain = c.group(); G[2].add(grain); grain.position.y = 0.85;
    const cube = put(grain, c.box(1.7, 1.7, 1.7, '#e9e3d6', null, { rough: 0.35 }));
    const ed = new THREE.LineSegments(new THREE.EdgesGeometry(cube.geometry), new THREE.LineBasicMaterial({ color: '#b3aa9c' })); cube.add(ed);
    const small = put(grain, c.box(0.7, 0.7, 0.7, '#e2dacb', [1.3, -0.5, 0.6], { rough: 0.35 })); small.rotation.y = 0.5;
    c.pick(cube, 'Khoáng vật', INFO[2]);

    // 3. đá: tập hợp nhiều khoáng vật
    const rock = c.group(); G[3].add(rock); rock.position.y = 0.68;
    const R = rnd(7), cols = ['#f1ece4', '#e2a996', '#36322f', '#b7b0a6'];
    const RW = 2.2, RH = 1.3, RD = 1.6;
    put(rock, c.slab(RW, RH, RD, '#cfc6bb', null, { radius: 0.08, rough: 0.55 }));
    for (let i = 0; i < 260; i++) {
      const f = Math.floor(R() * 5), w = 0.1 + R() * 0.22, h = 0.08 + R() * 0.18, col = cols[Math.floor(R() * cols.length)];
      let m;
      if (f === 0) m = c.box(w, 0.03, h, col, [(R() - 0.5) * (RW - w - 0.1), RH / 2 + 0.005, (R() - 0.5) * (RD - h - 0.1)]);
      else if (f < 3) m = c.box(w, h, 0.03, col, [(R() - 0.5) * (RW - w - 0.1), (R() - 0.5) * (RH - h - 0.1), (f === 1 ? 1 : -1) * (RD / 2 + 0.005)]);
      else m = c.box(0.03, h, w, col, [(f === 3 ? 1 : -1) * (RW / 2 + 0.005), (R() - 0.5) * (RH - h - 0.1), (R() - 0.5) * (RD - w - 0.1)]);
      m.castShadow = false; m.material = c.mat(col, { rough: col === '#36322f' ? 0.35 : 0.6 }); put(rock, m);
    }
    c.pick(rock, 'Đá', INFO[3]);
    c.label([0, 1.6, 0], 'Mỗi màu là một khoáng vật', { parent: G[3], muted: true });

    // 4. vỏ Trái Đất: khối địa hình có lớp đá
    const crust = c.terrain({ w: 4.4, d: 3, seg: 80, base: 1.2, height: (x, z) => 0.35 * Math.exp(-((x + 0.8) ** 2 + z ** 2) / 1.2) + 0.08 * Math.sin(x * 2 + z), color: (x, z, y) => (y > 0.3 ? '#a99f90' : '#7cb357'), side: '#9a8670' });
    G[4].add(crust); crust.position.y = 0.3; crust.scale.setScalar(0.8);
    [['#b59b7a', -0.35], ['#8d7f93', -0.8]].forEach(([col, y]) => { const b = put(crust, c.box(4.42, 0.3, 3.02, col, [0, y, 0])); b.castShadow = false; });
    c.pick(crust, 'Vỏ Trái Đất', INFO[4]);

    c.spot([0.95, 0.6, 0], 'Liên kết', 'Các nguyên tử liên kết với nhau theo quy luật. Kiểu liên kết và cách sắp xếp quyết định tính chất của khoáng vật.', { parent: G[0] });
    c.spot([off, off + 0.75, off], 'Nút mạng', 'Mỗi quả cầu là một ion; hai màu là hai loại ion xếp xen kẽ. Lặp lại theo cả ba hướng tạo thành tinh thể.', { parent: G[1] });
    c.spot([0, 0.85 + 0.85, 0.85], 'Mặt tinh thể', 'Hình dạng bên ngoài của hạt khoáng vật phản ánh cấu trúc tinh thể bên trong. Bật “Mặt cát khai” ở bước 2 để thấy các mặt phẳng song song trong mạng.', { parent: G[2] });

    c.ui.steps(STEPS, (i) => { step = i; c.clearSpot?.(); c.base(`<b>${STEPS[i]}.</b> ${INFO[i]}`); }, 1);
    const tg = c.ui.toggle('Mặt cát khai', false, (on) => { cleave.visible = on; if (on) c.cap('<b>Cát khai.</b> Một trong 6 tính chất vật lý của khoáng vật. Khoáng vật có thể tách theo các mặt phẳng song song trong mạng tinh thể (vùng cam); nếu vỡ không theo mặt nào thì gọi là vết vỡ.'); });
    c.ui.play('Tự quay');
    c.ground(0, 12, 0.18);
    G.forEach((g, i) => { g.scale.setScalar(i === step ? 1 : 0.001); g.visible = i === step; });
    let ang = 0;
    return (dt, dtR) => {
      ang += dt * 0.4;
      G.forEach((g, i) => { fade(c, g, i === step, dtR); g.rotation.y = ang; });
      tg.disabled = step !== 1;
    };
  },
});

/* ================= Vòng tuần hoàn đá ================= */
def('rockcycle', {
  view: { pos: [3.6, 4.4, 12.6], target: [0, -0.8, 0], min: 6, max: 22, shadow: 7 }, anim: true,
  setup(c) {
    const W = c.group();
    // đất liền bên trái, biển bên phải
    put(W, c.box(6, 1.4, 4, '#a08a6e', [-2, -0.7, 0]));
    put(W, c.box(6, 0.08, 4, '#7cb357', [-2, 0.04, 0]));
    const seaLayers = ['#d9c08f', '#c4a676', '#e3cfa2', '#b99a6b'];
    const sedi = c.group(); W.add(sedi);
    seaLayers.forEach((col, i) => put(sedi, c.box(4, 0.2, 4, col, [3, -0.7 - i * 0.2, 0])));
    c.water(4, 4, 0, { x: 3, depth: 0.6, opacity: 0.55 });
    const meta = put(W, c.box(10, 1.1, 4, '#857b8f', [0, -1.95, 0]));
    for (let i = 0; i < 4; i++) { const f = put(W, c.box(10.01, 0.03, 4.01, '#6c6377', [0, -1.6 - i * 0.22, 0])); f.castShadow = false; }
    put(W, c.box(10, 0.4, 4, '#6f6a66', [0, -2.7, 0]));
    // núi, núi lửa, lò magma, khối xâm nhập
    const mtn = put(W, c.cone(1.7, 2.1, '#978b7c', [-3.2, 1.05, -0.4], { seg: 7, flat: true }));
    const vol = put(W, c.cone(1, 1.3, '#6b6059', [-0.4, 0.65, 0.3], { seg: 24 }));
    put(W, c.sphere(0.18, '#ff7a1a', [-0.4, 1.3, 0.3], { emissive: true, glow: 0.8 }));
    const magma = put(W, c.sphere(1, '#ff7a1a', [-0.4, -2.05, 1.35], { emissive: true, glow: 0.55 })); magma.scale.set(1.25, 0.55, 0.75);
    put(W, c.cyl(0.08, 0.08, 2.4, '#ff7a1a', [-0.4, -0.65, 0.3], { emissive: true, glow: 0.6 }));
    const plut = put(W, c.sphere(1, '#d7c1bc', [-3, -0.9, 1.5], { rough: 0.6 })); plut.scale.set(1.0, 0.45, 0.6);
    c.ground(-2.9, 24, 0.2);

    const P = [
      ['Phong hóa', [[-3.2, 1.9, 0.3], [-2.6, 1.0, 1.2], [-2.1, 0.25, 1.7]], 'Đá trên mặt đất bị phá vỡ thành vật liệu vụn do nhiệt độ, nước, sinh vật (bài Phong hóa).'],
      ['Vận chuyển', [[-2.1, 0.2, 1.75], [-0.6, 0.15, 1.9], [0.8, 0.12, 1.9], [1.6, -0.1, 1.95]], 'Nước, gió, băng, trọng lực đưa vật liệu vụn đi xa.'],
      ['Lắng đọng', [[1.7, -0.1, 2.05], [2.6, -0.45, 2.1], [3.4, -0.62, 2.1]], 'Vật liệu lắng xuống đáy biển thành các lớp trầm tích chồng lên nhau.'],
      ['Nén ép, gắn kết', [[3.9, -0.65, 2.12], [3.9, -1.0, 2.12], [3.9, -1.38, 2.12]], 'Thành đá (diagenesis): nén ép và xi măng hóa ở nhiệt độ, áp suất thấp → <b>đá trầm tích</b>.'],
      ['Biến chất', [[3.2, -1.45, 2.12], [2.4, -1.75, 2.12], [1.5, -1.95, 2.12]], 'Đá có trước bị biến đổi do nhiệt độ, áp suất cao và dung dịch → <b>đá biến chất</b>.'],
      ['Nóng chảy', [[1.4, -2.15, 2.12], [0.95, -2.1, 2.12], [0.55, -2.05, 2.12]], 'Ở sâu và rất nóng, đá nóng chảy thành vật liệu silicat nóng chảy (magma).'],
      ['Nguội, kết tinh', [[-1.0, -1.85, 2.1], [-1.9, -1.4, 2.1], [-2.5, -1.0, 2.1]], 'Magma nguội chậm trong lòng đất → đá xâm nhập (granit); phun lên mặt đất nguội nhanh → đá phun trào (bazan). Cả hai là <b>đá magma</b>.'],
    ];
    const on = c.mat(ACC, { emissive: true, glow: 0.35 }), off = c.mat(ACC, { opacity: 0.22 });
    const T = P.map(([, pts]) => c.tube(pts, ACC, { arrow: true, r: 0.05 }));
    const up = c.tube([[-0.4, -1.6, 0.8], [-0.4, -0.2, 0.8], [-0.4, 1.0, 0.8]], ACC, { arrow: true, r: 0.05 }); // magma phun trào
    const F = P.map(([, pts], i) => c.flow(pts, { count: 5, size: 0.07, speed: 0.35, color: i === 6 || i === 5 ? '#ffd2a0' : '#fff3df' }));
    const Fup = c.flow([[-0.4, -1.6, 0.8], [-0.4, 1.1, 0.8]], { count: 5, size: 0.07, speed: 0.35, color: '#ffd2a0' });
    let step = 0, auto = 0;
    const show = (i) => {
      step = i;
      T.forEach((t, j) => t.traverse((o) => { if (o.isMesh) o.material = j === i ? on : off; }));
      up.traverse((o) => { if (o.isMesh) o.material = i === 6 ? on : off; });
      F.forEach((f, j) => { f.mesh.visible = j === i; }); Fup.mesh.visible = i === 6;
      c.base(`<b>${P[i][0]}.</b> ${P[i][2]} Ba nhóm đá chuyển hóa lẫn nhau: “Nóng – Lắng – Nén”.`);
    };
    const st = c.ui.steps(P.map((p) => p[0]), (i, user) => { show(i); if (user) auto = 0; });
    c.ui.play('Tự chạy các bước');

    c.pick(plut, 'Đá magma xâm nhập', 'Magma nguội chậm trong lòng đất → tinh thể lớn, hạt trung – thô. Ví dụ granit, diorit, gabro.');
    c.pick(vol, 'Núi lửa', 'Magma phun lên mặt đất nguội rất nhanh → tinh thể nhỏ hoặc thủy tinh → đá phun trào như bazan, andezit, riolit.');
    c.pick(sedi, 'Đá trầm tích', 'Phong hóa → vận chuyển → lắng đọng → gắn kết → thành đá, ở nhiệt độ và áp suất thấp. Có phân lớp, chứa hóa thạch.');
    c.pick(meta, 'Đá biến chất', 'Đá có trước biến đổi do nhiệt độ, áp suất cao và môi trường hóa học.');
    c.pick(magma, 'Lò magma', 'Vật liệu silicat nóng chảy. Kết tinh hoặc đông đặc lại sẽ tạo đá magma.');
    c.pick(mtn, 'Núi đá', 'Đá lộ trên mặt đất bị phong hóa – xói mòn.');

    c.spot([-3, -0.6, 2.05], 'Đá magma', 'Kết tinh hoặc đông đặc của vật liệu silicat nóng chảy. Tốc độ nguội quyết định kích thước tinh thể: chậm → xâm nhập, nhanh → phun trào.');
    c.spot([2.4, -0.8, 2.05], 'Đá trầm tích', 'Hình thành trên bề mặt vỏ Trái Đất ở nhiệt độ và áp suất bình thường. Chỉ ~5% thể tích vỏ nhưng phủ ~70–75% diện tích bề mặt lục địa.');
    c.spot([-2, -1.85, 2.05], 'Đá biến chất', 'Từ đá magma, trầm tích hoặc biến chất có trước, dưới tác động của nhiệt độ, áp suất và dung dịch biến chất.');
    c.spot([-0.4, -2.05, 2.15], 'Magma', 'Đá nóng chảy ở sâu trở thành magma, khép lại vòng tuần hoàn.');
    c.label([3, 0.05, -1.6], 'Biển', { muted: true });
    show(0);
    return (dt) => {
      if (!dt) return;
      auto += dt; if (auto > 3.6) { auto = 0; st.go(step + 1, false); }
    };
  },
});

/* ================= Đá trầm tích hình thành ================= */
def('sediment', {
  view: { pos: [3.0, 3.2, 9.8], target: [1.1, 1.0, 0], min: 4, max: 16, shadow: 4 }, anim: true,
  setup(c) {
    const W = 5, D = 2.8, H0 = 0.42;
    const L = [
      { loose: 'Cuội, sỏi', rock: 'Cuội kết', size: '> 2 mm', col: '#9b9185', r: 0.15 },
      { loose: 'Cát', rock: 'Cát kết', size: '0,0625–2 mm', col: '#d8b878', r: 0.075 },
      { loose: 'Bột', rock: 'Bột kết', size: '0,0039–0,0625 mm', col: '#b9a388', r: 0.05 },
      { loose: 'Sét', rock: 'Sét kết / phiến sét', size: '< 0,0039 mm', col: '#8f8b88', r: 0.034 },
    ];
    c.slab(W + 0.4, 0.3, D + 0.4, '#d6d0c6', [0, -0.15, 0], { radius: 0.08 });
    // bể nước kính
    const glass = c.mat('#cfe8f5', { opacity: 0.12, side: THREE.DoubleSide });
    const tank = new THREE.Mesh(new THREE.BoxGeometry(W, 3.2, D), glass); tank.position.y = 1.6; c.scene.add(tank);
    const water = c.water(W - 0.3, D - 0.4, 2.7, { depth: 2.7, opacity: 0.18 });
    const R = rnd(11), layers = [];
    L.forEach((l, i) => {
      const lm = c.mat(l.col, { rough: 0.95, fresh: true });
      const box = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, 1, D - 0.06), lm); box.receiveShadow = true; c.scene.add(box);
      // hạt lộ ra ở mặt cắt phía trước (phóng to cho dễ nhìn)
      const sp = l.r * 2.1, nx = Math.floor((W - 0.2) / sp), ny = Math.max(1, Math.floor(H0 / sp)), cnt = nx * ny;
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(l.r, 12, 8), c.mat(l.col, { rough: 0.8 }), cnt); im.castShadow = false; c.scene.add(im);
      const fr = [...Array(cnt)].map((_, k) => ({ x: -W / 2 + 0.1 + (k % nx + 0.5) * sp + (R() - 0.5) * l.r * 0.5, f: (Math.floor(k / nx) + 0.5) / ny + (R() - 0.5) * 0.1 }));
      layers.push({ ...l, box, lm, im, fr, lab: c.label([W / 2 + 0.1, 0, D / 2], l.loose, { dx: 12 }) });
      c.pick(box, `${l.loose} → ${l.rock}`, `Kích thước hạt ${l.size}. Khi được nén ép và xi măng hóa, ${l.loose.toLowerCase()} trở thành <b>${l.rock.toLowerCase()}</b>.`);
    });
    layers.forEach((l) => { l.lab.obj.center.set(0, 0.5); });
    // hạt rơi qua nước
    const falls = L.map((l, i) => c.flow([[-1.6 + i * 1.1, 3.1, 0.4], [-1.6 + i * 1.1, 2.2, 0.4], [-1.5 + i * 1.1, 1.9, 0.4]], { count: 4, size: l.r * 0.9, color: l.col, emissive: false, speed: 0.4 }));
    const STEPS = ['Vận chuyển, lắng đọng', 'Nén ép', 'Xi măng hóa → đá'];
    const TXT = [
      'Vật liệu vụn do phong hóa – xói mòn được nước, gió, băng, trọng lực mang đến rồi <b>lắng đọng</b> thành từng lớp chồng lên nhau. Lúc này vẫn là trầm tích <b>bở rời</b>.',
      '<b>Nén ép</b>: lớp trên đè lên lớp dưới, các hạt xếp chặt lại, lớp mỏng dần.',
      '<b>Xi măng hóa</b>: chất kết tinh lấp đầy khe giữa các hạt và gắn chúng lại → <b>đá trầm tích</b>. Thêm “kết” là thành đá: cuội kết, cát kết, bột kết, sét kết.',
    ];
    let k = 0, kt = 0, cem = 0, ct = 0, step = 0, auto = 0;
    const st = c.ui.steps(STEPS, (i, user) => { step = i; kt = i >= 1 ? 1 : 0; ct = i >= 2 ? 1 : 0; if (user) auto = 0; c.base(`${TXT[i]} Hạt được phóng to nhiều lần để dễ nhìn.`); });
    c.ui.play('Tự chạy các bước');
    c.spot([-W / 2 + 0.3, 2.9, 0.4], 'Vận chuyển', 'Nước, gió, băng hoặc trọng lực mang vật liệu vụn đi rồi thả xuống nơi lắng đọng.');
    c.spot([0, 0.25, D / 2 + 0.05], 'Phân lớp', 'Đặc trưng nổi bật của đá trầm tích: các lớp chồng lên nhau, có thể lưu giữ hóa thạch.');
    c.spot([0.8, 0.7, D / 2 + 0.05], 'Độ rỗng và thấm', 'Đá trầm tích (như cát kết) có độ rỗng, độ thấm cao nên chứa nước dưới đất, dầu khí, than.');
    c.spot([-W / 2 - 0.05, 1.0, 0.6], 'Diagenesis', 'Quá trình thành đá: nén ép + xi măng hóa, ở nhiệt độ và áp suất bình thường.');
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    const layout = () => {
      let y = 0;
      layers.forEach((l, i) => {
        const h = H0 * (1 - 0.38 * k);
        l.box.scale.y = h; l.box.position.y = y + h / 2;
        l.lm.color.set(l.col).multiplyScalar(1 - 0.22 * cem);
        const gs = Math.max(0.001, 1 - cem);
        l.fr.forEach((g, j) => { v.set(g.x, y + g.f * h, D / 2 - 0.02); sc.set(gs, gs * (1 - 0.25 * k), gs); m4.compose(v, q, sc); l.im.setMatrixAt(j, m4); });
        l.im.instanceMatrix.needsUpdate = true;
        l.lab.obj.position.set(W / 2 + 0.05, y + h / 2, D / 2);
        l.lab.set(cem > 0.5 ? `${l.rock}` : `${l.loose} <span style="color:var(--muted);font-weight:500">${l.size}</span>`);
        y += h;
      });
      water.visible = true;
    };
    layout();
    return (dt, dtR) => {
      if (dt) { auto += dt; if (auto > 3.4) { auto = 0; st.go(step + 1, false); } }
      const k1 = c.damp(k, kt, 3, dtR), c1 = c.damp(cem, ct, 3, dtR);
      if (Math.abs(k1 - k) > 1e-4 || Math.abs(c1 - cem) > 1e-4) { k = k1; cem = c1; layout(); }
      falls.forEach((f) => { f.mesh.visible = step === 0; });
    };
  },
});

/* ================= Biến chất & phân phiến ================= */
def('metamorph', {
  view: { pos: [3.4, 3.2, 7.6], target: [-0.2, 0.8, 0], min: 4, max: 15, shadow: 4 }, anim: false,
  setup(c) {
    const W = 3.6, H = 1.8, D = 2.2;
    c.slab(W + 0.6, 0.25, D + 0.6, '#d6d0c6', [0, -0.125, 0], { radius: 0.08 });
    const matrix = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), c.mat('#c9bfb2', { opacity: 0.32, rough: 0.9 }));
    matrix.position.y = H / 2; c.scene.add(matrix);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(matrix.geometry), new THREE.LineBasicMaterial({ color: '#9d9286' })); matrix.add(edges);
    c.pick(matrix, 'Khối đá', 'Đá có trước (magma, trầm tích hoặc biến chất) chịu nhiệt độ, áp suất và dung dịch biến chất → tái kết tinh, khoáng vật mới, đổi cấu tạo.');
    // hạt khoáng vật: dạng bản (tối) và dạng hạt (sáng)
    const R = rnd(5), nD = 115, nL = 90;
    const dark = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 14, 10), c.mat('#3e3935', { rough: 0.55 }), nD);
    const light = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.1, 0), c.mat('#ece5d6', { rough: 0.7, flat: true }), nL);
    [dark, light].forEach((m) => { m.castShadow = true; c.scene.add(m); });
    const mk = (n) => [...Array(n)].map(() => ({ p: new THREE.Vector3((R() - 0.5) * (W - 0.3), 0.15 + R() * (H - 0.3), (R() - 0.5) * (D - 0.3)), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(R() * 6, R() * 6, R() * 6)), jit: new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - 0.5) * 0.25, (R() - 0.5) * 0.25, (R() - 0.5) * 0.25)) }));
    const GD = mk(nD), GL = mk(nL);
    // lớp sót của đá mẹ (vạch phân lớp)
    const relict = c.group();
    for (let i = 0; i < 5; i++) { const b = put(relict, c.box(W / 2 - 0.1, 0.05, D + 0.002, '#8f7f6c', [W / 4, 0.25 + i * 0.32, 0])); b.castShadow = false; }
    relict.visible = false;
    // mũi tên áp suất định hướng
    const arL = c.group(), arR = c.group();
    c.arrow([-1.2, 0, 0], [0, 0, 0], ACC, { r: 0.07, parent: arL }); c.arrow([1.2, 0, 0], [0, 0, 0], ACC, { r: 0.07, parent: arR });
    arL.position.set(-W / 2 - 0.15, H / 2, 0); arR.position.set(W / 2 + 0.15, H / 2, 0);
    const pl = c.label([-W / 2 - 0.75, H / 2 + 0.4, 0], 'Áp suất định hướng');
    const MODES = ['Phiến', 'Khối', 'Sót'];
    const TXT = [
      '<b>Cấu tạo phiến</b>: khoáng vật dạng bản hoặc kéo dài sắp xếp định hướng, vuông góc với áp suất → tạo các mặt yếu. Gặp ở đá phiến, gneis. Kéo thanh áp suất để thấy các hạt xoay dần.',
      '<b>Cấu tạo khối</b>: khoáng vật không định hướng rõ ràng. Gặp ở đá hoa, quartzit. Dù tăng áp suất, các hạt vẫn xếp lộn xộn.',
      '<b>Cấu tạo sót</b>: bảo tồn một phần cấu tạo của đá mẹ. Nửa phải vẫn giữ các vạch phân lớp cũ, nửa trái đã định hướng lại.',
    ];
    let mode = 0, press = 0, a = 0;
    c.ui.seg(MODES, 0, (i) => { mode = i; relict.visible = i === 2; c.base(TXT[i]); });
    c.ui.range('Áp suất định hướng', 0, 100, 0, (v) => { press = v; }, { unit: '%' });
    c.base(`Khối đá có trước với các hạt khoáng vật xếp ngẫu nhiên. ${TXT[0]} Hạt được phóng to để dễ nhìn.`);
    c.spot([0, H + 0.25, -D / 2 + 0.2], 'Nhiệt độ', 'Khoảng 200–800°C: làm tái kết tinh và tạo khoáng vật mới. Nguồn nhiệt: gradient địa nhiệt, kiến tạo, magma xâm nhập.');
    c.spot([-W / 2 - 0.15, H / 2 - 0.35, 0.3], 'Áp suất', 'Áp suất địa tĩnh tác động đều mọi hướng. Áp suất định hướng gây biến dạng và làm khoáng vật định hướng.');
    c.spot([0.6, 0.3, D / 2 + 0.02], 'Dung dịch biến chất', 'Hòa tan – vận chuyển – kết tinh lại. Nguồn: nước ngầm sâu, nước giải phóng từ khoáng vật, nhiệt dịch từ magma.');
    c.spot([-0.8, H - 0.2, D / 2 + 0.02], 'Mặt yếu', 'Khi các khoáng vật dạng bản xếp song song, đá dễ tách theo những mặt này.');
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), I = new THREE.Quaternion();
    const upd = () => {
      GD.forEach((g, i) => {
        const al = mode === 1 ? 0 : mode === 2 && g.p.x > 0 ? 0 : a;
        q.copy(g.q).slerp(new THREE.Quaternion().copy(g.jit).multiply(I), al);
        const flat = mode === 1 ? 1 : 1 - 0.7 * al;
        sc.set(mode === 1 ? 0.75 : 0.45 * flat + 0.05, mode === 1 ? 0.75 : 1.25, mode === 1 ? 0.75 : 1.05);
        m4.compose(g.p, q, sc); dark.setMatrixAt(i, m4);
      });
      GL.forEach((g, i) => { sc.setScalar(mode === 1 ? 1.25 : 1); m4.compose(g.p, g.q, sc); light.setMatrixAt(i, m4); });
      dark.instanceMatrix.needsUpdate = true; light.instanceMatrix.needsUpdate = true;
    };
    upd();
    let last = -1, lm = -1;
    return (dt, dtR) => {
      const at = press / 100; a = c.damp(a, at, 4, dtR);
      const s = 0.4 + 0.6 * (press / 100); arL.scale.setScalar(s); arR.scale.setScalar(s);
      matrix.scale.x = c.damp(matrix.scale.x, 1 - 0.1 * at, 4, dtR);
      if (Math.abs(a - last) > 1e-4 || lm !== mode) { last = a; lm = mode; upd(); }
      pl.show(true);
    };
  },
});

/* ================= Than hóa ================= */
def('coal', {
  view: { pos: [3.2, 3.0, 10.4], target: [0.7, 1.0, 0], min: 4, max: 18, shadow: 5 }, anim: true,
  setup(c) {
    const W = 4.4, D = 2.6;
    const RANK = [
      { n: 'Than bùn (peat)', col: '#6b4f33', rough: 1, metal: 0, t: 0.8, info: 'Vật chất hữu cơ tích tụ ở môi trường ngập nước, thiếu O₂. Độ ẩm cao, nhiệt trị thấp.' },
      { n: 'Than nâu', col: '#4a3627', rough: 0.9, metal: 0, t: 0.62, info: 'Bị chôn vùi theo thời gian, than bùn biến đổi thành than nâu: hàm lượng C tăng, ẩm giảm.' },
      { n: 'Than bitum', col: '#26211d', rough: 0.55, metal: 0.1, t: 0.5, info: 'Chất lượng cao hơn: C tiếp tục tăng, độ ẩm và chất bốc giảm, nhiệt trị tăng.' },
      { n: 'Than antraxit', col: '#141414', rough: 0.25, metal: 0.35, t: 0.42, info: 'Bậc cao nhất trong chuỗi: hàm lượng C cao nhất, nhiệt trị cao nhất.' },
    ];
    c.slab(W + 0.5, 0.25, D + 0.5, '#d6d0c6', [0, -0.125, 0], { radius: 0.08 });
    put(c.scene, c.box(W, 0.5, D, '#7d7670', [0, 0.25, 0]));
    const seamMat = c.mat('#6b4f33', { rough: 1, fresh: true });
    const seam = new THREE.Mesh(new THREE.BoxGeometry(W, 1, D), seamMat); seam.castShadow = seam.receiveShadow = true; c.scene.add(seam);
    c.pick(seam, 'Vỉa than', 'Hình thành từ xác sinh vật trong điều kiện thiếu oxy, qua thời gian địa chất rất dài.');
    const over = ['#c9b48e', '#a99474', '#d6c39d'].map((col) => { const b = new THREE.Mesh(new THREE.BoxGeometry(W, 0.5, D), c.mat(col)); b.castShadow = b.receiveShadow = true; c.scene.add(b); return b; });
    over.forEach((b) => c.pick(b, 'Lớp phủ', 'Trầm tích tiếp tục lắng đọng phía trên, chôn vùi vỉa than ngày càng sâu (minh họa).'));
    // đầm lầy ở bước đầu
    const swamp = c.group();
    put(swamp, c.box(W, 0.04, D, '#4f7d5a', [0, 0.02, 0], { opacity: 0.85 }));
    [[-1.4, -0.6], [-0.4, 0.5], [0.8, -0.4], [1.6, 0.6]].forEach(([x, z]) => c.tree([x, 0.02, z], 0.9, '#4f8f3a', { parent: swamp, round: true }));
    // thước đo định tính
    const BARS = [['Hàm lượng C', '#3c3a38', [0.35, 0.6, 0.85, 1.1]], ['Ẩm và chất bốc', '#2f9fe0', [1.1, 0.8, 0.55, 0.35]], ['Nhiệt trị', ACC, [0.35, 0.6, 0.85, 1.1]]];
    const bars = BARS.map(([n, col], i) => {
      const x = W / 2 + 0.7 + i * 0.55, b = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1, 0.32), c.mat(col, { rough: 0.6 })); b.castShadow = true; b.position.set(x, 0.5, D / 2 - 0.3); c.scene.add(b);
      c.box(0.42, 0.04, 0.42, '#bdb6ab', [x, 0.02, D / 2 - 0.3]);
      return { b, lab: c.label([x, 0, D / 2 - 0.3], n, { dy: 18, muted: true }) };
    });
    bars.forEach((x, i) => { x.lab.el.firstChild.style.transform = `translate(0, ${18 + (i % 2) * 22}px)`; });
    const seamLab = c.label([-W / 2 + 0.15, 0, D / 2 + 0.02], '', { dx: 8 });
    seamLab.obj.center.set(0, 0.5);
    let step = 0, auto = 0, th = 0.8, ov = 0;
    const st = c.ui.steps(RANK.map((r) => r.n), (i, user) => {
      step = i; if (user) auto = 0;
      const r = RANK[i]; seamMat.color.set(r.col); seamMat.roughness = r.rough; seamMat.metalness = r.metal;
      c.base(`<b>${r.n}.</b> ${r.info} Trong quá trình than hóa: hàm lượng C tăng, độ ẩm và chất bốc giảm, nhiệt trị tăng. Cột bên phải là minh họa định tính, không theo số liệu.`);
    });
    c.ui.play('Tự chạy các bước');
    const sp = [
      c.spot([0, 0, D / 2 + 0.02], 'Vỉa than', 'Than hóa: Than bùn → Than nâu → Than bitum → Than antraxit, chất lượng tăng dần.'),
      c.spot([W / 2 + 1.25, 1.35, D / 2 - 0.3], 'Thay đổi chất lượng', 'Hàm lượng C tăng, độ ẩm và chất bốc giảm, nhiệt trị tăng theo từng bậc than.'),
      c.spot([-1.2, 0, D / 2 + 0.02], 'Lớp phủ', 'Trầm tích phủ lên trên chôn vùi vỉa than; quá trình kéo dài qua thời gian địa chất rất dài, trong điều kiện thiếu oxy.'),
    ];
    return (dt, dtR) => {
      if (dt) { auto += dt; if (auto > 3.4) { auto = 0; st.go(step + 1, false); } }
      th = c.damp(th, RANK[step].t, 4, dtR); ov = c.damp(ov, step, 4, dtR);
      seam.scale.y = th; seam.position.y = 0.5 + th / 2;
      over.forEach((b, i) => { const vis = Math.min(1, Math.max(0, ov - i)); b.visible = vis > 0.02; b.scale.y = Math.max(0.001, vis); b.position.y = 0.5 + th + i * 0.5 + (0.5 * vis) / 2; });
      const top = 0.5 + th + Math.max(0, Math.min(3, ov)) * 0.5;
      swamp.position.y = 0.5 + th; swamp.visible = ov < 0.3;
      seamLab.obj.position.set(-W / 2 + 0.15, 0.5 + th / 2, D / 2 + 0.02); seamLab.set(RANK[step].n);
      sp[0].obj.position.set(0, 0.5 + th / 2, D / 2 + 0.02);
      sp[2].obj.position.set(-1.2, top - 0.25, D / 2 + 0.02); sp[2].el.style.visibility = step ? '' : 'hidden';
      bars.forEach((x, i) => { const h = c.damp(x.b.scale.y, BARS[i][2][step], 4, dtR); x.b.scale.y = h; x.b.position.y = 0.04 + h / 2; });
    };
  },
});

/* ================= Phong hóa & hình thành đất ================= */
def('weathering', {
  view: { pos: [2.8, 5.2, 14.5], target: [0.9, -0.2, 0], min: 5, max: 22, shadow: 6 }, anim: true,
  setup(c) {
    const D = 3.2;
    // đá gốc bên trái, mặt cắt đất bên phải
    put(c.scene, c.box(4.5, 2.6, D, '#7d7a76', [-1.75, -1.3, 0]));
    put(c.scene, c.box(4.5, 0.06, D, '#8fae5e', [-1.75, 0.03, 0]));
    const SOIL = [
      ['Đất mặt, giàu hữu cơ', '#4e3a2b', 0.5, 'Lớp trên cùng: khoáng phong hóa trộn với chất hữu cơ do thực vật cung cấp.'],
      ['Đất', '#8a6446', 0.6, 'Đất = khoáng phong hóa + chất hữu cơ + nước + không khí.'],
      ['Đá mẹ phong hóa', '#a89a86', 0.7, 'Đá mẹ vỡ vụn dần; thành phần đá mẹ quyết định khoáng và dinh dưỡng của đất.'],
      ['Đá mẹ', '#7d7a76', 0.8, 'Đá gốc chưa bị phong hóa.'],
    ];
    let y = 0;
    SOIL.forEach(([n, col, h, info], i) => {
      const b = put(c.scene, c.box(3.5, h, D, col, [2.25, y - h / 2, 0])); y -= h;
      c.pick(b, n, info);
      c.label([4.0, y + h / 2, D / 2], n, { dx: 10, muted: i === 3 }).obj.center.set(0, 0.5);
    });
    put(c.scene, c.box(3.5, 0.06, D, '#7cb357', [2.25, 0.03, 0]));
    // vụn đá trong tầng đá mẹ phong hóa
    const R = rnd(3);
    for (let i = 0; i < 26; i++) { const b = c.mesh(new THREE.DodecahedronGeometry(0.08 + R() * 0.1, 0), '#8c8780', [0.7 + R() * 3, -1.15 - R() * 0.6, D / 2 - 0.05], { flat: true }); b.rotation.set(R() * 3, R() * 3, 0); }
    c.ground(-2.6, 24, 0.18);
    // khối đá lộ thiên gồm 4 mảnh
    const rockMat = c.mat('#8c8780', { flat: true, fresh: true, rough: 0.9 });
    const rock = c.group([-2, 0.05, 0]);
    const parts = [[-0.45, 0.45, 0, 0.75], [0.45, 0.4, 0.1, 0.7], [0, 0.95, -0.1, 0.55], [0, 0.4, -0.6, 0.6]].map(([x, yy, z, r]) => {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), rockMat); m.position.set(x, yy, z); m.castShadow = m.receiveShadow = true; rock.add(m);
      return { m, base: m.position.clone(), dir: new THREE.Vector3(x, 0.2, z).normalize() };
    });
    c.pick(rock, 'Đá lộ trên mặt đất', 'Chịu tác động trực tiếp của năng lượng Mặt Trời, nước, gió, băng, sinh vật → bị phá hủy, biến đổi.');
    // cây trên đất và rễ
    const tr = c.tree([2.2, 0.06, -0.4], 1.6, '#4f8f3a', { round: true });
    c.pick(tr, 'Thực vật', 'Tăng phong hóa, cung cấp chất hữu cơ và dinh dưỡng cho đất.');
    const roots = c.group([0, 0, 0]);
    [[[2.2, 0.05, -0.4], [2.0, -0.4, 0.2], [1.6, -0.9, D / 2 - 0.05]], [[2.2, 0.05, -0.4], [2.5, -0.5, 0.3], [2.9, -1.0, D / 2 - 0.05]], [[2.2, 0.05, -0.4], [2.3, -0.3, 0.6], [2.2, -0.6, D / 2 - 0.02]]].forEach((p) => c.tube(p, '#6b4a2e', { r: 0.035, parent: roots }));
    // rễ cây nhỏ chen vào khe đá (sinh vật)
    const bio = c.group([-2.0, 0.95, 0.75]);
    c.tree([0, 0, 0], 0.85, '#5a9b3c', { parent: bio, round: true });
    [[[0, 0.02, 0], [-0.15, -0.35, -0.2], [-0.3, -0.8, -0.35]], [[0, 0.02, 0], [0.25, -0.4, -0.15], [0.45, -0.85, -0.3]]].forEach((p) => c.tube(p, '#6b4a2e', { r: 0.035, parent: bio }));
    // mây, mưa, nắng
    const sun = c.sphere(0.35, '#ffc94d', [-4.4, 3.4, -1.2], { emissive: true, glow: 0.9 });
    const cl = c.cloud([0.2, 3.1, -0.8], 0.9, '#ffffff');
    c.pick(cl, 'Khí hậu', 'Mưa và nhiệt độ quyết định tốc độ phong hóa và hình thành đất. Nóng ẩm → phong hóa hóa học mạnh; lạnh khô → yếu.');
    const rain = [-2.6, -2.0, -1.4].map((x, i) => c.flow([[x + 2.2, 2.7, -0.4 + i * 0.3], [x, 1.4, 0.2 + i * 0.1]], { count: 4, size: 0.05, color: '#5ab8ef', emissive: false, speed: 0.7 }));
    const ions = c.flow([[-1.3, 0.12, 0.8], [-0.3, 0.1, 1.0], [0.8, 0.1, 1.2], [1.6, 0.1, 1.3]], { count: 8, size: 0.05, color: '#ffffff', speed: 0.3 });
    const debris = c.flow([[-1.9, 1.0, 0.6], [-1.3, 0.5, 1.0], [-0.6, 0.15, 1.25], [0.2, 0.12, 1.35]], { count: 6, size: 0.09, color: '#8c8780', emissive: false, speed: 0.25 });
    const MODES = ['Vật lý', 'Hóa học', 'Sinh vật'];
    const TXT = [
      '<b>Phong hóa vật lý</b>: phá vỡ cơ học, <b>không đổi</b> thành phần khoáng vật và hóa học. Tác nhân: nhiệt độ co giãn, nước chảy, sóng biển. Khối đá nứt ra và vụn đá lăn xuống.',
      '<b>Phong hóa hóa học</b>: biến đổi cả thành phần khoáng vật và hóa học qua hòa tan, oxi hóa (Fe²⁺ → oxit sắt, màu gỉ), thủy phân (feldspar → khoáng sét). Mạnh nhất khi khí hậu nóng ẩm như Việt Nam.',
      '<b>Phong hóa sinh vật</b>: rễ cây mở rộng khe nứt, hấp thụ nguyên tố và tiết axit phá liên kết khoáng vật; axit humic, vi khuẩn, nấm cũng tham gia.',
    ];
    let mode = 0, crack = 0, t = 0, rust = 0, grow = 0;
    c.ui.seg(MODES, 0, (i) => { mode = i; c.base(`${TXT[i]} Chuỗi: phong hóa → xói mòn → vận chuyển → lắng đọng.`); });
    c.ui.play();
    c.base(`${TXT[0]} Chuỗi: phong hóa → xói mòn → vận chuyển → lắng đọng.`);
    c.spot([-3.2, -1.2, D / 2 + 0.02], 'Đá mẹ', 'Quyết định thành phần khoáng, dinh dưỡng và lượng đất.');
    c.spot([0.2, 3.7, -0.8], 'Khí hậu', 'Mưa và nhiệt độ quyết định tốc độ phong hóa và hình thành đất.');
    c.spot([-0.1, 0.25, 1.3], 'Địa hình', 'Ảnh hưởng tích tụ nước, rửa trôi, xói mòn và độ dày đất.');
    c.spot([2.2, 1.9, -0.4], 'Thực vật', 'Tăng phong hóa, cung cấp chất hữu cơ và dinh dưỡng.');
    c.spot([0.6, -0.9, D / 2 + 0.02], 'Thời gian', 'Thời gian càng lâu, đất càng sâu và hoàn thiện. Phong hóa diễn ra chậm nhưng liên tục.');
    const rustC = new THREE.Color('#b8643a'), grey = new THREE.Color('#8c8780');
    bio.scale.setScalar(0.001);
    return (dt, dtR) => {
      t += dt;
      const ct = mode === 0 ? 0.12 + 0.06 * Math.sin(t * 2.2) : mode === 2 ? 0.1 : 0.02;
      crack = c.damp(crack, ct, 5, dtR);
      parts.forEach((p) => p.m.position.copy(p.base).addScaledVector(p.dir, crack));
      rust = c.damp(rust, mode === 1 ? 1 : 0, 2, dtR); rockMat.color.copy(grey).lerp(rustC, rust * 0.75);
      grow = c.damp(grow, mode === 2 ? 1 : 0.001, 3, dtR); bio.scale.setScalar(Math.max(0.001, grow)); bio.visible = grow > 0.02;
      debris.mesh.visible = mode === 0; ions.mesh.visible = mode === 1; rain.forEach((f) => { f.mesh.visible = mode === 1; });
      sun.visible = true;
    };
  },
});
