'use strict';
/* Danh mục mô hình 3D (nạp trước app.js). Phần vẽ nằm trong models3d/*.js (ES module, three.js) */
(() => {
  const LIST = [
    // Chương I
    { id: 'nebula', title: 'Từ tinh vân đến Hệ Mặt Trời', lessons: ['c1l1'] },
    { id: 'interior', title: 'Cấu tạo bên trong Trái Đất', lessons: ['c1l2', 'c2l7'] },
    { id: 'orbit', title: 'Trái Đất quay quanh Mặt Trời & các mùa', lessons: ['c1l3', 'c1l6'] },
    { id: 'moon', title: 'Pha Mặt Trăng & Trái Đất dẹt', lessons: ['c1l4'] },
    { id: 'magnet', title: 'Từ trường Trái Đất', lessons: ['c1l5'] },
    { id: 'gravity', title: 'Trọng lực thay đổi theo vĩ độ', lessons: ['c1l5'] },
    { id: 'gps', title: 'Vệ tinh GPS định vị', lessons: ['c1l6'] },
    // Chương II
    { id: 'crystal', title: 'Mạng tinh thể khoáng vật', lessons: ['c2l1'] },
    { id: 'igneous', title: 'Đá xâm nhập & đá phun trào', lessons: ['c2l2'] },
    { id: 'rockcycle', title: 'Vòng tuần hoàn đá', lessons: ['c2l2', 'c2l3', 'c2l4'] },
    { id: 'sediment', title: 'Đá trầm tích hình thành', lessons: ['c2l3'] },
    { id: 'metamorph', title: 'Biến chất & cấu tạo phân phiến', lessons: ['c2l4'] },
    { id: 'coal', title: 'Quá trình than hóa', lessons: ['c2l5'] },
    { id: 'plates', title: 'Ba kiểu ranh giới mảng', lessons: ['c2l7', 'c2l8'] },
    { id: 'faults', title: 'Ba loại đứt gãy', lessons: ['c2l7'] },
    { id: 'volcano', title: 'Hai kiểu phun trào núi lửa', lessons: ['c2l8'] },
    { id: 'seismic', title: 'Sóng địa chấn', lessons: ['c2l8', 'c2l10'] },
    { id: 'weathering', title: 'Phong hóa & hình thành đất', lessons: ['c2l9'] },
    // Chương III
    { id: 'watercycle', title: 'Vòng tuần hoàn nước, nước mặt & nước ngầm', lessons: ['c3l3', 'c3l1'] },
    { id: 'tides', title: 'Thủy triều: vì sao 2 lần nước lên mỗi ngày', lessons: ['c3l1'] },
    { id: 'salinity', title: 'Độ muối & thành phần ion của nước biển', lessons: ['c3l2'] },
    { id: 'hydropower', title: 'Thủy điện tích năng', lessons: ['c3l5'] },
    // Chương IV
    { id: 'atmos', title: 'Các tầng khí quyển', lessons: ['c4l1'] },
    { id: 'aircomp', title: 'Thành phần không khí khô', lessons: ['c4l2'] },
    { id: 'circulation', title: 'Hoàn lưu khí quyển & lực Coriolis', lessons: ['c4l3', 'c1l6'] },
    { id: 'seabreeze', title: 'Gió biển – gió đất', lessons: ['c4l3'] },
    { id: 'typhoon', title: 'Cấu trúc cơn bão', lessons: ['c4l3'] },
    { id: 'airmass', title: 'Khối khí lạnh và khối khí nóng', lessons: ['c4l4'] },
    { id: 'inversion', title: 'Nhiệt độ sát đất ngày & đêm, nghịch nhiệt', lessons: ['c4l5'] },
    { id: 'windturbine', title: 'Điện gió & tải trọng gió', lessons: ['c4l7'] },
    // Chương V
    { id: 'biomes', title: 'Các sinh đới trên Trái Đất', lessons: ['c5l1'] },
    { id: 'carbon', title: 'Chu trình carbon', lessons: ['c5l4', 'c5l2'] },
    { id: 'decompose', title: 'Phân hủy hiếu khí & kỵ khí', lessons: ['c5l3'] },
    { id: 'foodweb', title: 'Chuỗi thức ăn & tháp năng lượng', lessons: ['c5l5', 'c5l2'] },
    // Chương VI
    { id: 'landuse', title: 'Con người biến đổi địa hình', lessons: ['c6l1', 'c6l2'] },
    { id: 'acidrain', title: 'Mưa axit', lessons: ['c6l3'] },
    { id: 'ozone', title: 'Tầng ozone & lỗ thủng ozone', lessons: ['c6l4'] },
    { id: 'greenhouse', title: 'Hiệu ứng nhà kính', lessons: ['c6l4', 'c4l8', 'c4l6'] },
    { id: 'pollution', title: 'Phú dưỡng & khuếch đại sinh học', lessons: ['c6l5'] },
  ];
  const byId = (id) => LIST.find((m) => m.id === id);
  /* Chỉ dựng mô hình khi sắp cuộn tới (Sổ tay chương II có 16 mô hình), và dựng lần lượt từng cái
     để trang không đứng hình. */
  const queue = new Set(), ready = [];
  let pumping = false;
  const pump = () => {
    if (pumping || !api.engine) return; pumping = true;
    const step = () => {
      const h = ready.shift();
      if (!h) { pumping = false; return; }
      if (h.isConnected) api.engine.mount(h);
      setTimeout(step, 0); // nhường trình duyệt vẽ và nhận thao tác giữa hai mô hình
    };
    step();
  };
  const near = typeof IntersectionObserver === 'function' ? new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target); queue.delete(e.target); ready.push(e.target); pump();
  }), { rootMargin: '600px 0px' }) : null;
  const api = {
    list: LIST, byId, engine: null,
    mount(host) {
      if (!host || host._m3q) return; host._m3q = true;
      host.innerHTML = '<div class="m3-stage m3-loading"><span>Đang tải mô hình</span></div>';
      if (near) { queue.add(host); near.observe(host); } else { ready.push(host); pump(); }
    },
    mountAll(root = document) { root.querySelectorAll('.model3d[data-model]').forEach((h) => api.mount(h)); },
    ready(engine) { api.engine = engine; pump(); },
  };
  window.MODELS3D = api;
})();
