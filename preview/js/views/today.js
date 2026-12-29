/* صعود — شاشة النهار */
import { $, $$, icon, esc, fmt, ring, fillRings, haptic, toast, openSheet, animateNum, burst, fmtDate, today, addDays, diffDays, dayName, dayShort } from '../core.js';
import { S, CHECKS, isOn, toggleCheck, score, dayDone, streak, weekStreak, dayNumber, lastWeight, weightDelta, addWeight, foodTotals, enDone, enStreak, weekStats, markMin, isMinDay, markEn } from '../store.js';
import { PROGRAM } from '../data/workouts.js';
import { qOfDay } from '../data/english.js';

const greet = () => {
  const h = new Date().getHours();
  if (h < 5) return 'ما زال فالليل';
  if (h < 12) return 'صباح الخير';
  if (h < 17) return 'نهارك مزيان';
  if (h < 22) return 'مسا الخير';
  return 'عشية هادية';
};

export function nextSession() {
  const s = S.data.sessions;
  if (!s.length) return PROGRAM[0];
  const last = s[s.length - 1];
  const i = PROGRAM.findIndex(p => p.id === last.day);
  return PROGRAM[(i + 1) % PROGRAM.length];
}

export function title() { return 'النهار'; }
export function sub() {
  const n = dayNumber();
  return n ? `النهار ${n} من 90 · ${fmtDate(today())}` : fmtDate(today());
}

export function render() {
  const t = today();
  const sc = score(t), dn = dayNumber(), st = streak(), ws = weekStreak();
  const tot = foodTotals(t), g = S.data.goals;
  const pLeft = Math.max(0, g.p - tot.p);
  const ns = nextSession();
  const w = lastWeight(), wd = weightDelta();
  const enD = enDone(t), enS = enStreak();
  const missing = CHECKS.filter(c => !isOn(t, c.id));
  const done = dayDone(t);
  const ws7 = weekStats();
  const loopN = [isOn(t, 'workout'), isOn(t, 'food'), enD].filter(Boolean).length;
  const y = addDays(t, -1);
  const missedY = diffDays(S.data.start, y) >= 0 && score(y) === 0 && !isMinDay(y) && !isOn(y, 'workout');
  const nextLabel = (`${ns.id} · ${ns.slot || ns.sub || ''}`).replace(/ · $/, '');
  const missedWorkout = diffDays(S.data.start, y) >= 0 && !isOn(y, 'workout') && (S.data.sessions || []).length > 0;
  let enGap = 0;
  for (let i = 1; i <= 6; i++) { if (enDone(addDays(t, -i))) break; enGap++; }
  const enShort = enGap >= 3;

  const focus = done
    ? { act: 'go-prog', ic: 'chart', label: 'شوف التقدم ديالك' }
    : !isOn(t, 'workout')
      ? { act: 'start-session', ic: 'dumbbell', label: `بدا جلسة ${ns.id}`, day: ns.id }
      : !isOn(t, 'food')
        ? { act: 'go-food', ic: 'bowl', label: 'كمّل الماكروز' }
        : !enD
          ? { act: 'go-en', ic: 'globe', label: '15 دقيقة إنجليزية' }
          : { act: 'go-prog', ic: 'chart', label: 'شوف وين وصلتي' };

  const week = Array.from({ length: 7 }, (_, i) => {
    const k = addDays(t, i - 6);
    const s = diffDays(S.data.start, k) < 0 ? -1 : score(k);
    return { k, s };
  });

  return `
  <section class="card hero stagger">
    <div class="hero-top">
      <div class="grow">
        <div class="eyebrow">${dn ? `النهار <span class="n">${dn}</span> من <span class="n">90</span>` : 'البداية'}</div>
        <div class="greet">${greet()}${S.data.profile.name ? '، ' + esc(S.data.profile.name) : ''}</div>
        <div class="hero-note">${done
          ? 'نهار كامل. هادي وحدة من الأيام اللي كتصنع الفرق.'
          : sc === 0
            ? 'ما زال ما بديتي. وحدة برك باش تحرك النهار.'
            : `باقي عليك ${missing.length === 1 ? 'حاجة وحدة' : missing.length + ' حوايج'}: ${missing.slice(0, 2).map(m => m.t).join('، ')}${missing.length > 2 ? '…' : ''}`}</div>
      </div>
      <div class="hero-ring" style="position:relative">
        ${ring(sc / CHECKS.length, 104, 9)}
        <div class="ring-in"><b class="n" id="heroScore">0</b><span>من 5</span></div>
      </div>
    </div>
    <button class="btn btn-primary block" style="margin-top:14px" data-focus="${focus.act}" ${focus.act === 'session' ? `data-day="${focus.day}"` : ''}>
      ${icon(focus.ic)} ${focus.label}
    </button>
    <div class="divider"></div>
    <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap">
      <span class="chip acc">${icon('flame')} <span class="n">${st.run}</span> يوم متتالي</span>
      <span class="chip">${icon('trophy')} أحسن <span class="n">${Math.max(st.run, S.data.best.streak || 0)}</span></span>
      <span class="chip">${icon('calendar')} أسابيع <span class="n">${ws}</span></span>
    </div>
    <div class="week-strip">
      ${week.map(({ k, s }) => `<div class="${s >= 4 ? 'on' : ''} ${k === t ? 'today' : ''}">
        <span>${dayShort(k)}</span><b class="n">${s < 0 ? '·' : s}</b></div>`).join('')}
    </div>
  </section>

  <section class="card stagger loop">
    <div class="card-h">
      <div class="ico">${icon('flame')}</div>
      <div class="grow"><h3>حلقة اليوم</h3><div class="sub">3 مهام · 60 ثانية و سالا</div></div>
      <span class="chip ${loopN === 3 ? 'acc' : ''}">${loopN}/3</span>
    </div>
    ${[
      { id: 'workout', ic: 'dumbbell', t: 'تمرين اليوم', s: missedWorkout ? `جلسة ${ns.id} · عوضنا أمس، بلا زيادة` : `جلسة ${ns.id} · ${ns.time}`, on: isOn(t, 'workout'), hot: missedWorkout },
      { id: 'food', ic: 'bowl', t: 'وجبة اليوم', s: `سجل ماكلة وحدة على الأقل`, on: isOn(t, 'food') },
      { id: 'en', ic: 'globe', t: enShort ? '3 دقايق إنجليزية' : '5 دقايق إنجليزية', s: enShort ? 'غبتي شي نهار؟ 3 عبارات برك و كافي' : 'سؤال اليوم و 3 عبارات', on: enD, hot: enShort },
    ].map(r => `<div class="loop-row ${r.on ? 'on' : ''}">
      <span class="loop-ic">${icon(r.ic)}</span>
      <span class="grow"><b>${r.t}</b><span${r.hot && !r.on ? ' style="color:var(--acc)"' : ''}>${r.s}</span></span>
      <button class="btn btn-sm ${r.on ? 'btn-soft' : 'btn-primary'}" data-loop="${r.id}">${r.on ? icon('check') + ' كمل' : 'دار'}</button>
    </div>`).join('')}
    ${loopN === 3
      ? `<div class="loop-win">${icon('trophy')} <b>كملت الحلقة.</b> الستريك ${st.run} يوم. غدا: ${esc(nextLabel)}</div>`
      : `<div class="loop-hint">${3 - loopN === 1 ? 'باقية مهمة وحدة و الستريك كيزيد' : `باقي ${3 - loopN} مهام و الستريك كيزيد`}</div>`}
  </section>

  ${missedY ? `<section class="card stagger" style="border-color:var(--acc-line)">
    <div class="card-h">
      <div class="ico">${icon('refresh')}</div>
      <div class="grow"><h3>عوّض أمس</h3><div class="sub">أمس ما تسجل فيه والو. ما تخليهاش تكسر الستريك.</div></div>
    </div>
    <div class="btn-row">
      <button class="btn btn-sm btn-primary" data-min="walk">${icon('steps')} دارت 5 دقايق</button>
      <button class="btn btn-sm" data-min="rest">${icon('bed')} نهار راحة</button>
    </div>
  </section>` : ''}

  <section class="card stagger">
    <div class="card-h">
      <div class="ico">${icon('check')}</div>
      <div class="grow"><h3>خطة اليوم</h3><div class="sub" id="planSub">${sc}/5 مكمّلين · دوز على أي حاجة باش تسجلها</div></div>
    </div>
    ${CHECKS.map(c => `
      <button class="check ${isOn(t, c.id) ? 'on' : ''}" data-check="${c.id}">
        <span class="box">${icon('check')}</span>
        <span class="grow"><span class="t">${c.t}</span><span class="s">${c.s}</span></span>
        <span class="val" style="color:var(--dim2)">${icon(c.ic)}</span>
      </button>`).join('')}
  </section>

  <section class="card stagger" data-act="go-train" role="button" tabindex="0">
    <div class="card-h">
      <div class="ico">${icon('dumbbell')}</div>
      <div class="grow"><h3>تمرين اليوم</h3><div class="sub">${esc(ns.sub)}</div></div>
      <span class="chip acc">جلسة ${esc(ns.id)}</span>
    </div>
    <div style="display:flex;align-items:center;gap:12px">
      <div class="grow">
        <div style="font-size:var(--t-lg);font-weight:600">${esc(ns.n)}</div>
        <div class="tiny muted" style="margin-top:3px">${ns.ex.length} تمرين · ${esc(ns.time)}</div>
      </div>
      <button class="btn btn-primary" data-act="start-session" data-day="${ns.id}">${icon('play')} بدا</button>
    </div>
  </section>

  <section class="card stagger" data-act="go-food" role="button" tabindex="0">
    <div class="card-h">
      <div class="ico">${icon('bowl')}</div>
      <div class="grow"><h3>الماكلة</h3><div class="sub">${fmt(tot.kcal)} من ${fmt(g.kcal)} سعرة</div></div>
      <span class="chip ${pLeft === 0 ? 'ok' : ''}">${pLeft === 0 ? 'البروتين كمل' : `باقي ${fmt(pLeft)}غ بروتين`}</span>
    </div>
    <div style="display:grid;gap:9px">
      <div>
        <div style="display:flex;justify-content:space-between;font-size:var(--t-xs);color:var(--dim);margin-bottom:5px">
          <span>سعرات</span><span class="n">${fmt(tot.kcal)} / ${fmt(g.kcal)}</span></div>
        <div class="bar-line"><i style="width:${Math.min(100, tot.kcal / g.kcal * 100)}%"></i></div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;font-size:var(--t-xs);color:var(--dim);margin-bottom:5px">
          <span>بروتين</span><span class="n">${fmt(tot.p)} / ${fmt(g.p)} غ</span></div>
        <div class="bar-line p"><i style="width:${Math.min(100, tot.p / g.p * 100)}%"></i></div>
      </div>
    </div>
  </section>

  <section class="card stagger" data-act="go-en" role="button" tabindex="0">
    <div class="card-h">
      <div class="ico">${icon('globe')}</div>
      <div class="grow"><h3>English · 15 دقيقة</h3><div class="sub">${enD ? 'سجلت هضرة اليوم' : 'ما سجلتيش هضرة اليوم'}</div></div>
      <span class="chip ${enD ? 'ok' : ''}">${enS} يوم</span>
    </div>
    <div class="prompt-q" style="margin:0">${esc(qOfDay(Math.max(1, dn)).q)}</div>
  </section>

  <section class="card stagger">
    <div class="card-h">
      <div class="ico">${icon('scale')}</div>
      <div class="grow"><h3>الوزن</h3><div class="sub">${w ? `آخر قياس ${fmtDate(w.d)}` : 'ما زال ما سجلتيش'}</div></div>
      ${wd ? `<span class="chip ${wd > 0 ? 'ok' : 'bad'}">${wd > 0 ? '+' : ''}${fmt(wd, 1)} كغ</span>` : ''}
    </div>
    <div style="display:flex;align-items:center;gap:14px">
      <div class="grow">
        <div style="display:flex;align-items:baseline;gap:6px">
          <b class="n" style="font-size:var(--t-3xl);font-weight:700;letter-spacing:-.02em">${w ? fmt(w.kg, 1) : '—'}</b>
          <span class="muted small">كغ</span>
        </div>
        <div class="tiny muted">الهدف ${fmt(S.data.profile.goalW)} كغ · بديت من ${fmt(S.data.profile.w0)}</div>
      </div>
      <button class="btn btn-soft btn-sm" data-act="add-weight">${icon('plus')} سجل</button>
    </div>
  </section>

  ${done ? `<section class="card stagger" style="border-color:color-mix(in srgb,var(--ok) 45%,transparent);background:linear-gradient(180deg,var(--ok-soft),var(--s1))">
    <div style="display:flex;gap:12px;align-items:center">
      <div style="width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:var(--ok-soft);color:var(--ok);flex:0 0 auto">${icon('trophy')}</div>
      <div class="grow"><h3 style="font-size:var(--t-md);font-weight:600">النهار كمل</h3>
      <div class="tiny muted">${ws7.sessions} جلسات هاد الأسبوع · معدل ${fmt(ws7.avgKcal)} سعرة</div></div>
    </div>
  </section>` : ''}

  <div class="sticky-note">صعود · 90 يوم · ${fmtDate(today())}</div>
  `;
}

export function mount(root) {
  fillRings(root);
  const el = $('#heroScore', root);
  if (el) animateNum(el, score(today()));
  $$('[data-check]', root).forEach(b => b.addEventListener('click', () => {
    const on = toggleCheck(today(), b.dataset.check);
    haptic(on ? 14 : 8);
    b.classList.toggle('on', on);
    const sc = score(today());
    const hs = $('#heroScore', root); if (hs) hs.textContent = sc;
    $$('.ring .fill', root).forEach(c => { c.style.strokeDashoffset = c.dataset.dash * (1 - sc / 5); });
    const ps = $('#planSub', root); if (ps) ps.textContent = `${sc}/5 مكمّلين · دوز على أي حاجة باش تسجلها`;
    if (on && sc === 5) { burst(30); toast('نهار كامل. مزيان والله 👏', 3000); }
    else if (on) toast('تسجل');
  }));

  $$('[data-loop]', root).forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.loop;
    const t = today();
    if (id === 'en') {
      if (!enDone(t)) { markEn(t, 5); haptic(12); toast('5 دقايق إنجليزية، تسجلات'); }
    } else if (!isOn(t, id)) {
      toggleCheck(t, id); haptic(14);
    }
    refresh();
  }));

  $$('[data-min]', root).forEach(b => b.addEventListener('click', () => {
    const y = addDays(today(), -1);
    markMin(y, b.dataset.min);
    haptic(12);
    toast(b.dataset.min === 'rest' ? 'نهار راحة. الستريك محفوظ' : '5 دقايق مشي. الستريك محفوظ');
    refresh();
  }));

  const aw = $('[data-act="add-weight"]', root);
  if (aw) aw.addEventListener('click', (e) => { e.stopPropagation(); weightSheet(); });
}

function refresh() {
  const m = document.getElementById('view');
  if (!m) return;
  m.innerHTML = render();
  m.classList.remove('page-in'); void m.offsetWidth; m.classList.add('page-in');
  fillRings(m);
  mount(m);
}

export function weightSheet() {
  const w = lastWeight();
  const v = w ? w.kg : S.data.profile.w0;
  openSheet('تسجيل الوزن', `
    <p class="small muted" style="margin-bottom:14px">سجل الوزن مرة فالأسبوع، نفس النهار ونفس الوقت، الصباح بلا ماكلة.</p>
    <div style="display:grid;justify-items:center;gap:10px;margin:8px 0 18px">
      <div class="stepper" style="width:220px">
        <button data-w="-0.1">${icon('minus')}</button>
        <div class="v"><span id="wVal" class="n">${fmt(v, 1)}</span><small>كغ</small></div>
        <button data-w="0.1">${icon('plus')}</button>
      </div>
      <div class="tiny muted">الهدف: ${fmt(S.data.profile.goalW)} كغ</div>
    </div>
    <button class="btn btn-primary block" id="wSave">${icon('check')} سجل الوزن</button>
  `, body => {
    let val = v;
    const out = $('#wVal', body);
    $$('[data-w]', body).forEach(b => b.addEventListener('click', () => {
      val = Math.round((val + parseFloat(b.dataset.w)) * 10) / 10;
      out.textContent = fmt(val, 1); haptic(6);
    }));
    $('#wSave', body).addEventListener('click', () => {
      addWeight(val); toast('تسجل الوزن');
      document.querySelector('#sheet .sheet-head .icon-btn').click();
      const v2 = document.querySelector('#view');
      if (v2) window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
  });
}
