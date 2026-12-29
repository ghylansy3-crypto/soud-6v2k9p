/* صعود — الشات (Gemini) */
import { $, $$, icon, esc, toast, openSheet, haptic, speak } from '../core.js';
import { S, pushChat, clearChat, addMistake } from '../store.js';

export const title = () => 'الشات';
export const sub = () => S.data.settings.key ? 'هضر بالإنجليزية · هو كيصحيح من بعد' : 'خاصك مفتاح Gemini (فابور)';

const SYS = `You are a patient English speaking partner for Aisa, a 22-year-old Moroccan man. His first language is Moroccan Darija; his English is A2+/B1. Rules:
- Reply in simple English (A2-B1 words, short sentences, max 60 words).
- Always end with one short question to keep the conversation going.
- Never correct his mistakes during the conversation; he will ask for corrections.
- If he writes in Arabic, reply in English and give the English version of what he wanted to say.
- Be warm and natural, like a friend, not a teacher. No lists, no markdown.`;

const FIX = `You are an English teacher for a Moroccan A2+/B1 learner. Review ONLY the user's messages below.
Output nothing except up to 6 lines, each in exactly this format:
WRONG SENTENCE | CORRECTED SENTENCE | short reason in Moroccan Darija (Arabic script)
Pick only real grammar/vocabulary mistakes. No numbering, no intro, no markdown.`;

async function gen(history, system) {
  const key = S.data.settings.key;
  const models = [...new Set([S.data.settings.model || 'gemini-2.5-flash', 'gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'])];
  let lastErr = null;
  for (const m of models) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: system }] },
          contents: history.map(x => ({ role: x.role === 'user' ? 'user' : 'model', parts: [{ text: x.text }] })),
          generationConfig: { temperature: 0.85, maxOutputTokens: 700 }
        })
      });
      if (r.status === 404) { lastErr = new Error('model'); continue; }
      const j = await r.json();
      if (!r.ok) throw new Error((j.error && j.error.message) || ('HTTP ' + r.status));
      const parts = j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts;
      const text = (parts || []).map(p => p.text || '').join('').trim();
      if (!text) throw new Error('جواب خاوي');
      return text;
    } catch (e) { lastErr = e; if (String(e.message) !== 'model') break; }
  }
  throw lastErr || new Error('فشل');
}

export function render() {
  const key = S.data.settings.key;
  if (!key) return setup();
  const chat = S.data.chat;
  return `
  <section class="card flat stagger" style="padding:14px">
    <div style="display:flex;gap:10px;align-items:center">
      <div class="ico" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:var(--sec-soft);color:var(--sec)">${icon('chat')}</div>
      <div class="grow"><div style="font-size:var(--t-sm);font-weight:600">شريك الهضرة</div>
      <div class="tiny muted">كيصحح غير ملي تطلب. بلا ما يقطع عليك.</div></div>
      <button class="btn-icon" id="chatClear" aria-label="مسح">${icon('trash')}</button>
    </div>
  </section>

  <div class="chat-log" id="chatLog">
    ${chat.length ? chat.map(m => bubble(m)).join('') : `<div class="bubble sys">السلام. ابدا بالسلام ولا بقولة صغيرة بالإنجليزية. أنا غادي نجاوب ونسولك، وملي تسالي دوس «صحح ليا».</div>`}
  </div>

  <div class="pill-row" style="margin-top:10px">
    ${['Tell me about your day', 'Let’s do a job interview', 'Correct me while we talk', 'Ask me 5 questions'].map(q =>
      `<button class="chip" data-quick="${esc(q)}">${esc(q)}</button>`).join('')}
  </div>

  <div class="btn-row" style="margin:10px 0">
    <button class="btn btn-sm btn-soft" id="btnFix">${icon('sparkle')} صحح ليا</button>
    <button class="btn btn-sm" id="btnSpeakLast">${icon('volume')} سمع آخر جواب</button>
  </div>

  <div class="chat-in">
    <textarea id="chatText" rows="1" placeholder="كتب بالإنجليزية…"></textarea>
    <button class="send" id="chatSend" aria-label="صيفط">${icon('send')}</button>
  </div>
  `;
}

function bubble(m) {
  const me = m.role === 'user';
  return `<div class="bubble ${me ? 'me' : 'bot'}">${esc(m.text)}</div>`;
}

function setup() {
  return `
  <section class="card hero stagger">
    <div class="card-h"><div class="ico">${icon('lock')}</div>
      <div class="grow"><h3>مفتاح Gemini</h3><div class="sub">فابور، من حساب Google ديالك</div></div></div>
    <p class="small muted" style="line-height:1.7;margin-bottom:12px">الشات كيخدم بمفتاح API ديال Google AI Studio. المفتاح كيتخزن غير فالتليفون ديالك، ما كيمشيش لأي سيرفر.</p>
    <div class="steps" style="margin-bottom:14px">
      <li>حل <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="color:var(--sec)">aistudio.google.com/apikey</a> بنفس حساب Google.</li>
      <li>دوس «Create API key» وختار المشروع.</li>
      <li>كوبي المفتاح (كيبان بحال AIza…) وحطو هنا.</li>
    </div>
    <div class="field">
      <label>المفتاح</label>
      <input id="keyIn" type="password" placeholder="AIza…" autocomplete="off">
    </div>
    <button class="btn btn-primary block" id="keySave">${icon('check')} سجل المفتاح</button>
  </section>
  <section class="card stagger">
    <div class="card-h"><div class="ico">${icon('info')}</div><div class="grow"><h3>بلا مفتاح؟</h3></div></div>
    <div class="small muted" style="line-height:1.7">قسم English كيخدم بلا مفتاح: سؤال كل نهار، عبارات بالصوت، وتسجيل صوتك. الشات غير زيادة.</div>
  </section>`;
}

function scrollLog() {
  const log = $('#chatLog');
  if (log) window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

export function mount(root) {
  const keySave = $('#keySave', root);
  if (keySave) {
    keySave.addEventListener('click', () => {
      const v = $('#keyIn', root).value.trim();
      if (!v.startsWith('AIza') && v.length < 20) { toast('المفتاح كيبان غالط'); return; }
      S.data.settings.key = v; S.save(); toast('تحفظ المفتاح');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    return;
  }

  const log = $('#chatLog', root);
  const ta = $('#chatText', root);
  const send = $('#chatSend', root);

  const addBubble = (role, text) => {
    const d = document.createElement('div');
    d.className = 'bubble ' + (role === 'user' ? 'me' : 'bot');
    d.textContent = text;
    log.appendChild(d);
  };
  const typing = (on) => {
    let t = $('#typing', log);
    if (on && !t) {
      t = document.createElement('div');
      t.id = 'typing'; t.className = 'bubble bot';
      t.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
      log.appendChild(t);
    } else if (!on && t) t.remove();
  };

  const doSend = async (text) => {
    if (!text.trim()) return;
    addBubble('user', text);
    pushChat('user', text);
    ta.value = ''; ta.style.height = 'auto';
    typing(true); scrollLog();
    try {
      const hist = S.data.chat.slice(-12);
      const out = await gen(hist, SYS);
      typing(false);
      addBubble('model', out);
      pushChat('model', out);
      haptic(8);
    } catch (e) {
      typing(false);
      const msg = 'ما قدرتش نوصل. تشيك على الإنترنت ولا على المفتاح.';
      addBubble('model', msg);
      toast(String(e.message || 'خطأ'));
    }
    scrollLog();
  };

  send.addEventListener('click', () => doSend(ta.value));
  ta.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); doSend(ta.value); }
  });
  ta.addEventListener('input', () => {
    ta.style.height = 'auto'; ta.style.height = Math.min(120, ta.scrollHeight) + 'px';
  });
  $$('[data-quick]', root).forEach(b => b.addEventListener('click', () => doSend(b.dataset.quick)));

  $('#chatClear', root).addEventListener('click', () => {
    if (!confirm('تمسح الهضرة كاملة؟')) return;
    clearChat(); window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

  $('#btnSpeakLast', root).addEventListener('click', () => {
    const last = [...S.data.chat].reverse().find(m => m.role === 'model');
    if (last) speak(last.text); else toast('ما كاين حتى جواب');
  });

  $('#btnFix', root).addEventListener('click', async () => {
    const mine = S.data.chat.filter(m => m.role === 'user').slice(-8);
    if (!mine.length) { toast('هضر شي حاجة قبل'); return; }
    typing(true);
    try {
      const out = await gen([{ role: 'user', text: mine.map(m => '- ' + m.text).join('\n') }], FIX);
      typing(false);
      showFixes(out);
    } catch (e) {
      typing(false);
      toast('ما قدرتش نجيب التصحيح');
    }
  });

  scrollLog();
}

function showFixes(out) {
  const lines = out.split('\n').map(l => l.trim()).filter(l => l.includes('|'));
  openSheet('التصحيح', `
    ${lines.length ? lines.map(l => {
      const [w, r, why] = l.split('|').map(x => (x || '').trim());
      return `<div class="card flat pad-sm" style="margin-bottom:8px">
        <div style="direction:ltr;text-align:left;font-size:var(--t-sm);color:var(--bad);text-decoration:line-through">${esc(w)}</div>
        <div style="direction:ltr;text-align:left;font-size:var(--t-md);font-weight:600;margin-top:3px">${esc(r)}</div>
        ${why ? `<div class="tiny muted" style="margin-top:5px">${esc(why)}</div>` : ''}
      </div>`;
    }).join('') : `<p class="small muted">${esc(out)}</p>`}
    ${lines.length ? `<button class="btn btn-primary block" id="saveMistakes" style="margin-top:12px">${icon('bookmark')} زيدهم فالغلطات</button>` : ''}
  `, body => {
    const b = $('#saveMistakes', body);
    if (!b) return;
    b.addEventListener('click', () => {
      lines.forEach(l => {
        const [w, r] = l.split('|').map(x => (x || '').trim());
        if (w && r) addMistake(w, r);
      });
      toast('تسجلو فقسم English');
      document.querySelector('#sheet .sheet-head .icon-btn').click();
    });
  });
}
