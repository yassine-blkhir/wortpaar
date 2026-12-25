'use strict';
/* Wortpaar. Plain JS, no dependencies. Works from Safari 15.4. */

const NEW_PER_DAY = 8, MAX_REVIEWS = 16, MAX_WRITE = 2, SOFT_LIMIT_MIN = 15, KEY = 'wortpaar.v1';
const $ = s => document.querySelector(s);
const app = $('#app');

/* ---------- small helpers ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const strip = de => de.replace(/[\[\]{}]/g, '');
const norm = s => s.normalize('NFC').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').trim();
const words = s => (s.match(/[\p{L}\p{N}]+/gu) || []);
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
/* indexes of the words in `target` that were also typed, in the same order */
function matched(target, typed) {
  const n = target.length, m = typed.length;
  const t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    t[i][j] = target[i] === typed[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const hit = new Set();
  for (let i = 0, j = 0; i < n && j < m;) {
    if (target[i] === typed[j]) { hit.add(i); i++; j++; } else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++;
  }
  return hit;
}
let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 3200);
}

/* ---------- saved state ---------- */
const blank = () => ({ v: 1, prog: {}, own: [], sent: [], days: {}, set: { rate: 0.9, auto: true, front: 'verb' }, exported: 0 });

/* Rebuilds a state object field by field, so a damaged or foreign file cannot break the app. */
function clean(raw) {
  const s = blank();
  if (!raw || typeof raw !== 'object' || raw.v !== 1 || !raw.prog || typeof raw.prog !== 'object') return null;
  const num = (x, d) => (Number.isFinite(x) ? x : d), str = x => (typeof x === 'string' ? x.slice(0, 600) : '');
  for (const [id, p] of Object.entries(raw.prog)) if (p && typeof p === 'object')
    s.prog[id] = { first: num(p.first, today()), last: num(p.last, today()), due: num(p.due, today()), ivl: Math.max(1, num(p.ivl, 1)), ease: Math.min(3, Math.max(1.3, num(p.ease, 2.3))), lapses: num(p.lapses, 0) };
  for (const o of Array.isArray(raw.own) ? raw.own : []) if (o && str(o.id) && str(o.phrase) && str(o.de))
    s.own.push({ id: str(o.id), phrase: str(o.phrase), da: str(o.da), en: str(o.en), de: str(o.de), de2: str(o.de2) });
  for (const o of Array.isArray(raw.sent) ? raw.sent : []) if (o && str(o.text))
    s.sent.push({ day: num(o.day, today()), phrase: str(o.phrase), text: str(o.text) });
  for (const [d, n] of Object.entries(raw.days || {})) if (Number.isFinite(+d) && Number.isFinite(n)) s.days[d] = n;
  if (raw.set) { s.set.rate = Math.min(1.2, Math.max(0.5, num(raw.set.rate, 0.9))); s.set.auto = raw.set.auto !== false; s.set.front = raw.set.front === 'phrase' ? 'phrase' : 'verb'; }
  s.exported = num(raw.exported, 0);
  return s;
}
let st;
try { st = clean(JSON.parse(localStorage.getItem(KEY))) || blank(); } catch (e) { st = blank(); }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(st)); return true; }
  catch (e) { toast('Could not save. Export a backup in Settings now.'); return false; }
}

/* ---------- entries ---------- */
const BUILTIN = Array.isArray(window.ENTRIES) ? window.ENTRIES.map(e => {
  const [p1, p2] = e.phrase.split('|').map(x => x.trim());
  return { id: e.id, level: e.level, p1, p2, use: e.use || '', en: e.en, da: e.da, wrong: e.wrong || [],
    s: [Object.assign({ label: 'Academic' }, e.academic), Object.assign({ label: 'Everyday' }, e.everyday)] };
}) : [];
function fromOwn(o) {
  const w = o.phrase.trim().split(/\s+/), s = [{ label: 'Everyday', de: o.de, en: '', da: '' }];
  if (o.de2) s.unshift({ label: 'Academic', de: o.de2, en: '', da: '' });
  return { id: o.id, own: true, level: 'My words', p1: w.length > 1 ? w.slice(0, -1).join(' ') : w[0], p2: w.length > 1 ? w[w.length - 1] : '', use: '', en: o.en, da: o.da, wrong: [], s };
}
const all = () => st.own.map(fromOwn).concat(BUILTIN);
const byId = id => all().find(e => e.id === id);
const phraseOf = e => e.p1 + (e.p2 ? ' ' + e.p2 : '');
const everyday = e => e.s[e.s.length - 1];

/* ---------- spaced repetition ----------
   First answer: back tomorrow. Then about 3, 8 and 20 days, and longer each time.
   Wrong: back to tomorrow, and the entry grows more slowly afterwards. */
function grade(id, res, practice) {
  const t = today(), p = st.prog[id];
  if (!p) { st.prog[id] = { first: t, last: t, due: t + 1, ivl: 1, ease: 2.3, lapses: 0 }; return; }
  if (res === 'wrong') {
    if (p.last !== t || p.ivl > 1) { p.lapses++; p.ease = Math.max(1.3, p.ease - 0.2); }
    p.ivl = 1; p.due = t + 1; p.last = t; return;
  }
  if (practice || p.last === t) return;
  p.ivl = res === 'almost' ? Math.max(1, Math.round(p.ivl * 1.2)) : p.ivl < 2 ? 3 : p.ivl < 4 ? 8 : Math.min(365, Math.round(p.ivl * p.ease));
  p.last = t; p.due = t + p.ivl;
}
function plan() {
  const t = today(), list = all();
  const learnedToday = list.filter(e => st.prog[e.id] && st.prog[e.id].first === t).length;
  const due = list.filter(e => st.prog[e.id] && st.prog[e.id].due <= t).sort((a, b) => st.prog[a.id].due - st.prog[b.id].due);
  const fresh = list.filter(e => !st.prog[e.id]).slice(0, Math.max(0, NEW_PER_DAY - learnedToday));
  return { due, fresh, reviews: due.slice(0, MAX_REVIEWS) };
}
const minutes = p => Math.max(1, Math.round((p.fresh.length * (22 + 2 * 24) + p.reviews.length * 22) / 60));

/* ---------- German voice ---------- */
const synth = window.speechSynthesis;
let voice = null, speaking = null;
function findVoice() {
  if (!synth) return;
  const de = synth.getVoices().filter(v => /^de/i.test(v.lang));
  voice = de.find(v => /de.DE/i.test(v.lang) && /anna/i.test(v.name)) || de.find(v => /de.DE/i.test(v.lang)) || de[0] || null;
}
if (synth) { findVoice(); if (synth.addEventListener) synth.addEventListener('voiceschanged', findVoice); else synth.onvoiceschanged = findVoice; }
/* iOS sometimes reports no voices at first, so an empty list counts as "probably fine". */
const canHear = () => { if (!synth) return false; findVoice(); return !!voice || synth.getVoices().length === 0; };
function say(text, rate) {
  if (!canHear()) { toast('No German voice found on this device.'); return; }
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'de-DE'; if (voice) u.voice = voice; u.rate = rate || st.set.rate;
  speaking = u; /* keep a reference, otherwise Safari can cut the audio off */
  synth.speak(u);
}
const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z" fill="currentColor"/><path d="M16.5 9a4.2 4.2 0 0 1 0 6M19 6.5a7.8 7.8 0 0 1 0 11"/></svg>';
const audioBtn = text => `<button class="audio" data-act="say" data-text="${esc(text)}" aria-label="Listen">${ICON}</button>`;

/* ---------- shared pieces ---------- */
const marked = de => esc(de).replace(/\[(.+?)\]/g, '<span class="n">$1</span>').replace(/\{(.+?)\}/g, '<span class="v">$1</span>');
function pair(e, mode) {
  const p2 = !e.p2 ? '' : mode === 'empty' ? '<div class="p2 empty"><span aria-label="missing verb">?</span></div>' : `<div class="p2"><span>${esc(e.p2)}</span></div>`;
  const long = Math.max(...e.p1.split(' ').map(w => w.length)) + e.p2.length > 18;
  return `<div><div class="pair ${e.p2 ? '' : 'solo'} ${long ? 'long' : ''} ${mode === 'join' ? 'join' : ''}" lang="de"><div class="p1">${esc(e.p1)}</div>${p2}</div></div>`;
}
const meaning = e => `<div class="hint">${e.da ? `<p>${esc(e.da)}</p>` : ''}${e.en ? `<p>${esc(e.en)}</p>` : ''}</div>`;
const head = (e, mode) => `${pair(e, mode)}<div class="row between"><div>${e.use ? `<p lang="de"><b>${esc(e.use)}</b></p>` : ''}${meaning(e)}</div>${audioBtn(phraseOf(e))}</div>`;
const translation = (e, s) => (s.en || s.da) ? meaning(s) : meaning(e);
const examples = e => e.s.map(s => `<div class="example"><div class="row between"><span class="label">${s.label}</span></div>
  <div class="row between"><p class="de" lang="de">${marked(s.de)}</p>${audioBtn(strip(s.de))}</div>${s.en || s.da ? meaning(s) : ''}</div>`).join('');

/* ---------- screens ---------- */
let tab = 'home', S = null;
function show(html, name) {
  document.body.classList.toggle('in-session', !!S);
  document.querySelectorAll('#tabs button').forEach(b => { if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  app.className = name || 'stack';
  app.innerHTML = html;
  window.scrollTo(0, 0);
}
function go(t) { tab = t; S = null; if (synth) synth.cancel(); ({ home, words: wordsScreen, more })[t](); }

function home() {
  const p = plan(), t = today(), n = p.fresh.length, r = p.reviews.length, any = n + r > 0;
  const learned = lvl => BUILTIN.filter(e => e.level === lvl && st.prog[e.id]).length;
  const total = lvl => BUILTIN.filter(e => e.level === lvl).length;
  const teaser = p.fresh.find(e => e.p2) || p.reviews.find(e => e.p2);
  const week = Array.from({ length: 7 }, (_, i) => t - 6 + i).map(d =>
    `<div class="day ${st.days[d] ? 'done' : ''} ${d === t ? 'today' : ''}"><i></i>${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(d * 864e5).getUTCDay()]}</div>`).join('');
  const inSafari = 'standalone' in navigator && !navigator.standalone;
  const needBackup = Object.keys(st.prog).length >= 8 && t - st.exported > 14;
  const what = [n && plural(n, 'new entry').replace('entrys', 'entries'), r && plural(r, 'review')].filter(Boolean).join(' and ');
  show(`<h1>Today</h1>
  ${inSafari ? '<p class="note">Before you start: tap Share, then “Add to Home Screen”, and open Wortpaar from its icon. Safari and the icon save progress separately.</p>' : ''}
  ${BUILTIN.length ? '' : '<p class="note">entries.js could not be read. Check the last change you made to it, usually a missing comma or quote.</p>'}
  <section class="card stack">
    ${any ? `${teaser ? pair(teaser, 'empty') : ''}
      <p>${what}<br><span class="soft">about ${minutes(p)} minutes</span></p>
      <button class="btn" data-act="start">Start</button>`
    : `<h2>Done for today</h2><p class="soft">${Object.keys(st.prog).length ? 'Your next reviews come back tomorrow or later.' : 'There are no entries to learn yet.'}</p>
      ${Object.keys(st.prog).length ? '<button class="btn quiet" data-act="practice">Practise 10 more</button>' : ''}`}
  </section>
  <section class="card stack"><h2>Last 7 days</h2><div class="week">${week}</div></section>
  <section class="card stack"><h2>Entries started</h2>
    ${['B1+', 'B2'].filter(total).map(l => `<div><div class="row between small"><span>${l}</span><span class="soft">${learned(l)} of ${total(l)}</span></div><div class="bar"><b style="width:${100 * learned(l) / total(l)}%"></b></div></div>`).join('')}
  </section>
  ${needBackup ? '<p class="note">Your progress exists only on this phone. <button class="link" data-act="export">Export a backup</button></p>' : ''}`);
}

/* ---------- session ---------- */
function buildQueue(p) {
  const q = [], reviews = shuffle(p.reviews).map(e => ({ kind: 'review', id: e.id })), pairs = [];
  for (let i = 0; i < p.fresh.length; i += 2) pairs.push(p.fresh.slice(i, i + 2));
  const share = Math.ceil(reviews.length / (pairs.length + 1));
  q.push(...reviews.splice(0, share));
  pairs.forEach((two, k) => {
    q.push(...two.map(e => ({ kind: 'intro', id: e.id })), ...two.map(e => ({ kind: 'first', id: e.id })));
    if (k) q.push(...pairs[k - 1].map(e => ({ kind: 'second', id: e.id })));
    q.push(...reviews.splice(0, share));
  });
  if (pairs.length) q.push(...pairs[pairs.length - 1].map(e => ({ kind: 'second', id: e.id })));
  return q.concat(reviews);
}
function startSession(queue, practice) {
  S = { q: queue, i: 0, last: null, used: {}, seen: {}, writes: 0, right: 0, total: 0, missed: new Set(), practice: !!practice, mute: false, ms: 0, t0: Date.now(), nagged: false };
  next();
}
/* Chooses the exercise. Never the same type as the one before; prefers the types used least today. */
const wordCount = s => strip(s.de).split(/\s+/).length;
const orderable = e => e.s.filter(s => wordCount(s) >= 3 && wordCount(s) <= 14);
function pickType(e, item) {
  const p = st.prog[e.id], ok = ['gap'];
  if (e.wrong.length === 3 && e.p2 && item.kind !== 'second' && !(p && p.ivl >= 8)) ok.push('choose');
  if (orderable(e).length) ok.push('order');
  if (item.kind !== 'first' && canHear() && !S.mute) ok.push('listen');
  if (item.kind !== 'first' && S.writes < MAX_WRITE) ok.push('write');
  let c = ok.filter(x => x !== S.last);
  if (!c.length) c = ['write'];
  const other = c.filter(x => x !== S.seen[e.id]);
  if (other.length) c = other;
  const least = Math.min(...c.map(x => S.used[x] || 0));
  c = c.filter(x => (S.used[x] || 0) === least);
  return c[Math.floor(Math.random() * c.length)];
}
const TITLES = { gap: 'Fill the gap', choose: 'Which verb fits?', order: 'Put the sentence in order', listen: 'Listen and type', write: 'Write your own sentence' };
const PROMPTS = ['Write about your studies or your work.', 'Use “weil” or “da”.', 'Use “obwohl”.', 'Write it in the Perfekt.', 'Write a question.', 'Use a modal verb (können, müssen, sollen …).', 'Write about someone you know.', 'Use “wenn” or “falls”.', 'Write about a plan for next year.', 'Use “deshalb” or “trotzdem”.'];

const frame = (title, body, foot, typing) => {
  const done = Math.round(100 * S.i / S.q.length);
  show(`<div class="top"><button class="x" data-act="quit" aria-label="End session">×</button>
    <div class="bar" role="progressbar" aria-valuenow="${done}" aria-valuemin="0" aria-valuemax="100" aria-label="Session progress"><b style="width:${done}%"></b></div></div>
    <h1 class="kind">${title}</h1><div class="stack" id="body">${body}</div><div id="foot">${foot}</div>`, typing ? 'typing' : 'sess');
};
function next() {
  while (S.i < S.q.length && !byId(S.q[S.i].id)) S.i++;
  if (S.i >= S.q.length) return finish();
  const item = S.q[S.i], e = byId(item.id);
  S.e = e; S.res = null; S.type = null;
  if (item.kind === 'intro') {
    frame('New', `<div class="card stack">${head(e, 'join')}</div><div class="card">${examples(e)}</div>`,
      '<button class="btn" data-act="cont">Continue</button>');
    if (st.set.auto && canHear()) say(phraseOf(e));
    return;
  }
  S.type = pickType(e, item);
  ({ gap, choose, order, listen, write })[S.type](e);
}
const pickSentence = e => e.s[Math.floor(Math.random() * e.s.length)];
const KEYS = `<div class="keys" aria-label="German letters">${['ä', 'ö', 'ü', 'ß'].map(k => `<button data-act="key" data-k="${k}">${k}</button>`).join('')}</div>`;
const TYPE_ATTR = 'lang="de" autocomplete="off" autocorrect="off" spellcheck="false"';

function gap(e) {
  const s = S.s = pickSentence(e);
  const useNoun = /\[/.test(s.de) && Math.random() < 0.3;
  const re = useNoun ? /\[(.+?)\]/ : /\{(.+?)\}/;
  S.answer = s.de.match(re)[1];
  const html = esc(s.de).replace(re, `<input class="slot" id="in" style="width:${Math.max(7, S.answer.length + 3)}ch" placeholder="${esc(S.answer[0])}…" aria-label="Missing word" autocapitalize="off" enterkeyhint="done" ${TYPE_ATTR}>`).replace(/[\[\]{}]/g, '');
  frame(TITLES.gap, `<p class="sentence" lang="de">${html}</p>${translation(e, s)}${KEYS}`, '<button class="btn" data-act="check">Check</button>', true);
}
function choose(e) {
  S.s = pickSentence(e);
  frame(TITLES.choose, `<div>${pair(e, 'empty')}</div>${meaning(e)}<div class="options" lang="de">${shuffle(e.wrong.concat(e.p2)).map(v => `<button data-act="pick" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`, '');
}
function order(e) {
  const c = orderable(e), short = c.slice().sort((a, b) => wordCount(a) - wordCount(b));
  S.s = Math.random() < 0.65 ? short[0] : c[c.length - 1];
  const plain = strip(S.s.de), end = (plain.match(/[.!?…]+$/) || [''])[0];
  S.end = end; S.tok = plain.slice(0, plain.length - end.length).trim().split(/\s+/);
  S.mix = S.tok.map((_, i) => i);
  for (let k = 0; k < 20 && S.mix.every((x, i) => x === i); k++) S.mix = shuffle(S.mix);
  S.line = [];
  frame(TITLES.order, `${translation(e, S.s)}<div id="ord" class="stack" lang="de"></div>`, '<button class="btn" data-act="check" disabled>Check</button>');
  drawOrder();
}
function drawOrder() {
  const b = (i, a) => `<button class="tok" data-act="${a}" data-i="${i}">${esc(S.tok[i])}</button>`;
  $('#ord').innerHTML = `<div class="line" aria-label="Your sentence">${S.line.map(i => b(i, 'untok')).join('')}${S.line.length === S.tok.length ? `<span class="end">${esc(S.end)}</span>` : ''}</div>
    <div class="bank" aria-label="Words to use">${S.mix.filter(i => !S.line.includes(i)).map(i => b(i, 'tok')).join('')}</div>`;
  $('#foot .btn').disabled = S.line.length !== S.tok.length;
}
function listen(e) {
  const s = S.s = everyday(e), plain = strip(s.de);
  frame(TITLES.listen, `<div class="row"><button class="btn" data-act="say" data-text="${esc(plain)}">Play</button><button class="btn quiet" data-act="slow" data-text="${esc(plain)}">Slow</button></div>
    <textarea id="in" rows="3" aria-label="Type what you hear" placeholder="Type the whole sentence" enterkeyhint="done" ${TYPE_ATTR}></textarea>${KEYS}`,
    '<button class="btn" data-act="check">Check</button><button class="link" data-act="mute">I can’t listen now</button>', true);
  say(plain);
}
function write(e) {
  S.s = everyday(e);
  frame(TITLES.write, `${head(e)}<p><b>${PROMPTS[Math.floor(Math.random() * PROMPTS.length)]}</b></p>
    <textarea id="in" rows="3" aria-label="Your sentence" placeholder="Your sentence in German" lang="de" autocapitalize="sentences"></textarea>`,
    '<button class="btn" data-act="check">Compare</button><button class="link" data-act="skipwrite">Skip this one</button>', true);
}

function check() {
  if (S.res) return;
  const e = S.e, input = $('#in'), val = input ? input.value.trim() : '';
  if (input && !val) { toast('Type an answer first.'); return; }
  if (input) { input.blur(); input.readOnly = true; }
  if (S.type === 'gap') {
    const a = norm(val), b = norm(S.answer);
    let res = 'wrong', extra = '';
    if (a === b) {
      res = 'right';
      if (S.answer[0] !== S.answer[0].toLowerCase() && val[0] === val[0].toLowerCase()) extra = 'Write it with a capital letter: ' + S.answer;
    } else if (b.length >= 5 && distance(a, b) === 1) { res = 'almost'; extra = `You wrote “${val}”. Check the spelling and the ending.`; }
    else extra = `You wrote “${val}”.`;
    return feedback(res, extra, true);
  }
  if (S.type === 'order') {
    const ok = S.line.map(i => S.tok[i]).join(' ') === S.tok.join(' ');
    return feedback(ok ? 'right' : 'wrong', ok ? '' : 'Your order: ' + S.line.map(i => S.tok[i]).join(' ') + S.end, true);
  }
  if (S.type === 'listen') {
    const target = words(strip(S.s.de)), typed = words(val), hit = matched(target.map(norm), typed.map(norm));
    const errors = Math.max(target.length, typed.length) - hit.size;
    let i = -1;
    const html = esc(strip(S.s.de)).replace(/[\p{L}\p{N}]+/gu, w => { i++; return hit.has(i) ? w : `<span class="miss">${w}</span>`; });
    const res = errors === 0 ? 'right' : errors <= Math.max(1, target.length * 0.2) ? 'almost' : 'wrong';
    return feedback(res, errors ? 'You missed the underlined words.' : '', true, errors ? html : null);
  }
  if (S.type === 'write') {
    const noun = (e.s[0].de.match(/\[(.+?)\]/) || [])[1];
    const has = !noun || norm(val).includes(norm(noun).slice(0, Math.max(4, norm(noun).length - 2)));
    const checks = [has ? '' : `“${noun}” is missing.`, words(val).length >= 5 ? '' : 'It is very short. Try at least five words next time.', /^[^\p{L}]*\p{Lu}/u.test(val) && /[.!?]["“”]?$/.test(val) ? '' : 'Check the capital letter at the start and the full stop at the end.'].filter(Boolean);
    if (!S.practice || val) { st.sent.unshift({ day: today(), phrase: phraseOf(e), text: val.slice(0, 600) }); save(); }
    S.res = 'pending';
    $('#foot').innerHTML = `<div class="fb"><h2>Compare with these</h2>${checks.map(c => `<p>${esc(c)}</p>`).join('')}
      ${e.s.map(s => `<p class="de" lang="de">${marked(s.de)}</p>`).join('')}
      <p class="soft small">The app can’t check your grammar. Your sentence is saved in Settings, where you can copy it and ask someone.</p></div>
      <p style="margin-bottom:10px"><b>How is yours?</b></p>
      <div class="rate"><button class="btn quiet" data-act="rate" data-r="wrong">Wrong</button><button class="btn quiet" data-act="rate" data-r="almost">Not sure</button><button class="btn" data-act="rate" data-r="right">Good</button></div>`;
    $('#foot').scrollIntoView({ block: 'end' });
  }
}
function feedback(res, extra, canOverride, html) {
  S.res = res;
  document.querySelectorAll('.keys, #ord .bank').forEach(x => { x.style.display = 'none'; });
  document.querySelectorAll('#ord .tok').forEach(x => { x.disabled = true; });
  const e = S.e, label = { right: 'Richtig!', almost: 'Almost', wrong: 'Not quite' }[res], plain = strip(S.s.de);
  $('#foot').innerHTML = `<div class="fb ${res}" role="status"><h2>${label}</h2>${extra ? `<p>${esc(extra)}</p>` : ''}
    <div class="row between"><p class="de" lang="de">${html || marked(S.s.de)}</p>${audioBtn(plain)}</div>
    ${S.type === 'choose' || S.type === 'listen' ? translation(e, S.s) : ''}
    ${S.type === 'choose' ? '' : `<p style="margin-top:6px" lang="de"><b>${esc(phraseOf(e))}</b>${e.use ? ' ' + esc(e.use) : ''}</p>`}</div>
    <button class="btn" data-act="cont">Continue</button>
    ${canOverride && res !== 'right' ? '<button class="link" data-act="accept">My answer is also correct</button>' : ''}`;
  if (st.set.auto && canHear() && !S.mute) say(plain);
  $('#foot').scrollIntoView({ block: 'end' });
}
function cont() {
  const item = S.q[S.i], now = Date.now();
  S.ms += Math.min(now - S.t0, 90000); S.t0 = now;
  if (item.kind !== 'intro') {
    const res = S.res;
    if (!res || res === 'pending') return;
    grade(item.id, res, S.practice);
    st.days[today()] = (st.days[today()] || 0) + 1;
    save();
    S.total++; if (res !== 'wrong') S.right++;
    S.last = S.type; S.seen[item.id] = S.type; S.used[S.type] = (S.used[S.type] || 0) + 1;
    if (S.type === 'write') S.writes++;
    if (res === 'wrong') {
      S.missed.add(item.id);
      if ((item.tries || 0) < 2) S.q.splice(Math.min(S.i + 4, S.q.length), 0, { kind: 'retry', id: item.id, tries: (item.tries || 0) + 1 });
    }
  }
  S.i++;
  if (!S.nagged && S.ms > SOFT_LIMIT_MIN * 60000 && S.i < S.q.length) {
    S.nagged = true;
    frame('15 minutes done', `<p>That is enough for one day. ${plural(S.q.length - S.i, 'step')} left. Everything so far is saved.</p>`,
      '<button class="btn" data-act="finish">Finish here</button><button class="btn quiet" style="margin-top:12px" data-act="goon">Keep going</button>');
    return;
  }
  next();
}
function finish() {
  const s = S, rest = plan().due.length;
  S = null; tab = 'home';
  const missed = [...s.missed].map(byId).filter(Boolean);
  show(`<h1>${s.practice ? 'Practice done' : 'Session done'}</h1>
    <section class="card stack"><p>${s.right} of ${s.total} answers right, in ${plural(Math.max(1, Math.round(s.ms / 60000)), 'minute')}.</p>
    ${missed.length ? `<h2>Look at these again</h2>${missed.map(e => head(e)).join('')}` : ''}</section>
    ${rest && !s.practice ? `<button class="btn quiet" data-act="start">Continue (${plan().due.length} more due)</button>` : ''}
    <button class="btn" data-act="tab" data-tab="home">Back to Today</button>`);
}

/* ---------- words ---------- */
let query = '', view = 'cards', D = null;
const seg = (act, items, on) => `<div class="seg">${items.map(([v, l]) => `<button data-act="${act}" data-v="${v}" aria-pressed="${v === on}">${l}</button>`).join('')}</div>`;
function wordsScreen() {
  const top = `<div class="row between"><h1>Words</h1><button class="link" data-act="add">Add my own</button></div>${seg('view', [['cards', 'Cards'], ['list', 'List']], view)}`;
  if (view === 'cards') return cards(top);
  show(`${top}
    <label class="field"><span>Search</span><input id="q" type="search" value="${esc(query)}" autocomplete="off" autocorrect="off" autocapitalize="off"></label><div id="res" class="stack"></div>`);
  drawWords();
}

/* flashcards: for browsing and thinking, they do not change the review dates */
function newDeck(level) {
  D = { level, q: shuffle(all().filter(e => level === 'All' || e.level === level).map(e => e.id)), flipped: false, known: 0, moved: false };
}
function cards(top) {
  if (!D) newDeck('All');
  D.q = D.q.filter(byId);
  const levels = [['All', 'All'], ['B1+', 'B1+'], ['B2', 'B2']].concat(st.own.length ? [['My words', 'Mine']] : []);
  const e = byId(D.q[0]), verbOnly = st.set.front === 'verb' && e && e.p2, turn = D.moved ? 'turn' : '';
  D.moved = false;
  const body = !e ? `<div class="card stack"><h2>All cards done</h2><p>You knew ${plural(D.known, 'card')}.</p><button class="btn" data-act="deck" data-v="${D.level}">Shuffle and start again</button></div>`
    : D.flipped ? `<div class="card stack flash ${turn}" data-act="flip">${head(e)}<div class="backs">${examples(e)}</div></div>
      <div class="cardfoot"><button class="btn quiet" data-act="again">Again</button><button class="btn" data-act="knew">I knew it</button></div>`
    : `<button class="card flash front ${turn}" data-act="flip"><span class="face ${verbOnly ? 'v' : ''}" lang="de">${esc(verbOnly ? e.p2 : phraseOf(e))}</span><span class="soft">Tap to turn over</span></button>
      <div class="row between small"><span class="soft">${plural(D.q.length, 'card')} left</span><button class="link" data-act="front">${st.set.front === 'verb' ? 'Show the whole phrase' : 'Show only the verb'}</button></div>`;
  show(`${top}${seg('deck', levels, D.level)}${body}`);
}
function drawWords() {
  const q = norm(query), t = today();
  const status = e => { const p = st.prog[e.id]; if (!p) return 'Not started'; const d = p.due - t; return d <= 0 ? 'Review due' : d === 1 ? 'Review tomorrow' : `Review in ${d} days`; };
  const hits = all().filter(e => !q || norm([phraseOf(e), e.en, e.da].join(' ')).includes(q));
  $('#res').innerHTML = ['My words', 'B1+', 'B2'].map(l => {
    const x = hits.filter(e => e.level === l);
    return x.length ? `<h2>${l}</h2><ul class="list">${x.map(e => `<li><button data-act="open" data-id="${esc(e.id)}"><span class="ph" lang="de">${esc(e.p1)} <span class="v">${esc(e.p2)}</span></span><br><span class="soft small">${esc(e.en || e.da)}<br>${status(e)}</span></button></li>`).join('')}</ul>` : '';
  }).join('') || '<p class="soft">Nothing found.</p>';
}
function openEntry(id) {
  const e = byId(id); if (!e) return wordsScreen();
  show(`<button class="link" data-act="tab" data-tab="words">‹ Words</button>
    <div class="card stack">${head(e)}</div><div class="card">${examples(e)}</div>
    ${e.own ? `<button class="btn quiet" data-act="edit" data-id="${esc(id)}">Edit</button><button class="btn quiet danger" data-act="del" data-id="${esc(id)}">Delete</button>` : ''}`);
}

/* add or edit an own entry */
let F = null;
function form(id) {
  const o = st.own.find(x => x.id === id) || { phrase: '', da: '', en: '', de: '', de2: '' };
  F = { id: o.id || null, idx: o.de ? o.de.split(/\s+/).findIndex(w => w.includes('{')) : -1, touched: !!o.de };
  const f = (k, label, ph, v) => `<label class="field"><span>${label}</span><input id="f-${k}" value="${esc(v)}" placeholder="${ph}" autocomplete="off" ${/de|phrase/.test(k) ? 'lang="de" autocorrect="off" spellcheck="false"' : ''} autocapitalize="${/^de/.test(k) ? 'sentences' : 'off'}"></label>`;
  show(`<button class="link" data-act="tab" data-tab="words">‹ Words</button><h1>${F.id ? 'Edit entry' : 'Add my own'}</h1>
    ${f('phrase', 'Kollokation, verb last', 'einen Plan machen', o.phrase)}
    ${f('da', 'Darija', 'ydir plan', o.da)}${f('en', 'English', 'to make a plan', o.en)}
    ${f('de', 'Everyday sentence', 'Ich habe einen Plan gemacht.', strip(o.de))}<div id="gapw"></div>
    ${f('de2', 'Academic sentence (optional)', '', strip(o.de2 || ''))}
    <button class="btn" data-act="saveown">Save</button>`);
  drawGapWords();
}
function drawGapWords() {
  const w = $('#f-de').value.trim().split(/\s+/).filter(Boolean);
  if (!w.length) { $('#gapw').innerHTML = ''; return; }
  if (!F.touched || F.idx >= w.length || F.idx < 0) {
    const verb = norm(($('#f-phrase').value.trim().split(/\s+/).pop() || '')), stem = verb.slice(0, 4);
    F.idx = w.findIndex(x => words(x).some(y => norm(y) === verb));
    if (F.idx < 0 && stem.length > 2) F.idx = w.findIndex(x => norm(x).includes(stem));
    if (F.idx < 0) F.idx = w.length - 1;
  }
  $('#gapw').innerHTML = `<p style="margin-bottom:8px"><b>Tap the verb in your sentence.</b> It becomes the gap.</p><div class="bank" style="min-height:0" lang="de">${w.map((x, i) => `<button class="tok" data-act="gapword" data-i="${i}" aria-pressed="${i === F.idx}">${esc(x)}</button>`).join('')}</div>`;
}
const markWord = w => w.replace(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u, '$1{$2}$3');
function saveOwn() {
  const v = k => $('#f-' + k).value.trim().replace(/\s+/g, ' ').replace(/[\[\]{}|]/g, '');
  const phrase = v('phrase'), da = v('da'), en = v('en'), de = v('de'), de2 = v('de2');
  if (!phrase) return toast('Add the Kollokation.');
  if (!da && !en) return toast('Add a translation in Darija or English.');
  const w = de.split(' ');
  if (w.length < 3 || w.length > 14) return toast('The everyday sentence needs 3 to 14 words.');
  if (!words(w[F.idx] || '').length) return toast('Tap the verb in your sentence.');
  const m = w.map((x, i) => (i === F.idx ? markWord(x) : x)).join(' ');
  /* the academic sentence gets a gap too, if it contains the same verb form or the infinitive */
  const forms = [norm(words(w[F.idx])[0]), norm(phrase.split(' ').pop())];
  let done = false;
  const m2 = de2.split(' ').map(x => { if (!done && words(x).length && forms.includes(norm(words(x)[0]))) { done = true; return markWord(x); } return x; }).join(' ');
  if (de2 && !done) return toast(`Use “${words(w[F.idx])[0]}” or “${phrase.split(' ').pop()}” in the academic sentence, so it can have a gap.`);
  const o = { id: F.id || 'own-' + Date.now().toString(36), phrase, da, en, de: m, de2: m2 };
  const k = st.own.findIndex(x => x.id === o.id);
  if (k >= 0) st.own[k] = o; else st.own.unshift(o);
  D = null; /* the next deck includes it */
  if (save()) toast(k >= 0 ? 'Saved' : 'Added. It comes first in your next new entries.');
  tab = 'words'; openEntry(o.id);
}

/* ---------- settings and backup ---------- */
const RATES = [[0.7, 'Slow'], [0.9, 'Normal'], [1, 'Fast']];
function more() {
  const ago = st.exported ? today() - st.exported : null;
  show(`<h1>Settings</h1>
  <section class="card stack"><h2>German voice</h2>
    <div class="seg">${RATES.map(([r, l]) => `<button data-act="speed" data-r="${r}" aria-pressed="${st.set.rate === r}">${l}</button>`).join('')}</div>
    <div class="row between"><span id="auto-l">Read sentences aloud after each answer</span><div class="seg" role="group" aria-labelledby="auto-l"><button style="min-width:60px" data-act="auto" aria-pressed="${st.set.auto}">${st.set.auto ? 'On' : 'Off'}</button></div></div>
    <button class="btn quiet" data-act="say" data-text="Ich möchte eine Entscheidung treffen.">Test the voice</button>
    <p class="soft small">${canHear() ? 'No sound? Check the volume and the silent switch on the side of the phone.' : 'No German voice on this device, so “Listen and type” is left out.'}</p></section>
  <section class="card stack"><h2>Backup</h2>
    <p class="soft">${ago === null ? 'No backup yet.' : ago === 0 ? 'Last backup: today.' : `Last backup: ${plural(ago, 'day')} ago.`} The file holds your progress, your own words and your sentences.</p>
    <button class="btn" data-act="export">Export a backup</button>
    <button class="btn quiet" data-act="import">Import a backup</button><input type="file" id="file" accept=".json,application/json" hidden></section>
  <section class="card stack"><h2>My sentences</h2>
    ${st.sent.length ? `<button class="btn quiet" data-act="copy">Copy all</button>${st.sent.slice(0, 50).map((s, i) => `<div class="row between"><div><p class="de" lang="de">${esc(s.text)}</p><p class="soft small" lang="de">${esc(s.phrase)}</p></div><button class="link danger" data-act="delsent" data-i="${i}">Delete</button></div>`).join('')}` : '<p class="soft">Sentences you write in “Write your own sentence” are kept here.</p>'}</section>`);
}
async function exportBackup() {
  const name = `wortpaar-backup-${new Date().toISOString().slice(0, 10)}.json`;
  const file = new File([JSON.stringify(Object.assign({}, st, { exported: today() }), null, 1)], name, { type: 'application/json' });
  const done = () => { st.exported = today(); save(); toast('Backup exported'); if (!S) go(tab); };
  if (navigator.maxTouchPoints > 0 && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return done(); } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  done();
}
async function importBackup(file) {
  let data = null;
  try { data = clean(JSON.parse(await file.text())); } catch (e) { /* handled below */ }
  if (!data) return toast('This is not a Wortpaar backup file. Nothing was changed.');
  if (!confirm(`This backup has ${Object.keys(data.prog).length} started entries, ${data.own.length} own words and ${data.sent.length} sentences.\n\nIt replaces everything on this phone now.`)) return;
  const old = st; st = data;
  if (!save()) { st = old; return; }
  go('home'); toast('Backup imported');
}

/* ---------- events ---------- */
const ACT = {
  tab: b => go(b.dataset.tab),
  start: () => startSession(buildQueue(plan())),
  practice: () => startSession(all().filter(e => st.prog[e.id]).sort((a, b) => st.prog[b.id].lapses - st.prog[a.id].lapses || Math.random() - 0.5).slice(0, 10).map(e => ({ kind: 'review', id: e.id })), true),
  quit: () => { if (confirm('End this session? Your answers so far are saved.')) go('home'); },
  cont, check, goon: () => next(), finish,
  say: b => say(b.dataset.text), slow: b => say(b.dataset.text, 0.6),
  pick: b => {
    if (S.res) return;
    const ok = b.dataset.v === S.e.p2;
    document.querySelectorAll('.options button').forEach(x => { x.disabled = true; if (x.dataset.v === S.e.p2) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    const p = document.querySelector('#body .pair'); if (p) p.parentElement.outerHTML = pair(S.e, 'join');
    feedback(ok ? 'right' : 'wrong', '');
  },
  tok: b => { S.line.push(+b.dataset.i); drawOrder(); },
  untok: b => { S.line = S.line.filter(i => i !== +b.dataset.i); drawOrder(); },
  key: b => { const i = $('#in'); if (i.readOnly) return; const a = i.selectionStart == null ? i.value.length : i.selectionStart; i.setRangeText(b.dataset.k, a, i.selectionEnd == null ? a : i.selectionEnd, 'end'); i.focus(); },
  mute: () => { S.mute = true; if (synth) synth.cancel(); next(); },
  skipwrite: () => { S.writes = MAX_WRITE; next(); },
  rate: b => { S.res = b.dataset.r; cont(); },
  accept: () => { S.res = 'right'; cont(); },
  view: b => { view = b.dataset.v; wordsScreen(); }, deck: b => { newDeck(b.dataset.v); wordsScreen(); },
  front: () => { st.set.front = st.set.front === 'verb' ? 'phrase' : 'verb'; save(); wordsScreen(); },
  flip: () => { D.flipped = !D.flipped; D.moved = true; wordsScreen(); if (D.flipped && st.set.auto && canHear()) say(phraseOf(byId(D.q[0]))); },
  knew: () => { D.q.shift(); D.known++; D.flipped = false; wordsScreen(); },
  again: () => { const id = D.q.shift(); D.q.splice(Math.min(5, D.q.length), 0, id); D.flipped = false; wordsScreen(); },
  add: () => form(), edit: b => form(b.dataset.id), open: b => openEntry(b.dataset.id),
  gapword: b => { F.idx = +b.dataset.i; F.touched = true; drawGapWords(); },
  saveown: saveOwn,
  del: b => { if (!confirm('Delete this entry and its progress?')) return; st.own = st.own.filter(o => o.id !== b.dataset.id); delete st.prog[b.dataset.id]; save(); go('words'); },
  speed: b => { st.set.rate = +b.dataset.r; save(); more(); say('Ich möchte eine Entscheidung treffen.'); },
  auto: () => { st.set.auto = !st.set.auto; save(); more(); },
  export: exportBackup, import: () => $('#file').click(),
  copy: async () => { const t = 'Please correct my German sentences and explain the mistakes:\n\n' + st.sent.map(s => `- ${s.text} (${s.phrase})`).join('\n'); try { await navigator.clipboard.writeText(t); toast('Copied'); } catch (e) { toast('Copying was blocked.'); } },
  delsent: b => { if (!confirm('Delete this sentence?')) return; st.sent.splice(+b.dataset.i, 1); save(); more(); }
};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-act]'); if (b && !b.disabled) ACT[b.dataset.act](b); });
/* keep the keyboard open when tapping ä ö ü ß */
document.addEventListener('pointerdown', ev => { if (ev.target.closest('.keys')) ev.preventDefault(); });
document.addEventListener('mousedown', ev => { if (ev.target.closest('.keys')) ev.preventDefault(); });
document.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.id === 'in' && S && S.type !== 'write' && !ev.isComposing) { ev.preventDefault(); check(); } });
document.addEventListener('input', ev => {
  if (ev.target.id === 'q') { query = ev.target.value; drawWords(); }
  if (ev.target.id === 'f-de' || ev.target.id === 'f-phrase') drawGapWords();
});
document.addEventListener('change', ev => { if (ev.target.id === 'file' && ev.target.files[0]) { importBackup(ev.target.files[0]); ev.target.value = ''; } });
let shownDay = today();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (synth) synth.cancel(); return; }
  if (S) S.t0 = Date.now();
  else if (shownDay !== today() && tab === 'home') home();
  shownDay = today();
});

if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
home();
