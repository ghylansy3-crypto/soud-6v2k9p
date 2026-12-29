/* صعود — app shell + router */
import { $, $$, icon, paintIcons, esc, fmt, toast, openSheet, closeSheet, initSheetDrag, haptic, download, fixBidi } from './core.js';
import { S, applyTheme } from './store.js';
import * as VToday from './views/today.js';
import * as VTrain from './views/train.js';
import * as VFood from './views/food.js';
import * as VProg from './views/prog.js';
import * as VEn from './views/en.js';
import * as VChat from './views/chat.js';
import { WSOURCES } from './data/workouts.js';
import { SRC } from './data/foods.js';

const ROUTES = { today: VToday, train: VTrain, food: VFood, prog: VProg, en: VEn, chat: VChat };
const SECTIONS = {
  today: { sec: 'today', label: 'النهار' },
  train: { sec: 'train', label: 'التمرين' },
  food: { sec: 'food', label: 'الماكلة' },
  prog: { sec: 'prog', label: 'التقدم' },
  en: { sec: 'en', label: 'English' },
  chat: { sec: 'chat', label: 'الشات' },
};

let current = 'today';

function parseRoute() {
  const h = (location.hash || '').replace(/^#\/?/, '');
  const [name, arg] = h.split('/');
  return { name: name || 'today', arg: arg || '' };
}

function movePill(route) {
  const nav = $('#nav'), pill = $('#navPill');
  const item = $(`.nav-item[data-route="${route}"]`, nav);
  if (!item || !pill) return;
  const nr = nav.getBoundingClientRect(), ir = item.getBoundingClientRect();
  const w = Math.min(58, ir.width - 12);
  pill.style.width = w + 'px';
  pill.style.left = (ir.left - nr.left + (ir.width - w) / 2) + 'px';
}

export function render() {
  const { name, arg } = parseRoute();
  const view = ROUTES[name] || ROUTES.today;
  const main = $('#view');

  if (name === 'session') {
    document.body.dataset.sec = 'train';
    $$('.nav-item').forEach(a => a.classList.toggle('active', a.dataset.route === 'train'));
    movePill('train');
    $('#barTitle').textContent = 'الجلسة ' + (arg || '');
    $('#barSub').textContent = 'سجل السيتات واحدة بواحدة';
    main.innerHTML = VTrain.renderSession(arg || 'A');
    main.classList.remove('page-in'); void main.offsetWidth; main.classList.add('page-in');
    fixBidi(main);
    VTrain.mountSession(main, arg || 'A');
    window.scrollTo(0, 0);
    return;
  }

  current = ROUTES[name] ? name : 'today';
  const cfg = SECTIONS[current];
  document.body.dataset.sec = cfg.sec;
  $$('.nav-item').forEach(a => a.classList.toggle('active', a.dataset.route === current));
  movePill(current);

  $('#barTitle').textContent = view.title ? view.title() : cfg.label;
  $('#barSub').textContent = view.sub ? view.sub() : '';

  main.innerHTML = view.render();
  main.classList.remove('page-in'); void main.offsetWidth; main.classList.add('page-in');
  paintIcons(main);
  fixBidi(main);
  if (view.mount) view.mount(main);
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

/* ---------- global actions ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.dataset.act;
  if (act === 'settings') { settingsSheet(); return; }
  if (act === 'close-sheet') { closeSheet(); return; }
  if (act === 'go-train') { location.hash = '#/train'; return; }
  if (act === 'go-food') { location.hash = '#/food'; return; }
  if (act === 'go-en') { location.hash = '#/en'; return; }
  if (act === 'go-prog') { location.hash = '#/prog'; return; }
  if (act === 'start-session') { location.hash = '#/session/' + (t.dataset.day || 'A'); return; }
  if (act === 'back') { history.length > 1 ? history.back() : (location.hash = '#/train'); return; }
});

window.addEventListener('hashchange', render);
window.addEventListener('resize', () => movePill(current));
window.addEventListener('scroll', () => {
  const bar = $('#bar');
  if (bar) bar.classList.toggle('scrolled', window.scrollY > 4);
}, { passive: true });

/* ---------- settings ---------- */
function settingsSheet() {
  const st = S.data.settings, g = S.data.goals, p = S.data.profile;
  openSheet('الإعدادات', `
    <div class="field">
      <label>المظهر</label>
      <div class="seg" id="segTheme">
        <button data-th="dark" class="${st.theme === 'dark' ? 'on' : ''}">ليلي</button>
        <button data-th="light" class="${st.theme === 'light' ? 'on' : ''}">نهاري</button>
        <button data-th="auto" class="${st.theme === 'auto' ? 'on' : ''}">أوتوماتيك</button>
      </div>
    </div>
    <div class="divider"></div>
    <div class="card-h" style="margin-bottom:10px"><div class="grow"><h3>الأهداف</h3></div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div class="field"><label>سعرات / نهار</label><input id="gKcal" type="number" inputmode="numeric" value="${g.kcal}"></div>
      <div class="field"><label>بروتين (غ)</label><input id="gP" type="number" inputmode="numeric" value="${g.p}"></div>
      <div class="field"><label>ما (لتر)</label><input id="gW" type="number" step="0.1" inputmode="decimal" value="${g.water}"></div>
      <div class="field"><label>خطوات</label><input id="gS" type="number" inputmode="numeric" value="${g.steps}"></div>
    </div>
    <div class="divider"></div>
    <div class="card-h" style="margin-bottom:10px"><div class="grow"><h3>البروفايل</h3><div class="sub">كيتبدل بيه حساب السعرات</div></div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div class="field"><label>الوزن الحالي (كغ)</label><input id="pW" type="number" step="0.1" inputmode="decimal" value="${p.w0}"></div>
      <div class="field"><label>الهدف (كغ)</label><input id="pG" type="number" step="0.1" inputmode="decimal" value="${p.goalW}"></div>
      <div class="field"><label>الطول (سم)</label><input id="pH" type="number" inputmode="numeric" value="${p.h}"></div>
      <div class="field"><label>العمر</label><input id="pA" type="number" inputmode="numeric" value="${p.age}"></div>
    </div>
    <button class="btn btn-soft block" id="saveGoals" style="margin-bottom:6px">${icon('check')} حفظ</button>
    <div class="divider"></div>
    <div class="card-h" style="margin-bottom:10px"><div class="grow"><h3>الشات (Gemini)</h3><div class="sub">مفتاح فابور من Google AI Studio</div></div></div>
    <div class="field">
      <label>المفتاح</label>
      <input id="gKey" type="password" placeholder="AIza…" value="${esc(st.key)}" autocomplete="off">
      <div class="hint">كيتخزن غير فالتليفون ديالك. بلا مفتاح، الشات ما كيخدمش.</div>
    </div>
    <div class="divider"></div>
    <div class="card-h" style="margin-bottom:10px"><div class="grow"><h3>البيانات</h3></div></div>
    <div class="btn-row" style="margin-bottom:10px">
      <button class="btn btn-sm" id="expBtn">${icon('download')} تصدير</button>
      <button class="btn btn-sm" id="impBtn">${icon('upload')} استيراد</button>
    </div>
    ${(() => { const b = S.backups()[0]; return b
      ? `<div class="tiny muted" style="margin-bottom:8px">آخر نسخة احتياطية: ${new Date(b.t).toLocaleString('ar-MA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</div>
         <button class="btn btn-sm btn-soft block" id="restoreBtn" style="margin-bottom:10px">${icon('refresh')} سترجع من آخر نسخة</button>`
      : `<div class="tiny muted" style="margin-bottom:10px">ما زال ما كاينش نسخة احتياطية. كتتسجل وحدها أول ما تبدل شي حاجة.</div>`; })()}
    <input type="file" id="impFile" accept="application/json" class="hidden">
    <button class="btn btn-sm block" id="srcBtn">${icon('book')} المصادر العلمية</button>
    <button class="btn btn-sm block" id="resetBtn" style="margin-top:10px;color:var(--bad)">${icon('trash')} حذف كلشي والبداية من جديد</button>
    <p class="tiny muted" style="text-align:center;margin-top:16px">صعود v2 · مصنوع خصيصاً لأيسا</p>
  `, body => {
    $$('#segTheme button', body).forEach(b => b.addEventListener('click', () => {
      S.data.settings.theme = b.dataset.th; S.save(); applyTheme();
      $$('#segTheme button', body).forEach(x => x.classList.toggle('on', x === b));
    }));
    $('#saveGoals', body).addEventListener('click', () => {
      S.data.goals.kcal = +$('#gKcal', body).value || 2400;
      S.data.goals.p = +$('#gP', body).value || 125;
      S.data.goals.water = +$('#gW', body).value || 2.5;
      S.data.goals.steps = +$('#gS', body).value || 8000;
      S.data.profile.w0 = +$('#pW', body).value || 61;
      S.data.profile.goalW = +$('#pG', body).value || 67;
      S.data.profile.h = +$('#pH', body).value || 178;
      S.data.profile.age = +$('#pA', body).value || 22;
      S.data.settings.key = $('#gKey', body).value.trim();
      S.save(); toast('الإعدادات تسجلت'); render();
    });
    const rb = $('#restoreBtn', body);
    if (rb) rb.addEventListener('click', () => {
      const b = S.backups()[0];
      if (!b) return;
      if (!confirm('سترجع الداتا من نسخة ' + new Date(b.t).toLocaleString('ar-MA') + '؟ اللي دابا غادي يتبدل.')) return;
      try { S.restore(b.i); closeSheet(); render(); toast('سترجعو الداتا'); }
      catch (e) { toast('ما قدرتش نسترجع'); }
    });
    $('#expBtn', body).addEventListener('click', () => { download('soud-backup.json', S.export()); toast('الملف تصدر'); });
    $('#impBtn', body).addEventListener('click', () => $('#impFile', body).click());
    $('#impFile', body).addEventListener('change', ev => {
      const f = ev.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try { S.import(String(r.result)); toast('تحمل الملف'); render(); closeSheet(); }
        catch (err) { toast('الملف ماشي صالح'); }
      };
      r.readAsText(f);
    });
    $('#srcBtn', body).addEventListener('click', sourcesSheet);
    $('#resetBtn', body).addEventListener('click', () => {
      if (!confirm('واش متأكد؟ كلشي غادي يتمحى.')) return;
      S.reset(); applyTheme(); render(); closeSheet(); toast('بدينا من جديد');
    });
  });
}

function sourcesSheet() {
  const foodSrc = Object.entries(SRC).filter(([, v]) => v.url);
  openSheet('المصادر', `
    <p class="small muted" style="margin-bottom:14px">كل رقم فالتطبيق جا من هنا. إلا كان تقدير، مكتوب بالصراحة.</p>
    <div class="card-h"><div class="ico">${icon('dumbbell')}</div><div class="grow"><h3>التمرين</h3></div></div>
    ${WSOURCES.map(s => `<a class="row" href="${s.url}" target="_blank" rel="noopener">
      <span class="grow"><span class="t">${esc(s.n)}</span></span><span class="chev">${icon('link')}</span></a>`).join('')}
    <div class="divider"></div>
    <div class="card-h"><div class="ico">${icon('bowl')}</div><div class="grow"><h3>الماكلة</h3></div></div>
    ${foodSrc.map(([k, v]) => `<a class="row" href="${v.url}" target="_blank" rel="noopener">
      <span class="grow"><span class="t">${esc(v.n)}</span><span class="s">${k}</span></span><span class="chev">${icon('link')}</span></a>`).join('')}
    <div class="divider"></div>
    <div class="card-h"><div class="ico">${icon('heart')}</div><div class="grow"><h3>الصحة</h3></div></div>
    <a class="row" href="https://www.tandfonline.com/doi/full/10.1186/s12970-017-0177-8" target="_blank" rel="noopener">
      <span class="grow"><span class="t">ISSN · البروتين 1.4–2.0 غ/كغ</span><span class="s">JISSN 2017</span></span><span class="chev">${icon('link')}</span></a>
    <a class="row" href="https://ajcn.nutrition.org/article/S0002-9165(23)16698-6/abstract" target="_blank" rel="noopener">
      <span class="grow"><span class="t">Mifflin-St Jeor · حساب السعرات</span><span class="s">Am J Clin Nutr 1990</span></span><span class="chev">${icon('link')}</span></a>
    <a class="row" href="https://aasm.org/advocacy/position-statements/adult-sleep-duration-health-advisory/" target="_blank" rel="noopener">
      <span class="grow"><span class="t">AASM · 7 سوايع نعاس</span></span><span class="chev">${icon('link')}</span></a>
    <a class="row" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9289978/" target="_blank" rel="noopener">
      <span class="grow"><span class="t">الخطوات والوفيات، 7,000 خطوة</span><span class="s">Lancet Public Health 2022</span></span><span class="chev">${icon('link')}</span></a>
  `);
}

/* ---------- boot ---------- */
function boot() {
  S.load();
  applyTheme();
  paintIcons();
  initSheetDrag();
  if (!location.hash) location.hash = '#/today';
  render();
  setTimeout(() => {
    const b = $('#boot');
    if (b) { b.classList.add('gone'); setTimeout(() => b.remove(), 600); }
  }, 620);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

window.addEventListener('error', e => {
  console.error(e.error || e.message);
});
