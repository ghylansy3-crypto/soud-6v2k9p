/* صعود — التقدم */
import { $, $$, icon, esc, fmt, haptic, toast, openSheet, today, addDays, diffDays, fmtDate, fmtDateShort } from '../core.js';
import { S, score, dayDone, streak, weekStreak, dayNumber, addMeas, sessionsOf } from '../store.js';

export const title = () => 'التقدم';
export const sub = () => {
  const dn = dayNumber();
  return `${dn} يوم من 90 · ${dn ? Math.round(doneRatio() * 100) : 0}% التزام`;
};
const doneRatio = () => {
  const dn = Math.max(1, dayNumber());
  let n = 0;
  for (let i = 0; i < dn; i++) if (dayDone(addDays(S.data.start, i))) n++;
  return n / dn;
};

function chart() {
  const w = S.data.weights;
  if (w.length < 2) {
    return `<div class="empty"><div class="art">${icon('chart')}</div><b>الرسم كيبدا من جوج قياسات</b>
      <p>سجل الوزن مرة فالأسبوع، ونفس الوقت، وكيبان هنا الخط ديالك.</p></div>`;
  }
  const W = 320, H = 132, pad = 14;
  const vals = w.map(x => x.kg);
  const goal = S.data.profile.goalW;
  const min = Math.min(...vals, goal) - 0.6, max = Math.max(...vals, goal) + 0.6;
  const x = i => pad + (i * (W - pad * 2)) / (w.length - 1);
  const y = v => H - pad - ((v - min) / (max - min)) * (H - pad * 2);
  const line = w.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.kg).toFixed(1)}`).join(' ');
  const area = `${line} L${x(w.length - 1).toFixed(1)},${H - pad} L${pad},${H - pad} Z`;
  const gy = y(goal);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="رسم الوزن">
    <defs><linearGradient id="wgrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffa64d" stop-opacity=".28"/>
      <stop offset="100%" stop-color="#ffa64d" stop-opacity="0"/>
    </linearGradient></defs>
    <line class="grid" x1="${pad}" y1="${H - pad}" x2="${W - pad}" y2="${H - pad}"/>
    <line class="goal" x1="${pad}" y1="${gy}" x2="${W - pad}" y2="${gy}"/>
    <path class="area" d="${area}"/>
    <path class="line" d="${line}"/>
    ${w.map((p, i) => `<circle class="dot" cx="${x(i).toFixed(1)}" cy="${y(p.kg).toFixed(1)}" r="3.2"/>`).join('')}
    <text class="lbl" x="${W / 2}" y="${gy - 6}" text-anchor="middle">الهدف ${fmt(goal)} كغ</text>
    <text class="lbl" x="${pad}" y="${H - 1}" text-anchor="start">${fmtDateShort(w[0].d)}</text>
    <text class="lbl" x="${W - pad}" y="${H - 2}" text-anchor="end">${fmtDateShort(w[w.length - 1].d)}</text>
  </svg>`;
}

function heat() {
  const start = S.data.start, t = today();
  const months = [0, 1, 2].map(mi => {
    const cells = [];
    for (let i = mi * 30; i < mi * 30 + 30; i++) {
      const k = addDays(start, i);
      const future = diffDays(t, k) > 0;
      const sc = score(k);
      const lvl = future ? 0 : sc === 0 ? 0 : sc <= 2 ? 1 : sc === 3 ? 2 : sc === 4 ? 3 : 4;
      cells.push(`<i style="--i:${i}" data-l="${lvl}" data-future="${future ? 1 : 0}" data-today="${k === t ? 1 : 0}" title="${k} · ${sc}/5"></i>`);
    }
    return `<div style="margin-bottom:10px">
      <div class="tiny muted" style="margin-bottom:5px">الشهر ${mi + 1} · نهار ${mi * 30 + 1}–${mi * 30 + 30}</div>
      <div class="heat">${cells.join('')}</div></div>`;
  }).join('');
  return months + `<div style="display:flex;align-items:center;gap:6px;justify-content:flex-end;margin-top:2px" class="tiny muted">
      <span>أقل</span>${[0,1,2,3,4].map(l => `<i style="width:10px;height:10px;border-radius:3px;background:${l === 0 ? 'var(--s3)' : `color-mix(in srgb,var(--sec) ${l * 26}%,var(--s3))`}"></i>`).join('')}<span>أكثر</span></div>`;
}

function weeklyBars() {
  const t = today();
  const weeks = [];
  for (let i = 5; i >= 0; i--) {
    const wStart = addDays(t, -7 * i);
    let n = 0;
    for (let d = 0; d < 7; d++) {
      const k = addDays(wStart, d);
      if (diffDays(t, k) > 0) continue;
      if (S.data.sessions.some(s => s.d === k)) n++;
    }
    weeks.push({ label: i === 0 ? 'هاد' : '-' + i, n });
  }
  const max = Math.max(3, ...weeks.map(w => w.n));
  return `<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;align-items:end;height:96px">
    ${weeks.map(w => `<div style="display:grid;justify-items:center;gap:6px;align-items:end;height:100%">
      <div style="width:100%;border-radius:7px 7px 4px 4px;background:${w.n ? 'linear-gradient(180deg,var(--sec),var(--sec-2))' : 'var(--s3)'};
        height:${Math.max(6, (w.n / max) * 100)}%;min-height:6px;transition:height .5s var(--e-out)"></div>
      <span class="tiny muted n">${w.n}</span>
    </div>`).join('')}
  </div>
  <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-top:6px">
    ${weeks.map(w => `<span class="tiny muted" style="text-align:center">${w.label}</span>`).join('')}
  </div>`;
}

export function render() {
  const t = today();
  const st = streak();
  const w = S.data.weights;
  const last = w[w.length - 1];
  const first = w[0];
  const delta = w.length > 1 ? Math.round((last.kg - first.kg) * 10) / 10 : 0;
  const dn = dayNumber();
  const meas = S.data.meas;
  const mLast = meas[meas.length - 1];
  const mFirst = meas[0];
  const ses = S.data.sessions.length;

  return `
  <section class="card hero stagger">
    <div class="card-h">
      <div class="ico">${icon('scale')}</div>
      <div class="grow"><h3>الوزن</h3><div class="sub">${last ? `آخر قياس ${fmtDate(last.d)}` : 'ما زال بلا قياس'}</div></div>
      <button class="btn btn-sm btn-soft" data-act="add-weight">${icon('plus')} سجل</button>
    </div>
    ${last ? `<div style="display:flex;align-items:baseline;gap:10px;margin-bottom:6px">` : ''}
      <b class="n" style="font-size:${last ? 'var(--t-4xl)' : 'var(--t-2xl)'};font-weight:700;letter-spacing:-.03em;line-height:1.1;color:${last ? 'var(--fg)' : 'var(--dim2)'}">${last ? fmt(last.kg, 1) : '—'}</b>
      ${last ? '<span class="muted small">كغ</span>' : ''}
      ${delta ? `<span class="chip ${delta > 0 ? 'ok' : 'bad'}">${delta > 0 ? '+' : ''}${fmt(delta, 1)} كغ</span>` : ''}
    ${last ? '</div>' : ''}
    ${chart()}
  </section>

  <section class="card stagger">
    <div class="card-h">
      <div class="ico">${icon('calendar')}</div>
      <div class="grow"><h3>90 يوم</h3><div class="sub">${dn}/90 · كل مربع نهار</div></div>
      <span class="chip acc">${Math.round(doneRatio() * 100)}%</span>
    </div>
    ${heat()}
  </section>

  <section class="card stagger">
    <div class="kpis" style="grid-template-columns:1fr 1fr">
      <div class="kpi"><b class="n">${st.run}</b><span>ستريك دابا</span><em>أحسن: ${Math.max(st.run, S.data.best.streak || 0)}</em></div>
      <div class="kpi"><b class="n">${weekStreak()}</b><span>أسابيع متتالية</span><em>جلسة وحدة كتحفظ الأسبوع</em></div>
      <div class="kpi"><b class="n">${ses}</b><span>جلسة</span><em>من ${dn || 1} نهار</em></div>
      <div class="kpi"><b class="n">${Math.round(doneRatio() * 100)}%</b><span>التزام</span><em>${dn ? Math.round(doneRatio() * dn) : 0} نهار كامل</em></div>
    </div>
  </section>

  <section class="card stagger">
    <div class="card-h"><div class="ico">${icon('chart')}</div><div class="grow"><h3>الجلسات فالأسبوع</h3><div class="sub">6 أسابيع اللي فاتو</div></div></div>
    ${weeklyBars()}
  </section>

  <section class="card stagger">
    <div class="card-h">
      <div class="ico">${icon('ruler')}</div>
      <div class="grow"><h3>القياسات</h3><div class="sub">${mLast ? `آخر قياس ${fmtDate(mLast.d)}` : 'الصدر والدراع والخصر'}</div></div>
      <button class="btn btn-sm" data-meas>${icon('plus')} قيس</button>
    </div>
    ${mLast ? `<div class="kpis">
      ${['chest', 'arm', 'waist'].map(k => {
        const labels = { chest: 'الصدر', arm: 'الدراع', waist: 'الخصر' };
        const v = mLast[k] || 0, v0 = (mFirst && mFirst[k]) || v;
        const d = Math.round((v - v0) * 10) / 10;
        return `<div class="kpi"><b class="n">${v ? fmt(v, 1) : '—'}</b><span>${labels[k]} (سم)</span>${d ? `<em class="n">${d > 0 ? '+' : ''}${fmt(d, 1)}</em>` : ''}</div>`;
      }).join('')}
    </div>` : `<div class="empty"><div class="art">${icon('ruler')}</div><b>ما زال بلا قياسات</b>
      <p>الصدر والدراع كيتقاسو مرة فالأسبوعين. هادي الطريقة الوحيدة باش تشوف العضلة وهي كتزيد.</p></div>`}
  </section>

  <section class="card stagger">
    <div class="card-h"><div class="ico">${icon('book')}</div><div class="grow"><h3>علاش كيتقاس هكا</h3></div></div>
    <div class="small muted" style="line-height:1.7">الوزن بوحدو كيغلط: كيقدر يطلع من الما ولا الأكل. الوزن + القياسات + الأرقام فالتمرين = الصورة الكاملة. القياس مرة فالأسبوعين، نفس الوقت.</div>
  </section>
  `;
}

export function mount(root) {
  $$('[data-meas]', root).forEach(b => b.addEventListener('click', measSheet));
}

export function measSheet() {
  const last = S.data.meas[S.data.meas.length - 1] || {};
  openSheet('القياسات', `
    <p class="small muted" style="margin-bottom:14px">قيس الصدر فأعرض بلاصة، الدراع مشدود، والخصر فوق السرّة. نفس البلاصة كل مرة.</p>
    ${[['chest', 'الصدر'], ['arm', 'الدراع'], ['waist', 'الخصر']].map(([k, n]) => `
      <div class="field"><label>${n} (سم)</label>
        <div class="stepper"><button data-m="-0.5" data-k="${k}">${icon('minus')}</button>
        <div class="v"><span data-v="${k}" class="n">${last[k] || 0}</span><small>سم</small></div>
        <button data-m="0.5" data-k="${k}">${icon('plus')}</button></div></div>`).join('')}
    <button class="btn btn-primary block" id="mSave">${icon('check')} سجل</button>
  `, body => {
    const vals = { chest: last.chest || 0, arm: last.arm || 0, waist: last.waist || 0 };
    $$('[data-m]', body).forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.k;
      vals[k] = Math.max(0, Math.round((vals[k] + parseFloat(b.dataset.m)) * 10) / 10);
      $(`[data-v="${k}"]`, body).textContent = vals[k];
      haptic(5);
    }));
    $('#mSave', body).addEventListener('click', () => {
      addMeas(vals);
      document.querySelector('#sheet .sheet-head .icon-btn').click();
      toast('تسجلو القياسات');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
  });
}
