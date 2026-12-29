/* صعود — التمرين */
import { $, $$, icon, esc, fmt, haptic, toast, openSheet, burst, fmtDate, today, addDays, diffDays, ring, fillRings } from '../core.js';
import { S, logSession, lastSets, pr, sessionsOf, totalVolume, isOn, setCheck } from '../store.js';
import { EX, PROGRAM, POSTURE, PROG_RULES, WARMUP, COOLDOWN, SESSION_NOTE } from '../data/workouts.js';
import { nextSession } from './today.js';

export const title = () => 'التمرين';
export const sub = () => {
  const ns = nextSession();
  return `الجلسة الجاية: ${ns.n} · ${S.data.sessions.length} جلسات مسجلة`;
};

function sessionCard(p, isNext) {
  return `<button class="session-card ${isNext ? 'next' : ''}" data-open-session="${p.id}">
    <div style="display:flex;align-items:center;gap:8px">
      <span class="chip ${isNext ? 'acc' : ''}" style="height:22px">${p.id}</span>
      ${isNext ? '<span class="tiny" style="color:var(--sec);font-weight:600;margin-inline-start:auto">الجاية</span>' : ''}
    </div>
    <div class="nm">${esc(p.n.split('·')[1] ? p.n.split('·')[1].trim() : p.n)}</div>
    <div class="mt">${esc(p.sub)}</div>
    <div class="mt" style="margin-top:auto;display:flex;gap:8px;align-items:center">
      ${icon('clock')}<span class="n">${esc(p.time)}</span></div>
  </button>`;
}

export function render() {
  const ns = nextSession();
  const _y = addDays(today(), -1);
  const _missed = diffDays(S.data.start, _y) >= 0 && !isOn(_y, 'workout') && (S.data.sessions || []).length > 0;
  const n = S.data.sessions.length;
  const vol = totalVolume();
  const prs = Object.keys(EX).map(id => ({ id, p: pr(id) })).filter(x => x.p).sort((a, b) => b.p.e1 - a.p.e1).slice(0, 5);
  const postureDone = isOn(today(), 'workout');

  return `
  <section class="card hero stagger">
    <div class="card-h">
      <div class="ico">${icon('dumbbell')}</div>
      <div class="grow"><h3>الجلسة الجاية</h3><div class="sub">${esc(SESSION_NOTE[ns.id])}</div></div>
    </div>
    ${_missed ? `<div class="chip acc" style="margin-bottom:10px">${icon('refresh')} عوضنا أمس، بلا زيادة فالوزن</div>` : ''}
    <div style="display:flex;align-items:center;gap:14px">
      <div class="grow">
        <div style="font-size:var(--t-xl);font-weight:700;letter-spacing:-.01em">${esc(ns.n)}</div>
        <div class="tiny muted" style="margin-top:4px">${ns.ex.length} تمرين · ${esc(ns.time)} · راحة 48 ساعة بين الجلسات</div>
      </div>
      <button class="btn btn-primary" data-act="start-session" data-day="${ns.id}">${icon('play')} بدا</button>
    </div>
    <div class="divider"></div>
    <div class="kpis">
      <div class="kpi"><b class="n">${n}</b><span>جلسة مسجلة</span></div>
      <div class="kpi"><b class="n">${fmt(vol)}</b><span>كغ فالوزن الكلي</span></div>
      <div class="kpi"><b class="n">${prs.length}</b><span>أرقام قياسية</span></div>
    </div>
  </section>

  <section class="card stagger">
    <div class="card-h"><div class="grow"><h3>البرنامج</h3><div class="sub">3 أيام فالأسبوع · A / B / C</div></div></div>
    <div class="session-row">
      ${PROGRAM.map(p => sessionCard(p, p.id === ns.id)).join('')}
    </div>
    <div class="tiny muted" style="margin-top:10px;line-height:1.6">${esc(PROG_RULES[0])}</div>
  </section>

  <section class="card stagger">
    <div class="card-h">
      <div class="ico">${icon('target')}</div>
      <div class="grow"><h3>التصحيح اليومي</h3><div class="sub">6 دقايق · كل نهار، حتى فنهار الراحة</div></div>
    </div>
    ${POSTURE.map(id => {
      const e = EX[id];
      return `<button class="row" data-ex="${id}">
        <span class="ico">${icon('refresh')}</span>
        <span class="grow"><span class="t">${esc(e.n)}</span><span class="s">${esc(e.mus)} · 3×15-20</span></span>
        <span class="chev">${icon('chev')}</span></button>`;
    }).join('')}
    <div class="tiny muted" style="margin-top:8px;line-height:1.6">هادو كيخدمو على ميلان الكتف للقدام. الدليل كيقول إنهم كيحسنو الوضعية، ولكن ماشي علاج مضمون، دونك كيدخلو مع التمرين ماشي بلاصتو.</div>
  </section>

  <section class="card stagger">
    <div class="card-h"><div class="ico">${icon('bolt')}</div><div class="grow"><h3>التسخين</h3><div class="sub">5 دقايق قبل كل جلسة، ماشي اختياري</div></div></div>
    ${WARMUP.map(w => `<div class="row"><span class="ico">${icon(w.ic)}</span>
      <span class="grow"><span class="t">${esc(w.n)}</span><span class="s">${esc(w.d)}</span></span></div>`).join('')}
  </section>

  <section class="card stagger">
    <div class="card-h"><div class="ico">${icon('trophy')}</div><div class="grow"><h3>الأرقام القياسية</h3><div class="sub">أحسن سيت لكل تمرين (1RM تقديري)</div></div></div>
    ${prs.length ? prs.map(x => `<div class="row">
        <span class="grow"><span class="t">${esc(EX[x.id].n)}</span><span class="s">${fmtDate(x.p.d)}</span></span>
        <span class="end n">${fmt(x.p.w, 1)} كغ × ${x.p.r}</span></div>`).join('')
      : `<div class="empty"><div class="art">${icon('trophy')}</div><b>ما زال بلا أرقام</b>
         <p>أول جلسة كتفتح هاد القسم. الوزن اللي كتسجل كيبان هنا مع التقدم.</p></div>`}
  </section>

  <section class="card stagger">
    <div class="card-h"><div class="ico">${icon('book')}</div><div class="grow"><h3>قواعد التقدم</h3></div></div>
    <ul class="steps">${PROG_RULES.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
  </section>

  <div class="sticky-note">الجلسات كتتسجل فالتليفون ديالك · بلا إنترنت</div>
  `;
}

export function mount(root) {
  $$('[data-open-session]', root).forEach(b => b.addEventListener('click', () => {
    location.hash = '#/session/' + b.dataset.openSession;
  }));
  $$('[data-ex]', root).forEach(b => b.addEventListener('click', () => exSheet(b.dataset.ex)));
}

export function exSheet(id) {
  const e = EX[id]; if (!e) return;
  const p = pr(id), last = lastSets(id);
  openSheet(e.n, `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
      <span class="chip acc">${esc(e.mus)}</span>
      <span class="chip">${esc(e.eq)}</span>
      ${p ? `<span class="chip ok">أحسن: ${fmt(p.w, 1)}كغ × ${p.r}</span>` : ''}
    </div>
    <div class="eyebrow" style="margin-bottom:8px">كيفاش كيتدار</div>
    <ul class="steps" style="margin-bottom:16px">${e.how.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
    <div class="eyebrow" style="margin-bottom:8px">الأغلاط</div>
    <ul class="steps" style="margin-bottom:16px">${e.wrong.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
    <div class="card flat" style="margin:0 0 12px">
      <div class="tiny muted" style="margin-bottom:4px">التقدم</div>
      <div class="small">${esc(e.prog)}</div>
    </div>
    ${last ? `<div class="tiny muted">آخر مرة: ${last.map(s => `${fmt(s.w, 1)}×${s.r}`).join(' · ')}</div>` : ''}
    <button class="btn btn-primary block" style="margin-top:16px" data-act="close-sheet">${icon('check')} فهمت</button>
  `);
}

/* ================= session runner ================= */
let runner = null;

function suggestWeight(id) {
  const last = lastSets(id);
  if (last && last.length) return last[0].w || 0;
  return EX[id] && EX[id].start ? EX[id].start : 0;
}
function suggestReps(reps) {
  const lo = parseInt(String(reps).split('-')[0]) || 10;
  return lo;
}

export function renderSession(dayId) {
  const prog = PROGRAM.find(p => p.id === dayId) || PROGRAM[0];
  return `
  <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px" class="stagger">
    <button class="btn-icon" data-act="back" aria-label="رجع">${icon('arrowLeft')}</button>
    <div class="grow">
      <div class="eyebrow">جلسة ${prog.id}</div>
      <div style="font-size:var(--t-lg);font-weight:700">${esc(prog.n)}</div>
    </div>
    <span class="chip acc n">${prog.ex.length} تمرين</span>
  </div>
  <div class="card flat pad-sm stagger" style="margin-bottom:14px">
    <div style="display:flex;gap:10px;align-items:center">
      <div style="color:var(--sec)">${icon('bolt')}</div>
      <div class="tiny muted" style="flex:1">قبل ما تبدا: 5 دقايق تسخين. السيت الأول خليه خفيف.</div>
    </div>
  </div>
  ${prog.ex.map((x, i) => {
    const e = EX[x.id];
    const last = lastSets(x.id);
    return `<div class="ex-card stagger" data-ex-card="${x.id}">
      <button class="ex-head" data-toggle-ex="${x.id}">
        <span class="idx n">${i + 1}</span>
        <span class="grow"><span class="nm">${esc(e.n)}</span>
          <span class="mt">${esc(e.mus)}${last ? ` · آخر مرة <span class="n">${last.map(s => fmt(s.w, 1) + '×' + s.r).join('، ')}</span>` : ''}</span></span>
        <span class="tgt n">${x.sets}×${esc(x.reps)}</span>
      </button>
      <div class="ex-body hidden" data-body="${x.id}">
        <div class="set-table" data-sets="${x.id}"></div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-sm" data-addset="${x.id}" style="flex:1">${icon('plus')} سيت</button>
          <button class="btn btn-sm" data-exinfo="${x.id}">${icon('info')} الطريقة</button>
        </div>
      </div>
    </div>`;
  }).join('')}
  <div style="display:grid;gap:10px;margin-top:16px">
    <button class="btn btn-primary block" id="finishSession">${icon('check')} سالي الجلسة</button>
    <button class="btn btn-ghost block" data-act="back">رجع بلا ما تسجل</button>
  </div>
  `;
}

export function mountSession(root, dayId) {
  const prog = PROGRAM.find(p => p.id === dayId) || PROGRAM[0];
  runner = { prog, sets: {}, start: Date.now() };
  prog.ex.forEach(x => {
    const n = x.sets;
    runner.sets[x.id] = Array.from({ length: n }, () => ({ w: suggestWeight(x.id), r: suggestReps(x.reps), done: false }));
  });

  const draw = (id) => {
    const host = $(`[data-sets="${id}"]`, root); if (!host) return;
    const arr = runner.sets[id];
    host.innerHTML = `<div class="set-line"><span></span><span class="hd">كغ</span><span class="hd">تكرار</span><span class="hd">✓</span></div>` +
      arr.map((s, i) => `<div class="set-line">
        <span class="n">${i + 1}</span>
        <div class="stepper" style="height:38px">
          <button data-inc="w" data-ex="${id}" data-i="${i}" data-d="-1.25">${icon('minus')}</button>
          <div class="v" style="font-size:var(--t-sm)">${fmt(s.w, 2).replace(/\.?0+$/, '')}</div>
          <button data-inc="w" data-ex="${id}" data-i="${i}" data-d="1.25">${icon('plus')}</button>
        </div>
        <div class="stepper" style="height:38px">
          <button data-inc="r" data-ex="${id}" data-i="${i}" data-d="-1">${icon('minus')}</button>
          <div class="v" style="font-size:var(--t-sm)">${s.r}</div>
          <button data-inc="r" data-ex="${id}" data-i="${i}" data-d="1">${icon('plus')}</button>
        </div>
        <button class="btn-icon" style="width:34px;height:34px;border-radius:10px;${s.done ? 'background:var(--ok-soft);color:var(--ok);border-color:transparent' : ''}"
          data-done="${id}" data-i="${i}">${icon('check')}</button>
      </div>`).join('');
  };

  prog.ex.forEach(x => draw(x.id));

  root.addEventListener('click', e => {
    const t = e.target.closest('[data-toggle-ex]');
    if (t) {
      const id = t.dataset.toggleEx;
      const body = $(`[data-body="${id}"]`, root);
      const isHidden = body.classList.contains('hidden');
      $$('.ex-body', root).forEach(b => b.classList.add('hidden'));
      if (isHidden) { body.classList.remove('hidden'); haptic(6); }
      return;
    }
    const inc = e.target.closest('[data-inc]');
    if (inc) {
      const { ex, i, d } = inc.dataset;
      const s = runner.sets[ex][+i];
      if (inc.dataset.inc === 'w') s.w = Math.max(0, Math.round((s.w + parseFloat(d)) * 100) / 100);
      else s.r = Math.max(1, s.r + parseInt(d));
      haptic(5); draw(ex); return;
    }
    const dn = e.target.closest('[data-done]');
    if (dn) {
      const { done: ex, i } = dn.dataset;
      const s = runner.sets[ex][+i];
      s.done = !s.done;
      haptic(s.done ? 16 : 8);
      draw(ex);
      if (s.done) {
        const x = prog.ex.find(y => y.id === ex);
        const total = runner.sets[ex].length;
        const allDone = runner.sets[ex].every(y => y.done);
        if (allDone) toast(`كملت ${EX[ex].n} · ${total} سيت`);
        restTimer(x.rest || 90);
      }
      return;
    }
    const add = e.target.closest('[data-addset]');
    if (add) {
      const id = add.dataset.addset;
      const arr = runner.sets[id];
      arr.push(Object.assign({}, arr[arr.length - 1], { done: false }));
      draw(id); haptic(8); return;
    }
    const info = e.target.closest('[data-exinfo]');
    if (info) { exSheet(info.dataset.exinfo); return; }
  });

  $('#finishSession', root).addEventListener('click', () => {
    const sets = {};
    Object.entries(runner.sets).forEach(([id, arr]) => {
      const done = arr.filter(s => s.done);
      if (done.length) sets[id] = done.map(s => ({ w: s.w, r: s.r }));
    });
    const anyDone = Object.keys(sets).length;
    if (!anyDone) { toast('ما سجلتيش حتى سيت. دوز على ✓ من بعد ما تسالي السيت.'); return; }
    logSession(prog.id, sets);
    burst(34);
    toast('الجلسة تسجلت 💪', 2600);
    setTimeout(() => { location.hash = '#/train'; }, 700);
  });

  function restTimer(sec) {
    let el = $('#restBar', root);
    if (!el) {
      el = document.createElement('div');
      el.id = 'restBar'; el.className = 'rest-timer';
      el.innerHTML = `<div style="color:var(--sec)">${icon('clock')}</div>
        <div class="grow"><div class="tiny muted">راحة</div>
        <div class="n" id="restNum" style="font-size:var(--t-lg);font-weight:700">0:00</div></div>
        <button class="btn btn-sm" id="restSkip">تخطى</button>`;
      root.appendChild(el);
    }
    let left = sec;
    const num = $('#restNum', el);
    const paint = () => { num.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); };
    paint();
    clearInterval(el._t);
    el._t = setInterval(() => {
      left--;
      if (left <= 0) {
        clearInterval(el._t);
        try { navigator.vibrate && navigator.vibrate([120, 60, 120]); } catch (e) {}
        toast('الراحة كملت، السيت اللي جاي');
        el.remove();
        return;
      }
      paint();
    }, 1000);
    $('#restSkip', el).onclick = () => { clearInterval(el._t); el.remove(); };
  }
}
