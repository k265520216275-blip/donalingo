/* Chương I – Trái Đất trong Hệ Mặt Trời */
import { def, THREE } from './engine.js';

/* Cấu tạo bên trong Trái Đất: quả địa cầu cắt 1/8 */
def('interior', {
  view: { pos: [2.6, 1.8, 2.9], target: [0, -0.05, 0], min: 2, max: 9, shadow: 2 },
  setup(c) {
    const L = [
      { name: 'Vỏ Trái Đất', r0: [0.93, 0.9945], r1: 1, col: '#9c6b4e', info: 'Dày khoảng 5–70 km (vỏ đại dương mỏng, vỏ lục địa dày). Đá silicat nhẹ nổi lên khi Trái Đất phân dị. Vỏ cùng phần trên của manti tạo thành thạch quyển.' },
      { name: 'Manti', r0: [0.546, 0.546], r1: [0.93, 0.9945], col: '#e8792b', info: 'Từ dưới vỏ đến độ sâu khoảng 2.900 km, đá silicat nóng và dẻo. Dòng đối lưu trong manti là một động lực làm các mảng thạch quyển chuyển động.' },
      { name: 'Lõi ngoài', r0: [0.19, 0.19], r1: [0.546, 0.546], col: '#f5b82e', info: 'Sâu khoảng 2.900–5.100 km, sắt – niken ở trạng thái lỏng. Chuyển động của kim loại dẫn điện ở đây tạo ra từ trường Trái Đất.' },
      { name: 'Lõi trong', r0: [0, 0], r1: [0.19, 0.19], col: '#fde7a6', info: 'Sâu khoảng 5.100–6.371 km, sắt – niken ở trạng thái rắn do áp suất cực lớn. Fe, Ni nặng nên chìm vào tâm khi phân dị.' },
    ];
    const clip = [new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)];
    const earth = c.globe(1); earth.material.clippingPlanes = clip; earth.material.clipIntersection = true; earth.material.clipShadows = true; earth.material.side = THREE.DoubleSide;
    c.pick(earth, 'Bề mặt Trái Đất', 'Bán kính trung bình khoảng 6.371 km. Mặt cắt bỏ đi 1/8 để thấy các lớp bên trong.');
    const g = c.group();
    let real = 0;
    const build = () => {
      g.clear();
      L.forEach((l) => {
        const r0 = Array.isArray(l.r0) ? l.r0[real] : l.r0, r1 = Array.isArray(l.r1) ? l.r1[real] : l.r1;
        const m = c.mat(l.col, { side: THREE.DoubleSide, rough: 0.85 });
        [(geo) => geo.rotateY(-Math.PI / 2), (geo) => geo, (geo) => geo.rotateX(Math.PI / 2)].forEach((orient) => {
          const geo = orient(new THREE.RingGeometry(Math.max(r0, 0.0001), r1, 64, 1, 0, Math.PI / 2));
          const mesh = new THREE.Mesh(geo, m); mesh.receiveShadow = true; g.add(mesh);
          c.pick(mesh, l.name, l.info);
        });
      });
    };
    build();
    L.forEach((l, i) => {
      const r = [0.965, 0.74, 0.37, 0.1][i], a = [0.25, 0.55, 0.9, 1.2][i];
      c.spot([0, r * Math.sin(a), r * Math.cos(a)], l.name, l.info);
    });
    c.ui.toggle('Bề dày vỏ theo tỉ lệ thật', false, (on) => { real = on ? 1 : 0; build(); });
    c.base('Cắt bỏ 1/8 quả địa cầu để thấy các lớp từ ngoài vào trong. Mặc định lớp vỏ được phóng to để dễ nhìn; bật tỉ lệ thật để thấy vỏ mỏng thế nào so với bán kính 6.371 km. Bấm vào một lớp hoặc số để đọc.');
    c.ground(-1.05, 8, 0.2);
  },
});

/* ---------- tiện ích dùng chung trong chương I ---------- */
const DEG = Math.PI / 180;
const spaceLight = (c, hemi = 0.12) => { c.hemi.intensity = hemi; c.fill.intensity = 0; };
const fmt = (x, d = 1) => x.toLocaleString('vi-VN', { minimumFractionDigits: d, maximumFractionDigits: d });
const setOut = (rg, text) => { const o = rg.el.parentElement.querySelector('output'); if (o) o.textContent = text; };

/* Từ tinh vân đến Hệ Mặt Trời */
def('nebula', {
  view: { pos: [0, 5.2, 8.6], target: [0, -0.3, 0], min: 4, max: 18, shadow: 6 }, anim: true,
  setup(c) {
    spaceLight(c, 0.6); c.key.intensity = 1.2;
    const STEPS = [
      ['Tinh vân tiền Mặt Trời', 'Một đám mây khí và bụi khổng lồ, tản mát, quay rất chậm.'],
      ['Co hấp dẫn và quay', 'Đám mây co lại dưới tác dụng của lực hấp dẫn và quay nhanh dần.'],
      ['Hình thành đĩa tiền hành tinh', 'Đám mây quay dẹt dần thành một đĩa phẳng (Protoplanetary Disc). Vì thế quỹ đạo các hành tinh gần đồng phẳng và cùng chiều.'],
      ['Vật chất tập trung ở tâm thành Mặt Trời', 'Phần lớn vật chất dồn về tâm đĩa và trở thành Mặt Trời.'],
      ['Bụi kết tụ thành hành tinh thể', 'Trong đĩa, các hạt bụi dính kết bởi lực tĩnh điện thành vật thể hành tinh, rồi va chạm và sáp nhập thành tiền hành tinh.'],
      ['Các hành tinh hình thành và phân hóa', 'Tám hành tinh: 4 hành tinh đá vòng trong (Thủy, Kim, Trái Đất, Hỏa) và 4 hành tinh khí khổng lồ vòng ngoài (Mộc, Thổ, Thiên Vương, Hải Vương).'],
    ];
    const PL = [
      [1.05, 0.07, '#b8aea4', 'Thủy Tinh'], [1.4, 0.11, '#e8c98a', 'Kim Tinh'], [1.8, 0.12, '#3d8fd6', 'Trái Đất'], [2.2, 0.09, '#d2694a', 'Hỏa Tinh'],
      [2.95, 0.3, '#d9b48a', 'Mộc Tinh'], [3.55, 0.26, '#e6d3a3', 'Thổ Tinh'], [4.05, 0.18, '#9fd8e0', 'Thiên Vương Tinh'], [4.5, 0.17, '#5a7fe0', 'Hải Vương Tinh'],
    ];
    const N = 900; let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const P = [...Array(N)].map((_, i) => {
      const u = rnd(), v = rnd() * 2 - 1, th = rnd() * Math.PI * 2, rr = 4.6 * Math.cbrt(u), sp = Math.sqrt(1 - v * v);
      return { clump: i % 9 === 8 ? -1 : i % 8, th, r: rr * sp, y: rr * v, r0: rr * sp, y0: rr * v, k: 1, dr: (rnd() - 0.5) * 0.35, dy: rnd() - 0.5, dth: (rnd() - 0.5) * 0.5 };
    });
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), N);
    const col = new THREE.Color();
    P.forEach((p, i) => { col.set(['#c9b79c', '#e0c38c', '#a9b8c9', '#d8a57a'][i % 4]); im.setColorAt(i, col); });
    c.scene.add(im);
    const sun = c.sphere(0.5, '#ffc23d', [0, 0, 0], { emissive: true, glow: 1.4, shadow: false }); sun.scale.setScalar(0.01);
    c.pick(sun, 'Mặt Trời', 'Phần lớn vật chất của tinh vân dồn về tâm và trở thành Mặt Trời.');
    const sunLight = new THREE.PointLight(0xffe2a0, 0, 0, 0); c.scene.add(sunLight);
    const planets = PL.map(([r, s, colr, name], i) => {
      const g = c.group(); const m = c.sphere(s, colr, [r, 0, 0], { parent: g, shadow: false, seg: 32 }); m.scale.setScalar(0.01);
      c.pick(m, name, i < 4 ? 'Hành tinh đá vòng trong.' : 'Hành tinh khí khổng lồ vòng ngoài.');
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 6, 128), new THREE.MeshBasicMaterial({ color: 0x9fb2bc, transparent: true, opacity: 0 }));
      ring.rotation.x = Math.PI / 2; c.scene.add(ring);
      g.rotation.y = i * 1.7; return { g, m, ring, r };
    });
    let step = 0, auto = 0;
    const steps = c.ui.steps(STEPS.map((s) => s[0]), (i) => { step = i; auto = 0; c.base(`<b>${STEPS[i][0]}.</b> ${STEPS[i][1]} Kích thước và khoảng cách chỉ để minh họa.`); });
    c.ui.play('Tự chạy');
    c.spot([0, 0.75, 0], 'Mặt Trời ở tâm', 'Vật chất tập trung ở tâm đĩa thành Mặt Trời. Thuyết Tinh vân đề xuất năm 1734, hoàn chỉnh từ thập niên 1970, kiểm chứng bằng thực nghiệm từ thập niên 1990.', { fn: () => steps.go(3) });
    c.spot([3.2, 0.35, 0], 'Đĩa tiền hành tinh', 'Đám mây co lại và quay nhanh nên dẹt thành đĩa. Điều này giải thích vì sao quỹ đạo các hành tinh gần đồng phẳng và cùng chiều.', { fn: () => steps.go(2) });
    c.spot([1.4, 0.45, 1.1], 'Hành tinh vòng trong', 'Thủy Tinh, Kim Tinh, Trái Đất, Hỏa Tinh là các hành tinh đá.', { fn: () => steps.go(5) });
    c.spot([-3.4, 0.6, -1.2], 'Hành tinh vòng ngoài', 'Mộc Tinh, Thổ Tinh, Thiên Vương Tinh, Hải Vương Tinh là các hành tinh khí khổng lồ. Ngoài ra còn 3 hành tinh lùn: Ceres, Diêm Vương Tinh, Eris.', { fn: () => steps.go(5) });
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), pv = new THREE.Vector3();
    return (dt, dtR) => {
      if (c.state.playing) { auto += dt; if (auto > 4.5) steps.go(steps.get() + 1); }
      const omega = [0.05, 0.25, 0.6, 0.6, 0.6, 0.6][step], k = 1 - Math.exp(-2.2 * dtR);
      P.forEach((p, i) => {
        let tr, ty, tk = 1, tth = null;
        if (step === 0) { tr = p.r0; ty = p.y0; }
        else if (step === 1) { tr = p.r0 * 0.6; ty = p.y0 * 0.55; }
        else if (step === 2) { tr = 0.4 + (p.r0 / 4.6) * 4.4; ty = p.y0 * 0.04; }
        else if (step === 3) { tr = i % 3 === 0 ? 0.05 : 0.9 + (p.r0 / 4.6) * 3.8; ty = p.y0 * 0.03; tk = i % 3 === 0 ? 0 : 1; }
        else if (p.clump < 0 || i % 3 === 0) { tr = 0.9 + (p.r0 / 4.6) * 3.8; ty = 0; tk = step === 5 ? 0 : 0.6; }
        else { const pl = planets[p.clump]; tr = pl.r + p.dr * (step === 4 ? 0.5 : 0.1); ty = p.dy * 0.08; tth = pl.g.rotation.y + p.dth * (step === 4 ? 0.6 : 0.1); tk = step === 5 ? 0 : 1; }
        p.r += (tr - p.r) * k; p.y += (ty - p.y) * k; p.k += (tk - p.k) * k;
        p.th += dtR * omega * Math.pow(Math.max(p.r, 0.6), -1.5) * 1.8;
        if (tth !== null) { const d = (((tth - p.th) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI; p.th += d * k; }
        pv.set(p.r * Math.cos(p.th), p.y, -p.r * Math.sin(p.th)); sv.setScalar(Math.max(p.k, 0.001)); m4.compose(pv, q, sv); im.setMatrixAt(i, m4);
      });
      im.instanceMatrix.needsUpdate = true;
      sun.scale.setScalar(c.damp(sun.scale.x, step >= 3 ? 1 : 0.01, 2, dtR)); sunLight.intensity = sun.scale.x * 4;
      planets.forEach((pl) => {
        pl.g.rotation.y += dtR * 0.6 * Math.pow(pl.r, -1.5) * 1.8;
        pl.m.scale.setScalar(c.damp(pl.m.scale.x, step === 5 ? 1 : step === 4 ? 0.45 : 0.01, 2, dtR));
        pl.ring.material.opacity = c.damp(pl.ring.material.opacity, step === 5 ? 0.45 : 0, 2, dtR);
      });
    };
  },
});

/* Quỹ đạo & các mùa */
def('orbit', {
  view: { pos: [3.5, 6.5, 10.5], target: [0, -0.4, 0], min: 5, max: 22, shadow: 6 }, anim: true,
  setup(c) {
    spaceLight(c, 0.1); c.key.intensity = 0;
    const R = 4, tilt = 23.45 * DEG;
    const EV = [[79, 'Xuân phân 21/3'], [172, 'Hạ chí 22/6'], [265, 'Thu phân 23/9'], [355, 'Đông chí 22/12']];
    let day = 172, upd = 0;
    const dateOf = (v) => { const d = new Date(2025, 0, 1 + Math.round(v)); return `${d.getDate()}/${d.getMonth() + 1}`; };
    const posOf = (d) => { const ph = Math.PI + ((d - 172) / 365.25) * 2 * Math.PI; return new THREE.Vector3(R * Math.cos(ph), 0, -R * Math.sin(ph)); };
    const sun = c.sphere(0.75, '#ffc23d', [0, 0, 0], { emissive: true, glow: 1.5, shadow: false });
    c.pick(sun, 'Mặt Trời', 'Quỹ đạo Trái Đất là elip, Mặt Trời nằm ở một tiêu điểm (Định luật I Kepler). Mô hình vẽ quỹ đạo gần tròn.');
    c.scene.add(new THREE.PointLight(0xffffff, 3.2, 0, 0));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.012, 8, 200), new THREE.MeshBasicMaterial({ color: 0x9fb2bc, transparent: true, opacity: 0.6 })); ring.rotation.x = Math.PI / 2; c.scene.add(ring);
    const plane = new THREE.Mesh(new THREE.CircleGeometry(R, 96), new THREE.MeshBasicMaterial({ color: 0xffc23d, transparent: true, opacity: 0.05, side: THREE.DoubleSide, depthWrite: false })); plane.rotation.x = -Math.PI / 2; c.scene.add(plane);
    const earthG = c.group(), tiltG = c.group(null, earthG); tiltG.rotation.z = -tilt;
    const spinG = c.group(null, tiltG);
    const earth = c.globe(0.6, { parent: spinG }); earth.castShadow = false;
    c.pick(earth, 'Trái Đất', 'Tự quay từ Tây sang Đông, một vòng so với sao là 23 giờ 56 phút 4 giây; ngày Mặt Trời ≈ 24 giờ.');
    c.cyl(0.018, 0.018, 1.7, '#ff4b4b', [0, 0, 0], { parent: tiltG, shadow: false });
    c.cone(0.05, 0.14, '#ff4b4b', [0, 0.9, 0], { parent: tiltG, shadow: false });
    const eq = new THREE.Mesh(new THREE.TorusGeometry(0.605, 0.006, 6, 96), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); eq.rotation.x = Math.PI / 2; tiltG.add(eq);
    c.label([0, 1.08, 0], 'Cực Bắc', { parent: tiltG });
    EV.forEach(([d, n]) => c.label(posOf(d).multiplyScalar(1.3), n, { muted: true }));
    c.label([0, -1.05, 0], 'Mặt Trời', { muted: true });
    c.spot([0.32, 0.62, 0], 'Trục nghiêng', 'Trục Trái Đất nghiêng 23°27′ so với pháp tuyến mặt phẳng quỹ đạo và giữ nguyên hướng trong không gian. Trục cũng không cố định tuyệt đối: tiến động ≈ 25.800 năm, chương động ≈ 18,6 năm.', { parent: tiltG });
    c.spot([0.45, 0, 0.45], 'Ngày và đêm', 'Nửa hướng về Mặt Trời là ban ngày, nửa kia là ban đêm. Tốc độ dài ở xích đạo ≈ 1.670 km/h, giảm dần về cực và bằng 0 tại cực.', { parent: spinG });
    c.spot([R * 0.71, 0.1, R * 0.71], 'Quỹ đạo', 'Một vòng quanh Mặt Trời mất 365,256 ngày, vận tốc trung bình ≈ 29,8 km/s; gần Mặt Trời nhanh hơn, xa chậm hơn (Định luật II Kepler). Quỹ đạo nằm trong mặt phẳng hoàng đạo.');
    c.spot([-R * 0.71, 0.1, R * 0.71], 'Vì sao có mùa', 'Trục nghiêng và chuyển động quanh Mặt Trời làm góc chiếu và thời gian chiếu sáng thay đổi, nên lượng bức xạ thay đổi và sinh ra mùa. Hai bán cầu có mùa trái ngược nhau.');
    const update = () => {
      const dec = 23.45 * Math.sin((2 * Math.PI * (day - 80)) / 365);
      const ev = EV.find(([d]) => Math.abs(d - day) <= 2);
      const where = Math.abs(dec) < 1.5 ? 'xích đạo, ngày và đêm dài bằng nhau ở mọi nơi' : `vĩ độ ${fmt(Math.abs(dec))}°${dec > 0 ? 'B' : 'N'}: ${dec > 0 ? 'bán cầu Bắc' : 'bán cầu Nam'} ngả về phía Mặt Trời, nhận nhiều bức xạ hơn, ngày dài hơn đêm`;
      c.base(`<b>${ev ? ev[1] : `Ngày ${dateOf(day)}`}.</b> Mặt Trời chiếu thẳng góc ở ${where}. Trục Trái Đất luôn nghiêng 23°27′ và giữ nguyên hướng trong không gian. Mùa sinh ra do trục nghiêng, không phải chủ yếu do khoảng cách tới Mặt Trời. Kích thước và khoảng cách được thu nhỏ để dễ nhìn.`);
    };
    c.ui.play('Quay quanh Mặt Trời');
    const range = c.ui.range('Ngày trong năm', 0, 364, day, (v) => { day = v; update(); }, { stop: true, format: dateOf });
    c.ui.seg(EV.map((e) => e[1].split(' ').slice(0, 2).join(' ')), 1, (i) => { c.state.playing = false; c.ui.sync(); range.set(EV[i][0]); });
    update();
    return (dt, dtR) => {
      if (c.state.playing) { day = (day + dt * 20) % 365; upd += dt; if (upd > 0.3) { upd = 0; update(); range.el.value = Math.round(day); setOut(range, dateOf(day)); } }
      spinG.rotation.y += dtR * 0.6;
      earthG.position.copy(posOf(day));
    };
  },
});

/* Pha Mặt Trăng & Trái Đất dẹt */
def('moon', {
  view: { pos: [1.2, 8.4, 7.4], target: [0.5, -0.3, 0.3], min: 2.5, max: 16, shadow: 5 }, anim: true,
  setup(c) {
    spaceLight(c, 0.14); c.key.position.set(30, 2, 0); c.key.intensity = 2.6; c.key.castShadow = false;
    const D = 3.2;
    const earth = c.globe(0.8); earth.castShadow = false;
    c.pick(earth, 'Trái Đất', 'Tự quay tạo lực ly tâm lớn nhất ở xích đạo nên Trái Đất phình ở xích đạo, dẹt ở hai cực.');
    const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(D, 0.01, 6, 160), new THREE.MeshBasicMaterial({ color: 0x9fb2bc, transparent: true, opacity: 0.55 })); orbitRing.rotation.x = Math.PI / 2; c.scene.add(orbitRing);
    const moonG = c.group();
    const moon = c.sphere(0.27, '#c9c6c0', [0, 0, 0], { parent: moonG, shadow: false, rough: 0.95 });
    [[-0.2, 0.08, 0.1, 0.1], [-0.22, -0.06, -0.06, 0.08], [-0.17, 0.13, -0.12, 0.07]].forEach(([x, y, z, r]) => { const s = c.sphere(r, '#8d8a85', [x, y, z], { parent: moonG, shadow: false, seg: 16 }); s.scale.set(0.4, 1, 1); });
    c.pick(moon, 'Mặt Trăng', 'Quay quanh Trái Đất 27,3 ngày (tháng sao). Chu kỳ tự quay bằng đúng chu kỳ quay quanh Trái Đất (đồng bộ tự quay) nên ta chỉ thấy một mặt; các mảng tối trên mô hình luôn hướng về Trái Đất.');
    const sunG = c.group();
    [-1.2, 0, 1.2].forEach((z) => c.arrow([4.9, 0, z], [3.9, 0, z], '#ff9600', { r: 0.035, parent: sunG, shadow: false }));
    c.label([4.4, 0, -1.2], 'Ánh sáng Mặt Trời', { parent: sunG, dy: -22 });
    const flatG = c.group(); flatG.visible = false; const phaseG = c.group();
    c.arrow([0, 0, 0], [1.02, 0, 0], '#ff9600', { r: 0.025, parent: flatG, shadow: false });
    c.arrow([0, 0, 0], [0, 0.84, 0], '#ff9600', { r: 0.025, parent: flatG, shadow: false });
    c.label([1.1, 0, 0], 'a ≈ 6.378 km', { parent: flatG, dx: 52 });
    c.label([0, 0.9, 0], 'b ≈ 6.357 km', { parent: flatG, dy: -18 });
    const box = document.createElement('div');
    box.style.cssText = 'position:absolute;left:12px;top:12px;display:flex;align-items:center;gap:10px;padding:8px 12px 8px 8px;border-radius:12px;background:color-mix(in srgb,var(--card) 90%,transparent);border:1px solid color-mix(in srgb,var(--text) 10%,transparent);font-size:.8rem;font-weight:600;color:var(--text);pointer-events:none';
    box.innerHTML = '<svg width="56" height="56" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="30" fill="#3b3f45"/><path fill="#ecebe6"/></svg><div><div style="color:var(--muted);font-weight:500">Nhìn từ Trái Đất</div><div class="ph"></div></div>';
    c.stage.append(box);
    const path = box.querySelector('path'), phName = box.querySelector('.ph');
    let a = Math.PI * 0.5, flat = false, upd = 0;
    const NAME = (deg) => (deg < 10 || deg > 350 ? 'Trăng non' : deg < 80 ? 'Trăng lưỡi liềm đầu tháng' : deg < 100 ? 'Trăng bán nguyệt đầu tháng' : deg < 170 ? 'Trăng gần tròn' : deg < 190 ? 'Trăng tròn' : deg < 260 ? 'Trăng khuyết sau rằm' : deg < 280 ? 'Trăng bán nguyệt cuối tháng' : 'Trăng lưỡi liềm cuối tháng');
    const draw = () => {
      const k = Math.cos(a), rx = 30 * Math.abs(k), wax = Math.sin(a) >= 0;
      path.setAttribute('d', wax ? `M36 6 A30 30 0 0 1 36 66 A${rx} 30 0 0 ${k > 0 ? 0 : 1} 36 6Z` : `M36 6 A30 30 0 0 0 36 66 A${rx} 30 0 0 ${k > 0 ? 1 : 0} 36 6Z`);
      const deg = (((a / DEG) % 360) + 360) % 360;
      phName.textContent = NAME(deg);
      if (flat) return;
      const cs = Math.cos(a), align = Math.abs(cs) > 0.92, perp = Math.abs(cs) < 0.2;
      c.base(`Pha Mặt Trăng do góc nhìn phần được Mặt Trời chiếu sáng; chu kỳ 29,5 ngày (tháng âm lịch). ${align ? `Mặt Trời, Trái Đất, Mặt Trăng <b>thẳng hàng</b> nên có <b>triều cường</b>${cs > 0 ? '; nếu Mặt Trăng che Mặt Trời thì có nhật thực' : '; nếu Trái Đất che Mặt Trăng thì có nguyệt thực'}.` : perp ? 'Ba thiên thể <b>vuông góc</b> nên có <b>triều kém</b>.' : ''} Khoảng cách và kích thước được thu nhỏ để dễ nhìn.`);
    };
    c.ui.play('Mặt Trăng chuyển động');
    const rg = c.ui.range('Tuổi trăng', 0, 29.5, 7.5, (v) => { a = (v / 29.5) * Math.PI * 2; draw(); }, { step: 0.5, stop: true, format: (v) => `ngày ${fmt(v, 1)}` });
    c.ui.toggle('Phóng đại độ dẹt Trái Đất', false, (on) => {
      flat = on; moonG.visible = sunG.visible = orbitRing.visible = phaseG.visible = !on; flatG.visible = on; box.style.display = on ? 'none' : 'flex';
      if (on) { c.base('Tự quay tạo lực ly tâm lớn nhất ở xích đạo, nên Trái Đất phình ở xích đạo và dẹt ở hai cực: a ≈ 6.378 km, b ≈ 6.357 km, chênh lệch ≈ 21,4 km. Độ dẹt trên mô hình được phóng đại rất nhiều để nhìn thấy. Hình dạng dẹt ảnh hưởng đến đo đạc, bản đồ, trắc địa và mô hình trường hấp dẫn.'); c.focus({ pos: [0.6, 1.2, 3.8], target: [0, 0, 0] }); }
      else { draw(); c.focus({ pos: [1.2, 8.4, 7.4], target: [0.5, -0.3, 0.3] }); }
    });
    c.spot([0, 0.42, 0], 'Đồng bộ tự quay', 'Mặt Trăng tự quay một vòng đúng bằng thời gian quay quanh Trái Đất (27,3 ngày), nên luôn hướng một mặt về Trái Đất.', { parent: moonG });
    c.spot([4.4, 0.3, 1.2], 'Ánh sáng Mặt Trời', 'Mặt Trăng không tự phát sáng; nửa hướng về Mặt Trời luôn được chiếu sáng. Ta thấy nhiều hay ít phần sáng đó tùy vị trí Mặt Trăng trên quỹ đạo.', { parent: sunG });
    c.spot([-D, 0.3, 0.5], 'Trăng tròn, nguyệt thực', 'Khi Mặt Trăng ở phía sau Trái Đất (so với Mặt Trời) ta thấy trăng tròn. Nếu Trái Đất chắn giữa đúng hàng thì xảy ra nguyệt thực.', { parent: phaseG, fn: () => rg.set(14.75) });
    c.spot([D, 0.3, 0.5], 'Trăng non, nhật thực', 'Khi Mặt Trăng nằm giữa Mặt Trời và Trái Đất là ngày trăng non. Nếu thẳng hàng hoàn toàn thì Mặt Trăng che Mặt Trời: nhật thực.', { parent: phaseG, fn: () => rg.set(0) });
    draw();
    return (dt, dtR) => {
      earth.rotation.y += dtR * 0.4;
      earth.scale.y = c.damp(earth.scale.y, flat ? 0.8 : 1, 4, dtR);
      if (c.state.playing && !flat) { a = (a + dt * 0.35) % (Math.PI * 2); upd += dt; if (upd > 0.2) { upd = 0; draw(); const v = (a / (Math.PI * 2)) * 29.5; rg.el.value = v; setOut(rg, `ngày ${fmt(v, 1)}`); } }
      moonG.position.set(D * Math.cos(a), 0, -D * Math.sin(a)); moonG.rotation.y = a;
    };
  },
});

/* Từ trường Trái Đất */
def('magnet', {
  view: { pos: [1.5, 1.4, 11], target: [0, 0, 0], min: 4, max: 20, shadow: 4 }, anim: true,
  setup(c) {
    spaceLight(c, 0.9); c.key.intensity = 1.8; c.key.castShadow = false;
    const mt = 11 * DEG;
    const earth = c.globe(1); earth.castShadow = false;
    c.pick(earth, 'Trái Đất', 'Từ trường gần giống một nam châm lưỡng cực lớn đặt trong lòng Trái Đất.');
    const field = c.group(); field.rotation.z = mt;
    const LINE = '#6c7bd9', lines = [];
    [1.7, 2.4, 3.4, 4.6].forEach((Lv, li) => {
      for (let k = 0; k < 8; k++) {
        const phi = (k / 8) * Math.PI * 2, lmax = Math.acos(Math.sqrt(1 / Lv)), pts = [];
        for (let i = 0; i <= 48; i++) { const la = -lmax + (2 * lmax * i) / 48, r = Lv * Math.cos(la) ** 2; pts.push(new THREE.Vector3(r * Math.cos(la) * Math.cos(phi), r * Math.sin(la), r * Math.cos(la) * Math.sin(phi))); }
        c.tube(pts, LINE, { r: 0.012, parent: field, shadow: false, opacity: 0.85 });
        const mid = pts[24], tg = pts[25].clone().sub(pts[23]).normalize();
        const head = c.cone(0.05, 0.14, LINE, mid, { parent: field, shadow: false, seg: 12 }); head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg);
        if (k % 2 === 0 && li < 3) lines.push(pts);
      }
    });
    lines.forEach((pts) => c.flow(pts, { count: 4, color: '#ff9600', size: 0.045, speed: 0.12, parent: field }));
    const axes = c.group();
    c.cyl(0.015, 0.015, 3.4, '#9fb2bc', [0, 0, 0], { parent: axes, shadow: false });
    const magAx = c.cyl(0.02, 0.02, 3.4, '#ff4b4b', [0, 0, 0], { parent: axes, shadow: false }); magAx.rotation.z = mt;
    c.label([0, 1.85, 0], 'Trục quay, cực Bắc địa lý', { parent: axes, dx: 70 });
    c.label([-1.7 * Math.sin(mt), 1.7 * Math.cos(mt), 0], 'Trục từ', { parent: axes, dx: -40, dy: -6 });
    const aur = c.group(); aur.rotation.z = mt;
    [1, -1].forEach((s) => { const t = c.torus(Math.cos(67 * DEG) * 1.06, 0.035, '#5fe39a', [0, s * Math.sin(67 * DEG) * 1.06, 0], { parent: aur, emissive: true, glow: 0.9, opacity: 0.85, shadow: false }); t.rotation.x = Math.PI / 2; c.pick(t, 'Cực quang', 'Hạt mang điện từ Mặt Trời bị từ trường dẫn về vùng cực, tương tác với khí quyển tạo cực quang.'); });
    c.ui.play('Tự quay');
    c.ui.toggle('Trục quay và trục từ', true, (v) => { axes.visible = v; });
    c.ui.toggle('Cực quang', true, (v) => { aur.visible = v; });
    c.base('Từ trường gần giống một nam châm lưỡng cực, sinh ra do kim loại dẫn điện chuyển động trong lõi ngoài. Đường sức đi ra ở bán cầu Nam, đi vào ở bán cầu Bắc và dày đặc ở hai cực, nên cường độ ở vùng cực lớn hơn xích đạo và giảm theo độ cao. Trục từ không trùng hoàn toàn trục quay.');
    c.spot([0, 0, 0.95], 'Nguồn gốc', 'Chuyển động của vật chất kim loại dẫn điện trong lõi ngoài tạo ra từ trường Trái Đất.');
    c.spot([0.35, 1.95, 0], 'Cực từ và cực địa lý', 'Trục từ lệch một góc so với trục quay, nên cực từ không trùng cực địa lý. La bàn chỉ theo cực từ.', { parent: field });
    c.spot([3.4, 0, 0.4], 'Từ quyển', 'Từ quyển làm lệch các hạt mang điện năng lượng cao từ Mặt Trời, bảo vệ khí quyển và sự sống. Hạt bị giữ lại tạo vành đai bức xạ; biến động mạnh do hoạt động Mặt Trời gây bão từ.', { parent: field });
    c.spot([0.5, -1.0, 0.55], 'Cực quang', 'Hạt mang điện tương tác với khí quyển vùng cực tạo cực quang.', { parent: field });
    return (dt) => { earth.rotation.y += dt * 0.5; };
  },
});

/* Trọng lực thay đổi theo vĩ độ */
def('gravity', {
  view: { pos: [0.8, 0.9, 6.2], target: [0.3, 0, 0], min: 3, max: 12, shadow: 3 },
  setup(c) {
    c.key.castShadow = false;
    const earthG = c.group(), earth = c.globe(1, { parent: earthG }); earth.castShadow = false;
    c.pick(earth, 'Trái Đất', 'Trường hấp dẫn do khối lượng Trái Đất tạo ra: g = G·M / R² ≈ 9,81 m/s².');
    let lat = 0, flat = 0.85;
    const pt = c.sphere(0.05, '#ff4b4b', [0, 0, 0], { shadow: false });
    const gArrow = c.group(), cfArrow = c.group();
    const gMat = c.mat('#ff9600'), cfMat = c.mat('#6c7bd9');
    const mk = (g, m) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 12), m), h = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 16), m); g.add(s, h); g.userData = { s, h }; };
    mk(gArrow, gMat); mk(cfArrow, cfMat);
    const setArrow = (g, from, dir, L) => { const { s, h } = g.userData; g.position.copy(from); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); s.scale.y = Math.max(0.001, L - 0.18); s.position.y = (L - 0.18) / 2; h.position.y = L - 0.09; g.visible = L > 0.02; };
    c.pick(gArrow, 'Trọng lực g', 'Hướng về tâm Trái Đất. Mũi tên dài hơn nghĩa là g lớn hơn; chênh lệch được phóng đại để dễ thấy.');
    c.pick(cfArrow, 'Lực ly tâm', 'Do Trái Đất tự quay, lớn nhất ở xích đạo và bằng 0 ở cực; hướng ra xa trục quay nên làm g giảm.');
    c.cyl(0.012, 0.012, 2.6, '#9fb2bc', [0, 0, 0], { shadow: false });
    const rLine = c.cyl(0.01, 0.01, 1, '#9fb2bc', [0, 0, 0], { shadow: false });
    const lab = c.label([0, 0, 0], '', { strong: true });
    c.label([0, -1.42, 0], 'Trục quay', { muted: true });
    const rg = c.ui.range('Vĩ độ', 0, 90, 0, (v) => { lat = v; }, { unit: '°' });
    c.ui.seg(['Xích đạo', 'Cực'], 0, (i) => rg.set(i ? 90 : 0));
    c.ui.toggle('Phóng đại độ dẹt', true, (on) => { flat = on ? 0.85 : 0.997; });
    c.base('Công thức g = G·M / R² ≈ 9,81 m/s²: càng xa tâm thì g càng nhỏ. Ở xích đạo g ≈ 9,78 m/s² vì xa tâm hơn (Trái Đất phình) và lực ly tâm lớn; ở cực g ≈ 9,83 m/s² vì gần tâm hơn và lực ly tâm ≈ 0. Độ dẹt và độ dài mũi tên được phóng đại để dễ thấy.');
    c.spot([1.05, 0.15, 0], 'Xích đạo', 'g ≈ 9,78 m/s² (nhỏ hơn): xa tâm hơn do Trái Đất phình, cộng thêm lực ly tâm lớn.', { fn: () => rg.set(0) });
    c.spot([0.15, 0.95, 0], 'Cực', 'g ≈ 9,83 m/s² (lớn hơn): gần tâm hơn do Trái Đất dẹt, lực ly tâm ≈ 0. “Cực nặng, xích đạo nhẹ”.', { fn: () => rg.set(90) });
    c.spot([0.25, -0.1, 0.9], 'Công thức', 'g = G·M / R². R là khoảng cách tới tâm: R tăng thì g giảm, nên lên cao g cũng giảm.');
    const up = new THREE.Vector3();
    return (dt, dtR) => {
      earthG.scale.y = c.damp(earthG.scale.y, flat, 5, dtR);
      const a = lat * DEG, sy = earthG.scale.y;
      const p = new THREE.Vector3(Math.cos(a), Math.sin(a) * sy, 0);
      up.set(Math.cos(a) * sy, Math.sin(a), 0).normalize();
      pt.position.copy(p);
      const s2 = Math.sin(a) ** 2, gL = 0.55 + 0.5 * s2;
      setArrow(gArrow, p.clone().add(up.clone().multiplyScalar(gL + 0.05)), up.clone().negate(), gL);
      const cfL = 0.45 * Math.cos(a);
      setArrow(cfArrow, p.clone().add(new THREE.Vector3(0.02, 0, 0)), new THREE.Vector3(1, 0, 0), cfL);
      rLine.position.copy(p.clone().multiplyScalar(0.5)); rLine.scale.y = p.length(); rLine.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize());
      lab.obj.position.copy(p.clone().add(up.clone().multiplyScalar(gL + 0.3)));
      lab.set(lat < 1 ? 'g ≈ 9,78 m/s²' : lat > 89 ? 'g ≈ 9,83 m/s²' : 'g tăng dần về cực');
    };
  },
});

/* Vệ tinh GPS định vị */
def('gps', {
  view: { pos: [2.5, 3.2, 9.5], target: [0, 0.2, 0], min: 4, max: 20, shadow: 4 }, anim: true,
  setup(c) {
    c.key.castShadow = false; c.hemi.intensity = 1.2;
    const RE = 1.2, RS = 3.2, recLat = 16, recLon = 106;
    const earth = c.globe(RE); earth.castShadow = false;
    c.pick(earth, 'Mô hình Trái Đất', 'GNSS dùng Ellipsoid, một mô hình toán học xấp xỉ Trái Đất, làm mặt tham chiếu cho độ cao h. Geoid là mặt đẳng thế trọng trường gần mực nước biển trung bình, cơ sở của độ cao thực tế H.');
    const recPos = c.sph(recLat, recLon, RE), recN = recPos.clone().normalize();
    const rec = c.group(recPos); rec.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), recN);
    c.cyl(0.035, 0.05, 0.12, '#3c3c3c', [0, 0.06, 0], { parent: rec, shadow: false });
    c.sphere(0.04, '#ff4b4b', [0, 0.15, 0], { parent: rec, shadow: false, emissive: true, glow: 0.6 });
    const stPos = c.sph(40, 70, RE), st = c.group(stPos); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), stPos.clone().normalize());
    c.cyl(0.02, 0.02, 0.12, '#9fb2bc', [0, 0.06, 0], { parent: st, shadow: false });
    const dish = c.sphere(0.09, '#e8eef2', [0, 0.14, 0], { parent: st, shadow: false, seg: 16 }); dish.scale.y = 0.35;
    const orbits = [0, 60, 120, 180, 240, 300].map((raan, i) => {
      const g = c.group(); g.rotation.y = raan * DEG; const tg = c.group(null, g); tg.rotation.x = 55 * DEG;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(RS, 0.006, 6, 160), new THREE.MeshBasicMaterial({ color: 0x9fb2bc, transparent: true, opacity: 0.35 })); ring.rotation.x = Math.PI / 2; tg.add(ring);
      return { tg, ph: i * 0.7 };
    });
    const sats = [];
    orbits.forEach((o, i) => [0, Math.PI].forEach((off) => {
      const s = c.group(null, o.tg);
      c.box(0.1, 0.1, 0.1, '#d9dee3', [0, 0, 0], { parent: s, shadow: false });
      c.box(0.36, 0.01, 0.1, '#2f5fb0', [0, 0, 0], { parent: s, shadow: false, rough: 0.4, metal: 0.3 });
      sats.push({ g: s, a: o.ph + off });
    }));
    c.pick(sats[0].g, 'Vệ tinh', 'Phân đoạn không gian: vệ tinh phát tín hiệu kèm thời điểm phát.');
    const LINES = [...Array(4)].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 6), new THREE.MeshBasicMaterial({ color: 0xff9600 })); c.scene.add(m); return m; });
    const SPH = [...Array(4)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.MeshBasicMaterial({ color: 0xff9600, transparent: true, opacity: 0.06, depthWrite: false, side: THREE.DoubleSide })); c.scene.add(m); return m; });
    const pulses = [...Array(4)].map(() => c.sphere(0.03, '#ff9600', [0, 0, 0], { shadow: false, emissive: true }));
    let n = 4, showSph = false, ph = 0;
    const TXT = ['Biết khoảng cách tới 1 vệ tinh: máy thu nằm đâu đó trên một mặt cầu quanh vệ tinh đó.', 'Với 2 vệ tinh, hai mặt cầu cắt nhau thành một đường tròn.', 'Với 3 vệ tinh, chỉ còn hai điểm, một điểm thường nằm xa Trái Đất.', 'Theo nguyên lý chung, máy thu dùng ít nhất 4 vệ tinh: 3 để xác định vị trí, thêm 1 để hiệu chỉnh sai số đồng hồ máy thu.'];
    const upd = () => c.base(`GPS/GNSS đo thời gian truyền tín hiệu từ nhiều vệ tinh, đổi ra khoảng cách rồi tính vị trí (vĩ độ, kinh độ, độ cao). <b>${n} vệ tinh:</b> ${TXT[n - 1]} Kích thước quỹ đạo được thu nhỏ để dễ nhìn.`);
    c.ui.play('Vệ tinh chuyển động');
    c.ui.range('Số vệ tinh dùng để tính', 1, 4, 4, (v) => { n = v; upd(); });
    c.ui.toggle('Mặt cầu khoảng cách', false, (v) => { showSph = v; });
    upd();
    c.spot([0, 0.35, 0], 'Máy thu (người sử dụng)', 'Máy thu tiếp nhận và xử lý tín hiệu để tính vị trí; vị trí được biểu diễn trong hệ tọa độ và phân tích bằng GIS.', { parent: rec });
    c.spot([0, 0.35, 0], 'Phân đoạn điều khiển', 'Trạm mặt đất theo dõi, tính toán và cập nhật quỹ đạo, đồng hồ của vệ tinh.', { parent: st });
    c.spot([0, 0.25, 0], 'Phân đoạn không gian', 'Các vệ tinh bay trên nhiều mặt phẳng quỹ đạo và liên tục phát tín hiệu.', { parent: sats[0].g });
    c.spot(c.sph(-35, 150, RE * 1.02), 'Ellipsoid và Geoid', 'Ellipsoid là mặt tham chiếu GNSS (độ cao h); Geoid gần mực nước biển trung bình (độ cao H). Ellipsoid khác Geoid nên cần độ cao Geoid N để chuyển đổi.', { behind: [0, 0, 0] });
    const wp = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
    return (dt, dtR) => {
      ph += dt;
      sats.forEach((s) => { const a = s.a + ph * 0.25; s.g.position.set(RS * Math.cos(a), 0, -RS * Math.sin(a)); s.g.rotation.y = a; });
      const vis = sats.map((s) => { s.g.getWorldPosition(wp); const d = wp.clone().sub(recPos); return { s, p: wp.clone(), d, el: d.clone().normalize().dot(recN) }; }).filter((x) => x.el > 0.05).sort((x, y) => y.el - x.el).slice(0, n);
      LINES.forEach((m, i) => {
        const v = vis[i]; m.visible = !!v; SPH[i].visible = !!v && showSph; pulses[i].visible = !!v;
        if (!v) return;
        const L = v.d.length(); m.scale.y = L; m.position.copy(recPos).add(v.d.clone().multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(Y, v.d.clone().normalize());
        SPH[i].position.copy(v.p); SPH[i].scale.setScalar(L);
        const u = ((ph * 0.6 + i * 0.25) % 1); pulses[i].position.copy(v.p).add(v.d.clone().multiplyScalar(-u));
      });
    };
  },
});
