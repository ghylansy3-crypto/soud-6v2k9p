/* صعود — الحالة والتخزين */
'use strict';

const DAY_MS = 86400000;
const pad2 = n => String(n).padStart(2, '0');

function dateKey(d){ return d.getFullYear() + '-' + pad2(d.getMonth()+1) + '-' + pad2(d.getDate()); }
function parseKey(k){ const [y,m,d] = k.split('-').map(Number); return new Date(y, m-1, d); }
function todayKey(){ return dateKey(new Date()); }
function addDays(k, n){ const d = parseKey(k); d.setDate(d.getDate()+n); return dateKey(d); }
function diffDays(a, b){ return Math.round((parseKey(b) - parseKey(a)) / DAY_MS); }
function weekStart(k){ const d = parseKey(k); const wd = (d.getDay()+6)%7; d.setDate(d.getDate()-wd); return dateKey(d); }
function fmtNum(n){ return (Math.round(n*10)/10).toString().replace('.0',''); }
function L(t){ return '<span class="ltr">'+t+'</span>'; }

const DEF = () => ({
  v: 1,
  start: todayKey(),
  goals: { kcal: 2400, protein: 125, water: 2, steps: 8000 },
  checks: {},
  weights: [],
  meas: [],
  sessions: [],
  food: {},
  en: {},
  mistakes: [],
  chat: [],
  settings: { theme:'dark', remindOn:false, remindAt:'20:30', geminiKey:'', model:'gemini-3.6-flash', lastNotif:'' },
  best: { streak: 0, week: 0 },
  seen: { day1: false }
});

const Store = {
  data: null,
  load(){
    try{
      const raw = localStorage.getItem('soud.v1');
      this.data = raw ? Object.assign(DEF(), JSON.parse(raw)) : DEF();
      this.data.goals = Object.assign(DEF().goals, this.data.goals || {});
      this.data.settings = Object.assign(DEF().settings, this.data.settings || {});
      this.data.best = Object.assign(DEF().best, this.data.best || {});
    }catch(e){ this.data = DEF(); }
    return this.data;
  },
  save(){
    try{ localStorage.setItem('soud.v1', JSON.stringify(this.data)); }
    catch(e){ toast('ما قدرتش نسجل — الذاكرة عامرة'); }
  },
  reset(){ this.data = DEF(); this.save(); }
};

/* ---------- الأيام والستريك ---------- */
const CHECKS = [
  { id:'workout', t:'تمرين اليوم',   s:'الجلسة كاملة ولا 20 دقيقة حتى هي كتحسب' },
  { id:'meals',   t:'4 وجبات',       s:'فطور، غدا، عشا، سناك' },
  { id:'water',   t:'2 لتر ما',      s:'8 كيسان' },
  { id:'sleep',   t:'نعاس 7 سوايع',  s:'قبل 01:00 إلا قدرت' },
  { id:'steps',   t:'8000 خطوة',     s:'مشي 45 دقيقة' }
];

function checkCount(k){ const c = Store.data.checks[k]; if(!c) return 0; return CHECKS.filter(x=>c[x.id]).length; }
function dayDone(k){ return checkCount(k) >= 3; }

/* ستريك مسامح: نهار مقيّد = توقف مؤقت. جوج نهار متتاليين = رجوع للصفر. */
function streakInfo(){
  const d = Store.data, today = todayKey();
  let run = 0, grace = 0, paused = false;
  const total = diffDays(d.start, today) + 1;
  for(let i = 0; i < total; i++){
    const k = addDays(today, -i);
    if(diffDays(d.start, k) < 0) break;
    if(dayDone(k)){ run++; grace = 0; continue; }
    if(i === 0){ continue; }              // اليوم مازال ما سالاش
    grace++;
    if(grace >= 2){ break; }              // جوج نهار متتاليين بلا شي = صفر
    paused = true;
  }
  if(run > (d.best.streak||0)){ d.best.streak = run; Store.save(); }
  return { run, paused, grace };
}

/* ستريك أسبوعي: جلسة وحدة فالأسبوع كتحفظو */
function weekStreak(){
  const d = Store.data, today = todayKey();
  const firstWeek = weekStart(d.start);
  let run = 0, grace = 0;
  let w = weekStart(today);
  let guard = 0;
  while(diffDays(firstWeek, w) >= 0 && guard++ < 60){
    let any = false;
    for(let i = 0; i < 7; i++){
      const k = addDays(w, i);
      if(diffDays(d.start, k) < 0) continue;
      if(diffDays(k, today) < 0 || k === today){
        const c = d.checks[k];
        if(c && c.workout){ any = true; break; }
      }
    }
    const isCurrent = w === weekStart(today);
    if(any){ run++; grace = 0; }
    else if(isCurrent){ /* الأسبوع مازال مفتوح */ }
    else { grace++; if(grace >= 2) break; }
    w = addDays(w, -7);
  }
  if(run > (d.best.week||0)){ d.best.week = run; Store.save(); }
  return run;
}

function dayNumber(){
  const any = Object.keys(Store.data.checks).some(k=>checkCount(k) > 0);
  if(!any) return 0;
  return diffDays(Store.data.start, todayKey()) + 1;
}
function challengeDay(k){ return diffDays(Store.data.start, k) + 1; }

/* ---------- التمرين ---------- */
function nextProgram(){
  const s = Store.data.sessions;
  if(!s.length) return PROGRAM[0];
  const last = s[s.length-1];
  const idx = PROGRAM.findIndex(p=>p.id===last.day);
  return PROGRAM[(idx+1) % PROGRAM.length];
}
function lastSessionOf(dayId){
  const s = Store.data.sessions.filter(x=>x.day===dayId);
  return s.length ? s[s.length-1] : null;
}
function lastSetsOf(exId){
  const s = Store.data.sessions;
  for(let i = s.length-1; i >= 0; i--){
    const st = s[i].sets && s[i].sets[exId];
    if(st && st.length) return st;
  }
  return null;
}
function prOf(exId){
  let best = null;
  Store.data.sessions.forEach(s=>{
    (s.sets && s.sets[exId] || []).forEach(set=>{
      if(!set.w || !set.r) return;
      const e1 = set.w * (1 + set.r/30);   // Epley
      if(!best || e1 > best.e1) best = { e1, w:set.w, r:set.r, d:s.d };
    });
  });
  return best;
}
function suggest(exId, repsRange){
  const last = lastSetsOf(exId);
  if(!last){
    const e = EX[exId] || {};
    return { w: e.start || 0, r: parseInt(String(repsRange).split('-')[0]) || 10 };
  }
  const top = Math.max(...last.map(s=>s.r||0));
  const w = last[0].w || 0;
  const maxR = parseInt(String(repsRange).split('-')[1]) || 10;
  const r = Math.min(top + 1, maxR);
  return { w, r };
}

/* ---------- الماكلة ---------- */
function mealMacros(meal, mult){
  mult = mult || 1;
  let k = 0, p = 0, c = 0, f = 0;
  meal.items.forEach(([id, g])=>{
    const F = FOODS[id]; if(!F) return;
    const x = (g*mult)/100;
    k += F.kcal*x; p += F.p*x; c += F.c*x; f += F.f*x;
  });
  return { kcal:k, p, c, f };
}
function foodTotals(k){
  const list = Store.data.food[k] || [];
  return list.reduce((a,x)=>({ kcal:a.kcal+x.kcal, p:a.p+x.p, c:a.c+x.c, f:a.f+x.f }), {kcal:0,p:0,c:0,f:0});
}
function logMeal(mealId, mult){
  const k = todayKey();
  const meal = MEALS.find(m=>m.id===mealId); if(!meal) return;
  const m = mealMacros(meal, mult);
  (Store.data.food[k] = Store.data.food[k] || []).push({
    id:'l'+Date.now(), n:meal.n + (mult!==1 ? ' ×'+fmtNum(mult) : ''),
    kcal:m.kcal, p:m.p, c:m.c, f:m.f, slot:meal.slot
  });
  Store.save();
}
function logFood(foodId, grams){
  const k = todayKey(), F = FOODS[foodId]; if(!F) return;
  const x = grams/100;
  (Store.data.food[k] = Store.data.food[k] || []).push({
    id:'l'+Date.now(), n:F.n+' '+Math.round(grams)+'غ',
    kcal:F.kcal*x, p:F.p*x, c:F.c*x, f:F.f*x
  });
  Store.save();
}

/* ---------- الإنجليزية ---------- */
function enDay(){ const n = Math.min(Math.max(dayNumber(),1), 90); return n; }
function enPhase(n){ return EN_PHASES.find(p=> n>=p.from && n<=p.to) || EN_PHASES[EN_PHASES.length-1]; }
function enStreak(){
  const d = Store.data, today = todayKey();
  let run = 0, grace = 0;
  for(let i = 0; i < 90; i++){
    const k = addDays(today, -i);
    if(diffDays(d.start, k) < 0) break;
    if(d.en[k] && d.en[k].done){ run++; grace = 0; continue; }
    if(i === 0) continue;
    grace++;
    if(grace >= 2) break;
  }
  return run;
}

/* ---------- IndexedDB (صوت وتصاور) ---------- */
const IDB = {
  db: null,
  open(){
    return new Promise((res, rej)=>{
      if(this.db) return res(this.db);
      const r = indexedDB.open('soud-media', 1);
      r.onupgradeneeded = () => {
        const db = r.result;
        if(!db.objectStoreNames.contains('media')) db.createObjectStore('media', { keyPath:'id' });
      };
      r.onsuccess = () => { this.db = r.result; res(this.db); };
      r.onerror = () => rej(r.error);
    });
  },
  async put(rec){
    const db = await this.open();
    return new Promise((res, rej)=>{
      const tx = db.transaction('media','readwrite');
      tx.objectStore('media').put(rec);
      tx.oncomplete = () => res(rec.id);
      tx.onerror = () => rej(tx.error);
    });
  },
  async get(id){
    const db = await this.open();
    return new Promise((res, rej)=>{
      const tx = db.transaction('media','readonly');
      const q = tx.objectStore('media').get(id);
      q.onsuccess = () => res(q.result || null);
      q.onerror = () => rej(q.error);
    });
  },
  async all(kind){
    const db = await this.open();
    return new Promise((res, rej)=>{
      const tx = db.transaction('media','readonly');
      const q = tx.objectStore('media').getAll();
      q.onsuccess = () => res((q.result||[]).filter(x=>!kind || x.kind===kind));
      q.onerror = () => rej(q.error);
    });
  },
  async del(id){
    const db = await this.open();
    return new Promise((res, rej)=>{
      const tx = db.transaction('media','readwrite');
      tx.objectStore('media').delete(id);
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
  }
};

/* ---------- UI helpers ---------- */
function esc(s){ return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function $(sel, root){ return (root||document).querySelector(sel); }
function $$(sel, root){ return Array.from((root||document).querySelectorAll(sel)); }
function toast(msg){
  const t = $('#toast'); if(!t) return;
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toast._t); toast._t = setTimeout(()=>t.classList.remove('on'), 2400);
}
function openSheet(title, html, keepScroll){
  const b = $('#sheetBody');
  const st = keepScroll && b ? b.scrollTop : 0;
  $('#sheetTitle').textContent = title;
  b.innerHTML = html;
  const w = $('#sheetWrap'); w.classList.add('open'); w.setAttribute('aria-hidden','false');
  if(st) requestAnimationFrame(()=>{ b.scrollTop = st; });
}
function closeSheet(){
  const w = $('#sheetWrap'); w.classList.remove('open'); w.setAttribute('aria-hidden','true');
  $('#sheetBody').innerHTML = '';
}
function vibrate(ms){ if(navigator.vibrate) try{ navigator.vibrate(ms||12); }catch(e){} }
function fmtTime(ts){ const d = new Date(ts); return pad2(d.getHours())+':'+pad2(d.getMinutes()); }
function arabicNum(n){ return String(n).replace(/[0-9]/g, c=>'٠١٢٣٤٥٦٧٨٩'[+c]); }
