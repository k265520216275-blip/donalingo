'use strict';
/* ===== donalingo – ứng dụng học lý thuyết theo bài nhỏ, nhiều môn ===== */

/* ---------- Tiện ích ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const pad = (n) => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (key, n) => { const [y, m, d] = key.split('-').map(Number); return dayKey(new Date(y, m - 1, d + n)); };
const fmtScore = (s) => String(s).replace('.', ',');
const fmtTime = (s) => `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}`;
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

/* ---------- Dữ liệu khóa học ---------- */
/* Các môn học. Chương thuộc môn nào là do trường subject của chương (mặc định 'tdmt') */
const SUBJECTS = [
  { id: 'tdmt', name: 'Khoa học Trái Đất & Môi trường', icon: 'earth', models: true, hint: 'ozon, Kepler, BOD' },
  { id: 'ktct', name: 'Kinh tế chính trị Mác – Lênin', icon: 'coins', models: false, hint: 'giá trị thặng dư, độc quyền' },
  { id: 'gt1', name: 'Giải tích 1', icon: 'spline', models: false, hint: "L'Hospital, Taylor, cực trị" },
  { id: 'pldc', name: 'Pháp luật đại cương', icon: 'scale', models: false, hint: 'năng lực hành vi, vi phạm pháp luật' },
  { id: 'dstt', name: 'Đại số tuyến tính', icon: 'grid', models: false, hint: 'định thức, hạng, chéo hoá', tex: true },
];
const ALL_UNITS = COURSE.units;
for (const u of ALL_UNITS) u.subject ||= 'tdmt';
/* chèn thẻ mô hình 3D vào sau thẻ đầu tiên của các bài liên quan */
for (const m of window.MODELS3D?.list || []) for (const lid of m.lessons) {
  const l = ALL_UNITS.flatMap((u) => u.lessons).find((x) => x.id === lid);
  if (l && !l.cards.some((c) => c.model === m.id)) l.cards.splice(1, 0, { t: 'model', h: m.title, model: m.id });
}
const ALL_LESSONS = [];
const QUESTIONS = new Map();
for (const u of ALL_UNITS) {
  u.lessons.forEach((l, li) => {
    l.unit = u; l.index = li;
    ALL_LESSONS.push(l);
    l.quiz.forEach((q, i) => {
      const id = `${l.id}-q${i}`;
      QUESTIONS.set(id, { ...q, id, unit: u.id, lessonId: l.id, src: l.title });
    });
  });
  (window.BANK?.[u.id] || []).forEach((q, i) => {
    const id = `bank-${u.id}-${i}`;
    QUESTIONS.set(id, { t: 'mc', ...q, id, unit: u.id, src: 'Ngân hàng đề ' + u.title });
  });
}
const unitById = (id) => ALL_UNITS.find((u) => u.id === id);
const lessonById = (id) => ALL_LESSONS.find((l) => l.id === id);
/* môn đang học: UNITS, LESSONS chỉ gồm chương và bài của môn đó */
let SUBJ = SUBJECTS[0], UNITS = [], LESSONS = [];
function useSubject(id) {
  SUBJ = SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
  UNITS = ALL_UNITS.filter((u) => u.subject === SUBJ.id);
  LESSONS = ALL_LESSONS.filter((l) => l.unit.subject === SUBJ.id);
  document.body.classList.remove(...SUBJECTS.map((s) => 'subj-' + s.id));
  document.body.classList.add('subj-' + SUBJ.id);
}
useSubject('tdmt');
const inSubject = (qid) => unitById(QUESTIONS.get(qid)?.unit)?.subject === SUBJ.id;
const examInSubject = (e) => (e.units || []).every((u) => (unitById(u)?.subject || 'tdmt') === SUBJ.id);
const subjectExams = () => S.exams.filter(examInSubject);
const doneCount = () => LESSONS.filter((l) => S.lessons[l.id]?.done).length;
const isChoice = (q) => q.t === 'mc' || q.t === 'tf' || q.t === 'fill';
const questionsOf = (unitIds, filter = () => true) => [...QUESTIONS.values()].filter((q) => unitIds.includes(q.unit) && filter(q));

/* ---------- Trạng thái & lưu trữ ---------- */
const DEFAULT_STATE = () => ({
  version: 1, xp: 0, streak: { count: 0, last: null }, days: {},
  lessons: {}, qstats: {}, exams: [], settings: { sound: true, goal: 50, subject: 'tdmt' },
});
let S = DEFAULT_STATE();
let ME = null; // tài khoản đang đăng nhập
let pendingCount = 0;
let serverOnline = false;
const localKey = () => `tdx-progress-${ME?.id || 'khach'}`;
const toLogin = () => location.replace('/login.html');
let saveTimer = null;

async function loadMe() {
  const r = await fetch('/api/me', { cache: 'no-store' });
  if (r.status === 401) { toLogin(); return false; }
  const j = await r.json(); ME = j.user; ME.single = !!j.single; ME.named = j.named !== false; pendingCount = j.pending || 0;
  // bản cá nhân: không có tài khoản nên ẩn khung Tài khoản trong Cài đặt
  if (ME.single) { const ab = document.querySelector('.account-box'); if (ab) ab.hidden = true; const nb = document.getElementById('nameBox'); if (nb) nb.hidden = false; }
  return true;
}
async function loadState() {
  let data = null;
  try {
    if (!(await loadMe())) return false;
    const r = await fetch('/api/progress', { cache: 'no-store' });
    if (r.status === 401) { toLogin(); return false; }
    if (r.ok) { serverOnline = true; data = await r.json(); }
  } catch { /* máy chủ tắt */ }
  if (!data) { try { data = JSON.parse(localStorage.getItem(localKey())); } catch { } }
  S = Object.assign(DEFAULT_STATE(), data || {});
  S.settings = Object.assign(DEFAULT_STATE().settings, S.settings || {});
  useSubject(S.settings.subject);
  return true;
}

function save() {
  try { localStorage.setItem(localKey(), JSON.stringify(S)); } catch { }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      const r = await fetch('/api/progress', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(S) });
      if (r.status === 401) { toast('Phiên đăng nhập đã hết hạn. Tiến độ vẫn được giữ trong trình duyệt'); setTimeout(toLogin, 1500); }
      serverOnline = r.ok;
    } catch { serverOnline = false; }
  }, 350);
}

/* ---------- XP, chuỗi ngày, lặp lại ngắt quãng ---------- */
function addXp(n) {
  if (!n) return;
  const d = dayKey();
  S.xp += n;
  S.days[d] = (S.days[d] || 0) + n;
  if (S.streak.last !== d) {
    S.streak.count = S.streak.last === addDays(d, -1) ? S.streak.count + 1 : 1;
    S.streak.last = d;
  }
}
const streakNow = () => (S.streak.last === dayKey() || S.streak.last === addDays(dayKey(), -1) ? S.streak.count : 0);

const INTERVALS = [0, 1, 3, 7, 14, 30];
function record(id, ok) {
  const st = (S.qstats[id] ||= { r: 0, w: 0, box: 0, due: null });
  const today = dayKey();
  if (ok) { st.r++; st.box = Math.min(st.box + 1, 5); st.due = addDays(today, INTERVALS[st.box]); }
  else { st.w++; st.box = 0; st.due = today; }
  st.last = today;
}
const weakDue = () => Object.entries(S.qstats)
  .filter(([id, st]) => QUESTIONS.has(id) && inSubject(id) && st.w > 0 && st.box < 4 && st.due <= dayKey())
  .sort((a, b) => a[1].box - b[1].box || b[1].w - a[1].w)
  .map(([id]) => id);

/* ---------- Âm thanh ---------- */
let actx;
function sound(ok) {
  if (!S.settings.sound) return;
  try {
    actx ||= new AudioContext();
    const notes = ok ? [523.25, 659.25, 783.99] : [311.13, 233.08];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f;
      const t = actx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.3);
    });
  } catch { }
}

/* ---------- Thông báo, xác nhận, hiệu ứng ---------- */
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
}
function confirmBox(title, text, okLabel = 'Đồng ý') {
  const d = $('#confirmDialog');
  $('#confirmTitle').textContent = title; $('#confirmText').textContent = text; $('#confirmOk').textContent = okLabel;
  d.returnValue = '';
  d.showModal();
  return new Promise((res) => d.addEventListener('close', () => { const v = d.returnValue; d.returnValue = ''; res(v === 'ok'); }, { once: true }));
}
function confetti() {
  if (reducedMotion()) return;
  const box = el('<div class="confetti" aria-hidden="true"></div>');
  const colors = ['#168a5b', '#2f62d0', '#e0a521', '#e07b2e', '#7c5ce0', '#d64550', '#d8ee2e'];
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = pick(colors);
    p.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px');
    p.style.animationDuration = 1.6 + Math.random() * 1.6 + 's';
    p.style.animationDelay = Math.random() * 0.4 + 's';
    box.append(p);
  }
  document.body.append(box);
  setTimeout(() => box.remove(), 3800);
}
function transition(fn) {
  if (!document.startViewTransition || reducedMotion() || document.hidden) { fn(); return; }
  const t = document.startViewTransition(fn);
  t.ready.catch(() => { }); t.finished.catch(() => { }); t.updateCallbackDone.catch(() => { });
}

/* ---------- Biểu tượng nét: đường nét lấy từ Lucide (https://lucide.dev), giấy phép ISC, © Lucide Contributors; xem THIRD-PARTY-NOTICES.md ---------- */
const ICONS = {
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  repeat: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  exam: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  sliders: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  crown: '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  flag: '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  cube: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
};
Object.assign(ICONS, {
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  earth: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
  spline: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  grid: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
});
const ic = (n, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
$$('[data-ic]').forEach((e) => { e.innerHTML = ic(e.dataset.ic); });

/* ---------- Khung giao diện ---------- */
function refreshChrome() {
  $('#statStreak').textContent = streakNow();
  $('#statXp').textContent = S.xp;
  $('#statDone').textContent = doneCount();
  const mn = $('[data-nav="models"]')?.closest('li'); if (mn) mn.hidden = !SUBJ.models;
  renderSubjectBar();
  const due = weakDue().length;
  const badge = $('#reviewBadge');
  badge.hidden = !due; badge.textContent = due;
  const ad = $('#adminNav'); if (ad) { ad.hidden = ME?.role !== 'admin'; const b = $('#adminBadge'); b.hidden = !pendingCount; b.textContent = pendingCount; }
  renderSide();
}

function renderSide() {
  const today = dayKey();
  const todayXp = S.days[today] || 0;
  const goal = S.settings.goal;
  const days = [...Array(7)].map((_, i) => addDays(today, i - 6));
  const max = Math.max(goal, ...days.map((d) => S.days[d] || 0));
  const wd = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const due = weakDue().length;
  const exams = subjectExams(), lastExam = exams[exams.length - 1];
  const total = LESSONS.length, done = doneCount();
  $('#sidepanel').innerHTML = `${ME?.single && ME.named ? `<p class="hello">Chào <b>${esc(ME.name)}</b></p>` : ''}
    <div class="panel-stats">
      <span class="stat stat-streak" title="Chuỗi ngày học">${ic('flame')} <b>${streakNow()}</b></span>
      <span class="stat stat-xp" title="Tổng XP">${ic('zap')} <b>${S.xp}</b></span>
      <span class="stat stat-done" title="Bài đã học">${ic('crown')} <b>${done}/${total}</b></span>
    </div>
    <section class="panel-card">
      <h2>Mục tiêu hôm nay</h2>
      <div class="tile-row"><progress class="bar gold" max="${goal}" value="${Math.min(todayXp, goal)}" aria-label="XP hôm nay"></progress><b>${todayXp}/${goal}</b></div>
      <p class="muted small">${todayXp >= goal ? 'Đã đạt mục tiêu hôm nay.' : `Còn ${goal - todayXp} XP nữa để đạt mục tiêu.`}</p>
      <div class="week" aria-label="XP 7 ngày qua">
        ${days.map((d) => { const v = S.days[d] || 0; const [y, m, dd] = d.split('-').map(Number); return `<div class="week-col" title="${v} XP"><div class="week-bar ${v ? '' : 'zero'}" style="height:${Math.max(3, (v / max) * 80)}px"></div><small>${wd[new Date(y, m - 1, dd).getDay()]}</small></div>`; }).join('')}
      </div>
    </section>
    <section class="panel-card">
      <h2>Ôn tập</h2>
      <p class="muted small">${due ? `Có <b>${due}</b> câu bạn từng làm sai cần ôn hôm nay.` : 'Không có câu sai nào cần ôn hôm nay.'}</p>
      <a class="btn btn-secondary btn-wide" href="#review">Đi ôn tập</a>
    </section>
    <section class="panel-card">
      <h2>Kiểm tra</h2>
      <p class="muted small">${lastExam ? `Lần gần nhất: <b>${fmtScore(lastExam.score)}/10</b> (${lastExam.correct}/${lastExam.n} câu đúng)` : 'Bạn chưa làm bài kiểm tra nào.'}</p>
      <a class="btn btn-secondary btn-wide" href="#exam">Làm bài kiểm tra</a>
    </section>`;
}

/* ---------- Công thức LaTeX (KaTeX) cho môn có tex: true ---------- */
const TEX_OPTS = { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false, ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'input'] };
let texBusy = false;
function typeset(root) {
  if (!SUBJ.tex || !window.renderMathInElement || texBusy || !root.textContent.includes('$')) return;
  texBusy = true;
  try { renderMathInElement(root, TEX_OPTS); } catch (e) { console.warn(e); }
  texBusy = false;
}
/* nội dung được vẽ lại liên tục (bài học, kiểm tra, sổ tay): tự dựng công thức sau mỗi lần thay đổi */
for (const id of ['view', 'stage']) {
  const root = document.getElementById(id);
  if (!root) continue;
  let queued = false;
  new MutationObserver(() => {
    if (texBusy || queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; typeset(root); });
  }).observe(root, { childList: true, subtree: true, characterData: true });
}

/* KaTeX tải sau app.js (defer): dựng lại công thức khi thư viện sẵn sàng */
window.addEventListener('DOMContentLoaded', () => { typeset(document.getElementById('view')); typeset(document.getElementById('stage')); });

/* ---------- Chọn môn ---------- */
function renderSubjectBar() {
  const n = $('#subjectName'); if (!n) return;
  $('#subjectIcon').innerHTML = ic(SUBJ.icon); n.textContent = SUBJ.name;
}

/* ---------- Trang CHỌN MÔN (mở đầu tiên, sau khi đăng nhập) ---------- */
function viewSubjects(root) {

  root.innerHTML = `
    <header class="pick-head">
      <div class="pick-brand">${$('.brand-logo')?.outerHTML || ''}<span>donalingo</span></div>
      ${ME?.single && ME.named ? `<p class="hello">Chào <b>${esc(ME.name)}</b></p>` : ''}
      <h1 tabindex="-1">Chọn môn học</h1>
      <p class="muted">Mỗi môn có lộ trình, ôn tập, kiểm tra và sổ tay riêng. XP và chuỗi ngày tính chung.</p>
      <p class="pick-note">Sản phẩm thử nghiệm thiết kế và nghiên cứu, lấy cảm hứng từ Duolingo, phục vụ tiến trình học tập cá nhân. Không liên kết với Duolingo.</p>
    </header>
    <div class="pick-list">${SUBJECTS.map((s) => {
      const units = ALL_UNITS.filter((u) => u.subject === s.id);
      const ls = units.flatMap((u) => u.lessons);
      const done = ls.filter((l) => S.lessons[l.id]?.done).length;
      const qn = [...QUESTIONS.values()].filter((q) => units.some((u) => u.id === q.unit)).length;
      return `<button type="button" class="pick-card ${s.id === S.settings.subject ? 'is-last' : ''}" data-subject="${s.id}">
        <span class="pick-ico" aria-hidden="true">${ic(s.icon)}</span>
        <span class="pick-body"><b class="pick-name">${esc(s.name)}</b>
          <span class="muted small">${units.length} chương · ${ls.length} bài · ${qn} câu hỏi${s.models ? ' · mô hình 3D' : ''}</span>
          <span class="tile-row"><progress class="bar" max="${ls.length}" value="${done}" aria-label="Tiến độ ${esc(s.name)}"></progress><small><b>${done}/${ls.length}</b></small></span>
        </span>
        ${s.id === S.settings.subject ? `<span class="pick-go">${done ? 'Học tiếp' : 'Bắt đầu'}</span>` : `<span class="pick-more">${ic('chevron')}</span>`}
      </button>`;
    }).join('')}</div>`;
  $$('[data-subject]', root).forEach((b) => b.addEventListener('click', () => {
    setSubject(b.dataset.subject);
    S.settings.subject = b.dataset.subject; save();
    location.hash = '#learn';
  }));
}
function setSubject(id, go) {
  if (id === SUBJ.id) return;
  useSubject(id);
  S.settings.subject = SUBJ.id; save();
  if (go) { if ((location.hash.slice(1) || 'learn').split('/')[0] === 'learn') route(); else location.hash = '#learn'; toast('Đã chuyển sang môn ' + SUBJ.name); }
}

/* ---------- Điều hướng ---------- */
function route() {
  const [page, arg] = (location.hash.slice(1) || 'mon').split('/');
  document.body.classList.toggle('picking', page === 'mon');
  if (page === 'mon') { transition(() => { $('#view').innerHTML = ''; viewSubjects($('#view')); }); refreshChrome(); return; }
  if (page === 'models' && !SUBJ.models) setSubject('tdmt');
  if (page === 'notes' && unitById(arg) && unitById(arg).subject !== SUBJ.id) setSubject(unitById(arg).subject);
  $$('[data-nav]').forEach((a) => a.toggleAttribute('aria-current', false));
  $$(`.nav-list [data-nav="${page}"]`).forEach((a) => a.setAttribute('aria-current', 'page'));
  const views = { learn: viewLearn, review: viewReview, exam: viewExam, notes: () => viewNotes(arg), models: (r) => viewModels(r, arg), admin: (r) => (ME?.role === 'admin' ? viewAdmin(r, arg) : viewLearn(r)) };
  transition(() => { $('#view').innerHTML = ''; (views[page] || viewLearn)($('#view')); });
  refreshChrome();
}

/* ---------- Trang HỌC (lộ trình) ---------- */
const OFFSETS = [0, 44, 70, 44, 0, -44, -70, -44];
function viewLearn(root) {
  const current = LESSONS.find((l) => !S.lessons[l.id]?.done);
  for (const u of UNITS) {
    const done = u.lessons.filter((l) => S.lessons[l.id]?.done).length;
    const sec = el(`<section class="unit" aria-labelledby="u-${u.id}">
      <div class="unit-banner c-${u.color}">
        <div><div class="eyebrow">${esc(u.title)} · ${done}/${u.lessons.length} bài</div><h2 id="u-${u.id}">${esc(u.name)}</h2></div>
        <a class="btn" href="#notes/${u.id}" title="Xem sổ tay ${esc(u.title)}">${ic('book')} Sổ tay</a>
      </div>
      <div class="path"></div></section>`);
    const path = $('.path', sec);
    const uc = `var(--${u.color})`, ud = `var(--${u.color}-d)`;
    u.lessons.forEach((l, i) => {
      const st = S.lessons[l.id];
      const isCur = current === l;
      const cls = st?.done ? 'is-done' : isCur ? 'is-current' : 'is-todo';
      const w = el(`<div class="node-wrap ${isCur ? 'is-current-wrap' : ''}" style="--x:${OFFSETS[i % OFFSETS.length]}px; --uc:${uc}; --ud:${ud}">
        ${isCur ? '<span class="node-start" aria-hidden="true">Bắt đầu</span>' : ''}
        <button class="node ${cls}" type="button" aria-label="Bài ${i + 1}: ${esc(l.title)}${st?.done ? ' – đã hoàn thành, độ chính xác ' + st.best + '%' : ''}">${st?.done ? ic('check', 'ico node-ico') : l.icon}</button>
        <div class="node-label">${esc(l.title)}${st?.done ? `<br><small class="muted">${st.best}%</small>` : ''}</div></div>`);
      $('.node', w).addEventListener('click', () => startLesson(l.id));
      path.append(w);
    });
    const tw = el(`<div class="node-wrap" style="--x:0px"><button class="node node-trophy" type="button" aria-label="Kiểm tra ${esc(u.title)}">${ic('trophy', 'ico node-ico')}</button><div class="node-label">Kiểm tra ${esc(u.title)}</div></div>`);
    $('.node', tw).addEventListener('click', () => startExam({ units: [u.id], n: 15, perQ: 60, label: 'Kiểm tra ' + u.title }));
    path.append(tw);
    root.append(sec);
  }
  if (current) requestAnimationFrame(() => $('.is-current')?.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' }));
}

/* ---------- Thẻ lý thuyết ---------- */
const KICKER = { html: 'Lý thuyết', text: 'Khái niệm', flow: 'Sơ đồ', table: 'Bảng so sánh', grid: 'Ghi nhớ nhanh', tip: 'Mẹo nhớ', formula: 'Công thức', stack: 'Mô hình', model: 'Mô hình 3D' };
function renderCard(c) {
  const h = () => c.h ? `<h2 class="card-h">${esc(c.h)}</h2>` : '';
  const kick = `<div class="kicker">${KICKER[c.t] || ''}</div>`;
  switch (c.t) {
    case 'text': return `${kick}${h()}<p class="lead">${c.body}</p>`;
    case 'flow': return `${kick}${h()}<ol class="flow">${c.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}`;
    case 'table': return `${kick}${h()}<div class="table-wrap"><table><thead><tr>${c.head.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${c.rows.map((r) => `<tr>${r.map((x) => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'grid': return `${kick}${h()}<div class="grid">${c.items.map(([i, t, d]) => `<div class="gitem"><div class="g-ico" aria-hidden="true">${i}</div><h3>${esc(t)}</h3>${d ? `<p>${esc(d)}</p>` : ''}</div>`).join('')}</div>`;
    case 'tip': return `${kick}<div class="tipbox"><div class="mascot" aria-hidden="true">🐢</div><div class="bubble">${c.body}</div></div>`;
    case 'formula': return `${kick}${h()}<div class="formula">${esc(c.eq)}</div>${c.note ? `<p>${esc(c.note)}</p>` : ''}`;
    case 'model': return `${kick}${h()}<div class="model3d" data-model="${esc(c.model)}"></div>`;
    case 'html': return `${kick}${h()}<div class="rich">${c.html}</div>`;
    case 'stack': return `${kick}${h()}<div class="stack">${c.items.map(([n, a, d, col]) => `<div class="layer" style="--lc:${col}"><b>${esc(n)}</b><span class="alt">${esc(a)}</span><p>${esc(d)}</p></div>`).join('')}<div class="ground">Mặt đất</div></div>`;
  }
  return '';
}

/* ---------- Câu hỏi tương tác ---------- */
const TYPE_LABEL = { mc: 'Chọn đáp án đúng', tf: 'Đúng hay sai?', fill: 'Điền vào chỗ trống', order: 'Sắp xếp theo thứ tự', match: 'Ghép cặp' };
function choiceModel(q) {
  if (q.t === 'tf') return { options: ['Đúng', 'Sai'], correct: q.a ? 0 : 1, two: true };
  const order = shuffle(q.o.map((_, i) => i));
  return { options: order.map((i) => q.o[i]), correct: order.indexOf(q.a), two: false };
}
function correctText(q) {
  if (q.t === 'tf') return q.a ? 'Đúng' : 'Sai';
  if (q.t === 'mc' || q.t === 'fill') return q.o[q.a];
  if (q.t === 'order') return q.items.map((s, i) => `${i + 1}. ${s}`).join(' → ');
  if (q.t === 'match') return q.pairs.map(([a, b]) => `${a} ↔ ${b}`).join('; ');
  return '';
}

function buildQuestion(q, onReady) {
  const wrap = el(`<div class="pop"><div class="q-type">${TYPE_LABEL[q.t]}</div></div>`);
  const api = { ready: false, check: () => false };

  if (isChoice(q)) {
    const m = choiceModel(q);
    let sel = null;
    if (q.t === 'fill') {
      const [a, b] = q.q.split('___');
      wrap.append(el(`<h1 class="q-text" tabindex="-1">Hoàn thành câu:</h1>`));
      wrap.append(el(`<p class="fill-sentence">${esc(a)}<span class="blank">&nbsp;</span>${esc(b ?? '')}</p>`));
    } else {
      wrap.append(el(`<h1 class="q-text" tabindex="-1">${esc(q.q)}</h1>`));
    }
    const box = el(`<div class="choices ${m.two ? 'two' : ''}" role="group" aria-label="Các phương án"></div>`);
    const btns = m.options.map((t, i) => {
      const b = el(`<button type="button" class="choice" aria-pressed="false"><span class="k" aria-hidden="true">${i + 1}</span><span>${esc(t)}</span></button>`);
      b.addEventListener('click', () => {
        sel = i;
        btns.forEach((x, j) => x.setAttribute('aria-pressed', String(j === i)));
        const blank = $('.blank', wrap); if (blank) blank.textContent = t;
        api.ready = true; onReady();
      });
      box.append(b); return b;
    });
    wrap.append(box);
    api.check = () => {
      const ok = sel === m.correct;
      btns.forEach((b, j) => { b.disabled = true; if (j === m.correct) b.classList.add('right'); else if (j === sel) b.classList.add('wrong', 'shake'); });
      return ok;
    };
  } else if (q.t === 'order') {
    wrap.append(el(`<h1 class="q-text" tabindex="-1">${esc(q.q)}</h1>`));
    const zone = el('<div class="answer-zone" aria-label="Thứ tự bạn đã chọn"></div>');
    const bank = el('<div class="bank" aria-label="Các thẻ"></div>');
    let order = shuffle(q.items.map((_, i) => i));
    if (order.every((v, i) => v === i) && order.length > 1) order.reverse();
    const ans = [];
    const tokens = order.map((idx) => {
      const t = el(`<button type="button" class="token"><span>${esc(q.items[idx])}</span></button>`);
      t.addEventListener('click', () => {
        if (t.classList.contains('used')) return;
        t.classList.add('used'); ans.push(idx); draw();
      });
      bank.append(t); return { idx, t };
    });
    function draw() {
      zone.innerHTML = '';
      ans.forEach((idx, k) => {
        const z = el(`<button type="button" class="token" aria-label="Bỏ chọn: ${esc(q.items[idx])}"><span class="n">${k + 1}</span><span>${esc(q.items[idx])}</span></button>`);
        z.addEventListener('click', () => { ans.splice(k, 1); tokens.find((x) => x.idx === idx).t.classList.remove('used'); draw(); });
        zone.append(z);
      });
      api.ready = ans.length === q.items.length; onReady();
    }
    wrap.append(zone, bank);
    api.check = () => {
      const ok = ans.every((v, i) => v === i);
      $$('.token', zone).forEach((z, i) => { z.disabled = true; z.classList.add(ans[i] === i ? 'right' : 'wrong'); });
      $$('.token', bank).forEach((b) => (b.disabled = true));
      return ok;
    };
  } else if (q.t === 'match') {
    wrap.append(el(`<h1 class="q-text" tabindex="-1">${esc(q.q)}</h1>`));
    const L = shuffle(q.pairs.map((p, i) => ({ i, text: p[0], ans: p[1] })));
    const R = shuffle(q.pairs.map((p, i) => ({ i, text: p[1] })));
    const grid = el('<div class="match"><div class="match-col"></div><div class="match-col"></div></div>');
    const [cl, cr] = $$('.match-col', grid);
    let selL = null, selR = null, mistakes = 0, matched = 0;
    const mk = (item, col, side) => {
      const b = el(`<button type="button" class="mbtn" aria-pressed="false">${esc(item.text)}</button>`);
      item.b = b;
      b.addEventListener('click', () => {
        if (b.classList.contains('done')) return;
        const list = side === 'L' ? L : R;
        list.forEach((x) => x.b.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        if (side === 'L') selL = item; else selR = item;
        if (selL && selR) {
          const a = selL, c = selR; selL = selR = null;
          if (a.ans === c.text) {
            [a.b, c.b].forEach((x) => { x.classList.add('done'); x.disabled = true; x.setAttribute('aria-pressed', 'false'); });
            matched++; sound(true);
            if (matched === L.length) { api.ready = true; onReady(); }
          } else {
            mistakes++; sound(false);
            [a.b, c.b].forEach((x) => { x.classList.add('bad'); x.setAttribute('aria-pressed', 'false'); setTimeout(() => x.classList.remove('bad'), 450); });
          }
        }
      });
      col.append(b);
    };
    L.forEach((x) => mk(x, cl, 'L')); R.forEach((x) => mk(x, cr, 'R'));
    wrap.append(grid);
    api.silent = true;
    api.check = () => mistakes === 0;
    api.mistakes = () => mistakes;
  }
  api.el = wrap;
  return api;
}

/* ---------- Sân khấu (màn hình học toàn trang) ---------- */
const stage = $('#stage');
let session = null; // phiên đang chạy
let lastFocus = null;

function openStage() {
  lastFocus = document.activeElement;
  stage.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeStage() {
  if (session?.timer) clearInterval(session.timer);
  session = null;
  stage.hidden = true; stage.innerHTML = '';
  document.body.style.overflow = '';
  route();
  lastFocus?.focus?.();
}
async function askExit() {
  if (!session || session.finished) return closeStage();
  const ok = await confirmBox(session.kind === 'exam' ? 'Thoát bài kiểm tra?' : 'Thoát bài học?',
    session.kind === 'exam' ? 'Bài làm sẽ không được chấm điểm.' : 'Bạn sẽ mất tiến độ của lượt học này.', 'Thoát');
  if (ok) closeStage();
}

function stageShell({ progressMax, progressVal, counter = '', extra = '' }) {
  stage.innerHTML = `
    <div class="stage-top">
      <button type="button" class="icon-btn" id="exitBtn" aria-label="Thoát">${ic('x')}</button>
      <progress class="bar" max="${progressMax}" value="${progressVal}" aria-label="Tiến độ"></progress>
      ${extra}<span class="counter">${counter}</span>
    </div>
    <div class="stage-body"><div class="stage-inner" id="stageInner"></div></div>
    <div class="stage-foot" id="stageFoot"><div class="foot-inner" id="footInner"></div></div>`;
  $('#exitBtn').addEventListener('click', askExit);
  return { inner: $('#stageInner'), foot: $('#stageFoot'), footInner: $('#footInner') };
}

/* ===== Phiên học bài / luyện tập (kiểu bước từng thẻ) ===== */
function startLesson(id) {
  const l = lessonById(id);
  const qs = shuffle(l.quiz.map((_, i) => `${l.id}-q${i}`));
  const steps = [...l.cards.map((c) => ({ type: 'card', card: c })), ...qs.map((q) => ({ type: 'q', id: q }))];
  runSession({ kind: 'lesson', lesson: l, title: l.title, steps });
}
function startPractice(ids, title, kind = 'practice') {
  if (!ids.length) { toast('Chưa có câu hỏi nào để ôn.'); return; }
  runSession({ kind, title, steps: ids.map((id) => ({ type: 'q', id })) });
}
function startTips(unitIds) {
  const cards = [];
  for (const u of UNITS.filter((x) => unitIds.includes(x.id))) for (const l of u.lessons) for (const c of l.cards) if (c.t === 'tip' || c.t === 'formula') cards.push({ ...c, from: l.title });
  if (!cards.length) return;
  runSession({ kind: 'tips', title: 'Lật thẻ mẹo nhớ', steps: shuffle(cards).map((c) => ({ type: 'card', card: c })) });
}

function runSession(cfg) {
  session = { ...cfg, i: 0, firstTry: new Map(), requeued: new Set(), correct: 0, answered: 0, start: Date.now(), baseLen: cfg.steps.length };
  openStage();
  renderStep();
}

function renderStep() {
  const s = session;
  if (s.i >= s.steps.length) return finishSession();
  const step = s.steps[s.i];
  const { inner, foot, footInner } = stageShell({ progressMax: s.steps.length, progressVal: s.i, counter: `${Math.min(s.i + 1, s.steps.length)}/${s.steps.length}` });

  if (step.type === 'card') {
    inner.innerHTML = `<article class="pop" tabindex="-1" id="cardArt">${step.card.from ? `<p class="q-src">Từ bài: ${esc(step.card.from)}</p>` : ''}${renderCard(step.card)}</article>`;
    footInner.innerHTML = `<span></span><button type="button" class="btn btn-primary" id="nextBtn">Tiếp tục</button>`;
    $('#nextBtn').addEventListener('click', () => { s.i++; renderStep(); });
    window.MODELS3D?.mountAll(inner);
    $('#cardArt').focus({ preventScroll: true });
    return;
  }

  const q = QUESTIONS.get(step.id);
  const btn = el(`<button type="button" class="btn btn-primary" id="nextBtn" disabled>Kiểm tra</button>`);
  const qa = buildQuestion(q, () => { btn.disabled = !qa.ready; });
  if (s.kind !== 'lesson') inner.append(el(`<p class="q-src">${esc(unitById(q.unit).title)} · ${esc(q.src)}</p>`));
  inner.append(qa.el);
  footInner.append(el('<span></span>'), btn);
  $('.q-text', inner)?.focus({ preventScroll: true });

  btn.addEventListener('click', function onCheck() {
    btn.removeEventListener('click', onCheck);
    const ok = qa.check();
    if (!s.firstTry.has(step.id)) { s.firstTry.set(step.id, ok); }
    s.answered++; if (ok) s.correct++;
    record(step.id, ok);
    if (!ok && !s.requeued.has(step.id) && s.kind !== 'exam') { s.requeued.add(step.id); s.steps.push({ type: 'q', id: step.id }); }
    if (!qa.silent || !ok) sound(ok);
    save();
    const praise = pick(['Tuyệt vời', 'Chính xác', 'Giỏi lắm', 'Đúng rồi']);
    let detail = '';
    if (q.t === 'match') detail = ok ? '' : `Bạn đã ghép nhầm ${qa.mistakes()} lần – câu này sẽ quay lại để luyện thêm.`;
    else if (!ok) detail = `Đáp án đúng: <b>${esc(correctText(q))}</b>`;
    if (q.why) detail += `${detail ? '<br>' : ''}${esc(q.why)}`;
    foot.classList.add(ok ? 'ok' : 'bad');
    footInner.innerHTML = `<div class="feedback" role="status"><div class="fb-ico" aria-hidden="true">${ic(ok ? 'check' : 'x')}</div><div><h2>${ok ? praise : 'Chưa đúng'}</h2><p>${detail}</p></div></div>
      <button type="button" class="btn ${ok ? 'btn-primary' : 'btn-danger'}" id="nextBtn">Tiếp tục</button>`;
    const nb = $('#nextBtn');
    nb.addEventListener('click', () => { s.i++; renderStep(); });
    nb.focus({ preventScroll: true });
  });
}

function finishSession() {
  const s = session; s.finished = true;
  const secs = Math.round((Date.now() - s.start) / 1000);
  const qCount = s.firstTry.size;
  const firstOk = [...s.firstTry.values()].filter(Boolean).length;
  const acc = qCount ? Math.round((firstOk / qCount) * 100) : 100;
  let xp = 0, title = 'Hoàn thành', emoji = '🎉', sub = '';
  if (s.kind === 'lesson') {
    xp = 10 + (acc === 100 ? 5 : 0);
    const prev = S.lessons[s.lesson.id] || { times: 0, best: 0 };
    S.lessons[s.lesson.id] = { done: true, best: Math.max(prev.best || 0, acc), times: (prev.times || 0) + 1, last: dayKey() };
    title = acc === 100 ? 'Đúng hết ngay lần đầu' : 'Đã học xong bài';
    emoji = acc === 100 ? '🏆' : acc >= 70 ? '🎉' : '💪';
    sub = s.lesson.title;
  } else if (s.kind === 'tips') {
    xp = Math.min(10, Math.ceil(s.steps.length / 2));
    title = 'Đã ôn xong mẹo nhớ'; emoji = '🧠'; sub = `${s.steps.length} thẻ`;
  } else {
    xp = firstOk * 2;
    title = 'Đã ôn tập xong'; emoji = acc >= 80 ? '🌟' : '📚'; sub = s.title;
  }
  addXp(xp); save();
  const stats = [['XP nhận được', `+${xp}`, ''], ['Thời gian', fmtTime(secs), '']];
  if (s.kind !== 'tips') stats.splice(1, 0, ['Chính xác', `${acc}%`, acc >= 80 ? 'rs-green' : 'rs-red']);
  const actions = [];
  if (s.kind === 'lesson') {
    const next = LESSONS[LESSONS.indexOf(s.lesson) + 1];
    actions.push(['Học lại', 'btn-secondary', () => startLesson(s.lesson.id)]);
    if (next) actions.push(['Bài tiếp theo', 'btn-blue', () => startLesson(next.id)]);
  }
  actions.push(['Tiếp tục', 'btn-primary', closeStage]);
  showResult({ emoji, title, sub, stats, actions, party: acc >= 80 });
}

function showResult({ emoji, title, sub, stats, actions, party, extraHtml = '' }) {
  const { inner, footInner } = stageShell({ progressMax: 1, progressVal: 1 });
  inner.innerHTML = `<div class="result pop"><div class="big" aria-hidden="true">${emoji}</div><h1 tabindex="-1" id="resTitle">${esc(title)}</h1><p class="muted">${esc(sub || '')}</p>
    <div class="result-stats">${stats.map(([l, v, c]) => `<div class="rstat ${c}"><div class="lab">${l}</div><div class="val">${v}</div></div>`).join('')}</div>${extraHtml}</div>`;
  footInner.innerHTML = '';
  footInner.classList.add('actions');
  footInner.style.justifyContent = 'flex-end';
  actions.forEach(([label, cls, fn]) => { const b = el(`<button type="button" class="btn ${cls}">${label}</button>`); b.addEventListener('click', fn); footInner.append(b); });
  footInner.lastElementChild.id = 'nextBtn';
  $('#resTitle').focus({ preventScroll: true });
  if (party) confetti();
  sound(true);
}

/* ===== BÀI KIỂM TRA ===== */
function buildExam(unitIds, n) {
  const per = Math.floor(n / unitIds.length), extra = n % unitIds.length;
  let chosen = [];
  shuffle(unitIds).forEach((u, k) => {
    const pool = shuffle(questionsOf([u], isChoice));
    chosen.push(...pool.slice(0, per + (k < extra ? 1 : 0)));
  });
  if (chosen.length < n) { // bù nếu chương thiếu câu
    const rest = shuffle(questionsOf(unitIds, isChoice).filter((q) => !chosen.includes(q)));
    chosen.push(...rest.slice(0, n - chosen.length));
  }
  return shuffle(chosen).map((q) => ({ id: q.id, ...choiceModel(q) }));
}

function startExam({ units, n, perQ, label }) {
  const qs = buildExam(units, n);
  if (!qs.length) return toast('Không đủ câu hỏi.');
  session = { kind: 'exam', units, label: label || 'Bài kiểm tra', qs, n: qs.length, ans: Array(qs.length).fill(null), flags: new Set(), i: 0,
    start: Date.now(), limit: perQ ? qs.length * perQ : 0 };
  openStage();
  if (session.limit) session.timer = setInterval(tickExam, 1000);
  renderExamQ();
}
function examRemaining() { return Math.max(0, session.limit - Math.floor((Date.now() - session.start) / 1000)); }
function tickExam() {
  const t = $('#examTimer'); if (!t || !session) return;
  const r = examRemaining();
  t.querySelector('span').textContent = fmtTime(r);
  t.classList.toggle('warn', r <= 60);
  if (r <= 0) { clearInterval(session.timer); toast('Hết giờ, bài làm đã được nộp'); gradeExam(); }
}

function renderExamQ() {
  const s = session, k = s.i, item = s.qs[k], q = QUESTIONS.get(item.id);
  const answered = s.ans.filter((a) => a !== null).length;
  const { inner, footInner } = stageShell({
    progressMax: s.n, progressVal: answered, counter: `Đã làm ${answered}/${s.n}`,
    extra: s.limit ? `<span class="timer" id="examTimer" role="timer">${ic('clock')}<span>${fmtTime(examRemaining())}</span></span>` : '',
  });
  const fillParts = q.t === 'fill' ? q.q.split('___') : null;
  inner.innerHTML = `
    <div class="q-type">Câu ${k + 1}/${s.n} · ${esc(unitById(q.unit).title)}</div>
    <h1 class="q-text" tabindex="-1">${fillParts ? `${esc(fillParts[0])}<span class="blank">${s.ans[k] !== null ? esc(item.options[s.ans[k]]) : '&nbsp;'}</span>${esc(fillParts[1] ?? '')}` : esc(q.q)}</h1>
    <div class="choices ${item.two ? 'two' : ''}" role="group" aria-label="Các phương án">
      ${item.options.map((t, i) => `<button type="button" class="choice" data-i="${i}" aria-pressed="${s.ans[k] === i}"><span class="k" aria-hidden="true">${String.fromCharCode(65 + i)}</span><span>${esc(t)}</span></button>`).join('')}
    </div>
    <p><button type="button" class="btn btn-secondary" id="flagBtn" aria-pressed="${s.flags.has(k)}">${ic('flag')} ${s.flags.has(k) ? 'Bỏ đánh dấu' : 'Đánh dấu xem lại'}</button></p>
    <nav class="palette" aria-label="Danh sách câu hỏi">
      ${s.qs.map((_, i) => `<button type="button" class="pal ${s.ans[i] !== null ? 'ans' : ''} ${i === k ? 'cur' : ''} ${s.flags.has(i) ? 'flag' : ''}" data-go="${i}" aria-label="Câu ${i + 1}${s.ans[i] !== null ? ', đã trả lời' : ''}${s.flags.has(i) ? ', đã đánh dấu' : ''}" ${i === k ? 'aria-current="true"' : ''}>${i + 1}</button>`).join('')}
    </nav>`;
  $$('.choice', inner).forEach((b) => b.addEventListener('click', () => { s.ans[k] = Number(b.dataset.i); renderExamQ(); }));
  $('#flagBtn').addEventListener('click', () => { s.flags.has(k) ? s.flags.delete(k) : s.flags.add(k); renderExamQ(); });
  $$('.pal', inner).forEach((b) => b.addEventListener('click', () => { s.i = Number(b.dataset.go); renderExamQ(); }));
  footInner.innerHTML = `<button type="button" class="btn btn-secondary" id="prevBtn" ${k === 0 ? 'disabled' : ''}>← Câu trước</button>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end">
      <button type="button" class="btn btn-secondary" id="submitBtn">Nộp bài</button>
      ${k < s.n - 1 ? '<button type="button" class="btn btn-primary" id="nextBtn">Câu tiếp →</button>' : ''}
    </div>`;
  $('#prevBtn').addEventListener('click', () => { s.i--; renderExamQ(); });
  $('#nextBtn')?.addEventListener('click', () => { s.i++; renderExamQ(); });
  $('#submitBtn').addEventListener('click', async () => {
    const left = s.ans.filter((a) => a === null).length;
    const ok = await confirmBox('Nộp bài?', left ? `Bạn còn ${left} câu chưa trả lời. Các câu này sẽ tính là sai.` : 'Bạn đã trả lời tất cả các câu.', 'Nộp bài');
    if (ok && session === s) gradeExam();
  });
  $('.q-text', inner).focus({ preventScroll: true });
}

function gradeExam() {
  const s = session; if (s.finished) return;
  s.finished = true; clearInterval(s.timer);
  const secs = Math.round((Date.now() - s.start) / 1000);
  const res = s.qs.map((it, i) => ({ ...it, pick: s.ans[i], ok: s.ans[i] === it.correct }));
  res.forEach((r) => record(r.id, r.ok));
  const correct = res.filter((r) => r.ok).length;
  const score = Math.round((correct / s.n) * 100) / 10;
  S.exams.push({ at: new Date().toISOString(), label: s.label, units: s.units, n: s.n, correct, score, secs });
  if (S.exams.length > 100) S.exams = S.exams.slice(-100);
  addXp(correct); save();
  s.res = res;
  const byUnit = s.units.map((u) => { const rs = res.filter((r) => QUESTIONS.get(r.id).unit === u); return { u: unitById(u), n: rs.length, c: rs.filter((r) => r.ok).length }; }).filter((x) => x.n);
  const table = byUnit.length > 1 ? `<div class="table-wrap"><table><thead><tr><th>Chương</th><th>Đúng</th><th>Tỷ lệ</th></tr></thead><tbody>${byUnit.map((x) => `<tr><td>${esc(x.u.title)}</td><td>${x.c}/${x.n}</td><td>${Math.round((x.c / x.n) * 100)}%</td></tr>`).join('')}</tbody></table></div>` : '';
  const wrongIds = res.filter((r) => !r.ok).map((r) => r.id);
  const actions = [['Xem lại bài làm', 'btn-secondary', () => showExamReview()]];
  if (wrongIds.length) actions.push([`Ôn ${wrongIds.length} câu sai`, 'btn-secondary', () => { session = null; startPractice(wrongIds, 'Ôn câu sai sau kiểm tra'); }]);
  actions.push(['Hoàn tất', 'btn-primary', closeStage]);
  showResult({
    emoji: score >= 8 ? '🏆' : score >= 5 ? '👍' : '📚',
    title: `${fmtScore(score)} / 10 điểm`,
    sub: `${s.label} · ${score >= 8 ? 'Kiến thức rất vững' : score >= 6.5 ? 'Khá tốt, ôn thêm các câu sai' : score >= 5 ? 'Đạt, nên ôn lại phần còn yếu' : 'Cần ôn thêm các phần còn yếu'}`,
    stats: [['Câu đúng', `${correct}/${s.n}`, score >= 5 ? 'rs-green' : 'rs-red'], ['XP nhận được', `+${correct}`, ''], ['Thời gian', fmtTime(secs), '']],
    actions, party: score >= 8, extraHtml: table,
  });
}

function showExamReview() {
  const s = session;
  const { inner, footInner } = stageShell({ progressMax: 1, progressVal: 1, counter: 'Xem lại bài làm' });
  inner.innerHTML = `<h1 tabindex="-1" id="rvTitle">Xem lại bài làm</h1>
    <div class="chips" role="group" aria-label="Lọc"><label class="chip"><input type="radio" name="rvf" value="all" checked><span>Tất cả (${s.n})</span></label>
    <label class="chip"><input type="radio" name="rvf" value="w"><span>Câu sai (${s.res.filter((r) => !r.ok).length})</span></label></div>
    <div id="rvList"></div>`;
  const draw = (f) => {
    $('#rvList').innerHTML = s.res.map((r, i) => {
      if (f === 'w' && r.ok) return '';
      const q = QUESTIONS.get(r.id);
      return `<div class="review-item ${r.ok ? 'r' : 'w'}"><div class="ri-q">Câu ${i + 1}. ${esc(q.t === 'fill' ? q.q.replace('___', '……') : q.q)}</div>
        <div class="ri-a">${r.pick === null ? '<span class="muted">Bạn chưa trả lời.</span><br>' : r.ok ? '' : `Bạn chọn: <span class="no">${esc(r.options[r.pick])}</span><br>`}Đáp án: <span class="yes">${esc(r.options[r.correct])}</span>${q.why ? `<br><span class="muted">${esc(q.why)}</span>` : ''}</div></div>`;
    }).join('') || '<p class="empty">Không có câu sai</p>';
  };
  draw('all');
  $$('input[name="rvf"]', inner).forEach((r) => r.addEventListener('change', () => draw(r.value)));
  footInner.innerHTML = '<span></span><button type="button" class="btn btn-primary" id="nextBtn">Xong</button>';
  $('#nextBtn').addEventListener('click', closeStage);
  $('#rvTitle').focus({ preventScroll: true });
}

/* ---------- Trang ÔN TẬP ---------- */
function unitChips(name, type = 'radio', withAll = true) {
  return `<div class="chips" role="group">
    ${withAll ? `<label class="chip"><input type="${type}" name="${name}" value="all" ${type === 'radio' ? 'checked' : ''}><span>Tất cả</span></label>` : ''}
    ${UNITS.map((u) => `<label class="chip"><input type="${type}" name="${name}" value="${u.id}" ${type === 'checkbox' ? 'checked' : ''}><span>${esc(u.title)}</span></label>`).join('')}
  </div>`;
}
const chosenUnits = (root, name) => {
  const v = $$(`input[name="${name}"]:checked`, root).map((x) => x.value);
  return v.includes('all') ? UNITS.map((u) => u.id) : v;
};

function viewReview(root) {
  const due = weakDue();
  const allWrong = Object.entries(S.qstats).filter(([id, st]) => st.w > 0 && QUESTIONS.has(id) && inSubject(id));
  const top = [...allWrong].sort((a, b) => b[1].w - a[1].w).slice(0, 5);
  root.innerHTML = `
    <div class="page-head"><div><h1 tabindex="-1">Ôn tập</h1><p class="muted" style="margin:0">Ôn lại đúng lúc sắp quên để nhớ lâu hơn</p></div></div>

    <section class="tile">
      <div class="tile-row"><span class="tile-ico">${ic('target')}</span><div class="grow"><h2>Luyện câu từng làm sai</h2>
      <p class="muted small" style="margin:0">${due.length ? `Có <b>${due.length}</b> câu đến hạn ôn hôm nay (theo phương pháp lặp lại ngắt quãng).` : allWrong.length ? 'Hôm nay chưa có câu sai nào đến hạn. Bạn vẫn có thể luyện lại tất cả câu từng sai.' : 'Bạn chưa làm sai câu nào. Hãy học bài hoặc làm bài kiểm tra trước.'}</p></div></div>
      <div class="chips" style="margin-top:14px">
        <button type="button" class="btn btn-primary" id="dueBtn" ${due.length ? '' : 'disabled'}>Ôn ${Math.min(due.length, 15) || ''} câu đến hạn</button>
        <button type="button" class="btn btn-secondary" id="allWrongBtn" ${allWrong.length ? '' : 'disabled'}>Luyện tất cả câu sai (${allWrong.length})</button>
      </div>
    </section>

    <section class="tile" id="quickTile">
      <div class="tile-row"><span class="tile-ico">${ic('zap')}</span><div class="grow"><h2>Ôn nhanh theo chương</h2>
      <p class="muted small" style="margin:0">Câu hỏi ngẫu nhiên đủ dạng (trắc nghiệm, đúng/sai, điền từ, sắp xếp, ghép cặp), có giải thích ngay.</p></div></div>
      ${unitChips('qUnit')}
      <span class="field-label">Số câu</span>
      <div class="chips" role="group" aria-label="Số câu">${[10, 20, 30].map((n, i) => `<label class="chip"><input type="radio" name="qN" value="${n}" ${i === 0 ? 'checked' : ''}><span>${n} câu</span></label>`).join('')}</div>
      <button type="button" class="btn btn-primary" id="quickBtn">Bắt đầu ôn</button>
    </section>

    <section class="tile" id="tipTile">
      <div class="tile-row"><span class="tile-ico">${ic('layers')}</span><div class="grow"><h2>Lật thẻ mẹo nhớ</h2>
      <p class="muted small" style="margin:0">Xem lại nhanh toàn bộ câu thần chú, công thức và mẹo nhớ của chương.</p></div></div>
      ${unitChips('tUnit')}
      <button type="button" class="btn btn-primary" id="tipBtn">Xem mẹo nhớ</button>
    </section>

    <section class="tile">
      <h2>Những câu bạn hay sai nhất</h2>
      ${top.length ? `<ol>${top.map(([id, st]) => { const q = QUESTIONS.get(id); return `<li><b>${esc(q.q || '').replace('___', '……')}</b><br><span class="muted small">${esc(unitById(q.unit).title)} · sai ${st.w} lần, đúng ${st.r} lần</span></li>`; }).join('')}</ol>` : '<p class="muted">Chưa có dữ liệu.</p>'}
    </section>`;
  $('#dueBtn').addEventListener('click', () => startPractice(due.slice(0, 15), 'Ôn câu đến hạn'));
  $('#allWrongBtn').addEventListener('click', () => startPractice(shuffle(allWrong.map(([id]) => id)).slice(0, 30), 'Luyện câu từng sai'));
  $('#quickBtn').addEventListener('click', () => {
    const units = chosenUnits(root, 'qUnit');
    const n = Number($('input[name="qN"]:checked', root).value);
    startPractice(shuffle(questionsOf(units).map((q) => q.id)).slice(0, n), 'Ôn nhanh');
  });
  $('#tipBtn').addEventListener('click', () => startTips(chosenUnits(root, 'tUnit')));
}

/* ---------- Trang KIỂM TRA ---------- */
function viewExam(root) {
  const counts = Object.fromEntries(UNITS.map((u) => [u.id, questionsOf([u.id], isChoice).length]));
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const exams = subjectExams();
  const hist = [...exams].reverse().slice(0, 15);
  const avg = exams.length ? (exams.reduce((a, e) => a + e.score, 0) / exams.length).toFixed(1) : '–';
  const best = exams.length ? Math.max(...exams.map((e) => e.score)) : '–';
  root.innerHTML = `
    <div class="page-head"><div><h1 tabindex="-1">Kiểm tra</h1><p class="muted" style="margin:0">Ngân hàng ${total} câu trắc nghiệm, chấm điểm thang 10</p></div></div>

    <section class="tile">
      <h2>Đề có sẵn</h2>
      <div class="chips">
        <button type="button" class="btn btn-primary" data-preset="15">Kiểm tra nhanh · 15 câu · 15 phút</button>
        <button type="button" class="btn btn-secondary" data-preset="40">Đề tổng hợp · 40 câu · 40 phút</button>
      </div>
    </section>

    <section class="tile" id="customTile">
      <h2>Tự tạo đề</h2>
      <span class="field-label">Phạm vi (chọn một hoặc nhiều chương)</span>
      <div class="chips" role="group" aria-label="Chương">
        ${UNITS.map((u) => `<label class="chip"><input type="checkbox" name="eUnit" value="${u.id}" checked><span>${esc(u.title)} <small class="muted">(${counts[u.id]})</small></span></label>`).join('')}
      </div>
      <span class="field-label">Số câu</span>
      <div class="chips" role="group" aria-label="Số câu">${[10, 20, 30, 40, 50].map((n) => `<label class="chip"><input type="radio" name="eN" value="${n}" ${n === 20 ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div>
      <span class="field-label">Thời gian</span>
      <div class="chips" role="group" aria-label="Thời gian">
        <label class="chip"><input type="radio" name="eT" value="60" checked><span>1 phút/câu</span></label>
        <label class="chip"><input type="radio" name="eT" value="45"><span>45 giây/câu</span></label>
        <label class="chip"><input type="radio" name="eT" value="0"><span>Không giới hạn</span></label>
      </div>
      <button type="button" class="btn btn-primary" id="customBtn">Bắt đầu làm bài</button>
    </section>

    <section class="tile">
      <h2>Lịch sử làm bài</h2>
      <p class="muted small">Số lần: <b>${exams.length}</b> · Điểm TB: <b>${fmtScore(avg)}</b> · Cao nhất: <b>${fmtScore(best)}</b></p>
      ${hist.length ? `<div class="table-wrap"><table class="hist"><thead><tr><th>Thời gian</th><th>Đề</th><th>Điểm</th><th>Đúng</th></tr></thead><tbody>
        ${hist.map((e) => { const d = new Date(e.at); const c = e.score >= 8 ? 'var(--green)' : e.score >= 5 ? 'var(--orange)' : 'var(--red)'; return `<tr><td>${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}</td><td>${esc(e.label)}</td><td><span class="score-pill" style="--c:${c}">${fmtScore(e.score)}</span></td><td>${e.correct}/${e.n}</td></tr>`; }).join('')}
      </tbody></table></div>` : '<p class="muted">Chưa có bài kiểm tra nào.</p>'}
    </section>`;
  $$('[data-preset]', root).forEach((b) => b.addEventListener('click', () => {
    const n = Number(b.dataset.preset);
    startExam({ units: UNITS.map((u) => u.id), n, perQ: 60, label: n === 40 ? 'Đề tổng hợp 40 câu' : 'Kiểm tra nhanh 15 câu' });
  }));
  $('#customBtn').addEventListener('click', () => {
    const units = $$('input[name="eUnit"]:checked', root).map((x) => x.value);
    if (!units.length) return toast('Hãy chọn ít nhất một chương.');
    const n = Number($('input[name="eN"]:checked', root).value);
    const perQ = Number($('input[name="eT"]:checked', root).value);
    const label = units.length === UNITS.length ? `Tổng hợp ${n} câu` : units.map((u) => unitById(u).title.replace('Chương ', 'C.')).join(', ') + ` · ${n} câu`;
    startExam({ units, n, perQ, label });
  });
}

/* ---------- Trang MÔ HÌNH 3D ---------- */
function viewModels(root, arg) {
  const list = window.MODELS3D?.list || [];
  const m = list.find((x) => x.id === arg) || list[0];
  if (!m) { root.innerHTML = '<p class="empty">Không tải được mô hình</p>'; return; }
  root.innerHTML = `
    <div class="page-head"><div><h1 tabindex="-1">Mô hình 3D</h1><p class="muted" style="margin:0">${list.length} mô hình theo 6 chương. Kéo để xoay, bấm số để xem chi tiết</p></div></div>
    ${(() => {
      const groups = ALL_UNITS.filter((u) => u.subject === 'tdmt').map((u, i) => ({ u, i, ms: list.filter((x) => lessonById(x.lessons[0])?.unit === u) })).filter((g) => g.ms.length);
      const cur = groups.find((g) => g.ms.includes(m)) || groups[0];
      return `<nav class="model-nav" aria-label="Chọn mô hình">
        <div class="model-tabs" role="list">${groups.map((g) => `<a role="listitem" class="model-tab" href="#models/${g.ms[0].id}" ${g === cur ? 'aria-current="true"' : ''} title="${esc(g.u.title)}">Chương ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][g.i]}<span class="model-count">${g.ms.length}</span></a>`).join('')}</div>
        <div class="chips" role="list">${cur.ms.map((x) => `<a role="listitem" class="chip" href="#models/${x.id}"><span ${x === m ? 'aria-current="page"' : ''}>${esc(x.title)}</span></a>`).join('')}</div>
      </nav>`;
    })()}
    <section class="tile model-tile"><h2>${esc(m.title)}</h2><div class="model3d" data-model="${m.id}"></div>
      <p class="muted small" style="margin:14px 0 8px">Học cùng bài</p>
      <div class="chips" style="margin:0">${m.lessons.map((id) => { const l = lessonById(id); return l ? `<button type="button" class="btn btn-secondary" data-learn="${id}">${esc(l.unit.title)} · ${esc(l.title)}</button>` : ''; }).join('')}</div>
    </section>`;
  $$('[data-learn]', root).forEach((b) => b.addEventListener('click', () => startLesson(b.dataset.learn)));
  window.MODELS3D.mountAll(root);
}

/* ---------- Trang SỔ TAY ---------- */
function viewNotes(arg) {
  const root = $('#view');
  const u = UNITS.find((x) => x.id === arg) || UNITS[0];
  root.innerHTML = `
    <div class="page-head"><div><h1 tabindex="-1">Sổ tay</h1><p class="muted" style="margin:0">Toàn bộ lý thuyết đã chia nhỏ, đọc lại bất cứ lúc nào</p></div></div>
    <div class="chips" role="group" aria-label="Chọn chương">${UNITS.map((x) => `<a class="chip" href="#notes/${x.id}"><span style="${x === u ? 'border-color:var(--blue);color:var(--blue-t);background:var(--blue-bg)' : ''}" ${x === u ? 'aria-current="page"' : ''}>${esc(x.title)}</span></a>`).join('')}</div>
    <div class="chips">
      <input class="search" type="search" id="noteSearch" placeholder="Tìm, ví dụ: ${esc(SUBJ.hint)}" aria-label="Tìm kiếm trong sổ tay">
      <label class="chip"><input type="checkbox" id="tipsOnly"><span>Chỉ hiện mẹo nhớ</span></label>
    </div>
    <h2 style="margin-top:18px">${esc(u.title)}: ${esc(u.name)}</h2>
    <div id="notesBody"></div>`;
  const draw = () => {
    const term = $('#noteSearch').value.trim().toLowerCase();
    const tipsOnly = $('#tipsOnly').checked;
    const html = u.lessons.map((l) => {
      const cards = l.cards.filter((c) => (!tipsOnly || c.t === 'tip') && (!term || JSON.stringify(c).toLowerCase().includes(term)));
      if (!cards.length) return '';
      const st = S.lessons[l.id];
      return `<section class="notes-lesson"><div class="tile-row"><h3 class="grow" style="font-size:1.25rem;margin:0">${esc(l.title)} ${st?.done ? '<small class="muted">đã học</small>' : ''}</h3><button type="button" class="btn btn-secondary" data-learn="${l.id}">Học bài này</button></div>
        ${cards.map((c) => `<article class="tile notes-card">${renderCard(c)}</article>`).join('')}</section>`;
    }).join('');
    $('#notesBody').innerHTML = html || '<p class="empty">Không tìm thấy nội dung phù hợp</p>';
    $$('[data-learn]', root).forEach((b) => b.addEventListener('click', () => startLesson(b.dataset.learn)));
    window.MODELS3D?.mountAll($('#notesBody'));
  };
  // gõ tìm kiếm: chờ ngừng gõ 250 ms mới vẽ lại (mỗi lần vẽ lại phải dựng lại nội dung và mô hình 3D)
  let searchTimer = 0;
  $('#noteSearch').addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(draw, 250); });
  $('#tipsOnly').addEventListener('change', draw);
  draw();
}

/* ---------- Cài đặt & giao diện sáng/tối ---------- */
const themeMeta = $('meta[name="color-scheme"]');
function setTheme(v) {
  try { if (v === 'light dark') localStorage.removeItem('color-scheme'); else localStorage.setItem('color-scheme', v); } catch { }
  themeMeta.content = v;
}
window.addEventListener('storage', (e) => { if (e.key === 'color-scheme') themeMeta.content = e.newValue ?? 'light dark'; });

const settingsDlg = $('#settingsDialog');
$('#openSettings').addEventListener('click', () => {
  $$('input[name="theme"]', settingsDlg).forEach((r) => (r.checked = r.value === themeMeta.content));
  $('#soundToggle').checked = S.settings.sound;
  $('#goalSelect').value = String(S.settings.goal);
  if (ME?.single) $('#nameInput').value = ME.name || '';
  $('#accountName').textContent = ME ? `${ME.name} · @${ME.username}${ME.role === 'admin' ? ' · quản trị viên' : ''}` : '';
  $('#saveInfo').textContent = serverOnline
    ? (ME?.single ? 'Tiến độ được lưu ngay trên máy tính này.' : 'Tiến độ được lưu theo tài khoản trên máy chủ.')
    : 'Không kết nối được máy chủ – tiến độ tạm lưu trong trình duyệt. Hãy chạy start.bat để lưu vào máy chủ.';
  showDataBox();
  settingsDlg.showModal();
});
$$('input[name="theme"]', settingsDlg).forEach((r) => r.addEventListener('change', () => setTheme(r.value)));
$('#soundToggle').addEventListener('change', (e) => { S.settings.sound = e.target.checked; save(); });
$('#goalSelect').addEventListener('change', (e) => { S.settings.goal = Number(e.target.value); save(); refreshChrome(); });
$('#resetBtn').addEventListener('click', async () => {
  settingsDlg.close();
  const ok = await confirmBox('Xóa toàn bộ tiến độ?', 'XP, chuỗi ngày, bài đã học, lịch sử kiểm tra và dữ liệu ôn tập sẽ bị xóa. Máy chủ vẫn giữ một bản sao lưu của lần lưu trước (progress.backup.json).', 'Xóa hết');
  if (!ok) return;
  const settings = S.settings; S = DEFAULT_STATE(); S.settings = settings;
  save(); route(); toast('Đã xóa tiến độ.');
});


/* ---------- Tài khoản: đổi mật khẩu, đăng xuất ---------- */
async function postJson(url, data) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data || {}) });
  let j = {}; try { j = await r.json(); } catch { }
  if (r.status === 401 && url !== '/api/password') toLogin();
  return { ok: r.ok, ...j };
}
const formMsg = (f, text, kind = 'error') => { const p = $('.auth-msg', f); p.hidden = !text; p.textContent = text || ''; p.dataset.kind = kind; };
$$('[data-close]').forEach((b) => b.addEventListener('click', () => b.closest('dialog').close()));

$('#pwBtn').addEventListener('click', () => { settingsDlg.close(); const f = $('#pwForm'); f.reset(); formMsg(f, ''); $('#pwDialog').showModal(); });
$('#pwForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.currentTarget, d = Object.fromEntries(new FormData(f));
  if (d.next.length < 6) return formMsg(f, 'Mật khẩu mới cần ít nhất 6 ký tự');
  if (d.next !== d.next2) return formMsg(f, 'Hai lần nhập mật khẩu mới chưa khớp');
  const r = await postJson('/api/password', { current: d.current, next: d.next });
  if (!r.ok) return formMsg(f, r.error || 'Không đổi được mật khẩu');
  $('#pwDialog').close(); toast('Đã đổi mật khẩu. Các thiết bị khác đã bị đăng xuất');
});
$('#logoutBtn').addEventListener('click', async () => {
  clearTimeout(saveTimer);
  try { await fetch('/api/progress', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(S) }); } catch { }
  await postJson('/api/logout');
  toLogin();
});

/* ---------- Trang QUẢN TRỊ thành viên ---------- */
const ADMIN = { filter: 'pending', q: '' };
const STATUS = { pending: 'Chờ duyệt', approved: 'Đang dùng', blocked: 'Đã khóa' };
const fmtDate = (s) => (s ? new Date(s).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '–');
const plain = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();

async function viewAdmin(root, arg) {
  if (STATUS[arg] || arg === 'all') ADMIN.filter = arg;
  const head = '<div class="page-head"><div><h1 tabindex="-1">Quản trị thành viên</h1><p class="muted" style="margin:0">Duyệt tài khoản đăng ký, khóa hoặc xóa thành viên</p></div></div>';
  root.innerHTML = `${head}<p class="muted">Đang tải danh sách</p>`;
  let r;
  try { const res = await fetch('/api/admin/users', { cache: 'no-store' }); if (res.status === 401) return toLogin(); r = await res.json(); } catch { r = { ok: false }; }
  if (!r.ok) { root.innerHTML = `${head}<p class="empty">Không tải được danh sách thành viên</p>`; return; }
  const users = r.users;
  pendingCount = users.filter((u) => u.status === 'pending').length; refreshChrome();
  const count = (k) => (k === 'all' ? users.length : users.filter((u) => u.status === k).length);
  root.innerHTML = `${head}
    <div class="admin-bar">
      <div class="admin-filter" role="group" aria-label="Lọc theo trạng thái">${['pending', 'approved', 'blocked', 'all'].map((k) => `<button type="button" class="m3-btn" data-f="${k}">${k === 'all' ? 'Tất cả' : STATUS[k]} <span class="admin-count">${count(k)}</span></button>`).join('')}</div>
      <label class="admin-search">${ic('search')}<span class="sr-only">Tìm thành viên</span><input type="search" placeholder="Tìm tên hoặc tên đăng nhập" value="${esc(ADMIN.q)}"></label>
    </div>
    <ul class="member-list" id="adminList"></ul>`;
  const draw = () => {
    const q = plain(ADMIN.q);
    const list = users
      .filter((u) => ADMIN.filter === 'all' || u.status === ADMIN.filter)
      .filter((u) => !q || plain(u.name).includes(q) || u.username.includes(q))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
    $('#adminList', root).innerHTML = list.length ? list.map((u) => {
      const self = u.id === r.me, acts = [];
      if (u.status === 'pending') acts.push(['approve', 'Duyệt', 'btn-primary'], ['delete', 'Từ chối', 'btn-ghost-danger']);
      if (u.status === 'blocked') acts.push(['approve', 'Mở khóa', 'btn-secondary']);
      if (u.status === 'approved') {
        acts.push(['reset-password', 'Đặt lại mật khẩu', 'btn-secondary']);
        if (!self) acts.push(u.role === 'admin' ? ['make-member', 'Bỏ quyền quản trị', 'btn-secondary'] : ['make-admin', 'Cấp quyền quản trị', 'btn-secondary'], ['block', 'Khóa', 'btn-secondary']);
      }
      if (u.status !== 'pending' && !self) acts.push(['delete', 'Xóa', 'btn-ghost-danger']);
      return `<li class="member" data-id="${u.id}">
        <div class="member-main">
          <div class="member-name"><b>${esc(u.name)}</b> <span class="muted">@${esc(u.username)}</span>${u.role === 'admin' ? ' <span class="member-tag">Quản trị viên</span>' : ''}${self ? ' <span class="member-tag">Bạn</span>' : ''}</div>
          <div class="member-meta muted small"><span class="member-status" data-s="${u.status}">${STATUS[u.status]}</span> · Đăng ký ${fmtDate(u.createdAt)} · Đăng nhập gần nhất ${fmtDate(u.lastLogin)}${u.status !== 'pending' ? ` · ${u.xp} XP · ${u.lessonsDone}/${ALL_LESSONS.length} bài` : ''}</div>
        </div>
        <div class="member-acts">${acts.map(([a, t, c]) => `<button type="button" class="btn ${c}" data-act="${a}">${t}</button>`).join('')}</div>
      </li>`;
    }).join('') : `<li class="empty">${ADMIN.q ? 'Không có thành viên khớp từ khóa' : ADMIN.filter === 'pending' ? 'Không có tài khoản nào chờ duyệt' : 'Chưa có thành viên trong mục này'}</li>`;
    $$('.admin-filter [data-f]', root).forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === ADMIN.filter));
  };
  draw();
  $$('.admin-filter [data-f]', root).forEach((b) => b.addEventListener('click', () => { ADMIN.filter = b.dataset.f; draw(); }));
  $('.admin-search input', root).addEventListener('input', (e) => { ADMIN.q = e.target.value; draw(); });
  $('#adminList', root).addEventListener('click', async (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const u = users.find((x) => x.id === b.closest('[data-id]').dataset.id), act = b.dataset.act;
    const body = { action: act };
    if (act === 'delete') {
      const pend = u.status === 'pending';
      const ok = await confirmBox(pend ? `Từ chối ${u.name}?` : `Xóa tài khoản ${u.name}?`, pend ? 'Đăng ký này sẽ bị xóa. Người này có thể đăng ký lại.' : 'Tài khoản và toàn bộ tiến độ học của thành viên này sẽ bị xóa vĩnh viễn, không khôi phục được.', pend ? 'Từ chối' : 'Xóa vĩnh viễn');
      if (!ok) return;
    }
    if (act === 'block' && !(await confirmBox(`Khóa ${u.name}?`, 'Thành viên sẽ bị đăng xuất ngay và không đăng nhập được cho tới khi mở khóa. Tiến độ học vẫn được giữ.', 'Khóa'))) return;
    if (act === 'make-admin' && !(await confirmBox(`Cấp quyền quản trị cho ${u.name}?`, 'Người này sẽ duyệt, khóa và xóa được các thành viên khác.', 'Cấp quyền'))) return;
    if (act === 'reset-password') { const pw = await askNewPassword(u); if (!pw) return; body.password = pw; }
    b.disabled = true;
    const res = await postJson(`/api/admin/users/${u.id}`, body);
    if (!res.ok) { b.disabled = false; toast(res.error || 'Không thực hiện được'); return; }
    const done = { approve: u.status === 'blocked' ? 'Đã mở khóa' : 'Đã duyệt', block: 'Đã khóa', delete: u.status === 'pending' ? 'Đã từ chối' : 'Đã xóa', 'make-admin': 'Đã cấp quyền quản trị', 'make-member': 'Đã bỏ quyền quản trị', 'reset-password': 'Đã đặt lại mật khẩu' }[act];
    toast(`${done} · ${u.name}`);
    viewAdmin(root);
  });
}

function askNewPassword(u) {
  const d = $('#resetDialog'), f = $('#resetForm');
  f.reset(); formMsg(f, ''); $('#resetText').textContent = `Tài khoản ${u.name} (@${u.username}). Thành viên sẽ bị đăng xuất khỏi mọi thiết bị.`;
  d.showModal();
  return new Promise((resolve) => {
    let value = null;
    const submit = (e) => {
      e.preventDefault();
      if (f.password.value.length < 6) return formMsg(f, 'Mật khẩu mới cần ít nhất 6 ký tự');
      value = f.password.value; d.close();
    };
    f.addEventListener('submit', submit);
    d.addEventListener('close', () => { f.removeEventListener('submit', submit); resolve(value); }, { once: true });
  });
}

/* ---------- Bàn phím ---------- */
document.addEventListener('keydown', (e) => {
  if (stage.hidden || document.querySelector('dialog[open]')) return;
  const tag = document.activeElement?.tagName;
  if (e.key === 'Escape') { e.preventDefault(); askExit(); return; }
  if (/^[1-9]$/.test(e.key) && tag !== 'INPUT') {
    const c = $$('#stage .choice')[Number(e.key) - 1];
    if (c && !c.disabled) { c.click(); e.preventDefault(); }
    return;
  }
  if (session?.kind === 'exam' && tag !== 'INPUT') {
    if (e.key === 'ArrowRight' && session.i < session.n - 1) { session.i++; renderExamQ(); }
    if (e.key === 'ArrowLeft' && session.i > 0) { session.i--; renderExamQ(); }
    return;
  }
  if (e.key === 'Enter' && tag !== 'BUTTON' && tag !== 'A') {
    const b = $('#nextBtn'); if (b && !b.disabled) { e.preventDefault(); b.click(); }
  }
});

/* ---------- Khởi động ---------- */
window.addEventListener('hashchange', () => { if (stage.hidden) route(); });
/* ---------- Bản cá nhân: tên người học ---------- */
async function saveName(name) {
  const r = await fetch('/api/profile', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(name ? { name } : { skip: true }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok) throw new Error(j.error || 'Không lưu được tên');
  ME.name = j.user.name; ME.named = !!name;
  refreshChrome(); route();
  return ME.name;
}
function askName() {
  const dlg = $('#welcomeDialog'), f = $('#welcomeForm'), msg = f.querySelector('.auth-msg');
  return new Promise((done) => {
    dlg.addEventListener('cancel', (e) => e.preventDefault());
    $('#welcomeSkip').addEventListener('click', async () => {
      try { await saveName(''); } catch { /* không lưu được thì lần sau hỏi lại */ }
      dlg.close(); toast('Bạn có thể đặt tên trong Cài đặt'); done();
    });
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = f.name.value.trim();
      if (!name) { msg.textContent = 'Hãy nhập tên của bạn'; msg.hidden = false; f.name.focus(); return; }
      try { await saveName(name); dlg.close(); toast(`Chào ${ME.name}, mình bắt đầu thôi`); done(); }
      catch (err) { msg.textContent = err.message; msg.hidden = false; }
    });
    dlg.showModal();
  });
}
$('#nameSave')?.addEventListener('click', async () => {
  const name = $('#nameInput').value.trim();
  if (!name) { $('#nameInput').focus(); toast('Hãy nhập tên của bạn'); return; }
  const b = $('#nameSave');
  try { await saveName(name); $('#nameInput').value = ME.name; b.textContent = 'Đã lưu'; b.disabled = true; setTimeout(() => { b.textContent = 'Lưu tên'; b.disabled = false; }, 1600); }
  catch (err) { b.textContent = err.message.length < 20 ? err.message : 'Chưa lưu được'; setTimeout(() => { b.textContent = 'Lưu tên'; }, 2000); }
});
$('#nameInput')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#nameSave').click(); } });

(async () => {
  if (!(await loadState())) return;
  route();
  if (ME.single && !ME.named) await askName();
})();

/* ---------- Bản phần mềm: chọn nơi lưu tiến độ (chỉ có khi chạy trong phần mềm donalingo) ---------- */
async function showDataBox() {
  const D = window.donalingoDesktop, box = $('#dataBox');
  if (!D || !box) return;
  try {
    const info = await D.getDataDir();
    $('#dataPath').textContent = info.current + (info.isDefault ? ' (mặc định)' : '');
    $('#dataReset').hidden = info.isDefault;
    box.hidden = false;
  } catch { box.hidden = true; }
}
if (window.donalingoDesktop) {
  const flush = async () => { clearTimeout(saveTimer); try { await fetch('/api/progress', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(S) }); } catch { } };
  document.getElementById('dataChoose')?.addEventListener('click', async () => { await flush(); await window.donalingoDesktop.chooseDataDir(); showDataBox(); });
  document.getElementById('dataReset')?.addEventListener('click', async () => { await flush(); await window.donalingoDesktop.resetDataDir(); showDataBox(); });
}
