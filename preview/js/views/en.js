/* صعود — English */
import { $, $$, icon, esc, fmt, haptic, toast, openSheet, speak, today, ring, fillRings } from '../core.js';
import { S, enDone, markEn, enStreak, delMistake, dayNumber } from '../store.js';
import { EN_PHASES, EN_TIPS, EN_PHRASES, EN_COMMON, qOfDay, tipOfDay } from '../data/english.js';

export const title = () => 'English';
export const sub = () => {
  const d = Math.max(1, dayNumber());
  const ph = EN_PHASES.find(p => d >= p.from && d <= p.to) || EN_PHASES[0];
  return `${ph.n} · ${enDone(today()) ? 'سجلت اليوم' : 'باقي عليك اليوم'}`;
};

export function render() {
  const d = Math.max(1, dayNumber());
  const ph = EN_PHASES.find(p => d >= p.from && d <= p.to) || EN_PHASES[0];
  const inPhase = d - ph.from + 1, phaseLen = ph.to - ph.from + 1;
  const q = qOfDay(d), tip = tipOfDay(d);
  const done = enDone(today());
  const st = enStreak();

  return `
  <section class="card hero stagger">
    <div class="hero-top">
      <div class="grow">
        <div class="eyebrow">${esc(ph.n)}</div>
        <div class="greet">النهار <span class="n">${d}</span> من <span class="n">90</span></div>
        <div class="hero-note">${esc(ph.d)}</div>
      </div>
      <div class="hero-ring" style="position:relative">
        ${ring(inPhase / phaseLen, 104, 9)}
        <div class="ring-in"><b class="n">${inPhase}</b><span>من ${phaseLen}</span></div>
      </div>
    </div>
    <div class="divider"></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <span class="chip acc">${icon('flame')} ${st} يوم متتالي</span>
      <span class="chip">${icon('clock')} 15 دقيقة</span>
      <span class="chip ${done ? 'ok' : ''}">${done ? 'سجلت اليوم' : 'ما سجلتيش'}</span>
    </div>
  </section>

  <section class="card stagger">
    <div class="card-h">
      <div class="ico">${icon('globe')}</div>
      <div class="grow"><h3>سؤال اليوم</h3><div class="sub">هضر 15 دقيقة · بلا ما توقف</div></div>
      <button class="btn-icon" data-say="${esc(q.q)}" aria-label="سمع">${icon('volume')}</button>
    </div>
    <div class="prompt-q">${esc(q.q)}</div>
    <div class="small muted" style="margin-bottom:8px">${esc(q.h)}</div>
    <div class="eyebrow" style="margin:12px 0 4px">جمل تبدا بيهم</div>
    ${q.e.map(s => `<div class="say"><div class="t">${esc(s)}</div>
      <button data-say="${esc(s)}" aria-label="سمع">${icon('volume')}</button></div>`).join('')}
  </section>

  <section class="card stagger">
    <div class="card-h">
      <div class="ico">${icon('mic')}</div>
      <div class="grow"><h3>سجل صوتك</h3><div class="sub">التسجيل كيبقى فالتليفون ديالك برك</div></div>
    </div>
    <div class="rec-wrap">
      <button class="rec-btn" id="recBtn" aria-label="بدا التسجيل">${icon('mic')}</button>
      <div class="n" id="recTime" style="font-size:var(--t-lg);font-weight:700">0:00</div>
      <div class="tiny muted" id="recHint" style="text-align:center;max-width:30ch">دوس وابدا تهضر — بالإنجليزية، بلا ما تترجم</div>
      <audio id="recAudio" controls class="hidden" style="width:100%;margin-top:8px"></audio>
    </div>
    <div class="btn-row" style="margin-top:14px">
      <button class="btn btn-primary" id="enDone">${icon('check')} ${done ? 'سجلت اليوم' : 'سجلت 15 دقيقة'}</button>
    </div>
  </section>

  <section class="card stagger">
    <div class="card-h"><div class="ico">${icon('sparkle')}</div><div class="grow"><h3>نصيحة اليوم</h3></div></div>
    <div style="font-size:var(--t-md);font-weight:600;margin-bottom:4px">${esc(tip.t)}</div>
    <div class="small muted" style="line-height:1.7">${esc(tip.d)}</div>
  </section>

  <section class="card stagger">
    <div class="card-h"><div class="ico">${icon('book')}</div><div class="grow"><h3>عبارات كتستعمل كل نهار</h3><div class="sub">دوز على السماعة وسمع، من بعد عاود</div></div></div>
    ${EN_PHRASES.slice(0, 8).map(p => `<div class="say" style="padding:9px 0;border-bottom:1px solid var(--line)">
      <div class="t"><div>${esc(p.en)}</div><div class="tiny muted" style="direction:rtl;text-align:right;margin-top:2px">${esc(p.ar)}</div></div>
      <button data-say="${esc(p.en)}" aria-label="سمع">${icon('volume')}</button></div>`).join('')}
    <button class="btn btn-sm block" id="morePhrases" style="margin-top:12px">شوف كل العبارات (${EN_PHRASES.length})</button>
  </section>

  <section class="card stagger">
    <div class="card-h"><div class="ico">${icon('x')}</div><div class="grow"><h3>أغلاط الدارجة</h3><div class="sub">أغلاط كيديروها الناس بحالنا</div></div></div>
    ${EN_COMMON.slice(0, 5).map(m => `<div class="row">
      <span class="grow"><span class="t" style="direction:ltr;text-align:left">${esc(m.w)} → ${esc(m.r)}</span>
      <span class="s">${esc(m.why)}</span></span></div>`).join('')}
    <button class="btn btn-sm block" id="moreMistakes" style="margin-top:10px">شوف كلشي (${EN_COMMON.length})</button>
  </section>

  <section class="card stagger">
    <div class="card-h"><div class="ico">${icon('bookmark')}</div>
      <div class="grow"><h3>الغلطات ديالي</h3><div class="sub">${S.data.mistakes.length} مسجلين</div></div></div>
    ${S.data.mistakes.length ? S.data.mistakes.slice(0, 8).map(m => `<div class="row">
      <span class="grow"><span class="t" style="direction:ltr;text-align:left">${esc(m.t)}</span>
      ${m.fix ? `<span class="s" style="direction:ltr;text-align:left">✓ ${esc(m.fix)}</span>` : ''}</span>
      <button class="btn-icon" style="width:28px;height:28px" data-delm="${m.id}">${icon('x')}</button></div>`).join('')
      : `<div class="empty"><div class="art">${icon('bookmark')}</div><b>ما زال بلا غلطات</b>
        <p>من الشات، دوس «صحح ليا» و«زيدهم فالغلطات» باش يتسجلو هنا وترجع ليهم.</p></div>`}
  </section>
  `;
}

export function mount(root) {
  fillRings(root);
  $$('[data-say]', root).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); speak(b.dataset.say); }));

  const mp = $('#morePhrases', root);
  if (mp) mp.addEventListener('click', () => {
    openSheet('العبارات', EN_PHRASES.map(p => `<div class="say" style="padding:10px 0;border-bottom:1px solid var(--line)">
      <div class="t"><div>${esc(p.en)}</div>
      <div class="tiny muted" style="direction:rtl;text-align:right;margin-top:2px">${esc(p.ar)} · ${esc(p.when)}</div></div>
      <button data-say="${esc(p.en)}" aria-label="سمع">${icon('volume')}</button></div>`).join(''), body => {
      $$('[data-say]', body).forEach(b => b.addEventListener('click', () => speak(b.dataset.say)));
    });
  });
  const mm = $('#moreMistakes', root);
  if (mm) mm.addEventListener('click', () => {
    openSheet('أغلاط شائعة', EN_COMMON.map(m => `<div class="row">
      <span class="grow"><span class="t" style="direction:ltr;text-align:left">${esc(m.w)} → ${esc(m.r)}</span>
      <span class="s">${esc(m.why)}</span></span></div>`).join(''));
  });
  $$('[data-delm]', root).forEach(b => b.addEventListener('click', () => {
    delMistake(b.dataset.delm); toast('تحيد'); window.dispatchEvent(new HashChangeEvent('hashchange'));
  }));

  const dn = $('#enDone', root);
  if (dn) dn.addEventListener('click', () => {
    markEn(today(), 15); haptic(16); toast('تسجل. هادي 15 دقيقة كتفرق.');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

  const btn = $('#recBtn', root), timeEl = $('#recTime', root), hint = $('#recHint', root), audio = $('#recAudio', root);
  let rec = null, chunks = [], timer = null, secs = 0, stream = null;
  if (btn) btn.addEventListener('click', async () => {
    if (rec && rec.state === 'recording') { rec.stop(); return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      rec = new MediaRecorder(stream);
      chunks = [];
      rec.ondataavailable = e => chunks.push(e.data);
      rec.onstop = () => {
        clearInterval(timer);
        btn.classList.remove('rec'); btn.innerHTML = icon('mic');
        const blob = new Blob(chunks, { type: 'audio/webm' });
        audio.src = URL.createObjectURL(blob); audio.classList.remove('hidden');
        hint.textContent = 'سمع التسجيل. عاود ديرو مرة أخرى إلا بغيت.';
        stream.getTracks().forEach(t => t.stop());
        if (secs >= 60) { markEn(today(), Math.round(secs / 60)); toast('تسجل الصوت'); }
      };
      rec.start();
      secs = 0; timeEl.textContent = '0:00';
      btn.classList.add('rec'); btn.innerHTML = icon('stop');
      hint.textContent = 'كنسجل… هضر بلا ما توقف';
      timer = setInterval(() => {
        secs++;
        timeEl.textContent = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
      }, 1000);
      haptic(12);
    } catch (e) {
      toast('ما قدرتش نوصل للميكرو. عطي الإذن من المتصفح.');
    }
  });
}
