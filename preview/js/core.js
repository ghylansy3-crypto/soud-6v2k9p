/* صعود — core: أيقونات، أدوات، UI صغار */

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const fmt = (n, d = 0) => {
  const v = Number(n) || 0;
  return v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
};
export const round = (n, d = 0) => Math.round(n * 10 ** d) / 10 ** d;
export const haptic = (ms = 10) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

/* ---------- icons ---------- */
const P = {
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M4.4 4.4l1.6 1.6M18 18l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.4 19.6 6 18M18 6l1.6-1.6"/>',
  dumbbell: '<path d="M6.5 8.5v7M17.5 8.5v7M3.5 10v4M20.5 10v4M6.5 12h11"/>',
  bowl: '<path d="M3.5 10.5h17a8.5 8.5 0 0 1-17 0Z"/><path d="M8.5 7.2c0-1.2 1.5-1.6 1.5-3M12 7.2c0-1.2 1.5-1.6 1.5-3M15.5 7.2c0-1.2 1.5-1.6 1.5-3"/>',
  chart: '<path d="M3.5 17.5 8 11l3.6 3.4L20 5.5"/><path d="M20 5.5h-4.6M20 5.5v4.6"/>',
  globe: '<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8M12 3.6c2.3 2.4 3.4 5.3 3.4 8.4s-1.1 6-3.4 8.4c-2.3-2.4-3.4-5.3-3.4-8.4S9.7 6 12 3.6Z"/>',
  chat: '<path d="M20.5 12.4c0 3.9-3.8 7-8.5 7-1 0-2-.1-2.9-.4L4 20.6l1.4-3.6C4.1 15.8 3.5 14.2 3.5 12.4c0-3.9 3.8-7 8.5-7s8.5 3.1 8.5 7Z"/>',
  settings: '<path d="M4 7.5h6M14 7.5h6M4 16.5h6M14 16.5h6"/><circle cx="12" cy="7.5" r="2.2"/><circle cx="12" cy="16.5" r="2.2"/>',
  check: '<path d="M4.8 12.6 9.4 17 19 6.8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  chev: '<path d="M14.5 6 9 12l5.5 6"/>',
  flame: '<path d="M12 3s5 4.2 5 8.6a5 5 0 0 1-10 0C7 8.9 9.6 7 12 3Z"/><path d="M12 20a2.6 2.6 0 0 0 2.6-2.6c0-1.7-2.6-3.6-2.6-3.6s-2.6 1.9-2.6 3.6A2.6 2.6 0 0 0 12 20Z"/>',
  clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l3 1.8"/>',
  play: '<path d="M8.5 5.6 18 12l-9.5 6.4z"/>',
  pause: '<path d="M9 5.5v13M15 5.5v13"/>',
  mic: '<rect x="9" y="3.2" width="6" height="10.4" rx="3"/><path d="M5.8 11.4a6.2 6.2 0 0 0 12.4 0M12 17.6v3.2"/>',
  stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2.4"/>',
  trash: '<path d="M4.6 7h14.8M9.4 7V4.8h5.2V7M6.6 7l.8 12.2h9.2L17.4 7"/>',
  edit: '<path d="M4.5 19.5h4l10-10a2.4 2.4 0 0 0-3.4-3.4l-10 10v3.4Z"/><path d="M14.4 7.2l2.4 2.4"/>',
  scale: '<path d="M4.6 19.4h14.8a1.6 1.6 0 0 0 1.5-2l-1.7-8.4a2 2 0 0 0-2-1.6H7.8a2 2 0 0 0-2 1.6L4.1 17.4a1.6 1.6 0 0 0 1.5 2Z"/><path d="M9.4 11.2a3.2 3.2 0 0 1 5.2 0"/>',
  ruler: '<path d="M3.6 14.4 14.4 3.6l6 6L9.6 20.4z"/><path d="M7.2 10.8l1.8 1.8M10.2 7.8l1.8 1.8M13.2 4.8l1.8 1.8"/>',
  target: '<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="12" r="1"/>',
  coin: '<circle cx="12" cy="12" r="8.6"/><path d="M14.8 9.2c-.6-.9-1.7-1.4-2.9-1.4-1.7 0-2.9.9-2.9 2.2 0 1.4 1.3 1.9 3 2.3 1.7.4 3 .9 3 2.3 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.5-3-1.5"/><path d="M12 6.2v11.6"/>',
  book: '<path d="M4.4 5.2c2.6-1 5.1-1 7.6.6 2.5-1.6 5-1.6 7.6-.6v12.6c-2.6-1-5.1-1-7.6.6-2.5-1.6-5-1.6-7.6-.6z"/><path d="M12 5.8v12.6"/>',
  sparkle: '<path d="M12 3.4l1.8 5.2 5.2 1.8-5.2 1.8L12 17.4l-1.8-5.2L5 10.4l5.2-1.8z"/><path d="M18.4 15.6l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  download: '<path d="M12 4.4v10M8 10.6l4 4 4-4M4.8 19.4h14.4"/>',
  upload: '<path d="M12 15.6v-10M8 9.4l4-4 4 4M4.8 19.4h14.4"/>',
  moon: '<path d="M20 14.6A8.4 8.4 0 0 1 9.4 4a8.6 8.6 0 1 0 10.6 10.6Z"/>',
  refresh: '<path d="M19.6 12a7.6 7.6 0 1 1-2.4-5.5"/><path d="M19.8 4.4v4.4h-4.4"/>',
  info: '<circle cx="12" cy="12" r="8.4"/><path d="M12 11v5.4M12 8.1v.1"/>',
  trophy: '<path d="M8 4.6h8v4.2a4 4 0 0 1-8 0z"/><path d="M8 6.2H5.4a2.4 2.4 0 0 0 2.6 3.4M16 6.2h2.6a2.4 2.4 0 0 1-2.6 3.4M12 12.8v3.4M8.6 19.4h6.8l-.6-3.2H9.2z"/>',
  calendar: '<rect x="3.6" y="5.4" width="16.8" height="15" rx="3"/><path d="M3.6 10h16.8M8.4 3.4v3.6M15.6 3.4v3.6"/>',
  drop: '<path d="M12 3.6s5.4 5.6 5.4 9.4a5.4 5.4 0 0 1-10.8 0C6.6 9.2 12 3.6 12 3.6Z"/>',
  bed: '<path d="M3.6 18.4v-9M3.6 13.4h13.2a3.6 3.6 0 0 1 3.6 3.6v1.4M3.6 16.4h16.8"/><circle cx="8" cy="10.2" r="1.9"/>',
  steps: '<path d="M7.4 4.6c1.6 0 2.4 1.4 2.4 3.4 0 2.2-.8 3.6-2.4 3.6S5 10.2 5 8c0-2 .8-3.4 2.4-3.4Z"/><path d="M5 13.4h4.6M16.6 8.6c1.6 0 2.4 1.4 2.4 3.4 0 2.2-.8 3.6-2.4 3.6s-2.4-1.4-2.4-3.6c0-2 .8-3.4 2.4-3.4Z"/><path d="M14.2 17.4h4.6"/>',
  bolt: '<path d="M13.6 3.4 5.4 13.6h5.2l-.6 7 8.2-10.2h-5.2z"/>',
  send: '<path d="M20.4 3.6 10.6 13.4M20.4 3.6l-6.2 16.8-3.6-7-7-3.6z"/>',
  volume: '<path d="M4.4 9.6h3l4-3.4v11.6l-4-3.4h-3z"/><path d="M15.4 9.2a4 4 0 0 1 0 5.6M18 6.8a7.4 7.4 0 0 1 0 10.4"/>',
  lock: '<rect x="4.6" y="10.4" width="14.8" height="10" rx="3"/><path d="M8.4 10.4V8a3.6 3.6 0 0 1 7.2 0v2.4"/>',
  link: '<path d="M10.2 13.8a3.6 3.6 0 0 0 5.1 0l2.4-2.4a3.6 3.6 0 0 0-5.1-5.1L11.4 7.5"/><path d="M13.8 10.2a3.6 3.6 0 0 0-5.1 0l-2.4 2.4a3.6 3.6 0 0 0 5.1 5.1l1.2-1.2"/>',
  star: '<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 9.7l5.4-.8z"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  copy: '<rect x="8.4" y="8.4" width="11.2" height="11.2" rx="2.6"/><path d="M15.6 8.4V6.4a2 2 0 0 0-2-2H6.4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 2 2h2"/>',
  eye: '<path d="M2.6 12S6 6.4 12 6.4 21.4 12 21.4 12 18 17.6 12 17.6 2.6 12 2.6 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  smile: '<circle cx="12" cy="12" r="8.4"/><path d="M8.6 14.2a4.2 4.2 0 0 0 6.8 0M9.2 9.6v.1M14.8 9.6v.1"/>',
  coffee: '<path d="M4.6 8.4h11.2v6.2a4.4 4.4 0 0 1-8.8 0z"/><path d="M15.8 9.6h2.2a2.2 2.2 0 0 1 0 4.4h-2.2M3.4 19.4h13.6"/>',
  apple: '<path d="M12 7.6c2.6-1.8 6.6-.4 6.6 4.4 0 4.4-2.8 8-4.8 8-.9 0-1.2-.4-1.8-.4s-.9.4-1.8.4c-2 0-4.8-3.6-4.8-8 0-4.8 4-6.2 6.6-4.4Z"/><path d="M12 7.6c0-1.6.8-3 2.4-3.6"/>',
  bookmark: '<path d="M6.4 4.6h11.2v15.2L12 15.6l-5.6 4.2z"/>',
  heart: '<path d="M12 19.4s-7.4-4.4-7.4-9.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.4 2.8c0 4.8-7.4 9.2-7.4 9.2Z"/>',
};
export function icon(name, cls = '') {
  const p = P[name] || P.info;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${p}</svg>`;
}
export function paintIcons(root = document) {
  $$('[data-icon]', root).forEach(el => {
    if (el.dataset.painted) return;
    el.innerHTML = icon(el.dataset.icon);
    el.dataset.painted = '1';
  });
}

/* ---------- toast ---------- */
let toastT;
export function toast(msg, ms = 2400) {
  const t = $('#toast'); if (!t) return;
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), ms);
}

/* ---------- sheet ---------- */
const sheetEl = () => $('#sheet');
let sheetOnClose = null;
export function openSheet(title, html, onMount) {
  const s = sheetEl();
  $('#sheetTitle').textContent = title;
  const body = $('#sheetBody');
  body.innerHTML = html;
  body.scrollTop = 0;
  s.classList.add('open');
  s.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  paintIcons(body);
  fixBidi(body);
  if (onMount) onMount(body);
  return body;
}
export function closeSheet() {
  const s = sheetEl(); if (!s) return;
  s.classList.remove('open');
  s.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (sheetOnClose) { const f = sheetOnClose; sheetOnClose = null; f(); }
  setTimeout(() => { if (!s.classList.contains('open')) $('#sheetBody').innerHTML = ''; }, 420);
}
export function onSheetClose(fn) { sheetOnClose = fn; }

/* drag to dismiss */
export function initSheetDrag() {
  const s = sheetEl(), card = $('.sheet-card', s), grab = $('.sheet-grab', s);
  if (!card) return;
  let y0 = 0, dy = 0, drag = false;
  const start = e => {
    drag = true; dy = 0;
    y0 = (e.touches ? e.touches[0].clientY : e.clientY);
    s.classList.add('dragging');
    card.style.transition = 'none';
  };
  const move = e => {
    if (!drag) return;
    const y = (e.touches ? e.touches[0].clientY : e.clientY);
    dy = Math.max(0, y - y0);
    card.style.transform = `translateY(${dy}px)`;
  };
  const end = () => {
    if (!drag) return;
    drag = false;
    s.classList.remove('dragging');
    card.style.transform = '';
    card.style.transition = '';
    if (dy > 96) closeSheet();
  };
  ['touchstart', 'mousedown'].forEach(ev => grab.addEventListener(ev, start, { passive: true }));
  ['touchmove', 'mousemove'].forEach(ev => window.addEventListener(ev, move, { passive: true }));
  ['touchend', 'mouseup', 'touchcancel'].forEach(ev => window.addEventListener(ev, end));
}

/* ---------- number animation ---------- */
export function animateNum(el, to, opts = {}) {
  const from = Number(el.dataset.v || 0);
  const dur = opts.dur || 750, dec = opts.dec || 0, suffix = opts.suffix || '';
  const t0 = performance.now();
  el.dataset.v = to;
  const step = now => {
    const k = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    const v = from + (to - from) * e;
    el.textContent = fmt(v, dec) + suffix;
    if (k < 1) requestAnimationFrame(step);
    else el.textContent = fmt(to, dec) + suffix;
  };
  requestAnimationFrame(step);
}

/* ---------- ring svg ---------- */
export function ring(pct, size = 104, stroke = 8, color = 'var(--sec)', track = 'var(--s3)') {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const off = c * (1 - clamp(pct, 0, 1));
  return `<div class="ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle class="track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" style="stroke:${track}"/>
      <circle class="fill" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"
        stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${c.toFixed(1)}" style="stroke:${color}"
        data-dash="${c.toFixed(1)}" data-off="${off.toFixed(1)}"/>
    </svg></div>`;
}
export function fillRings(root = document) {
  requestAnimationFrame(() => {
    $$('.ring .fill', root).forEach(c => {
      const off = c.dataset.off;
      if (off != null) c.style.strokeDashoffset = off;
    });
  });
}

/* ---------- confetti (lightweight) ---------- */
export function burst(n = 26) {
  const cv = $('#fx'); if (!cv) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
  cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
  const ctx = cv.getContext('2d');
  ctx.scale(dpr, dpr);
  const cols = ['#ffa64d', '#ff7a45', '#4ade80', '#60a5fa', '#a78bfa', '#fbbf24'];
  const cx = innerWidth / 2, cy = innerHeight * 0.34;
  const ps = Array.from({ length: n }, () => ({
    x: cx + (Math.random() - .5) * 60, y: cy,
    vx: (Math.random() - .5) * 9, vy: -6 - Math.random() * 7,
    s: 3 + Math.random() * 5, r: Math.random() * 6.28, vr: (Math.random() - .5) * .3,
    c: cols[(Math.random() * cols.length) | 0], life: 1
  }));
  let raf, t0 = performance.now();
  const tick = now => {
    const dt = Math.min(32, now - t0); t0 = now;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ps.forEach(p => {
      p.vy += 0.24; p.x += p.vx * dt / 16; p.y += p.vy * dt / 16; p.r += p.vr;
      p.life -= dt / 1500;
      ctx.save(); ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6);
      ctx.restore();
    });
    if (ps.some(p => p.life > 0 && p.y < innerHeight + 40)) raf = requestAnimationFrame(tick);
    else { ctx.clearRect(0, 0, innerWidth, innerHeight); cancelAnimationFrame(raf); }
  };
  raf = requestAnimationFrame(tick);
}

/* ---------- speech ---------- */
let voice = null;
export function speak(text, lang = 'en-US') {
  if (!('speechSynthesis' in window)) { toast('الصوت ما مدعومش فهاد المتصفح'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = .92; u.pitch = 1;
  const vs = speechSynthesis.getVoices();
  voice = vs.find(v => v.lang === lang && /Google|Samantha|Microsoft/i.test(v.name)) || vs.find(v => v.lang === lang) || null;
  if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};


/* ---------- bidi: عزل الأرقام والمجالات ---------- */
const LRI = '\u2066', PDI = '\u2069';
const NUM_PATTERNS = [
  /\d+(?:[.,]\d+)?\s*[-–]\s*\d+(?:[.,]\d+)?/g,
  /\d+(?:[.,]\d+)?\s*[×x]\s*\d+(?:[.,]\d+)?(?:\s*[-–]\s*\d+)?/g,
  /\d+(?:[.,]\d+)?\s*%/g
];
function fixText(t) {
  let out = t.replace(/(\d)(غ|كغ|سم|مل|لتر)(?![\u0600-\u06FF])/g, '$1 $2');
  NUM_PATTERNS.forEach(re => { out = out.replace(re, m => LRI + m + PDI); });
  return out;
}
export function fixBidi(root = document) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let n;
  while ((n = walk.nextNode())) nodes.push(n);
  nodes.forEach(node => {
    const p = node.parentElement;
    if (!p) return;
    if (p.closest('.n, .ltr, .prompt-q, .say, .chat-log, input, textarea, script, style, svg')) return;
    const t = node.textContent;
    if (!/[\u0600-\u06FF]/.test(t) || !/\d/.test(t)) return;
    const f = fixText(t);
    if (f !== t) node.textContent = f;
  });
}

/* ---------- dates ---------- */
export const pad2 = n => String(n).padStart(2, '0');
export const dkey = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
export const today = () => dkey(new Date());
export const parseD = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (k, n) => { const d = parseD(k); d.setDate(d.getDate() + n); return dkey(d); };
export const diffDays = (a, b) => Math.round((parseD(b) - parseD(a)) / 86400000);
export const weekStart = k => { const d = parseD(k); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dkey(d); };
const AR_D = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const AR_DS = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
const AR_M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر'];
export const fmtDate = k => { const d = parseD(k); return `${AR_D[d.getDay()]}، ${d.getDate()} ${AR_M[d.getMonth()]}`; };
export const fmtDateShort = k => { const d = parseD(k); return `${d.getDate()}/${d.getMonth() + 1}`; };
export const dayName = k => AR_D[parseD(k).getDay()];
export const dayShort = k => AR_DS[parseD(k).getDay()];

/* ---------- misc ui ---------- */
export function stagger(root) {
  $$('.stagger', root).forEach((el, i) => el.style.setProperty('--i', i));
}
export function copy(text) {
  try { navigator.clipboard.writeText(text); toast('تنسخ'); }
  catch (e) { toast('ما قدرتش ننسخ'); }
}
export function download(name, text) {
  const b = new Blob([text], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(b); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
