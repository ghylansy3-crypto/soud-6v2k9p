/* صعود — الواجهات */
'use strict';

const ICON = {
  today:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/></svg>',
  train:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/></svg>',
  food:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M9 7c0-1.2 1-1.6 1-3M13 7c0-1.2 1-1.6 1-3"/></svg>',
  prog:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 19V5M4 19h16"/><path d="M7 15l4-5 3 3 4-6"/></svg>',
  en:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 18 9 6l5 12M6 14h6M15 10.5c1.4-1 4-1 4 1.6V18M19 14c-3.4 0-4.6.8-4.6 2.3 0 1.5 1.6 2 3 1.4 1-.4 1.6-1.2 1.6-2"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-4 3.5V6.5Z"/></svg>',
  mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>',
  send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 20 5l-7 15-2-6-7-2Z"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9 17.5 20 6.5"/></svg>'
};

function ringSvg(pct, label, sub){
  const C = 213.6, off = C - Math.min(pct,1) * C;
  return `<div class="ring"><svg viewBox="0 0 78 78">
    <circle cx="39" cy="39" r="34" fill="none" stroke="var(--line)" stroke-width="7"/>
    <circle cx="39" cy="39" r="34" fill="none" stroke="url(#rg)" stroke-width="7" stroke-linecap="round"
      stroke-dasharray="${C}" stroke-dashoffset="${off}"/>
    <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9f43"/><stop offset="1" stop-color="#ffc46b"/></linearGradient></defs>
  </svg><div class="val">${label}<small>${sub||''}</small></div></div>`;
}

function greeting(){
  const h = new Date().getHours();
  if(h < 5) return 'مازال فالليل';
  if(h < 12) return 'صباح الخير';
  if(h < 17) return 'نهارك مزيان';
  if(h < 22) return 'مسا الخير';
  return 'سالا النهار';
}

/* ============ النهار ============ */
function viewToday(){
  const d = Store.data, k = todayKey(), n = dayNumber();
  const tot = foodTotals(k), g = d.goals;
  const st = streakInfo(), ws = weekStreak();
  const prog = nextProgram(), lastS = d.sessions.length ? d.sessions[d.sessions.length-1] : null;
  const restDay = lastS && lastS.d === k;
  const checks = d.checks[k] || {};
  const enIdx = enDay(), q = EN_Q[enIdx-1];
  const kcalPct = g.kcal ? tot.kcal/g.kcal : 0;

  const dateStr = new Intl.DateTimeFormat('ar-MA',{weekday:'long', day:'numeric', month:'long'}).format(new Date());

  return `
  <div class="hero">
    <div class="hero-top">
      <div class="grow">
        <div class="dnum">النهار ${arabicNum(Math.min(Math.max(n,0),90))} من ٩٠</div>
        <div class="dtitle">${greeting()}</div>
        <div class="dsub">${n<1 ? 'مازال ما تسجل حتى تشيك — سجل أول واحد' : 'باقي '+arabicNum(Math.max(0,90-n))+' نهار'}</div>
      </div>
      ${ringSvg(kcalPct, fmtNum(tot.kcal), 'من '+g.kcal)}
    </div>
    <div class="streak">
      <span class="flame">${st.run>0?'🔥':'<i class="dot"></i>'}</span>
      <div><span class="n">${arabicNum(st.run)}</span> <span class="small muted">نهار متتالي</span>
        <div class="l">${st.paused?'نهار مقيد — الستريك محفوظ. رجع اليوم.':'ستريك الأسبوع: '+(ws?arabicNum(ws):'ما بداش')+' · أحسن: '+(d.best.streak?arabicNum(d.best.streak):'ما بداش')}</div>
      </div>
      <div class="dots">${Array.from({length:7},(_,i)=>{ const kk = addDays(k, i-6); return `<i class="${dayDone(kk)?'on':''}"></i>`; }).join('')}</div>
    </div>
  </div>

  <div class="card">
    <div class="card-h"><h3>تمرين اليوم</h3><div class="grow"></div><span class="chip ${restDay?'':'acc'}">${restDay?'راحة':'جلسة '+prog.id}</span></div>
    ${restDay ? `
      <div class="small muted">ديرت الجلسة اليوم. الروتين ديال الراحة: مشي 45 دقيقة + تمارين التصحيح (6 دقايق).</div>
      <button class="btn wide sm" style="margin-top:10px" data-a="posture">تمارين التصحيح</button>
    ` : `
      <div class="row between" style="margin-bottom:10px">
        <div>
          <div style="font-size:16px;font-weight:700">${prog.n}</div>
          <div class="small muted">${prog.sub} · ${prog.ex.length} تمارين · ${prog.time}</div>
        </div>
      </div>
      <div class="row" style="gap:8px">
        <button class="btn pri grow" data-a="startSession" data-id="${prog.id}">بدا الجلسة</button>
        <button class="btn sm" data-a="tab" data-t="train">البرنامج</button>
      </div>
    `}
  </div>

  <div class="card">
    <div class="card-h"><h3>الماكلة</h3><div class="grow"></div><span class="chip ltr">${fmtNum(tot.kcal)} / ${g.kcal}</span></div>
    <div class="macro">
      <div class="lbl"><span>كالوري</span><b>${L(Math.round(tot.kcal)+" / "+g.kcal)}</b></div>
      <div class="bar ${tot.kcal>g.kcal*1.05?'over':tot.kcal>g.kcal*0.9?'ok':''}"><i style="width:${Math.min(100,tot.kcal/g.kcal*100)}%"></i></div>
    </div>
    <div class="macro">
      <div class="lbl"><span>بروتين</span><b>${L(Math.round(tot.p)+" / "+g.protein)} غ</b></div>
      <div class="bar ${tot.p>=g.protein?'ok':''}"><i style="width:${Math.min(100,tot.p/g.protein*100)}%"></i></div>
    </div>
    <div class="row" style="gap:8px;margin-top:12px">
      <button class="btn pri grow" data-a="pantry">شنو كاين فالدار؟</button>
      <button class="btn sm" data-a="tab" data-t="food">السجل</button>
    </div>
  </div>

  <div class="card">
    <div class="card-h"><h3>التشيك اليومي</h3><div class="grow"></div><span class="chip ltr ${checkCount(k)>=3?'ok':''}">${checkCount(k)} / 5</span></div>
    ${CHECKS.map(c=>`
      <div class="check ${checks[c.id]?'on':''}" data-a="check" data-id="${c.id}">
        <div class="bx">${ICON.check}</div>
        <div class="t">${c.t}<small>${c.s}</small></div>
      </div>`).join('')}
    <div class="note" style="margin-top:10px">النهار كيتحسب إلا دير 3 من 5. نهار مقيّد ما كيخسرش الستريك — جوج نهار متتاليين كيرجعوه للصفر.</div>
  </div>

  <div class="card">
    <div class="card-h"><h3>الإنجليزية · نهار ${arabicNum(enIdx)}</h3><div class="grow"></div><span class="chip ${d.en[k]&&d.en[k].done?'ok':''}">${d.en[k]&&d.en[k].done?'مسجل':'باقي'}</span></div>
    <div class="qbox"><div class="h">سؤال اليوم</div><div class="q">${esc(q.q)}</div></div>
    <div class="row" style="gap:8px;margin-top:10px">
      <button class="btn pri grow" data-a="tab" data-t="en">${d.en[k]&&d.en[k].done?'شوف النهار':'سجل الهضرة'}</button>
    </div>
  </div>

  <div class="card tight">
    <div class="row"><span style="font-size:15px">💡</span><div class="small muted grow">${tipOfDay()}</div></div>
  </div>`;
}

function tipOfDay(){
  const tips = [
    'الكالوري ماشي العدو: 2400 فاليوم كتحتاج باش تزيد الوزن. إلا ما زدتش، زيد 200.',
    'البروتين 125غ كيتوزع على 4 وجبات: ~30غ فكل وحدة. البيض واللبن رخاص.',
    'زيد الوزن فالتمارين قبل ما تزيد الكالوري. القوة كتجي من التمرين المتكرر.',
    'النعاس هو اللي كيبني العضلة. 7 سوايع على الأقل.',
    '20 دقيقة مشي نهار الراحة أحسن من جلسة زايدة كتعبك.',
    'الأسبوع اللي كيمشي فيه غير جلسة وحدة كيحفظ الستريك الأسبوعي.',
    'إلا فوت نهار، ما تفوتش جوج. هادي هي القاعدة كاملة.',
    'الأرقام فالتطبيق ماشي حكم عليك — هي غير مرآة.',
    'الماكلة اللي كتاكلها كل نهار هي اللي كتغير الجسم، ماشي اللي كتاكل مرة فالأسبوع.',
    'فالتمارين: النزول ببطء أهم من الطلوع بالسرعة.'
  ];
  return tips[dayNumber() % tips.length];
}

/* ============ التمرين ============ */
function viewTrain(){
  const d = Store.data, k = todayKey();
  const prog = nextProgram();
  const lastS = d.sessions.length ? d.sessions[d.sessions.length-1] : null;
  const restDay = lastS && lastS.d === k;
  const totalVol = d.sessions.reduce((a,s)=>a + Object.values(s.sets||{}).flat().reduce((x,st)=>x+(st.w||0)*(st.r||0),0), 0);

  return `
  <div class="card">
    <div class="card-h"><h3>البرنامج</h3><div class="grow"></div><span class="chip acc">3 أيام فالأسبوع</span></div>
    <div class="small muted" style="margin-bottom:12px">دفع · سحب · كامل. الراحة بين الجلسات نهار على الأقل. الجيم بعيد، فالبرنامج كيتدار بالدمبلات والشريط فـ45-60 دقيقة.</div>
    ${PROGRAM.map(p=>`
      <div class="item tap" data-a="openDay" data-id="${p.id}" style="margin-bottom:8px">
        <div class="grow">
          <div class="t">${p.n}</div>
          <div class="s">${p.sub} · ${p.ex.length} تمارين · ${p.time}</div>
        </div>
        ${p.id===prog.id && !restDay ? '<span class="chip acc">الجلسة الجاية</span>' : ''}
      </div>`).join('')}
    <button class="btn pri wide" style="margin-top:6px" data-a="startSession" data-id="${prog.id}" ${restDay?'disabled':''}>${restDay?'ديرت الجلسة اليوم':'بدا جلسة '+prog.id}</button>
  </div>

  <div class="card">
    <div class="card-h"><h3>الجلسات</h3><div class="grow"></div><span class="chip">${d.sessions.length}</span></div>
    ${d.sessions.length ? `<div class="list">${d.sessions.slice(-6).reverse().map(s=>{
      const n = Object.keys(s.sets||{}).length;
      const vol = Object.values(s.sets||{}).flat().reduce((x,st)=>x+(st.w||0)*(st.r||0),0);
      return `<div class="item tap" data-a="openSession" data-d="${s.d}">
        <div class="grow"><div class="t">جلسة ${s.day}</div><div class="s">${s.d} · ${n} تمرين</div></div>
        <div class="n ltr">${Math.round(vol)} kg</div></div>`;
    }).join('')}</div>` : `<div class="empty">مازال ما سجلتي حتى جلسة. أول جلسة هي أصعب واحدة.</div>`}
    ${totalVol>0?`<div class="note" style="margin-top:8px">مجموع الحجم: ${Math.round(totalVol)} كغ مرفوعة من البداية.</div>`:''}
  </div>

  <div class="card">
    <div class="card-h"><h3>الأرقام القياسية</h3><div class="grow"></div></div>
    ${(()=>{
      const prs = Object.keys(EX).map(id=>({id, pr:prOf(id)})).filter(x=>x.pr).sort((a,b)=>b.pr.e1-a.pr.e1).slice(0,8);
      if(!prs.length) return '<div class="empty">من بعد أول جلسة، هنا غادي تشوف أحسن رقم فكل تمرين.</div>';
      return prs.map(x=>`<div class="kv"><span>${EX[x.id].n}</span><b class="ltr">${fmtNum(x.pr.w)} kg × ${x.pr.r} <span class="tiny muted">(≈${Math.round(x.pr.e1)} kg 1RM)</span></b></div>`).join('');
    })()}
  </div>

  <div class="card">
    <div class="card-h"><h3>مكتبة التمارين</h3><div class="grow"></div><span class="chip">${Object.keys(EX).length}</span></div>
    <div class="small muted" style="margin-bottom:10px">كل تمرين فيه الشرح، الأغلاط، ومتى تزيد الوزن.</div>
    <div class="list">
      ${Object.entries(EX).map(([id,e])=>`<div class="item tap" data-a="openEx" data-id="${id}">
        <div class="grow"><div class="t">${e.n}</div><div class="s">${e.mus}</div></div>
        <div class="tiny muted">›</div></div>`).join('')}
    </div>
  </div>

  <div class="card">
    <div class="card-h"><h3>كيفاش تزيد</h3></div>
    ${PROG_RULES.map(r=>`<div class="small muted" style="padding:6px 0;border-bottom:1px solid var(--line)">${r}</div>`).join('')}
  </div>`;
}

function sheetExercise(id){
  const e = EX[id]; if(!e) return;
  const pr = prOf(id);
  return `
  <div style="font-size:12px;color:var(--mut);margin-bottom:10px">${e.mus} · ${e.eq||''}</div>
  <h4 style="font-size:13px;margin:14px 0 6px">كيفاش يتدار</h4>
  <ol style="margin:0;padding-inline-start:18px;font-size:13.5px;line-height:1.75">${e.how.map(x=>`<li>${x}</li>`).join('')}</ol>
  <h4 style="font-size:13px;margin:14px 0 6px">أغلاط شائعة</h4>
  <ul style="margin:0;padding-inline-start:18px;font-size:13.5px;line-height:1.7;color:var(--bad)">${e.wrong.map(x=>`<li>${x}</li>`).join('')}</ul>
  <div class="okbox" style="margin-top:14px"><b>التقدم:</b> ${e.prog}</div>
  ${pr?`<div class="kv" style="margin-top:12px"><span>أحسن رقم</span><b>${fmtNum(pr.w)} كغ × ${pr.r}</b></div>`:''}
  `;
}

function sheetDay(id){
  const p = PROGRAM.find(x=>x.id===id); if(!p) return;
  return `<div style="font-size:12px;color:var(--mut);margin-bottom:12px">${p.sub} · ${p.time}</div>` +
    p.ex.map(x=>{
      const e = EX[x.id];
      return `<div class="ex" data-a="openEx" data-id="${x.id}">
        <div class="grow"><div class="nm">${e.n}</div><div class="tg">${x.sets} سيت · ${L(x.reps)} ريبس · راحة ${L(x.rest)} ث</div></div>
        <div class="tiny muted">›</div></div>`;
    }).join('');
}

/* ============ الماكلة ============ */
function viewFood(){
  const k = todayKey(), tot = foodTotals(k), g = Store.data.goals;
  const list = Store.data.food[k] || [];
  return `
  <div class="card">
    <div class="card-h"><h3>نهار اليوم</h3><div class="grow"></div><span class="chip ltr ${tot.kcal>=g.kcal?'ok':''}">${Math.round(tot.kcal)} / ${g.kcal}</span></div>
    <div class="macro"><div class="lbl"><span>كالوري</span><b>${Math.round(tot.kcal)}</b></div>
      <div class="bar ${tot.kcal>g.kcal*1.05?'over':tot.kcal>g.kcal*0.9?'ok':''}"><i style="width:${Math.min(100,tot.kcal/g.kcal*100)}%"></i></div></div>
    <div class="macro"><div class="lbl"><span>بروتين</span><b>${L(Math.round(tot.p)+" / "+g.protein)} غ</b></div>
      <div class="bar ${tot.p>=g.protein?'ok':''}"><i style="width:${Math.min(100,tot.p/g.protein*100)}%"></i></div></div>
    <div class="grid3" style="margin-top:12px">
      <div class="center"><div class="small muted">كربو</div><div style="font-weight:700">${Math.round(tot.c)}غ</div></div>
      <div class="center"><div class="small muted">دهون</div><div style="font-weight:700">${Math.round(tot.f)}غ</div></div>
      <div class="center"><div class="small muted">باقي</div><div style="font-weight:700;color:var(--accent2)">${Math.max(0,Math.round(g.kcal-tot.kcal))}</div></div>
    </div>
  </div>

  <button class="btn pri wide" style="margin-bottom:12px" data-a="pantry">شنو كاين فالدار؟ — اقترح ليا وجبة</button>

  <div class="card">
    <div class="card-h"><h3>شنو كليت</h3><div class="grow"></div><span class="chip">${list.length}</span></div>
    ${list.length ? `<div class="list">${list.map(x=>`
      <div class="item">
        <div class="grow"><div class="t">${esc(x.n)}</div><div class="s">${Math.round(x.p)}غ بروتين · ${Math.round(x.c)}غ كربو</div></div>
        <div class="n">${Math.round(x.kcal)}</div>
        <button class="tiny muted" data-a="delLog" data-id="${x.id}" style="padding:4px 6px">✕</button>
      </div>`).join('')}</div>` : `<div class="empty">مازال والو. زيد أول وجبة.</div>`}
  </div>

  <div class="card">
    <div class="card-h"><h3>أطباق مغربية محسوبة</h3><div class="grow"></div></div>
    <div class="list">
      ${MEALS.map(m=>{ const mm = mealMacros(m); return `<div class="item tap" data-a="openMeal" data-id="${m.id}">
        <div class="grow"><div class="t">${m.n}</div><div class="s">${Math.round(mm.p)}غ بروتين · ${Math.round(mm.kcal)} كالوري</div></div>
        <div class="n">+</div></div>`; }).join('')}
    </div>
    <div class="note" style="margin-top:10px">الماكروز: USDA FoodData Central للأساسيات، MyFoodData للمسمن، المركز الهولندي للتغذية للحريرة. الأطباق المركبة (طاجين، شكشوكة) محسوبة من المكونات — تقدير.</div>
  </div>`;
}

function sheetMeal(id){
  const m = MEALS.find(x=>x.id===id); if(!m) return;
  const mm = mealMacros(m);
  const slots = { breakfast:'فطور', lunch:'غدا', dinner:'عشا', snack:'سناك' };
  return `
  <div class="small muted" style="margin-bottom:10px">${slots[m.slot]||''} · ${m.why}</div>
  <div class="grid3" style="margin-bottom:12px">
    <div class="center"><div class="small muted">كالوري</div><div style="font-weight:700">${Math.round(mm.kcal)}</div></div>
    <div class="center"><div class="small muted">بروتين</div><div style="font-weight:700">${Math.round(mm.p)}غ</div></div>
    <div class="center"><div class="small muted">دهون</div><div style="font-weight:700">${Math.round(mm.f)}غ</div></div>
  </div>
  <h4 style="font-size:13px;margin:8px 0 6px">المكونات</h4>
  ${m.items.map(([id,g])=>{ const F = FOODS[id]; const x = g/100; return `<div class="kv"><span>${F.n}</span><b>${g}غ · ${Math.round(F.kcal*x)} ك</b></div>`; }).join('')}
  <div class="row" style="gap:8px;margin-top:16px">
    <button class="btn pri grow" data-a="logMeal" data-id="${m.id}" data-m="1">زيدو (حصة عادية)</button>
    <button class="btn" data-a="logMeal" data-id="${m.id}" data-m="1.5">×1.5</button>
  </div>`;
}

let pantrySel = null;
function sheetPantry(){
  const cats = PANTRY_CATS;
  const sel = pantrySel || new Set();
  return `
  <div class="small muted" style="margin-bottom:10px">ختار اللي كاين دابا فالدار. التطبيق كيبني وجبات من غير ما تخرج تشري.</div>
  ${cats.map(c=>{
    const items = Object.entries(FOODS).filter(([id,f])=>f.cat===c.id);
    if(!items.length) return '';
    return `<div style="margin-bottom:12px">
      <div class="tiny muted" style="margin-bottom:6px">${c.n}</div>
      <div class="tagrow">${items.map(([id,f])=>`<button class="tag ${sel.has(id)?'on':''}" data-a="pantryToggle" data-id="${id}">${f.n}</button>`).join('')}</div>
    </div>`;
  }).join('')}
  <button class="btn pri wide" style="margin-top:8px" data-a="pantryGo">${sel.size? 'شوف الوجبات ('+sel.size+')' : 'ختار على الأقل 3 مكونات'}</button>`;
}

function mealCard(x, withMissing){
  const {m, mm, missing} = x;
  return `<div class="card tight" style="margin-bottom:8px">
    <div class="row between" style="margin-bottom:4px">
      <div style="font-size:15px;font-weight:800">${m.n}</div>
      <div style="color:var(--accent2);font-weight:700;font-size:12px">${L(Math.round(mm.p)+'غ')}</div>
    </div>
    <div class="small muted">${L(Math.round(mm.kcal))} كالوري · بروتين ${L(Math.round(mm.p))}غ · كربو ${L(Math.round(mm.c))}غ · دهون ${L(Math.round(mm.f))}غ</div>
    ${withMissing && (missing.length || (x.cook||[]).length) ? `<div class="tiny" style="color:var(--accent2);margin-top:4px">${missing.length?'ينقصك: '+missing.join('، '):''}${missing.length && (x.cook||[]).length?' · ':''}${(x.cook||[]).length?'خاصك تحضر: '+x.cook.join('، '):''}</div>` : ''}
    <div class="row" style="gap:6px;margin-top:8px">
      <button class="btn sm pri grow" data-a="logMeal" data-id="${m.id}" data-m="1">سجلها</button>
      <button class="btn sm" data-a="openMeal" data-id="${m.id}">التفاصيل</button>
    </div>
  </div>`;
}

function sheetPantryResults(){
  const sel = pantrySel || new Set();
  const g = Store.data.goals, k = todayKey(), tot = foodTotals(k);
  const remK = Math.max(0, g.kcal - tot.kcal), remP = Math.max(0, g.protein - tot.p);
  const scored = MEALS.map(m=>{
    const need = m.items.map(([id])=>id);
    const have = need.filter(id=>sel.has(id)).length;
    const missing = need.filter(id=>!sel.has(id) && (FOODS[id].cat||'') !== 'dish').map(id=>FOODS[id].n);
    const cook = need.filter(id=>!sel.has(id) && (FOODS[id].cat||'') === 'dish').map(id=>FOODS[id].n);
    const mm = mealMacros(m);
    const pFit = Math.min(mm.p, remP) / Math.max(remP, 1);
    const kFit = 1 - Math.min(1, Math.abs(remK - mm.kcal) / Math.max(remK, 600));
    const missAll = missing.length + cook.length;
    return { m, mm, missing, cook, have, score: have*10 - missAll*6 + pFit*6 + kFit*3 };
  }).filter(x=>x.have >= Math.max(2, Math.ceil(x.m.items.length*0.6)));

  const ready = scored.filter(x=>(x.missing.length + (x.cook||[]).length) === 0).sort((a,b)=>b.score-a.score).slice(0,5);
  const close = scored.filter(x=>(x.missing.length + x.cook.length) === 1).sort((a,b)=>b.score-a.score).slice(0,4);

  const head = `<div class="small muted" style="margin-bottom:10px">باقي ليك ${L(Math.round(remK))} كالوري و${L(Math.round(remP)+'غ')} بروتين.</div>`;

  if(!ready.length && !close.length)
    return head + `<div class="empty">ما لقيتش وجبة من هاد المكونات. زيد مكون واحد ولا جوج.</div>
      <button class="btn wide" data-a="pantryBack">رجع للمكونات</button>`;

  return head
    + (ready.length
        ? `<div class="tiny muted" style="margin-bottom:6px">واجدين دابا — كل المكونات عندك</div>` + ready.map(x=>mealCard(x,false)).join('')
        : `<div class="okbox" style="margin-bottom:10px">ما كاينش وجبة كاملة بهاد المكونات. هادي كتقرب، ناقصها مكون واحد.</div>`)
    + (close.length
        ? `<div class="tiny muted" style="margin:14px 0 6px">بشوية زيادة — مكون واحد ناقص</div>` + close.map(x=>mealCard(x,true)).join('')
        : '')
    + `<button class="btn wide sm" style="margin-top:6px" data-a="pantryBack">بدّل المكونات</button>`;
}

/* ============ التقدم ============ */
function viewProg(){
  const d = Store.data, k = todayKey();
  const ws = d.weights.slice().sort((a,b)=>a.d<b.d?-1:1);
  const first = ws[0], last = ws[ws.length-1];
  const startKg = first ? first.kg : 61;
  const nowKg = last ? last.kg : startKg;
  const delta = nowKg - startKg;
  const target = 67;

  return `
  <div class="card">
    <div class="card-h"><h3>الوزن</h3><div class="grow"></div><span class="chip ${delta>0?'ok':''}">${delta>=0?'+':''}${fmtNum(delta)} كغ</span></div>
    <div class="row between" style="margin-bottom:10px">
      <div><div style="font-size:26px;font-weight:800">${fmtNum(nowKg)}<span class="small muted"> كغ</span></div>
        <div class="tiny muted">الهدف ${target} كغ · البداية ${fmtNum(startKg)} كغ</div></div>
      <button class="btn sm" data-a="addWeight">زيد الوزن</button>
    </div>
    ${chartSvg(ws, target)}
    ${ws.length<2?'<div class="note" style="margin-top:8px">سجل الوزن مرة فالأسبوع، نفس النهار ونفس الوقت (الصباح بلا ماكلة).</div>':''}
  </div>

  <div class="card">
    <div class="card-h"><h3>٩٠ نهار</h3><div class="grow"></div><span class="chip ltr">${dayNumber()>0?Math.min(dayNumber(),90):0} / 90</span></div>
    ${heatmap()}
    <div class="row" style="gap:10px;margin-top:10px;justify-content:center">
      <span class="tiny muted"><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:var(--line)"></i> والو</span>
      <span class="tiny muted"><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:rgba(255,159,67,.35)"></i> 1-2</span>
      <span class="tiny muted"><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:var(--accent)"></i> 3+</span>
    </div>
  </div>

  <div class="card">
    <div class="card-h"><h3>التصاور</h3><div class="grow"></div><span class="chip">0 · 7 · 30 · 60 · 90</span></div>
    <div class="photos" id="photos">${[0,7,30,60,90].map(s=>`
      <div class="ph" data-a="photo" data-slot="${s}" id="ph-${s}"><div class="plus">+<br>نهار ${s}</div></div>`).join('')}</div>
    <div class="note" style="margin-top:8px">التصاور كتبقى فالتليفون ديالك برك، ما كتطلعش لأي بلاصة. صوّر نفس البلاصة، نفس الضو، نفس الوقفة.</div>
    <button class="btn wide sm" style="margin-top:10px" data-a="compare">قارن نهار 0 مع نهار آخر</button>
  </div>

  <div class="card">
    <div class="card-h"><h3>القياسات</h3><div class="grow"></div><button class="btn sm" data-a="addMeas">زيد</button></div>
    ${d.meas.length ? `<div class="list">${d.meas.slice(-5).reverse().map(m=>`
      <div class="item"><div class="grow"><div class="t">${m.d}</div>
        <div class="s">${['chest','waist','arm','shoulder'].filter(x=>m[x]).map(x=>({chest:'صدر',waist:'وسط',arm:'دراع',shoulder:'كتاف'})[x]+' '+m[x]+'سم').join(' · ')}</div></div></div>`).join('')}</div>`
      : `<div class="empty">قيس الصدر والدراع والوسط كل 30 نهار. الأرقام هي اللي كتقول ليك واش خدام.</div>`}
  </div>

  <div class="card">
    <div class="card-h"><h3>الأرقام</h3></div>
    <div class="kv"><span>جلسات مسجلة</span><b>${d.sessions.length}</b></div>
    <div class="kv"><span>أحسن ستريك</span><b>${arabicNum(d.best.streak||0)} نهار</b></div>
    <div class="kv"><span>ستريك الأسبوع</span><b>${arabicNum(weekStreak())} أسبوع</b></div>
    <div class="kv"><span>نهار الإنجليزية</span><b>${arabicNum(enStreak())} / ٩٠</b></div>
    <div class="kv"><span>غلطات مسجلة</span><b>${d.mistakes.length}</b></div>
  </div>`;
}

function chartSvg(ws, target){
  if(ws.length < 2) return `<div class="empty">${ws.length?'سجل قياس آخر باش يبان الرسم.':'سجل أول وزن باش يبدا الرسم.'}</div>`;
  const W = 320, H = 150, padL = 26, padR = 8, padT = 10, padB = 18;
  const vals = ws.map(x=>x.kg);
  const min = Math.min(...vals, target) - 1, max = Math.max(...vals, target) + 1;
  const x = i => padL + (i/(ws.length-1)) * (W - padL - padR);
  const y = v => padT + (1 - (v - min)/(max - min)) * (H - padT - padB);
  const pts = ws.map((w,i)=>`${x(i).toFixed(1)},${y(w.kg).toFixed(1)}`).join(' ');
  const ty = y(target);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <line class="grid" x1="${padL}" y1="${ty.toFixed(1)}" x2="${W-padR}" y2="${ty.toFixed(1)}" stroke-dasharray="3 4"/>
    <text class="lbl" x="${W-padR}" y="${(ty-4).toFixed(1)}" text-anchor="end">هدف ${target}</text>
    <polyline class="ln" points="${pts}"/>
    ${ws.map((w,i)=>`<circle class="pt" cx="${x(i).toFixed(1)}" cy="${y(w.kg).toFixed(1)}" r="3"/>`).join('')}
    <text class="lbl" x="${padL}" y="${H-5}" text-anchor="start" direction="ltr">${ws[0].d.slice(8)}/${ws[0].d.slice(5,7)}</text>
    <text class="lbl" x="${W-padR}" y="${H-5}" text-anchor="end" direction="ltr">${ws[ws.length-1].d.slice(8)}/${ws[ws.length-1].d.slice(5,7)}</text>
  </svg>`;
}

function heatmap(){
  const start = Store.data.start;
  const cells = Array.from({length:90},(_,i)=>{
    const k = addDays(start, i);
    const n = checkCount(k);
    const future = diffDays(todayKey(), k) > 0;
    const bg = future ? 'transparent' : n>=3 ? 'var(--accent)' : n>0 ? 'rgba(255,159,67,.35)' : 'var(--line)';
    return `<i title="${k} · ${n}/5" style="display:block;aspect-ratio:1;border-radius:4px;background:${bg};${future?'border:1px solid var(--line)':''}"></i>`;
  }).join('');
  return `<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:4px">${cells}</div>`;
}

/* ============ الإنجليزية ============ */
function viewEn(){
  const d = Store.data, k = todayKey(), n = enDay(), ph = enPhase(n), q = EN_Q[n-1];
  const st = enStreak();
  const done = d.en[k] && d.en[k].done;
  return `
  <div class="hero">
    <div class="hero-top">
      <div class="grow">
        <div class="dnum">${ph.n}</div>
        <div class="dtitle">النهار ${arabicNum(n)}</div>
        <div class="dsub">${ph.d}</div>
      </div>
      ${ringSvg(st/90, arabicNum(st), 'من ٩٠')}
    </div>
    <div class="streak"><span class="flame">${st>0?'🔥':'<i class="dot"></i>'}</span>
      <div><span class="n">${arabicNum(st)}</span> <span class="small muted">نهار متتالي</span>
      <div class="l">${ph.task}</div></div>
    </div>
  </div>

  <div class="card">
    <div class="card-h"><h3>سؤال اليوم</h3><div class="grow"></div><span class="chip">${arabicNum(n)}</span></div>
    <div class="qbox"><div class="q">${esc(q.q)}</div></div>
    <div class="note" style="margin-top:8px">${esc(q.h||'')}</div>
    ${q.e&&q.e.length?`<div style="margin-top:10px">${q.e.map(x=>`<div class="expr">· <b>${esc(x)}</b></div>`).join('')}</div>`:''}
  </div>

  <div class="card">
    <div class="card-h"><h3>سجل صوتك</h3><div class="grow"></div><span class="chip">${done?'مسجل اليوم':'باقي'}</span></div>
    <div class="rec">
      <button class="btn-rec" id="recBtn" data-a="record">${ICON.mic}</button>
      <div class="grow"><div id="recStatus" class="small muted">دوس باش تبدا. الهضرة كتتسجل فالتليفون برك.</div>
        <div id="recTime" class="tiny muted" style="margin-top:2px"></div></div>
    </div>
    <div id="recList" style="margin-top:12px"></div>
    <div class="row" style="gap:8px;margin-top:12px">
      <button class="btn ${done?'ok':'pri'} grow" data-a="enDone">${done?'مسجل ✓ (دوس باش تلغي)':'سجلت هضرة اليوم'}</button>
      <a class="btn sm" href="https://t.me/Maawan_bot" target="_blank" rel="noopener">تيليغرام</a>
    </div>
    <div class="note" style="margin-top:8px">التسجيل كيتخزن فالتليفون. ما كيتصيفطش لأي بلاصة. إلا بغيتي التصحيح، صيفطو فالتليغرام ولا هضر فالشات.</div>
  </div>

  <div class="card">
    <div class="card-h"><h3>غلطاتك</h3><div class="grow"></div><span class="chip">${d.mistakes.length}</span></div>
    ${d.mistakes.length?`<div class="list">${d.mistakes.slice().reverse().map(m=>`
      <div class="item"><div class="grow">
        <div class="t" style="direction:ltr;text-align:left"><span style="color:var(--bad)">${esc(m.w)}</span> → <span style="color:var(--ok)">${esc(m.r)}</span></div>
        <div class="s">${esc(m.why||'')}${m.d?' · '+m.d:''}</div></div>
        <button class="tiny muted" data-a="delMistake" data-id="${m.id}" style="padding:4px 6px">✕</button></div>`).join('')}</div>`
      :`<div class="empty">كل غلطة كتعاودها كتزيد هنا. من بعد الشات، دوس «زيدهم فالغلطات».</div>`}
    <button class="btn wide sm" style="margin-top:10px" data-a="addMistake">زيد غلطة بيدك</button>
  </div>

  <div class="card">
    <div class="card-h"><h3>غلطات شائعة</h3><div class="grow"></div><span class="chip">${EN_COMMON.length}</span></div>
    ${EN_COMMON.map(m=>`<div class="kv" style="align-items:flex-start;gap:10px">
      <span style="direction:ltr;text-align:left;flex:1"><span style="color:var(--bad)">${esc(m.w)}</span> → <span style="color:var(--ok)">${esc(m.r)}</span><div class="tiny muted">${esc(m.why)}</div></span>
      <button class="tiny" data-a="addCommon" data-id="${esc(m.w)}" style="color:var(--accent2)">+</button>
    </div>`).join('')}
  </div>`;
}

/* ============ الشات ============ */
function viewChat(){
  const d = Store.data, key = d.settings.geminiKey;
  if(!key) return `
  <div class="card">
    <div class="card-h"><h3>شات بالإنجليزية</h3></div>
    <div class="small muted" style="margin-bottom:12px">باش يخدم الشات خاصك مفتاح Gemini (فابور من Google). المفتاح كيتخزن فالتليفون ديالك برك — ما كيمشيش للريبو ولا لأي سيرفر ديالنا.</div>
    <div class="okbox" style="margin-bottom:12px">
      <b>كيفاش تجيب المفتاح (3 دقايق):</b><br>
      1. حل <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="color:var(--accent2)">aistudio.google.com/apikey</a> بنفس حساب Google ديالك.<br>
      2. دوس «Create API key» وختار المشروع اللي كاين.<br>
      3. كوبي المفتاح (كيبان بحال <span style="direction:ltr;display:inline-block">AIza...</span>) وحطو هنا.
    </div>
    <div class="field"><label>المفتاح</label><input class="inp" id="keyInp" type="password" placeholder="AIza..." dir="ltr"></div>
    <button class="btn pri wide" data-a="saveKey">سجل المفتاح</button>
    <div class="note" style="margin-top:10px">بلا مفتاح؟ الشات ماشي ضروري — سجل صوتك فقسم English وصيفطو فالتليغرام.</div>
  </div>
  <div class="card">
    <div class="card-h"><h3>كيفاش كيخدم</h3></div>
    <div class="small muted">1. كتهضر بالإنجليزية على أي موضوع.<br>2. هو كيجاوب ويطرح سؤال — ما كيقطعش عليك باش يصحح.<br>3. ملي تسالي، دوس «صحح ليا» وكيعطيك الأغلاط وعلاش.<br>4. دوس «زيدهم فالغلطات» باش يتسجلو فقسم English.</div>
  </div>`;

  const msgs = d.chat || [];
  return `
  <div id="chatWrap">
    <div class="msgs" id="msgs">
      ${msgs.length?msgs.map(m=>msgHtml(m)).join(''):`<div class="msg sys">هضر بالإنجليزية. أنا هنا باش نسمعك، ماشي باش نحكم عليك.</div>`}
    </div>
    <div class="row" style="gap:6px;margin-bottom:8px">
      <button class="btn sm" data-a="chatCorrect">صحح ليا</button>
      <button class="btn sm ghost" data-a="chatClear">مسح</button>
      <div class="grow"></div>
      <span class="tiny muted" id="chatState"></span>
    </div>
    <div class="composer">
      <input id="chatInp" placeholder="Type in English..." dir="ltr" autocomplete="off">
      <button class="send" data-a="chatSend">${ICON.send}</button>
    </div>
  </div>`;
}

function msgHtml(m){
  if(m.role==='sys') return `<div class="msg sys">${esc(m.text)}</div>`;
  if(m.role==='corr') return `<div class="msg corr">${esc(m.text)}<div style="margin-top:8px"><button class="btn sm ok" data-a="saveCorr" data-i="${m.i}">زيدهم فالغلطات</button></div></div>`;
  return `<div class="msg ${m.role==='me'?'me':'ai'}">${esc(m.text)}</div>`;
}

/* ============ الإعدادات ============ */
function sheetSettings(){
  const s = Store.data.settings, g = Store.data.goals;
  return `
  <div class="field"><label>بداية التحدي</label><input class="inp" type="date" id="setStart" value="${Store.data.start}"></div>
  <div class="grid2">
    <div class="field"><label>كالوري/نهار</label><input class="inp" type="number" id="setKcal" value="${g.kcal}" dir="ltr"></div>
    <div class="field"><label>بروتين (غ)</label><input class="inp" type="number" id="setProt" value="${g.protein}" dir="ltr"></div>
  </div>
  <div class="field"><label>المظهر</label>
    <div class="seg" style="margin-bottom:0">
      <button class="${s.theme==='dark'?'on':''}" data-a="theme" data-t="dark">ليلي</button>
      <button class="${s.theme==='light'?'on':''}" data-a="theme" data-t="light">نهاري</button>
    </div>
  </div>
  <div class="sp"></div>
  <div class="field"><label>تذكير يومي</label>
    <div class="row" style="gap:8px">
      <input class="inp" type="time" id="setRemind" value="${s.remindAt}" style="flex:1" dir="ltr">
      <button class="btn ${s.remindOn?'ok':''}" data-a="remindToggle">${s.remindOn?'خدام':'مطفي'}</button>
    </div>
    <div class="note" style="margin-top:6px">أندرويد كيقتل التطبيقات المقفولة، إشعار كيوصل غير إلا كان التطبيق محلول ولا قريب. حط منبه فالتليفون كاحتياط.</div>
  </div>
  <div class="field"><label>مفتاح Gemini</label>
    <input class="inp" id="setKey" type="password" dir="ltr" value="${s.geminiKey? '••••••••••••'+s.geminiKey.slice(-4):''}" placeholder="AIza...">
  </div>
  <div class="field"><label>موديل Gemini</label>
    <input class="inp" id="setModel" dir="ltr" value="${esc(s.model||'gemini-3.6-flash')}">
    <div class="note" style="margin-top:5px">إلا تبدل ولا تحيد، التطبيق كيقلب بوحدو على موديل خدام.</div>
  </div>
  <div class="sp"></div>
  <button class="btn wide" data-a="export">خرج البيانات (JSON)</button>
  <button class="btn wide" style="margin-top:8px" data-a="importBtn">دخل البيانات</button>
  <input type="file" id="importFile" accept="application/json" class="hidden">
  <button class="btn wide" style="margin-top:16px;color:var(--bad)" data-a="reset">بدا من جديد (كيمسح كلشي)</button>
  <div class="note" style="margin-top:14px">صعود · نسخة 1.0 — كل شي كيتخزن فالتليفون ديالك. بلا حساب، بلا سيرفر.</div>`;
}

/* ============ router ============ */
const VIEWS = { today: viewToday, train: viewTrain, food: viewFood, prog: viewProg, en: viewEn, chat: viewChat };
let currentTab = 'today';

function render(){
  const v = $('#view');
  v.innerHTML = VIEWS[currentTab]();
  $$('#tabs button').forEach(b=>b.classList.toggle('active', b.dataset.tab===currentTab));
  if(currentTab==='prog') hydratePhotos();
  if(currentTab==='en') renderRecordings();
  if(currentTab==='chat') scrollChat();
  const st = Store.data.settings;
  const dstr = new Intl.DateTimeFormat('ar-MA',{weekday:'short', day:'numeric', month:'short'}).format(new Date());
  $('#hdrMeta').textContent = dstr + ' · ' + (st.remindOn ? 'تذكير '+st.remindAt : 'بلا تذكير');
  $$('#tabs .ic').forEach(el=>{ el.innerHTML = ICON[el.dataset.i] || ''; });
}
