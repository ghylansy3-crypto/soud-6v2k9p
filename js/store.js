/* صعود — store: حالة + تخزين + حسابات */
import { today, addDays, diffDays, dkey, weekStart, parseD, clamp } from './core.js';

const KEY = 'soud.v2';
const BAK = 'soud.bak';
const OLD = 'soud.v1';

export const CHECKS = [
  { id: 'workout', t: 'التمرين', s: 'الجلسة كاملة، ولا 20 دقيقة على الأقل', ic: 'dumbbell' },
  { id: 'food', t: 'الماكلة', s: 'وصلت 2,400 سعرة و 125 غ بروتين', ic: 'bowl' },
  { id: 'water', t: 'الما', s: '2.5 لتر · 10 كيسان', ic: 'drop' },
  { id: 'sleep', t: 'النعاس', s: '7 سوايع على الأقل', ic: 'bed' },
  { id: 'steps', t: 'الخطوات', s: '8,000 خطوة', ic: 'steps' },
];

const DEF = () => ({
  v: 2,
  start: today(),
  profile: { name: 'أيسا', h: 178, w0: 61, age: 22, goalW: 67, sex: 'm' },
  goals: { kcal: 2400, p: 125, water: 2.5, steps: 8000, sleep: 7 },
  checks: {},
  sessions: [],
  weights: [],
  meas: [],
  food: {},
  en: {},
  mistakes: [],
  chat: [],
  settings: { theme: 'dark', remind: false, remindAt: '20:30', key: '', model: 'gemini-2.5-flash' },
  best: { streak: 0, week: 0 },
  seen: {},
});

function migrate() {
  try {
    const raw = localStorage.getItem(OLD);
    if (!raw) return null;
    const o = JSON.parse(raw);
    const d = DEF();
    d.start = o.start || d.start;
    if (o.goals) d.goals = Object.assign(d.goals, o.goals);
    if (o.checks) d.checks = o.checks;
    if (o.weights) d.weights = o.weights.map(w => ({ d: w.d, kg: w.kg }));
    if (o.sessions) d.sessions = o.sessions.map(s => ({ id: s.id || 's' + Date.now(), day: s.day, d: s.d, sets: s.sets || {}, done: true }));
    if (o.food) d.food = o.food;
    if (o.en) d.en = o.en;
    if (o.mistakes) d.mistakes = o.mistakes.map((m, i) => ({ id: m.id || 'm' + i, t: m.t || m.text || '', fix: m.fix || '', d: m.d || today() }));
    if (o.settings) d.settings = Object.assign(d.settings, { theme: o.settings.theme || 'dark', remind: o.settings.remindOn || false, remindAt: o.settings.remindAt || '20:30', key: o.settings.geminiKey || '' });
    if (o.best) d.best = Object.assign(d.best, o.best);
    if (o.profile) d.profile = Object.assign(d.profile, o.profile);
    return d;
  } catch (e) { return null; }
}

export const S = {
  data: DEF(),
  load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const o = JSON.parse(raw);
        this.data = Object.assign(DEF(), o);
        this.data.profile = Object.assign(DEF().profile, o.profile || {});
        this.data.goals = Object.assign(DEF().goals, o.goals || {});
        this.data.settings = Object.assign(DEF().settings, o.settings || {});
        this.data.best = Object.assign(DEF().best, o.best || {});
        this.data.seen = Object.assign(DEF().seen, o.seen || {});
      } else {
        const m = migrate();
        this.data = m || DEF();
        this.save();
      }
    } catch (e) { this.data = DEF(); }
    return this.data;
  },
  save() {
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); this.snapshot(); }
    catch (e) { console.warn('save failed', e); }
  },
  snapshot() {
    try {
      const now = Date.now();
      const list = this.backups();
      if (list.length && now - list[0].t < 3 * 3600 * 1000) return;
      const slot = list.length ? (list[0].i + 1) % 3 : 0;
      localStorage.setItem(BAK + '.' + slot, JSON.stringify({ t: now, d: this.data }));
    } catch (e) { /* ما عندناش بلاصة */ }
  },
  backups() {
    const out = [];
    for (let i = 0; i < 3; i++) {
      try {
        const r = localStorage.getItem(BAK + '.' + i);
        if (r) { const o = JSON.parse(r); if (o && o.t) out.push({ i, t: o.t }); }
      } catch (e) { /* خاسر */ }
    }
    return out.sort((a, b) => b.t - a.t);
  },
  restore(i) {
    const r = localStorage.getItem(BAK + '.' + i);
    if (!r) throw new Error('ما كاينش نسخة');
    const o = JSON.parse(r);
    this.data = Object.assign(DEF(), o.d);
    localStorage.setItem(KEY, JSON.stringify(this.data));
    return o.t;
  },
  reset() { this.data = DEF(); this.save(); },
  export() { return JSON.stringify(this.data, null, 1); },
  import(txt) {
    const o = JSON.parse(txt);
    if (!o || typeof o !== 'object' || !o.start) throw new Error('ملف ماشي صالح');
    this.data = Object.assign(DEF(), o);
    this.save();
  },
};

/* ---------- day helpers ---------- */
export const day = k => (S.data.checks[k] = S.data.checks[k] || {});
export const isOn = (k, id) => !!(S.data.checks[k] && S.data.checks[k][id]);
export function setCheck(k, id, v) {
  const d = day(k);
  if (v) d[id] = true; else delete d[id];
  S.save();
}
export function toggleCheck(k, id) {
  const v = !isOn(k, id);
  setCheck(k, id, v);
  return v;
}
export const score = k => CHECKS.filter(c => isOn(k, c.id)).length;
export const isMinDay = k => !!(S.data.min && S.data.min[k]);
export const loopDone = k => isOn(k, 'workout') && isOn(k, 'food') && enDone(k);
export function markMin(k, type = 'walk') { (S.data.min || (S.data.min = {}))[k] = type; S.save(); }
export function unmarkMin(k) { if (S.data.min) { delete S.data.min[k]; S.save(); } }
export const dayDone = k => score(k) >= 4;

export function dayNumber() {
  const any = Object.keys(S.data.checks || {}).length > 0 || (S.data.sessions || []).length > 0;
  if (!any) return 0;
  return clamp(diffDays(S.data.start, today()) + 1, 0, 90);
}
export function challengeDay(k) { return diffDays(S.data.start, k) + 1; }

/* forgiving streak: a single missed day pauses, two in a row resets */
export function streak() {
  const t = today();
  let run = 0, grace = 0, paused = false;
  for (let i = 0; i < 400; i++) {
    const k = addDays(t, -i);
    if (diffDays(S.data.start, k) < 0) break;
    if (dayDone(k) || isMinDay(k) || loopDone(k)) { run++; grace = 0; continue; }
    if (i === 0) continue;
    grace++;
    if (grace >= 2) break;
    paused = true;
  }
  if (run > (S.data.best.streak || 0)) { S.data.best.streak = run; S.save(); }
  return { run, paused };
}
export function weekStreak() {
  const t = today();
  let run = 0, grace = 0;
  let w = weekStart(t);
  for (let g = 0; g < 60; g++) {
    let any = false;
    for (let i = 0; i < 7; i++) {
      const k = addDays(w, i);
      if (diffDays(S.data.start, k) < 0) continue;
      if (isOn(k, 'workout')) { any = true; break; }
    }
    if (any) { run++; grace = 0; }
    else if (w !== weekStart(t)) { grace++; if (grace >= 2) break; }
    w = addDays(w, -7);
    if (diffDays(S.data.start, w) < 0) break;
  }
  if (run > (S.data.best.week || 0)) { S.data.best.week = run; S.save(); }
  return run;
}
export function weekStats() {
  const t = today();
  const w0 = weekStart(t);
  let days = 0, sessions = 0, kcalSum = 0, kcalDays = 0;
  for (let i = 0; i < 7; i++) {
    const k = addDays(w0, i);
    if (diffDays(k, t) < 0) continue;
    if (dayDone(k)) days++;
    if (isOn(k, 'workout')) sessions++;
    const tot = foodTotals(k);
    if (tot.kcal > 0) { kcalSum += tot.kcal; kcalDays++; }
  }
  return { days, sessions, avgKcal: kcalDays ? Math.round(kcalSum / kcalDays) : 0 };
}

/* ---------- weight / measurements ---------- */
export function addWeight(kg) {
  const t = today();
  const i = S.data.weights.findIndex(w => w.d === t);
  const rec = { d: t, kg: Math.round(kg * 10) / 10 };
  if (i >= 0) S.data.weights[i] = rec; else S.data.weights.push(rec);
  S.data.weights.sort((a, b) => a.d < b.d ? -1 : 1);
  S.save();
}
export const lastWeight = () => S.data.weights.length ? S.data.weights[S.data.weights.length - 1] : null;
export function weightDelta() {
  const w = S.data.weights;
  if (w.length < 2) return 0;
  return Math.round((w[w.length - 1].kg - w[0].kg) * 10) / 10;
}
export function addMeas(obj) {
  const t = today();
  const i = S.data.meas.findIndex(m => m.d === t);
  const rec = Object.assign({ d: t }, obj);
  if (i >= 0) S.data.meas[i] = rec; else S.data.meas.push(rec);
  S.data.meas.sort((a, b) => a.d < b.d ? -1 : 1);
  S.save();
}

/* ---------- sessions ---------- */
export function logSession(dayId, sets, note) {
  const rec = { id: 's' + Date.now(), day: dayId, d: today(), sets: sets || {}, note: note || '', done: true };
  S.data.sessions.push(rec);
  setCheck(today(), 'workout', true);
  S.save();
  return rec;
}
export const sessionsOf = id => S.data.sessions.filter(s => s.day === id);
export function lastSets(exId) {
  for (let i = S.data.sessions.length - 1; i >= 0; i--) {
    const st = S.data.sessions[i].sets && S.data.sessions[i].sets[exId];
    if (st && st.length) return st;
  }
  return null;
}
export function pr(exId) {
  let best = null;
  S.data.sessions.forEach(s => {
    ((s.sets && s.sets[exId]) || []).forEach(st => {
      if (!st.w || !st.r) return;
      const e1 = st.w * (1 + st.r / 30);
      if (!best || e1 > best.e1) best = { e1, w: st.w, r: st.r, d: s.d };
    });
  });
  return best;
}
export function totalVolume() {
  let v = 0;
  S.data.sessions.forEach(s => Object.values(s.sets || {}).forEach(arr => arr.forEach(st => { v += (st.w || 0) * (st.r || 0); })));
  return Math.round(v);
}

/* ---------- food ---------- */
export function addFood(entry, k = today()) {
  const list = (S.data.food[k] = S.data.food[k] || []);
  list.push(Object.assign({ id: 'f' + Date.now() + Math.random().toString(36).slice(2, 5) }, entry));
  S.save();
  autoFoodCheck(k);
}
export function removeFood(id, k = today()) {
  const list = S.data.food[k] || [];
  S.data.food[k] = list.filter(x => x.id !== id);
  S.save();
}
export function foodTotals(k) {
  return (S.data.food[k] || []).reduce((a, x) => ({
    kcal: a.kcal + (x.kcal || 0), p: a.p + (x.p || 0), c: a.c + (x.c || 0), f: a.f + (x.f || 0)
  }), { kcal: 0, p: 0, c: 0, f: 0 });
}
export function autoFoodCheck(k) {
  const t = foodTotals(k), g = S.data.goals;
  setCheck(k, 'food', t.kcal >= g.kcal * 0.92 && t.p >= g.p * 0.95);
}

/* ---------- english ---------- */
export const enDone = k => !!(S.data.en[k] && S.data.en[k].done);
export function markEn(k, mins) {
  S.data.en[k] = { done: true, mins: mins || 15, ts: Date.now() };
  S.save();
}
export function enStreak() {
  const t = today();
  let run = 0, grace = 0;
  for (let i = 0; i < 90; i++) {
    const k = addDays(t, -i);
    if (diffDays(S.data.start, k) < 0) break;
    if (enDone(k)) { run++; grace = 0; continue; }
    if (i === 0) continue;
    grace++;
    if (grace >= 2) break;
  }
  return run;
}

/* ---------- mistakes / chat ---------- */
export function addMistake(t, fix) {
  S.data.mistakes.unshift({ id: 'm' + Date.now(), t: String(t || '').trim(), fix: String(fix || '').trim(), d: today() });
  S.save();
}
export function delMistake(id) {
  S.data.mistakes = S.data.mistakes.filter(m => m.id !== id);
  S.save();
}
export function pushChat(role, text) {
  S.data.chat.push({ role, text, ts: Date.now() });
  if (S.data.chat.length > 200) S.data.chat = S.data.chat.slice(-200);
  S.save();
}
export function clearChat() { S.data.chat = []; S.save(); }

/* ---------- theme ---------- */
export function applyTheme() {
  const pref = S.data.settings.theme || 'dark';
  let t = pref;
  if (pref === 'auto') t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'light' ? '#f5f7fb' : '#0a0d13');
}
