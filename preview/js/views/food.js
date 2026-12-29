/* صعود — الماكلة */
import { $, $$, icon, esc, fmt, ring, fillRings, haptic, toast, openSheet, closeSheet, today, animateNum } from '../core.js';
import { S, addFood, removeFood, foodTotals, isOn, setCheck } from '../store.js';
import { FOODS, PLAN, ALTS, CATS, SRC, macrosOf, planTotals } from '../data/foods.js';
import { planFor, autoPlan, costOf, fmtMAD, priceOf, VERIFIED, PRICE_NOTE, TIER_LABEL, setPriceOverrides, floorCost, setPantry, ownedCount } from '../data/money.js';
import { MARKET, MARKET_SRC, CATS_MARKET, MARKET_BY_ID } from '../data/market.js';

export const title = () => 'الماكلة';
export const sub = () => {
  const t = foodTotals(today());
  return `${fmt(t.kcal)} من ${fmt(S.data.goals.kcal)} سعرة · ${fmt(t.p)} غ بروتين`;
};

const SLOT_KEY = m => m.slot;

/* ---------- الفلوس ---------- */
function money() {
  const st = S.data.settings.money || (S.data.settings.money = {});
  if (st.mode !== 'month') st.mode = 'day';
  if (!(st.day > 0)) st.day = 60;
  return st;
}
const budgetDay = () => { const st = money(); return Math.max(0, st.mode === 'month' ? st.day / 30 : st.day); };
function currentPlan() {
  const g = S.data.goals;
  const auto = autoPlan(PLAN, g, budgetDay());
  return auto || planFor(budgetDay(), PLAN, g.kcal);
}

const budgetMonth = () => { const st = money(); return st.mode === 'month' ? st.day : st.day * 30; };

function mealMacros(m) { return macrosOf(m.items); }

function logMeal(m, mult = 1) {
  const t = mealMacros(m);
  m.items.forEach(([id, g]) => {
    const F = FOODS[id]; if (!F) return;
    const x = (g * mult) / 100;
    addFood({
      n: F.n, g: Math.round(g * mult),
      kcal: Math.round(F.kcal * x), p: Math.round(F.p * x * 10) / 10,
      c: Math.round(F.c * x * 10) / 10, f: Math.round(F.f * x * 10) / 10,
      slot: m.slot
    });
  });
  toast(`${m.slot} تسجل · ${t.kcal} سعرة`);
  haptic(14);
}

export function render() {
  setPriceOverrides(S.data.settings.prices);
  setPantry(S.data.settings.pantry);
  const t = today();
  const tot = foodTotals(t), g = S.data.goals;
  const left = { kcal: Math.max(0, g.kcal - tot.kcal), p: Math.max(0, g.p - tot.p) };
  const pct = Math.min(1, tot.kcal / g.kcal);
  const logged = S.data.food[t] || [];
  const mp = currentPlan();
  const plan = { kcal: mp.kcal, p: mp.p };

  return `
  <section class="card hero stagger">
    <div class="hero-top">
      <div class="grow">
        <div class="eyebrow">النهار</div>
        <div class="greet">ماكلة اليوم</div>
        <div class="hero-note">${left.kcal > 0
          ? `باقي ${fmt(left.kcal)} سعرة و ${fmt(left.p)} غ بروتين`
          : 'وصلت للهدف. إلا زدتي شي حاجة، ماشي مشكل.'}</div>
      </div>
      <div class="hero-ring" style="position:relative">
        ${ring(pct, 104, 9)}
        <div class="ring-in"><b class="n" id="kcalRing">${Math.round(pct * 100)}%</b><span>من الهدف</span></div>
      </div>
    </div>
    <div class="macro-grid">
      <div class="macro"><span>بروتين</span><b class="n">${fmt(tot.p)} <small style="color:var(--dim2);font-weight:500">من ${fmt(g.p)} غ</small></b>
        <div class="bar-line p thin" style="margin-top:6px"><i style="width:${Math.min(100, tot.p / g.p * 100)}%"></i></div></div>
      <div class="macro"><span>كربو</span><b class="n">${fmt(tot.c)} <small style="color:var(--dim2);font-weight:500">غ</small></b></div>
      <div class="macro"><span>دهون</span><b class="n">${fmt(tot.f)} <small style="color:var(--dim2);font-weight:500">غ</small></b></div>
    </div>
  </section>

  <section class="card stagger money">
    <div class="card-h">
      <div class="ico">${icon('coin')}</div>
      <div class="grow"><h3>الفلوس</h3><div class="sub">${TIER_LABEL[mp.tier]} · ${fmtMAD(mp.cost)} فاليوم</div></div>
      <div class="seg" style="width:130px">
        <button data-mmode="day" class="${money().mode === 'day' ? 'on' : ''}">يومي</button>
        <button data-mmode="month" class="${money().mode === 'month' ? 'on' : ''}">شهري</button>
      </div>
    </div>
    <div class="money-hero">
      <b class="n">${fmtMAD(mp.budget)}</b><span>فاليوم للماكلة</span>
      <em>${mp.cost <= mp.budget ? 'داخل فالميزانية' : 'فوق الميزانية'}</em>
    </div>
    <input class="money-range" id="moneyRange" type="range"
      min="${money().mode === 'month' ? 600 : 20}" max="${money().mode === 'month' ? 4500 : 150}"
      step="${money().mode === 'month' ? 50 : 5}" value="${Math.round(money().day)}">
    <div class="money-foot">
      <span>الشهر: <b class="n">${fmtMAD(budgetMonth())}</b></span>
      <span>الخطة: <b class="n">${fmtMAD(mp.cost * 30)}</b> فالشهر</span>
      <span>${mp.cost <= mp.budget ? 'باقي ' + fmtMAD(mp.budget - mp.cost) + ' فاليوم' : 'ناقص ' + fmtMAD(mp.over) + ' فاليوم'}</span>
    </div>
    <div class="btn-row" style="margin-top:10px">
      <button class="btn btn-sm btn-soft" id="pantryBtn">${icon('check')} شنو عندك فدار</button>
      <button class="btn btn-sm btn-soft" id="priceBtn">${icon('edit')} بدل الأثمنة</button>
      <span class="tiny muted" style="align-self:center">${MARKET.length} مكون · ${ownedCount() ? 'عندك ' + ownedCount() : 'ما عندك حتى واحد'}</span>
      ${mp.over > 0 ? `<span style="color:var(--dim2)">أرخص خطة ممكنة (سردين/عدس + أرز/مكرونة) كتوصل لـ${fmtMAD(floorCost(S.data.goals).total)} فاليوم</span>` : ''}
      ${mp.budget - mp.cost > mp.cost * 0.25 ? `<span style="color:var(--dim2)">${fmt(g.kcal)} سعرة ما كتحتاجش أكثر من ${fmtMAD(mp.cost)} فاليوم. اللي زايد (${fmtMAD(mp.budget - mp.cost)}) يمكن يتصرف فـويت بروتين، ولا فوجبة برا الدار، ولا يبقى فالجات</span>` : ''}
    </div>
  </section>

  <div class="btn-row stagger" style="margin-bottom:12px">
    <button class="btn btn-primary" id="addFoodBtn">${icon('plus')} زيد ماكلة</button>
    <button class="btn" id="planInfoBtn">${icon('info')} الخطة</button>
  </div>

  <section class="card stagger">
    <div class="card-h">
      <div class="ico">${icon('bowl')}</div>
      <div class="grow"><h3>خطة النهار</h3><div class="sub">${fmt(plan.kcal)} سعرة · ${fmt(plan.p)} غ بروتين · ${mp.meals.length} وجبات${Math.abs(plan.kcal - g.kcal) >= 40 ? ` · <b style="color:var(--sec)">${plan.kcal > g.kcal ? '+' : ''}${plan.kcal - g.kcal} سعرة على الهدف</b>` : ""}</div></div>
    </div>
    ${mp.meals.map((m, i) => {
      const mm = mealMacros(m);
      return `<div class="meal-card">
        <div class="mh">
          <span class="slot">${esc(m.slot)}</span>
          <span class="nm">${m.time}</span>
          <span class="tiny muted n">${mm.kcal} سعرة · ${fmt(mm.p)}غ · <b style="color:var(--sec)">${fmtMAD(m.cost)}</b></span>
        </div>
        <ul>${m.items.map(([id, gr]) => {
          const F = FOODS[id]; if (!F) return '';
          return `<li><b>${esc(F.n)}</b><span class="g n">${gr}غ</span></li>`;
        }).join('')}</ul>
        <div class="btn-row" style="margin-top:11px">
          <button class="btn btn-sm btn-soft" data-log="${i}">${icon('check')} سجل</button>
          <button class="btn btn-sm" data-alt="${i}">${icon('refresh')} بدل</button>
        </div>
      </div>`;
    }).join('')}
  </section>

  <section class="card stagger">
    <div class="card-h">
      <div class="ico">${icon('check')}</div>
      <div class="grow"><h3>اللي كليت اليوم</h3><div class="sub">${logged.length} حاجة مسجلة</div></div>
      ${logged.length ? `<button class="btn btn-sm" id="clearFood">${icon('trash')}</button>` : ''}
    </div>
    ${logged.length ? logged.slice().reverse().map(f => `<div class="food-row">
        <div class="grow"><div class="nm">${esc(f.n)}</div>
          <div class="mt n">${f.kcal} سعرة · ${fmt(f.p)} غ بروتين${f.g ? ' · ' + f.g + 'غ' : ''}</div></div>
        <button class="btn-icon" style="width:30px;height:30px" data-del="${f.id}">${icon('x')}</button>
      </div>`).join('')
      : `<div class="empty"><div class="art">${icon('bowl')}</div><b>ما زال بلا ماكلة</b>
         <p>سجل وجبة من الخطة، ولا زيد حاجة بالغرام. الحساب كيتم أوتوماتيك.</p></div>`}
  </section>

  <section class="card stagger">
    <div class="card-h"><div class="ico">${icon('info')}</div><div class="grow"><h3>علاش هاد الأرقام</h3></div></div>
    <div class="small muted" style="line-height:1.7">
      البروتين: 1.4–2.0 غ لكل كغ فاليوم (ISSN 2017). نتا 61 كغ، دونك 110–122 غ، والهدف 125 غ فالمجال.
      السعرات: Mifflin-St Jeor كتعطي تقريباً 1,617 سعرة فالسكون، ومع نشاط خفيف ~2,350. 2,400 كتعني زيادة بطيئة بلا دهون.
    </div>
    <div class="tiny muted" style="margin-top:10px">كل قيمة لكل 100غ. المصدر مكتوب فكل ماكلة (USDA، ولا محسوب، ولا تقدير).</div>
  </section>
  `;
}

export function mount(root) {
  fillRings(root);
  const rn = $('#kcalRing', root);
  if (rn) animateNum(rn, Math.round(Math.min(1, foodTotals(today()).kcal / S.data.goals.kcal) * 100), { suffix: '%' });

  $$('[data-log]', root).forEach(b => b.addEventListener('click', () => {
    logMeal(currentPlan().meals[+b.dataset.log]);
    location.hash = '#/food'; renderRefresh();
  }));
  $$('[data-alt]', root).forEach(b => b.addEventListener('click', () => altSheet(+b.dataset.alt)));
  $$('[data-del]', root).forEach(b => b.addEventListener('click', () => {
    removeFood(b.dataset.del); toast('تحيد'); renderRefresh();
  }));
  const cf = $('#clearFood', root);
  if (cf) cf.addEventListener('click', () => {
    (S.data.food[today()] || []).forEach(f => removeFood(f.id, today()));
    toast('تنقى النهار'); renderRefresh();
  });
  const rg = $('#moneyRange', root);
  if (rg) {
    const paint = () => rg.style.setProperty('--fill', ((rg.value - rg.min) / (rg.max - rg.min) * 100) + '%');
    paint();
    rg.addEventListener('input', paint);
    rg.addEventListener('change', () => { money().day = +rg.value; S.save(); renderRefresh(); });
  }
  $$('[data-mmode]', root).forEach(b => b.addEventListener('click', () => {
    const st = money(); const mode = b.dataset.mmode;
    if (mode === st.mode) return;
    st.day = mode === 'month' ? Math.max(450, Math.round(st.day * 30 / 50) * 50) : Math.max(15, Math.round(st.day / 30 / 5) * 5);
    st.mode = mode; S.save(); renderRefresh();
  }));
  const pb2 = $('#pantryBtn', root);
  if (pb2) pb2.addEventListener('click', () => { pantrySheet(); });
  const pb = $('#priceBtn', root);
  if (pb) pb.addEventListener('click', priceSheet);
  $('#addFoodBtn', root).addEventListener('click', () => foodPicker());
  $('#planInfoBtn', root).addEventListener('click', () => planSheet());
}

function renderRefresh() {
  const main = $('#view');
  main.innerHTML = render();
  main.classList.remove('page-in'); void main.offsetWidth; main.classList.add('page-in');
  mount(main);
  const sub = $('#barSub'); if (sub) sub.textContent = sub_();
}
const sub_ = () => { const t = foodTotals(today()); return `${fmt(t.kcal)} من ${fmt(S.data.goals.kcal)} سعرة · ${fmt(t.p)} غ بروتين`; };

function altSheet(i) {
  const m = PLAN[i];
  const alts = ALTS[m.slot] || [];
  openSheet('بدّل ' + m.slot, `
    <p class="small muted" style="margin-bottom:12px">هاد البدائل قريبين من نفس السعرات. ختار اللي بغيت.</p>
    ${alts.map((a, j) => {
      const mm = macrosOf(a.items);
      return `<div class="meal-card">
        <div class="mh"><span class="slot">${esc(m.slot)}</span><span class="nm">${esc(a.n)}</span></div>
        <ul>${a.items.map(([id, gr]) => {
          const F = FOODS[id]; if (!F) return '';
          return `<li><b>${esc(F.n)}</b><span class="g n">${gr}غ</span></li>`;
        }).join('')}</ul>
        <div style="display:flex;align-items:center;gap:8px;margin-top:10px">
          <span class="tiny muted n" style="flex:1">${mm.kcal} سعرة · ${fmt(mm.p)} غ بروتين</span>
          <button class="btn btn-sm btn-soft" data-logalt="${j}">${icon('check')} سجل هادي</button>
        </div>
      </div>`;
    }).join('')}
  `, body => {
    $$('[data-logalt]', body).forEach(b => b.addEventListener('click', () => {
      const a = alts[+b.dataset.logalt];
      logMeal({ slot: m.slot, items: a.items });
      document.querySelector('#sheet .sheet-head .icon-btn').click();
      renderRefresh();
    }));
  });
}

function pantrySheet() {
  const st = S.data.settings.pantry || (S.data.settings.pantry = {});
  const cats = CATS_MARKET.map((cat, i) => {
    const items = MARKET.filter(m => m.cat === cat);
    const owned = items.filter(m => st[m.id]).length;
    return `<details class="pcat" ${owned ? 'open' : ''}>
      <summary>${esc(cat)} <span class="cnt">${owned ? owned + '/' : ''}${items.length}</span></summary>
      ${items.map(m => `<div class="pantry-row" data-name="${esc(m.n)}">
        <span class="grow"><span class="t">${esc(m.n)}</span><span class="s">${esc(m.unit)} · ${m.mad} د</span></span>
        <button class="switch ${st[m.id] ? 'on' : ''}" data-pantry="${m.id}" aria-pressed="${st[m.id] ? 'true' : 'false'}"><i></i></button>
      </div>`).join('')}
    </details>`;
  }).join('');
  openSheet('شنو عندك فدار', `
    <p class="small muted" style="margin-bottom:10px">علم على اللي عندك فدار. داكشي كيتحسب بثمن 0، و الخطة كتفضلو على اللي خاصك تشريه.</p>
    <input class="search-in" id="pantrySearch" type="search" placeholder="قلب على مكون…">
    <div id="pantryList">${cats}</div>
  `, (body) => {
    body.querySelectorAll('[data-pantry]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.pantry;
        if (st[id]) delete st[id]; else st[id] = true;
        btn.classList.toggle('on', !!st[id]);
        btn.setAttribute('aria-pressed', st[id] ? 'true' : 'false');
        S.save(); renderRefresh();
      });
    });
    const q = body.querySelector('#pantrySearch');
    if (q) q.addEventListener('input', () => {
      const v = q.value.trim();
      body.querySelectorAll('.pantry-row').forEach(r => {
        r.style.display = !v || r.dataset.name.includes(v) ? '' : 'none';
      });
      if (v) body.querySelectorAll('details.pcat').forEach(d => d.open = true);
    });
  });
}

function priceSheet() {
  const ov = S.data.settings.prices || (S.data.settings.prices = {});
  const rows = CATS_MARKET.map(cat => {
    const items = MARKET.filter(m => m.cat === cat);
    return `<div class="tiny muted" style="margin:14px 0 6px;font-weight:600">${esc(cat)}</div>
      ${items.map(m => {
        const val = ov[m.id] != null ? ov[m.id] : m.mad;
        const srcName = MARKET_SRC[m.src].n;
        return `<div class="price-row">
          <span class="grow"><span class="t">${esc(m.n)}</span>
            <span class="s">${esc(m.unit)} · ${srcName}${m.note ? ' · ' + esc(m.note) : ''}</span></span>
          <input class="price-in n" type="number" inputmode="decimal" step="0.1" min="0"
            data-pid="${m.id}" value="${val}">
        </div>`;
      }).join('')}`;
  }).join('');
  openSheet('أثمنة السوق', `
    <p class="small muted" style="margin-bottom:10px">هادو الأثمنة اللي كيتحسب بيها البروغرام. بدل أي واحد على قد اللي كتشري بيه فسوقك، و الحساب كيتبدل دغيا.</p>
    ${rows}
    <div class="divider"></div>
    <button class="btn btn-sm block" id="priceReset">${icon('refresh')} رجع الأثمنة الأصلية</button>
    <p class="tiny muted" style="margin-top:10px">المصدر: Numbeo — أثمنة السوبرماركي فالمغرب (تحديث 28 دجنبر 2026) · سردين: هبة بريس (مارس 2025). الباقي تقدير.</p>
  `, (body) => {
    body.querySelectorAll('[data-pid]').forEach(inp => {
      inp.addEventListener('change', () => {
        const v = +inp.value;
        if (!(v > 0)) return;
        ov[inp.dataset.pid] = v;
        S.save(); renderRefresh();
      });
    });
    const rs = body.querySelector('#priceReset');
    if (rs) rs.addEventListener('click', () => {
      S.data.settings.prices = {}; S.save(); closeSheet(); renderRefresh();
    });
  });
}

function planSheet() {
  const cp = currentPlan();
  const p = { kcal: cp.kcal, p: cp.p };
  openSheet('الخطة اليومية', `
    <p class="small muted" style="margin-bottom:14px">هادي خطة كاملة كتوصل لـ${fmt(S.data.goals.kcal)} سعرة و ${fmt(S.data.goals.p)} غ بروتين، محسوبة على ميزانيتك${ownedCount() ? ' و على اللي عندك فدار' : ''}. ما كملتيهاش كلها؟ سجل اللي كليت.</p>
    ${cp.meals.map(m => {
      const mm = macrosOf(m.items);
      return `<div class="row"><span class="ico">${icon(m.ic)}</span>
        <span class="grow"><span class="t">${esc(m.slot)} · ${m.time}</span>
        <span class="s">${m.items.map(([id, g]) => `${FOODS[id].n} ${g}غ`).join(' · ')}</span></span>
        <span class="end n">${mm.kcal}</span></div>`;
    }).join('')}
    <div class="divider"></div>
    <div class="kpis">
      <div class="kpi"><b class="n">${fmt(p.kcal)}</b><span>سعرة</span></div>
      <div class="kpi"><b class="n">${fmt(p.p)}</b><span>بروتين</span></div>
      <div class="kpi"><b class="n">${fmt(p.c)}</b><span>كربو</span></div>
    </div>
  `);
}

/* picker */
export function foodPicker() {
  let cat = 'protein';
  openSheet('زيد ماكلة', `
    <div class="pill-row" id="catRow">
      ${CATS.map(c => `<button class="chip ${c.id === cat ? 'acc' : ''}" data-cat="${c.id}">${esc(c.n)}</button>`).join('')}
    </div>
    <div id="foodList" style="margin-top:6px"></div>
  `, body => {
    const list = $('#foodList', body);
    const paint = () => {
      const items = Object.entries(FOODS).filter(([, f]) => f.cat === cat);
      list.innerHTML = items.length ? items.map(([id, f]) => `<div class="food-row">
        <div class="grow"><div class="nm">${esc(f.n)}</div>
          <div class="mt n">${f.kcal} سعرة · ${f.p} غ بروتين لكل 100 غ${f.src === 'EST' ? ' · تقدير' : ''}</div></div>
        <button class="add" data-food="${id}">${icon('plus')}</button>
      </div>`).join('') : '<div class="empty"><p>ما كاين حتى شي حاجة فهاد القسم.</p></div>';
      $$('[data-food]', list).forEach(b => b.addEventListener('click', () => gramsSheet(b.dataset.food)));
    };
    $$('#catRow .chip', body).forEach(b => b.addEventListener('click', () => {
      cat = b.dataset.cat;
      $$('#catRow .chip', body).forEach(x => x.classList.toggle('acc', x === b));
      paint();
    }));
    paint();
  });
}

function gramsSheet(id) {
  const F = FOODS[id]; if (!F) return;
  const step = F.piece ? F.piece : 10;
  let grams = F.piece ? F.piece : 100;
  openSheet(F.n, `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
      <span class="chip">${F.kcal} سعرة / 100غ</span>
      <span class="chip">${F.p} غ بروتين</span>
      <span class="chip">${SRC[F.src] ? esc(SRC[F.src].n) : ''}</span>
    </div>
    <div style="display:grid;justify-items:center;gap:12px;margin:6px 0 18px">
      <div class="stepper" style="width:240px">
        <button data-g="-${step}">${icon('minus')}</button>
        <div class="v"><span id="gVal" class="n">${grams}</span><small>غ</small></div>
        <button data-g="${step}">${icon('plus')}</button>
      </div>
      <div class="tiny muted" id="gMacros"></div>
    </div>
    <button class="btn btn-primary block" id="gAdd">${icon('plus')} زيد</button>
    <p class="tiny muted" style="text-align:center;margin-top:12px">${F.note ? esc(F.note) : ''}</p>
  `, body => {
    const paint = () => {
      const x = grams / 100;
      $('#gVal', body).textContent = grams;
      $('#gMacros', body).innerHTML = `<span class="n">${Math.round(F.kcal * x)} سعرة · ${Math.round(F.p * x * 10) / 10} غ بروتين · ${Math.round(F.c * x * 10) / 10} غ كربو · ${Math.round(F.f * x * 10) / 10} غ دهون</span>`;
    };
    $$('[data-g]', body).forEach(b => b.addEventListener('click', () => {
      grams = Math.max(step, grams + parseInt(b.dataset.g)); haptic(5); paint();
    }));
    paint();
    $('#gAdd', body).addEventListener('click', () => {
      const x = grams / 100;
      addFood({
        n: F.n, g: grams, kcal: Math.round(F.kcal * x),
        p: Math.round(F.p * x * 10) / 10, c: Math.round(F.c * x * 10) / 10, f: Math.round(F.f * x * 10) / 10
      });
      document.querySelector('#sheet .sheet-head .icon-btn').click();
      toast(`${F.n} ${grams}غ تزاد`);
      renderRefresh();
    });
  });
}
