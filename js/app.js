/* صعود — التطبيق */
'use strict';

Store.load();
document.documentElement.setAttribute('data-theme', Store.data.settings.theme || 'dark');

/* ---------- سجل الجلسة ---------- */
let SESS = null;
let EDIT = null;

function startSession(dayId){
  SESS = { day:dayId, d:todayKey(), sets:{} };
  openSheet('جلسة ' + dayId, sessionBody());
}

function sessionBody(){
  const p = PROGRAM.find(x=>x.id===SESS.day);
  return p.ex.map(x=>{
    const e = EX[x.id];
    const sg = suggest(x.id, x.reps);
    const logged = SESS.sets[x.id] || [];
    let next = 0;
    while(next < x.sets && logged[next]) next++;
    const pills = Array.from({length:x.sets}, (_,i)=>{
      const s = logged[i];
      const cls = s ? 'tag done' : (i === next ? 'tag on' : 'tag');
      const lbl = s ? ('✓ سيت '+(i+1)+' · ' + L((s.w? fmtNum(s.w)+' kg × ':'')+s.r)) : ('سيت '+(i+1));
      return `<button class="${cls}" data-a="setTap" data-ex="${x.id}" data-i="${i}" data-reps="${x.reps}">${lbl}</button>`;
    }).join('');
    return `<div class="card tight" style="margin-bottom:8px">
      <div class="row between">
        <div style="font-weight:700;font-size:14px">${e.n}</div>
        <button class="tiny muted" data-a="openEx" data-id="${x.id}" style="padding:2px 6px">كيفاش؟</button>
      </div>
      <div class="small muted" style="margin:2px 0 8px">${x.sets} سيت × ${L(x.reps)} · راحة ${L(x.rest)} ث${sg.w?' · مقترح '+L(fmtNum(sg.w))+' كغ':''}</div>
      <div class="setgrid">${pills}</div>
    </div>`;
  }).join('') + `
  <button class="btn pri wide" style="margin-top:4px" data-a="saveSession">سالي الجلسة</button>
  ${Store.data.sessions.length ? '' : '<div class="okbox" style="margin-top:10px"><b>أول جلسة:</b> الأوزان المقترحة محافظة على قصد. جرب خفيف وتعلم الحركة مزيان — إلا كملتي آخر سيت بسهولة، زيد 2 كغ الجلسة الجاية. ما كاين حتى شي عيب تبدا خفيف.</div>'}
  <div class="note" style="margin-top:8px">دوس على السيت باش تسجلو بالوزن والريبس المقترحين. إلا بغيتي تبدل، دوس على السيت المسجل.</div>`;
}

function setTap(exId, i, repsRange){
  const sg = suggest(exId, repsRange);
  const logged = SESS.sets[exId] = SESS.sets[exId] || [];
  if(logged[i]){
    EDIT = { exId, i };
    openSheet(EX[exId].n, editorBody(exId, i));
    return;
  }
  logged[i] = { w: sg.w, r: sg.r };
  vibrate(14);
  openSheet('جلسة ' + SESS.day, sessionBody(), true);
}

function editorBody(exId, i){
  const s = SESS.sets[exId][i];
  return `
  <div class="grid2" style="margin-top:6px">
    <div class="field"><label>الوزن (كغ)</label><input class="inp" id="edW" type="number" step="0.5" value="${s.w}" dir="ltr"></div>
    <div class="field"><label>الريبس</label><input class="inp" id="edR" type="number" value="${s.r}" dir="ltr"></div>
  </div>
  <div class="row" style="gap:8px;margin-top:8px">
    <button class="btn pri grow" data-a="setSave">سجل</button>
    <button class="btn" style="color:var(--bad)" data-a="setDel">حيد</button>
  </div>`;
}

function saveSession(){
  const sets = {};
  Object.entries(SESS.sets).forEach(([k,v])=>{ if(v && v.length) sets[k] = v.filter(Boolean); });
  if(!Object.keys(sets).length){ toast('ما سجلتي حتى سيت'); return; }
  Store.data.sessions.push({ d:SESS.d, day:SESS.day, sets, ts:Date.now() });
  const c = Store.data.checks[SESS.d] = Store.data.checks[SESS.d] || {};
  c.workout = 1;
  Store.save();
  const day = SESS.day;
  SESS = null; closeSheet();
  toast('جلسة ' + day + ' تسجلت');
  render();
}

function openSessionByDate(dk){
  const s = Store.data.sessions.filter(x=>x.d===dk);
  if(!s.length) return;
  const html = s.map(ss=>{
    const rows = Object.entries(ss.sets||{}).map(([id, arr])=>
      `<div class="kv"><span>${EX[id]?EX[id].n:id}</span><b>${arr.map(a=>fmtNum(a.w)+' kg × '+a.r).join(' · ')}</b></div>`).join('');
    return `<h4 style="font-size:13px;margin:8px 0 4px">جلسة ${ss.day} — ${ss.d}</h4>${rows}`;
  }).join('');
  openSheet('الجلسة', html);
}

/* ---------- المكونات والوجبات ---------- */
function pantryToggle(id){
  if(!pantrySel) pantrySel = new Set();
  if(pantrySel.has(id)) pantrySel.delete(id); else pantrySel.add(id);
  openSheet('شنو كاين فالدار؟', sheetPantry());
}

/* ---------- الوزن والقياسات ---------- */
function sheetWeight(){
  const w = Store.data.weights;
  const last = w.length ? w[w.length-1].kg : 61;
  return `<div class="field"><label>الوزن (كغ)</label><input class="inp" id="wKg" type="number" step="0.1" value="${last}" dir="ltr"></div>
  <button class="btn pri wide" data-a="saveWeight">سجل</button>
  <div class="note" style="margin-top:10px">${w.length} قياس مسجل. الوزن كيتذبذب ±1 كغ فاليوم — قيس الصباح، بلا ماكلة.</div>`;
}
function saveWeight(){
  const v = parseFloat($('#wKg').value);
  if(!v || v<30 || v>250){ toast('رقم ماشي معقول'); return; }
  const k = todayKey();
  const ex = Store.data.weights.find(x=>x.d===k);
  if(ex) ex.kg = v; else Store.data.weights.push({ d:k, kg:v });
  Store.data.weights.sort((a,b)=>a.d<b.d?-1:1);
  Store.save(); closeSheet(); render(); toast('تسجل الوزن');
}
function sheetMeas(){
  return `<div class="grid2">
    <div class="field"><label>الصدر (سم)</label><input class="inp" id="mChest" type="number" step="0.5" dir="ltr"></div>
    <div class="field"><label>الوسط (سم)</label><input class="inp" id="mWaist" type="number" step="0.5" dir="ltr"></div>
    <div class="field"><label>الدراع (سم)</label><input class="inp" id="mArm" type="number" step="0.5" dir="ltr"></div>
    <div class="field"><label>الكتاف (سم)</label><input class="inp" id="mShoulder" type="number" step="0.5" dir="ltr"></div>
  </div>
  <button class="btn pri wide" data-a="saveMeas">سجل</button>
  <div class="note" style="margin-top:10px">قيس الصباح، العضلة مرتاحة، بلا ما تشد النفس.</div>`;
}
function saveMeas(){
  const m = { d: todayKey() };
  ['chest','waist','arm','shoulder'].forEach(x=>{
    const v = parseFloat($('#m'+x[0].toUpperCase()+x.slice(1)).value);
    if(v) m[x] = v;
  });
  if(Object.keys(m).length<2){ toast('دخل على الأقل قياس واحد'); return; }
  Store.data.meas.push(m); Store.save(); closeSheet(); render(); toast('تسجلو القياسات');
}

/* ---------- التصاور ---------- */
async function hydratePhotos(){
  try{
    const all = await IDB.all('photo');
    [0,7,30,60,90].forEach(slot=>{
      const el = document.getElementById('ph-'+slot);
      if(!el) return;
      const p = all.find(x=>x.slot===slot);
      if(p) el.innerHTML = `<img src="${p.dataUrl}" alt="نهار ${slot}"><div class="d">نهار ${slot}${p.d?' · '+p.d.slice(5):''}</div>`;
    });
  }catch(e){}
}

function pickPhoto(slot){
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/*'; inp.capture = 'environment';
  inp.onchange = () => {
    const f = inp.files && inp.files[0]; if(!f) return;
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = async () => {
        const max = 900;
        const sc = Math.min(1, max / Math.max(img.width, img.height));
        const cv = document.createElement('canvas');
        cv.width = Math.round(img.width*sc); cv.height = Math.round(img.height*sc);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        const dataUrl = cv.toDataURL('image/jpeg', 0.82);
        await IDB.put({ id:'photo-'+slot, kind:'photo', slot, dataUrl, d:todayKey(), ts:Date.now() });
        toast('تصويرة نهار '+slot+' تسجلت');
        render();
      };
      img.src = r.result;
    };
    r.readAsDataURL(f);
  };
  inp.click();
}

async function sheetCompare(){
  const all = await IDB.all('photo');
  if(all.length < 2){ toast('خاصك على الأقل جوج تصاور'); return; }
  all.sort((a,b)=>a.slot-b.slot);
  const a = all[0], b = all[all.length-1];
  openSheet('قارن', `
    <div style="position:relative;border-radius:14px;overflow:hidden;background:#000" id="cmp">
      <img src="${b.dataUrl}" style="width:100%;display:block">
      <div id="cmpA" style="position:absolute;inset:0;overflow:hidden;width:50%">
        <img src="${a.dataUrl}" style="width:100%;height:100%;object-fit:cover;object-position:right">
      </div>
      <div id="cmpLine" style="position:absolute;top:0;bottom:0;left:50%;width:2px;background:#fff;box-shadow:0 0 8px rgba(0,0,0,.6)"></div>
      <div style="position:absolute;bottom:8px;right:8px;background:rgba(0,0,0,.6);color:#fff;font-size:10px;padding:2px 6px;border-radius:6px">نهار ${a.slot}</div>
      <div style="position:absolute;bottom:8px;left:8px;background:rgba(0,0,0,.6);color:#fff;font-size:10px;padding:2px 6px;border-radius:6px">نهار ${b.slot}</div>
    </div>
    <input type="range" min="0" max="100" value="50" id="cmpRange" style="width:100%;margin-top:12px">
    <div class="note" style="margin-top:6px">حرّك السلايدر. الفرق فـ30 نهار كيبان بالعين قبل ما يبان فالميزان.</div>
  `);
  const range = $('#cmpRange');
  if(range) range.oninput = () => {
    const v = range.value;
    $('#cmpA').style.width = v + '%';
    $('#cmpLine').style.left = v + '%';
  };
}

/* ---------- الصوت ---------- */
let mediaRec = null, chunks = [], recStart = 0, recTimer = null;

async function toggleRecord(){
  const btn = $('#recBtn');
  if(mediaRec && mediaRec.state === 'recording'){
    mediaRec.stop();
    return;
  }
  try{
    const stream = await navigator.mediaDevices.getUserMedia({ audio:true });
    mediaRec = new MediaRecorder(stream);
    chunks = [];
    mediaRec.ondataavailable = e => { if(e.data.size) chunks.push(e.data); };
    mediaRec.onstop = async () => {
      stream.getTracks().forEach(t=>t.stop());
      const dur = Math.round((Date.now()-recStart)/1000);
      const blob = new Blob(chunks, { type:'audio/webm' });
      if(dur < 2){ toast('تسجيل قصير بزاف'); }
      else {
        await IDB.put({ id:'audio-'+Date.now(), kind:'audio', d:todayKey(), dur, blob, ts:Date.now() });
        const c = Store.data.checks[todayKey()] = Store.data.checks[todayKey()] || {};
        const e = Store.data.en[todayKey()] = Store.data.en[todayKey()] || {};
        e.done = 1; e.secs = (e.secs||0) + dur;
        Store.save();
        toast('تسجل · ' + dur + ' ثانية');
      }
      clearInterval(recTimer);
      render();
    };
    mediaRec.start();
    recStart = Date.now();
    if(btn) btn.classList.add('recording');
    const st = $('#recStatus'); if(st) st.textContent = 'كتسجل... دوس باش تحبس';
    recTimer = setInterval(()=>{
      const t = $('#recTime'); if(t) t.textContent = Math.round((Date.now()-recStart)/1000) + ' ثانية';
    }, 500);
    vibrate(20);
  }catch(e){
    toast('ما قدرتش نوصل للميكرو — عطي الإذن');
  }
}

async function renderRecordings(){
  const el = $('#recList'); if(!el) return;
  try{
    const all = (await IDB.all('audio')).filter(x=>x.d===todayKey()).sort((a,b)=>b.ts-a.ts);
    if(!all.length){ el.innerHTML = ''; return; }
    el.innerHTML = all.map(r=>`
      <div class="item" style="flex-direction:column;align-items:stretch;gap:6px">
        <div class="row between"><div class="small">${fmtTime(r.ts)} · ${r.dur}ث</div>
          <button class="tiny muted" data-a="delAudio" data-id="${r.id}">✕</button></div>
        <audio controls src="${URL.createObjectURL(r.blob)}"></audio>
      </div>`).join('');
  }catch(e){}
}

/* ---------- الشات ---------- */
const SYS_CHAT = `You are Aisa's English conversation partner. He is a Moroccan Arabic speaker at A2+/B1 level who understands well but rarely speaks.
Rules:
- Reply in English only, 1-3 short sentences, natural spoken register.
- Always end with one short follow-up question.
- NEVER correct his grammar, spelling or vocabulary during the conversation. Let him speak freely.
- If he writes in Arabic, answer in English anyway and gently continue in English.
- Be warm, curious, and keep it easy to answer.
- Do not use emojis.`;

const SYS_CORRECT = `You are an English teacher correcting a Moroccan Arabic speaker's spoken-English transcript.
Look at the conversation and list every real mistake he made (grammar, word choice, articles, prepositions, tense, phrasing).
Output ONLY lines in this exact format, nothing else:
wrong ||| right ||| reason in Moroccan Darija, short
One line per mistake. Maximum 8 lines. If there are no mistakes, output exactly: PERFECT ||| PERFECT ||| ما كاين حتى غلطة، زوين`;

const MODELS = ['gemini-3.6-flash','gemini-3.5-flash-lite','gemini-3.8-flash','gemini-2.5-flash'];

async function callModel(model, key, contents, system, maxTokens){
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
  const body = {
    system_instruction: { parts:[{ text: system }] },
    contents: contents.map(m=>({ role: m.role==='me'?'user':'model', parts:[{ text:m.text }] })),
    generationConfig: { temperature: 0.85, maxOutputTokens: maxTokens || 320 }
  };
  const r = await fetch(url, { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(body) });
  if(!r.ok){
    const t = await r.text();
    let msg = 'HTTP ' + r.status;
    try{ const j = JSON.parse(t); if(j.error && j.error.message) msg = j.error.message; }catch(e){}
    const err = new Error(msg); err.status = r.status; throw err;
  }
  const j = await r.json();
  const parts = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
  const out = parts.map(p=>p.text||'').join('').trim();
  if(!out) throw new Error('جواب خاوي');
  return out;
}

/* إلا كان السمية ديال الموديل ما بقاتش موجودة، كيقلب بوحدو على واحد آخر خدام */
async function gemini(contents, system, maxTokens){
  const key = Store.data.settings.geminiKey;
  const prefer = Store.data.settings.model || MODELS[0];
  const list = [prefer].concat(MODELS.filter(m=>m!==prefer));
  let lastErr = null;
  for(const model of list){
    try{
      const out = await callModel(model, key, contents, system, maxTokens);
      if(model !== Store.data.settings.model){ Store.data.settings.model = model; Store.save(); }
      return out;
    }catch(e){
      lastErr = e;
      const retryable = e.status === 404 || /not found|not supported|does not exist|unsupported|deprecated/i.test(e.message||'');
      if(!retryable) break;
    }
  }
  throw lastErr || new Error('ما قدرتش');
}

async function chatSend(){
  const inp = $('#chatInp');
  const text = (inp.value||'').trim();
  if(!text) return;
  inp.value = '';
  Store.data.chat.push({ role:'me', text, ts:Date.now() });
  Store.save(); render();
  const st = $('#chatState'); if(st) st.textContent = 'يكتب...';
  try{
    const hist = Store.data.chat.filter(m=>m.role==='me'||m.role==='ai').slice(-16);
    const reply = await gemini(hist, SYS_CHAT, 260);
    Store.data.chat.push({ role:'ai', text: reply || '(…)', ts:Date.now() });
  }catch(e){
    Store.data.chat.push({ role:'sys', text:'ما قدرتش نوصل: ' + e.message });
  }
  Store.save(); render();
}

async function chatCorrect(){
  const hist = Store.data.chat.filter(m=>m.role==='me'||m.role==='ai').slice(-24);
  if(hist.filter(m=>m.role==='me').length < 1){ toast('هضر الأول'); return; }
  const st = $('#chatState'); if(st) st.textContent = 'كيصحح...';
  try{
    const out = await gemini(hist, SYS_CORRECT, 700);
    const i = Store.data.chat.length;
    Store.data.chat.push({ role:'corr', text: out, i, ts:Date.now() });
  }catch(e){
    Store.data.chat.push({ role:'sys', text:'ما قدرتش نوصل: ' + e.message });
  }
  Store.save(); render();
}

function parseCorr(text){
  const rows = [];
  String(text).split('\n').forEach(line=>{
    const parts = line.split('|||').map(s=>s.trim());
    if(parts.length >= 2 && parts[0] && parts[0] !== 'PERFECT'){
      rows.push({ w: parts[0], r: parts[1], why: parts[2] || '' });
    }
  });
  return rows;
}

function saveCorr(i){
  const msg = Store.data.chat.find(m=>m.i===i);
  if(!msg){ toast('ما لقيتها'); return; }
  const rows = parseCorr(msg.text);
  if(!rows.length){ toast('ما كاين حتى غلطة فهاد الجولة'); return; }
  rows.forEach(r=>Store.data.mistakes.push({ id:'k'+Date.now()+Math.random().toString(36).slice(2,6), w:r.w, r:r.r, why:r.why, d:todayKey(), src:'chat' }));
  Store.save(); toast(rows.length + ' غلطة تسجلات');
}

/* ---------- الإشعارات ---------- */
function notify(title, body){
  try{
    if(navigator.serviceWorker && navigator.serviceWorker.ready){
      navigator.serviceWorker.ready.then(reg=>{
        if(reg.showNotification) reg.showNotification(title, { body, icon:'icons/icon-192.png', badge:'icons/icon-192.png', dir:'rtl', lang:'ar' });
        else new Notification(title, { body });
      });
    } else if(window.Notification && Notification.permission==='granted'){
      new Notification(title, { body });
    }
  }catch(e){}
}

function checkReminder(){
  const s = Store.data.settings;
  if(!s.remindOn) return;
  const now = new Date();
  const hm = pad2(now.getHours())+':'+pad2(now.getMinutes());
  if(hm < s.remindAt) return;
  if(s.lastNotif === todayKey()) return;
  s.lastNotif = todayKey(); Store.save();
  if(checkCount(todayKey()) >= 3) return;
  notify('صعود · مازال اليوم', 'مازال ما سجلتيش ٣ من ٥. ١٠ دقايق وكافي.');
}

/* ---------- تصدير/استيراد ---------- */
function exportData(){
  const blob = new Blob([JSON.stringify(Store.data, null, 1)], { type:'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'soud-' + todayKey() + '.json';
  a.click();
  toast('تصدرت');
}

/* ---------- الأحداث ---------- */
const ACT = {
  tab: (el)=>{ currentTab = el.dataset.t; if(history.replaceState) history.replaceState(null,'','#'+currentTab); render(); window.scrollTo(0,0); },
  check: (el)=>{
    const k = todayKey(), id = el.dataset.id;
    const c = Store.data.checks[k] = Store.data.checks[k] || {};
    c[id] = c[id] ? 0 : 1;
    Store.save(); vibrate(10); render();
    if(checkCount(k) === 3 && !Store.data.seen.celebrate){ }
  },
  openEx: (el)=>openSheet(EX[el.dataset.id].n, sheetExercise(el.dataset.id)),
  openDay: (el)=>openSheet('برنامج ' + el.dataset.id, sheetDay(el.dataset.id)),
  startSession: (el)=>startSession(el.dataset.id),
  openSession: (el)=>openSessionByDate(el.dataset.d),
  setTap: (el)=>setTap(el.dataset.ex, +el.dataset.i, el.dataset.reps),
  setSave: ()=>{
    if(!EDIT) return;
    const w = parseFloat($('#edW').value) || 0, r = parseInt($('#edR').value) || 0;
    SESS.sets[EDIT.exId][EDIT.i] = { w, r };
    openSheet('جلسة ' + SESS.day, sessionBody(), true);
  },
  setDel: ()=>{
    if(!EDIT) return;
    SESS.sets[EDIT.exId][EDIT.i] = null;
    openSheet('جلسة ' + SESS.day, sessionBody(), true);
  },
  saveSession: ()=>saveSession(),
  posture: ()=>openSheet('تصحيح الكتف — 6 دقايق', POSTURE.map(id=>{
    const e = EX[id];
    return `<div class="card tight" style="margin-bottom:8px"><div style="font-weight:700;font-size:14px">${e.n}</div>
      <div class="small muted" style="margin:4px 0">${e.mus}</div>
      <ol style="margin:0;padding-inline-start:18px;font-size:13px;line-height:1.7">${e.how.map(h=>`<li>${h}</li>`).join('')}</ol></div>`;
  }).join('') + `<div class="note">دير هادو كل نهار. الكتف اللي كيميل للقدام كيتصلح بالعضلات الخلفية، ماشي بالتمدد برك.</div>`),

  pantry: ()=>{ pantrySel = pantrySel || new Set(); openSheet('شنو كاين فالدار؟', sheetPantry()); },
  pantryToggle: (el)=>pantryToggle(el.dataset.id),
  pantryGo: ()=>{ openSheet('الوجبات المقترحة', sheetPantryResults()); },
  pantryBack: ()=>{ openSheet('شنو كاين فالدار؟', sheetPantry()); },
  openMeal: (el)=>openSheet('وجبة', sheetMeal(el.dataset.id)),
  logMeal: (el)=>{ logMeal(el.dataset.id, parseFloat(el.dataset.m)||1); closeSheet(); toast('تسجلات'); render(); },
  delLog: (el)=>{
    const k = todayKey();
    Store.data.food[k] = (Store.data.food[k]||[]).filter(x=>x.id!==el.dataset.id);
    Store.save(); render();
  },
  addWeight: ()=>openSheet('الوزن', sheetWeight()),
  saveWeight: ()=>saveWeight(),
  addMeas: ()=>openSheet('القياسات', sheetMeas()),
  saveMeas: ()=>saveMeas(),
  photo: (el)=>pickPhoto(+el.dataset.slot),
  compare: ()=>sheetCompare(),
  record: ()=>toggleRecord(),
  enDone: ()=>{
    const k = todayKey();
    const e = Store.data.en[k] = Store.data.en[k] || {};
    e.done = e.done ? 0 : 1;
    Store.save(); render();
    toast(e.done ? 'تسجل اليوم' : 'تحيد');
  },
  delAudio: async (el)=>{ await IDB.del(el.dataset.id); renderRecordings(); },
  addMistake: ()=>openSheet('غلطة جديدة', `
    <div class="field"><label>الغلط</label><input class="inp" id="mkW" dir="ltr"></div>
    <div class="field"><label>الصحيح</label><input class="inp" id="mkR" dir="ltr"></div>
    <div class="field"><label>علاش</label><input class="inp" id="mkWhy"></div>
    <button class="btn pri wide" data-a="saveMistake">سجل</button>`),
  saveMistake: ()=>{
    const w = ($('#mkW').value||'').trim(), r = ($('#mkR').value||'').trim(), why = ($('#mkWhy').value||'').trim();
    if(!w || !r){ toast('خاصك الغلط والصحيح'); return; }
    Store.data.mistakes.push({ id:'k'+Date.now(), w, r, why, d:todayKey(), src:'manual' });
    Store.save(); closeSheet(); render(); toast('تسجلات');
  },
  delMistake: (el)=>{
    Store.data.mistakes = Store.data.mistakes.filter(x=>x.id!==el.dataset.id);
    Store.save(); render();
  },
  addCommon: (el)=>{
    const m = EN_COMMON.find(x=>x.w===el.dataset.id);
    if(!m) return;
    Store.data.mistakes.push({ id:'k'+Date.now(), w:m.w, r:m.r, why:m.why, d:todayKey(), src:'common' });
    Store.save(); toast('تسجلات'); render();
  },
  saveKey: ()=>{
    const v = ($('#keyInp').value||'').trim();
    if(v.length < 20){ toast('المفتاح قصير بزاف'); return; }
    Store.data.settings.geminiKey = v;
    Store.save(); render(); toast('المفتاح تسجل');
  },
  chatSend: ()=>chatSend(),
  chatCorrect: ()=>chatCorrect(),
  chatClear: ()=>{
    Store.data.chat = []; Store.save(); render();
  },
  saveCorr: (el)=>saveCorr(+el.dataset.i),
  settings: ()=>openSheet('الإعدادات', sheetSettings()),
  theme: (el)=>{
    Store.data.settings.theme = el.dataset.t;
    document.documentElement.setAttribute('data-theme', el.dataset.t);
    Store.save(); openSheet('الإعدادات', sheetSettings());
  },
  remindToggle: async ()=>{
    const s = Store.data.settings;
    if(!s.remindOn){
      if(window.Notification && Notification.permission !== 'granted'){
        const p = await Notification.requestPermission();
        if(p !== 'granted'){ toast('ما عطيتيش الإذن للإشعارات'); }
      }
      s.remindOn = true;
      toast('التذكير خدام');
    } else { s.remindOn = false; toast('التذكير مطفي'); }
    Store.save(); openSheet('الإعدادات', sheetSettings());
    render();
  },
  export: ()=>exportData(),
  importBtn: ()=>$('#importFile').click(),
  reset: ()=>{
    if(!confirm('كتمسح كل شي: الجلسات، الماكلة، الصوت. متأكد؟')) return;
    Store.reset(); closeSheet(); render(); toast('بدا من جديد');
  }
};

document.addEventListener('click', async (e)=>{
  const t = e.target.closest('[data-a]');
  if(!t) {
    if(e.target.closest('[data-close]')) closeSheet();
    return;
  }
  const fn = ACT[t.dataset.a];
  if(!fn) return;
  e.preventDefault();
  try{ await fn(t); }catch(err){ console.error(err); toast('وقع مشكل'); }
});

/* إعدادات: حفظ الحقول */
document.addEventListener('change', (e)=>{
  const id = e.target.id;
  if(id === 'setStart'){ Store.data.start = e.target.value; Store.save(); render(); toast('البداية تبدلت'); }
  if(id === 'setKcal'){ Store.data.goals.kcal = parseInt(e.target.value)||2400; Store.save(); render(); }
  if(id === 'setProt'){ Store.data.goals.protein = parseInt(e.target.value)||125; Store.save(); render(); }
  if(id === 'setRemind'){ Store.data.settings.remindAt = e.target.value; Store.save(); render(); }
  if(id === 'setModel'){ const v=(e.target.value||'').trim(); if(v){ Store.data.settings.model=v; Store.save(); toast('الموديل تبدل'); } }
  if(id === 'setKey'){
    const v = (e.target.value||'').trim();
    if(v && v.length >= 20 && v.indexOf('•') === -1){ Store.data.settings.geminiKey = v; Store.save(); toast('المفتاح تبدل'); }
  }
  if(id === 'importFile'){
    const f = e.target.files && e.target.files[0]; if(!f) return;
    const r = new FileReader();
    r.onload = () => {
      try{
        const j = JSON.parse(r.result);
        Store.data = Object.assign(DEF(), j);
        Store.save(); closeSheet(); render(); toast('البيانات دخلات');
      }catch(err){ toast('الملف ماشي صحيح'); }
    };
    r.readAsText(f);
  }
});

$('#tabs').addEventListener('click', (e)=>{
  const b = e.target.closest('button[data-tab]');
  if(!b) return;
  currentTab = b.dataset.tab;
  if(history.replaceState) history.replaceState(null,'','#'+currentTab);
  vibrate(8);
  render();
  window.scrollTo(0,0);
});

$('#btnSettings').addEventListener('click', ()=>ACT.settings());

document.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter' && e.target.id === 'chatInp'){ e.preventDefault(); chatSend(); }
});

function scrollChat(){
  const m = $('#msgs');
  if(m) setTimeout(()=>{ m.scrollTop = m.scrollHeight; }, 30);
}

/* ---------- التشغيل ---------- */
(function(){
  const h = (location.hash||'').replace('#','');
  if(VIEWS[h]) currentTab = h;
})();
render();
setTimeout(()=>{
  const sp = $('#splash');
  if(sp) sp.classList.add('gone');
}, 700);

if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{
    navigator.serviceWorker.register('sw.js').catch(()=>{});
  });
}

setInterval(checkReminder, 60000);
setTimeout(checkReminder, 4000);

/* تحديث التاريخ إلا بقا التطبيق محلول حتى منتصف الليل */
let lastKey = todayKey();
setInterval(()=>{
  if(todayKey() !== lastKey){ lastKey = todayKey(); render(); }
}, 60000);
