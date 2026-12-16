import { SECTIONS, LESSONS, ORDER, ITEMS, UPCOMING, UNIT_GRAMMAR } from './data/course.js';
import { GRID_BASIC } from './data/kana.js';
import { N5_KANJI, N5_VOCAB_TARGET, N5_GRAMMAR_TARGET } from './data/kanji.js';
import { state, save, logActivity, today, streak, bestStreak, dueCards, cardIds, itemOfCard, itemLevel, exportJSON, importJSON, resetAll, dayKey } from './store.js';
import { preview, cardFromLesson, cardFromPlacement, fmtInterval, level, LEVELS, DAY, dayStart } from './srs.js';
import { buildLesson, buildTier, retryOf, jp, sentenceHtml, itemReveal, itemAudio, shuffle } from './exercises.js';
import { esc, plain, kana, normalize, hasKanji } from './text.js';
import { toKana, attachKanaInput } from './kana-input.js';
import { speak, ttsAvailable, voiceName } from './tts.js';
import { signHtml, randomLook, variantsHtml, kanaInFont, FANCY } from './signs.js';

const app = document.getElementById('app');
const tabs = document.getElementById('tabs');
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ---------- Icônes ----------
const I = {
  path: '<svg viewBox="0 0 24 24"><path d="M4 19c4 0 4-6 8-6s4-6 8-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4" cy="19" r="2" fill="currentColor"/><circle cx="20" cy="7" r="2" fill="currentColor"/></svg>',
  cards: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z M4 21V5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  speaker: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const sayBtn = (text, cls = '') => (text && ttsAvailable() ? `<button class="say ${cls}" data-say="${esc(text)}" aria-label="Écouter">${I.speaker}</button>` : '');

// ---------- Navigation ----------
document.addEventListener('click', (e) => {
  const s = e.target.closest('[data-say]');
  if (s) { e.preventDefault(); speak(s.dataset.say); return; }
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); location.hash = g.dataset.go; }
  const it = e.target.closest('[data-item]');
  if (it) { e.preventDefault(); openItem(it.dataset.item); }
});

let leaveGuard = null; // empêche de quitter une leçon par erreur
window.addEventListener('hashchange', () => {
  if (leaveGuard && !leaveGuard()) return;
  leaveGuard = null;
  route();
});

function route() {
  const [, name = '', arg] = location.hash.split('/');
  closeSheet();
  window.scrollTo(0, 0);
  const full = name === 'lecon' || name === 'revision' || name === 'niveau';
  document.body.classList.toggle('fullscreen', full);
  renderTabs(name || 'parcours');
  if (name === 'niveau') return runPlacement(arg);
  if (name === 'lecon' && LESSONS[decodeURIComponent(arg)]) return runLesson(decodeURIComponent(arg));
  if (name === 'revision') return runReview();
  if (name === 'lexique') return viewLexicon(arg || 'kana');
  if (name === 'progres') return viewProgress();
  if (name === 'reglages') return viewSettings();
  return viewHome();
}

function renderTabs(active) {
  const due = dueCards().length;
  const t = (id, icon, label, badge = '') =>
    `<a href="#/${id === 'parcours' ? '' : id}" class="tab ${active === id || (id === 'progres' && active === 'reglages') ? 'on' : ''}">${icon}<span>${label}</span>${badge}</a>`;
  tabs.innerHTML = t('parcours', I.path, 'Parcours') +
    t('revision', I.cards, 'Réviser', due ? `<b class="badge">${due > 99 ? '99+' : due}</b>` : '') +
    t('lexique', I.book, 'Lexique') + t('progres', I.chart, 'Progrès');
}

// ---------- Accueil / parcours ----------
const KIND = { kana: 'Kana', vocab: 'Vocabulaire', kanji: 'Kanji', review: 'Révision', test: 'Test', numbers: 'Nombres' };
const nextLesson = () => ORDER.find((id) => !state.lessons[id]?.done);

function lessonMeta(l) {
  const parts = [KIND[l.kind]];
  if (l.kind === 'vocab' && l.grammar.length) parts.push('Grammaire');
  const rec = state.lessons[l.id];
  if (rec?.best != null && l.kind === 'test') parts.push(`meilleur score ${rec.best} %`);
  return parts.join(' · ');
}

function viewHome() {
  const due = dueCards().length;
  const next = nextLesson();
  const t = today();
  const goal = state.settings.goal;
  const pct = Math.min(100, Math.round((t.xp / goal) * 100));
  let html = `
  <header class="top">
    <div class="brand"><span class="jp">日本語</span> <span>N5</span></div>
    <div class="chips"><span class="chip" title="Série de jours">🔥 ${streak()}</span><span class="chip" title="XP total">⭐ ${state.xp}</span></div>
  </header>
  <section class="card goal">
    <div class="row between"><b>Objectif du jour</b><span class="muted">${t.xp} / ${goal} XP</span></div>
    <div class="bar"><i style="width:${pct}%"></i></div>
    ${pct >= 100 ? '<p class="small good">Objectif atteint 🎉</p>' : ''}
  </section>
  <div class="cta">
    <a class="btn ${due ? 'primary' : 'ghost'}" href="#/revision">Réviser <span class="pill">${due}</span></a>
    ${next ? `<a class="btn ${due ? 'ghost' : 'primary'}" href="#/lecon/${next}">Leçon suivante<small>${esc(LESSONS[next].title)}</small></a>` : ''}
  </div>
  ${!Object.keys(state.lessons).length ? `<a class="card placement" href="#/niveau"><b>🎯 Tu as déjà des bases ?</b><span class="small muted">Fais le test de niveau (5 à 10 min) pour commencer au bon endroit.</span></a>` : ''}
  ${due >= 50 ? '<p class="hint">💡 Beaucoup de révisions en attente : fais-les avant d’apprendre de nouvelles choses, sinon elles vont s’accumuler.</p>' : ''}`;
  for (const s of SECTIONS) {
    const n = s.lessons.filter((l) => state.lessons[l.id]?.done).length;
    const complete = n === s.lessons.length;
    const hasNext = s.lessons.some((l) => l.id === next);
    html += `<details class="section" ${complete && !hasNext ? '' : 'open'}>
      <summary><div><b>${esc(s.title)}</b><small>${esc(s.sub)}</small></div><span class="count ${complete ? 'good' : ''}">${n}/${s.lessons.length}</span></summary>
      <div class="lessons">${!complete && TIERS.includes(s.id) ? `<a class="lesson skip" href="#/niveau/${s.id}"><span class="dot">⏩</span><span class="lt"><span>Tester mes acquis</span><small>Valide toute la section si tu la connais déjà</small></span></a>` : ''}${s.lessons.map((l, i) => {
        const done = state.lessons[l.id]?.done;
        return `<a class="lesson ${done ? 'done' : ''} ${l.id === next ? 'current' : ''}" href="#/lecon/${l.id}">
          <span class="dot">${done ? '✓' : i + 1}</span>
          <span class="lt"><span>${esc(l.title)}</span><small>${lessonMeta(l)}</small></span>
          ${l.id === next ? '<span class="go">Commencer</span>' : ''}</a>`;
      }).join('')}</div></details>`;
  }
  html += `<section class="card upcoming"><b>Bientôt</b><ul>${UPCOMING.map((u) => `<li>${esc(u)}</li>`).join('')}</ul></section>`;
  app.innerHTML = html;
  if (!state.onboarded) showOnboarding();
}

// ---------- Lecteur de leçon ----------
const isEx = (s) => ['mcq', 'type', 'match', 'order'].includes(s.t);
const PRAISE = ['Excellent !', 'Bravo !', 'Parfait !', 'Bien joué !', 'Super !', 'Exact !'];

function runLesson(id) {
  const built = buildLesson(id);
  const L = built.lesson;
  const queue = [...built.steps];
  let doneCount = 0, firstTry = 0, answered = 0;
  const wrongItems = new Set();
  const mistakes = [];
  const start = Date.now();
  let finished = false;
  leaveGuard = () => true;

  app.innerHTML = `
  <div class="player">
    <div class="ptop"><button class="icon" id="quit" aria-label="Quitter">${I.close}</button><div class="bar big"><i id="prog"></i></div></div>
    <div class="pbody" id="pbody"></div>
    <div class="pfoot" id="pfoot"><div class="fb" id="fb"></div><button class="btn primary wide" id="main">Continuer</button></div>
  </div>`;
  const body = $('#pbody'), foot = $('#pfoot'), fb = $('#fb'), main = $('#main');
  $('#quit').onclick = () => { location.hash = '#/'; };

  let onMain = null;
  const setMain = (label, enabled, fn) => { main.textContent = label; main.disabled = !enabled; onMain = fn; };
  main.onclick = () => onMain && onMain();
  const defaultKeys = (e) => {
    if (e.key === 'Enter' && !main.disabled && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); main.click(); }
  };

  function progress() {
    const total = doneCount + queue.length;
    $('#prog').style.width = `${total ? (doneCount / total) * 100 : 100}%`;
  }

  function next() {
    foot.className = 'pfoot';
    fb.innerHTML = '';
    progress();
    if (!queue.length) return finish();
    const step = queue[0];
    document.onkeydown = defaultKeys;
    body.innerHTML = '';
    body.scrollTop = 0;
    (RENDER[step.t] || RENDER.intro)(step);
  }

  function advance(ok) {
    const step = queue.shift();
    if (isEx(step)) {
      if (!step.retry) { answered++; if (ok) firstTry++; }
      if (!ok) {
        (step.items || []).forEach((i) => wrongItems.add(i));
        if (!step.retry) mistakes.push(step);
        if (!built.isTest && (step.retries || 0) < 2) queue.push({ ...retryOf(step), retries: (step.retries || 0) + 1 });
      }
    }
    doneCount++;
    next();
  }

  function feedback(ok, step, extra = '') {
    foot.className = 'pfoot ' + (ok ? 'ok' : 'ko');
    fb.innerHTML = ok
      ? `<b>${PRAISE[Math.floor(Math.random() * PRAISE.length)]}</b>${step.retry || extra ? `<div class="rev">${extra || step.reveal || ''}</div>` : ''}`
      : `<b>Bonne réponse :</b><div class="rev">${step.reveal || ''}</div>`;
    if (step.revealAudio && ttsAvailable()) fb.insertAdjacentHTML('beforeend', sayBtn(step.revealAudio, 'fbsay'));
    if (state.settings.autoplay && step.revealAudio && (!ok || step.t === 'order')) speak(step.revealAudio);
    setMain('Continuer', true, () => advance(ok));
    main.focus();
  }

  const RENDER = {
    intro(step) {
      const it = step.item;
      let h = `<div class="intro"><p class="kicker">Nouveau ${it.kind === 'kana' ? 'kana' : it.kind === 'kanji' ? 'kanji' : 'mot'}</p>`;
      if (it.kind === 'kana') {
        h += `<div class="jp giant">${esc(it.char)}</div><div class="romaji big">${esc(it.romaji)}</div>
          ${frPron(it.romaji) ? `<p class="muted">se prononce « ${esc(frPron(it.romaji))} »</p>` : ''}
          ${it.mn ? `<p class="mn">💡 ${esc(it.mn)}</p>` : ''}`;
      } else if (it.kind === 'kanji') {
        h += kanjiCard(it);
      } else if (L.kind === 'signs' && it.sign) {
        const look = randomLook(it);
        h += `<div class="signbox">${signHtml(it, look, 'l')}</div>
          <div class="jp muted">${hasKanji(it.jp) ? jp(it.jp, 'always') + ' · ' + esc(it.kana) : esc(it.kana)}</div>
          <div class="fr big">${esc(it.fr)}</div>
          <p class="small muted">Le même mot dans d’autres styles :</p><div class="variants">${variantsHtml(it, look.font)}</div>
          ${it.note ? `<p class="mn">💡 ${esc(it.note)}</p>` : ''}`;
      } else {
        h += `<div class="jp word">${jp(it.jp, 'always')}</div>
          ${hasKanji(it.jp) ? `<div class="jp muted">${esc(it.kana)}</div>` : ''}
          <div class="fr big">${esc(it.fr)}</div>${it.note ? `<p class="mn">💡 ${esc(it.note)}</p>` : ''}`;
      }
      h += `<div class="center">${sayBtn(itemAudio(it), 'big')}</div></div>`;
      body.innerHTML = h;
      if (state.settings.autoplay && itemAudio(it)) setTimeout(() => speak(itemAudio(it)), 250);
      setMain('Continuer', true, () => advance(true));
    },
    grammar(step) {
      const g = step.g;
      body.innerHTML = `<div class="grammar"><p class="kicker">Grammaire</p><h2>${esc(g.title)}</h2>${g.html}
        ${g.ex ? `<div class="examples">${g.ex.map(([j, f]) => `<div class="ex"><div><div class="jp">${sentenceHtml(j, 'always')}</div><div class="muted">${esc(f)}</div></div>${sayBtn(plain(j))}</div>`).join('')}</div>` : ''}</div>`;
      setMain('J’ai compris', true, () => advance(true));
    },
    fonttable(step) {
      const fonts = ['sys', ...FANCY.slice(0, 5)];
      body.innerHTML = `<div class="intro"><p class="kicker">Observe</p><p class="muted">Chaque ligne montre le même caractère dans six polices différentes.</p>
        ${step.items.map((it) => `<div class="small muted">${esc(it.char)} · ${esc(it.romaji)}</div><div class="fontrow">${fonts.map((f) => kanaInFont(it.char, f, '')).join('')}</div>`).join('')}</div>`;
      setMain('Continuer', true, () => advance(true));
    },
    table(step) {
      body.innerHTML = `<div class="intro"><p class="kicker">Nouveaux kana</p><p class="muted">Touche un signe pour l’écouter.</p>
        <div class="ktable">${step.items.map((it) => `<button class="kcell" data-say="${esc(it.char)}"><span class="jp">${esc(it.char)}</span><small>${esc(it.romaji)}</small></button>`).join('')}</div></div>`;
      setMain('Continuer', true, () => advance(true));
    },
    mcq(step) {
      body.innerHTML = `<p class="q">${esc(step.q)}</p>
        <div class="prompt">${step.prompt || ''}${step.audio ? sayBtn(step.audio, step.prompt ? '' : 'huge-say') : ''}</div>
        <div class="options ${step.big ? 'big' : ''} ${step.optsCls || ''}">${step.options.map((o, i) => `<button class="opt" data-k="${esc(o.key)}"><span class="n">${i + 1}</span>${o.html}</button>`).join('')}</div>`;
      if (step.autoplay && step.audio) setTimeout(() => speak(step.audio), 200);
      let sel = null;
      const opts = $$('.opt', body);
      const choose = (b) => { opts.forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); sel = b.dataset.k; setMain('Vérifier', true, check); };
      opts.forEach((b) => (b.onclick = () => !b.disabled && choose(b)));
      document.onkeydown = (e) => {
        const n = Number(e.key);
        if (n >= 1 && n <= opts.length && !opts[0].disabled) choose(opts[n - 1]);
        else if (e.key === 'Enter' && !main.disabled) { e.preventDefault(); main.click(); }
      };
      const check = () => {
        const ok = sel === step.answer;
        opts.forEach((b) => { b.disabled = true; if (b.dataset.k === step.answer) b.classList.add('right'); else if (b.dataset.k === sel) b.classList.add('wrong'); });
        feedback(ok, step);
      };
      setMain('Vérifier', false, check);
    },
    type(step) {
      body.innerHTML = `<p class="q">${esc(step.q)}</p><div class="prompt">${step.prompt || ''}${step.audio ? sayBtn(step.audio) : ''}</div>
        <input class="answer jp" id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${esc(step.placeholder || '')}">
        ${step.romajiMode ? '' : '<p class="small muted">Tu peux aussi utiliser un clavier japonais.</p>'}`;
      const inp = $('#ans');
      if (!step.romajiMode) attachKanaInput(inp);
      inp.addEventListener('input', () => setMain('Vérifier', inp.value.trim().length > 0, check));
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && inp.value.trim()) { e.preventDefault(); if (!inp.disabled) check(); else main.click(); } });
      setTimeout(() => inp.focus(), 50);
      const check = () => {
        const v = inp.value.trim();
        const k = normalize(toKana(v, true));
        const ok = step.answers.includes(k) || (step.romaji || []).includes(v.toLowerCase());
        inp.disabled = true;
        inp.classList.add(ok ? 'right' : 'wrong');
        if (!step.romajiMode) inp.value = toKana(v, true);
        feedback(ok, step);
      };
      setMain('Vérifier', false, check);
    },
    order(step) {
      body.innerHTML = `<p class="q">${esc(step.q)}</p><div class="prompt"><div class="fr-prompt">« ${esc(step.fr)} »</div></div>
        <div class="line" id="line"></div><div class="bank" id="bank">${step.tiles.map((t) => `<button class="tile jp" data-id="${t.id}">${jp(t.jp)}</button>`).join('')}</div>`;
      const line = $('#line'), bank = $('#bank');
      const picked = [];
      const update = () => setMain('Vérifier', picked.length > 0, check);
      $$('.tile', bank).forEach((b) => (b.onclick = () => {
        if (b.disabled || b.classList.contains('used')) return;
        b.classList.add('used');
        const c = b.cloneNode(true);
        c.classList.remove('used');
        c.onclick = () => { if (c.disabled) return; c.remove(); b.classList.remove('used'); picked.splice(picked.indexOf(b.dataset.id), 1); update(); };
        line.appendChild(c);
        picked.push(b.dataset.id);
        update();
      }));
      const check = () => {
        const got = $$('.tile', line).map((t) => plain(step.tiles[t.dataset.id].jp)).join('');
        const ok = got === step.answer;
        $$('.tile', body).forEach((t) => (t.disabled = true));
        line.classList.add(ok ? 'right' : 'wrong');
        feedback(ok, step);
      };
      setMain('Vérifier', false, check);
    },
    match(step) {
      const left = shuffle(step.pairs), right = shuffle(step.pairs);
      body.innerHTML = `<p class="q">${esc(step.q)}</p><div class="match">
        <div class="col">${left.map((p) => `<button class="mt" data-side="l" data-k="${esc(p.key)}">${p.l}</button>`).join('')}</div>
        <div class="col">${right.map((p) => `<button class="mt" data-side="r" data-k="${esc(p.key)}">${p.r}</button>`).join('')}</div></div>`;
      let selL = null, selR = null, matched = 0;
      const bad = new Set();
      const tryPair = () => {
        if (!selL || !selR) return;
        const a = selL, b = selR;
        selL = selR = null;
        if (a.dataset.k === b.dataset.k) {
          a.className = b.className = 'mt matched';
          a.disabled = b.disabled = true;
          if (++matched === step.pairs.length) {
            (bad.size ? [...bad] : []).forEach((k) => wrongItems.add(k));
            foot.className = 'pfoot ok';
            fb.innerHTML = `<b>${bad.size ? 'Toutes les paires sont trouvées.' : PRAISE[Math.floor(Math.random() * PRAISE.length)]}</b>`;
            setMain('Continuer', true, () => { answered++; if (!bad.size) firstTry++; queue.shift(); doneCount++; next(); });
          }
        } else {
          bad.add(a.dataset.k); bad.add(b.dataset.k);
          a.classList.add('wrong'); b.classList.add('wrong');
          setTimeout(() => { a.classList.remove('wrong', 'sel'); b.classList.remove('wrong', 'sel'); }, 500);
        }
      };
      $$('.mt', body).forEach((b) => (b.onclick = () => {
        if (b.disabled) return;
        const side = b.dataset.side;
        $$(`.mt[data-side="${side}"]`, body).forEach((x) => x.classList.remove('sel'));
        b.classList.add('sel');
        if (side === 'l') { selL = b; const p = step.pairs.find((x) => x.key === b.dataset.k); if (p.audio) speak(p.audio); } else selR = b;
        tryPair();
      }));
      setMain('Continuer', false, null);
    },
  };

  function finish() {
    finished = true;
    leaveGuard = null;
    document.onkeydown = null;
    const score = answered ? Math.round((firstTry / answered) * 100) : 100;
    const now = Date.now();
    let added = 0;
    for (const id of built.isTest ? [] : L.items) {
      const it = ITEMS[id];
      for (const cid of cardIds(it)) {
        if (state.cards[cid]) continue;
        state.cards[cid] = cardFromLesson(wrongItems.has(id), now);
        if (cid.endsWith('#p')) state.cards[cid].due += DAY; // production : un jour après la reconnaissance
        added++;
      }
    }
    const rec = (state.lessons[L.id] ||= { count: 0 });
    const firstTime = !rec.done;
    rec.done = rec.done || !built.isTest || score >= 60;
    rec.count++;
    rec.last = now;
    rec.best = Math.max(rec.best ?? 0, score);
    const xp = built.isTest ? Math.round(score / 4) : 10 + Math.min(10, firstTry) + (score === 100 ? 5 : 0);
    logActivity({ xp, lessons: 1 });
    const mins = Math.max(1, Math.round((now - start) / 60000));
    const nx = nextLesson();
    const passed = built.isTest ? (score >= 80 ? '✅ Bloc validé : tu peux passer à la suite.' : score >= 60 ? '👍 Pas mal ! Revois tes erreurs, puis refais le test pour viser 80 %.' : '🔁 Refais les révisions des unités, puis retente le test.') : '';
    app.innerHTML = `<div class="done-screen">
      <div class="trophy">${built.isTest ? '📝' : score === 100 ? '🏆' : '🎉'}</div>
      <h1>${built.isTest ? 'Test terminé' : 'Leçon terminée !'}</h1>
      <p class="muted">${esc(L.title)}</p>
      <div class="stats3"><div><b>+${xp}</b><span>XP</span></div><div><b>${score} %</b><span>${built.isTest ? 'score' : 'précision'}</span></div><div><b>${mins} min</b><span>durée</span></div></div>
      ${passed ? `<p class="card">${passed}</p>` : ''}
      ${added ? `<p class="card small">📥 <b>${added}</b> carte${added > 1 ? 's' : ''} ajoutée${added > 1 ? 's' : ''} à tes révisions. Première révision : demain.</p>` : ''}
      ${mistakes.length ? `<div class="card"><b>À retravailler</b><ul class="mistakes">${mistakes.map((m) => `<li>${m.reveal || ''}</li>`).join('')}</ul></div>` : ''}
      <div class="col-btns">
        ${nx && nx !== L.id ? `<a class="btn primary wide" href="#/lecon/${nx}">Leçon suivante<small>${esc(LESSONS[nx].title)}</small></a>` : ''}
        <a class="btn ghost wide" href="#/">Retour au parcours</a>
      </div></div>`;
    if (firstTime && score >= 80) confetti();
  }

  next();
}

function frPron(r) {
  if (r === 'wo') return 'o';
  let p = r.replace(/^ch/, 'tch').replace(/^sh/, 'ch').replace(/^j/, 'dj').replace(/u/g, 'ou').replace(/e/g, 'é').replace(/^gi/, 'gui').replace(/^gé/, 'gué');
  if (r.startsWith('r')) p += ' (r léger, presque l)';
  if (r === 'fu') p = 'fou (soufflé)';
  return p === r ? '' : p;
}

function kanjiCard(it) {
  return `<div class="jp giant">${esc(it.char)}</div><div class="fr big">${esc(it.fr)}</div>
    <div class="readings"><div><small>on</small><span class="jp">${esc(it.on)}</span></div><div><small>kun</small><span class="jp">${esc(it.kun)}</span></div></div>
    <p class="mn">💡 ${esc(it.mn)}</p>
    <div class="examples">${it.ex.map(([j, f]) => `<div class="ex"><div><span class="jp">${jp(j, 'always')}</span> <span class="muted">${esc(f)}</span></div>${sayBtn(kana(j))}</div>`).join('')}</div>`;
}

// ---------- Révisions (type Anki) ----------
function runReview() {
  const now = Date.now();
  const due = dueCards(now).sort((a, b) => (state.cards[a].state === 'learning' ? 0 : 1) - (state.cards[b].state === 'learning' ? 0 : 1) || state.cards[a].due - state.cards[b].due);
  if (!due.length) return viewNoReview();
  const queue = shuffleWithinDays(due).slice(0, 200);
  const total = queue.length;
  let done = 0, good = 0, count = 0;
  const startT = Date.now();
  leaveGuard = () => true;

  app.innerHTML = `<div class="player review">
    <div class="ptop"><button class="icon" id="quit" aria-label="Quitter">${I.close}</button><div class="bar big"><i id="prog"></i></div><span class="muted small" id="left"></span></div>
    <div class="pbody" id="pbody"></div><div class="pfoot" id="pfoot"></div></div>`;
  $('#quit').onclick = () => { location.hash = '#/'; };
  const body = $('#pbody'), foot = $('#pfoot');

  function show() {
    $('#prog').style.width = `${(done / Math.max(total, done + queue.length)) * 100}%`;
    $('#left').textContent = queue.length;
    if (!queue.length) return end();
    const cid = queue[0];
    const it = itemOfCard(cid);
    const f = faces(cid, it);
    body.innerHTML = `<div class="flash"><p class="kicker">${f.ask}</p><div class="front">${f.front}</div><div class="back" hidden>${f.back}</div></div>`;
    foot.innerHTML = '<button class="btn primary wide" id="reveal">Afficher la réponse</button>';
    const reveal = () => {
      $('.back', body).hidden = false;
      if (state.settings.autoplay && f.audio) speak(f.audio);
      const p = preview(state.cards[cid]);
      const lbl = ['', 'À revoir', 'Difficile', 'Bien', 'Facile'];
      foot.innerHTML = `<div class="grades">${[1, 2, 3, 4].map((g) => `<button class="grade g${g}" data-g="${g}"><small>${fmtInterval(p[g].due)}</small>${lbl[g]}</button>`).join('')}</div>`;
      $$('.grade', foot).forEach((b) => (b.onclick = () => grade(cid, Number(b.dataset.g), p)));
      document.onkeydown = (e) => { const g = Number(e.key); if (g >= 1 && g <= 4) grade(cid, g, p); };
    };
    $('#reveal').onclick = reveal;
    document.onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); reveal(); } };
  }

  function grade(cid, g, p) {
    document.onkeydown = null;
    const c = p[g];
    state.cards[cid] = c;
    queue.shift();
    count++;
    if (g > 1) good++;
    if (c.due - Date.now() < 30 * 60e3) queue.splice(Math.min(queue.length, 3 + Math.floor(Math.random() * 3)), 0, cid);
    else done++;
    logActivity({ reviews: 1, correct: g > 1 ? 1 : 0, xp: 1 });
    show();
  }

  function end() {
    leaveGuard = null;
    document.onkeydown = null;
    const mins = Math.max(1, Math.round((Date.now() - startT) / 60000));
    app.innerHTML = `<div class="done-screen"><div class="trophy">✅</div><h1>Révisions terminées</h1>
      <div class="stats3"><div><b>${count}</b><span>réponses</span></div><div><b>${count ? Math.round((good / count) * 100) : 0} %</b><span>retenues</span></div><div><b>${mins} min</b><span>durée</span></div></div>
      <p class="muted small">Prochaines révisions : ${nextDueText()}</p>
      <div class="col-btns">${nextLesson() ? `<a class="btn primary wide" href="#/lecon/${nextLesson()}">Leçon suivante<small>${esc(LESSONS[nextLesson()].title)}</small></a>` : ''}<a class="btn ghost wide" href="#/">Retour au parcours</a></div></div>`;
  }
  show();
}

// Mélange les cartes d'un même jour pour éviter que les deux sens d'un mot se suivent
function shuffleWithinDays(ids) {
  const groups = {};
  for (const id of ids) (groups[dayKey(state.cards[id].due)] ||= []).push(id);
  const out = Object.keys(groups).sort().flatMap((k) => shuffle(groups[k]));
  for (let i = 1; i < out.length; i++) {
    if (out[i].replace(/#.$/, '') === out[i - 1].replace(/#.$/, '') && i + 1 < out.length) [out[i], out[i + 1]] = [out[i + 1], out[i]];
  }
  return out;
}

function faces(cid, it) {
  if (it.kind === 'kana') return {
    ask: 'Comment se lit ce kana ?', front: `<div class="jp giant">${esc(it.char)}</div>`, audio: it.char,
    back: `<div class="romaji big">${esc(it.romaji)}</div>${it.mn ? `<p class="mn">💡 ${esc(it.mn)}</p>` : ''}${sayBtn(it.char, 'big')}`,
  };
  if (it.kind === 'kanji') return {
    ask: 'Que signifie ce kanji ? Comment se lit-il ?', front: `<div class="jp giant">${esc(it.char)}</div>`, audio: null,
    back: kanjiCard(it).replace(/^<div class="jp giant">.*?<\/div>/, ''),
  };
  if (it.sign && it.signLesson && cid.endsWith('#r')) return {
    ask: it.brand ? 'Que lis-tu sur cette affiche ?' : 'Que signifie cette enseigne ?', front: `<div class="signbox">${signHtml(it)}</div>`, audio: it.kana,
    back: `<div class="jp muted">${hasKanji(it.jp) ? jp(it.jp, 'always') + ' · ' + esc(it.kana) : esc(it.kana)}</div><div class="fr big">${esc(it.fr)}</div>${it.note ? `<p class="mn">💡 ${esc(it.note)}</p>` : ''}${sayBtn(it.kana, 'big')}`,
  };
  const bothBack = `<div class="jp word">${jp(it.jp, 'always')}</div>${hasKanji(it.jp) ? `<div class="jp muted">${esc(it.kana)}</div>` : ''}
    <div class="fr big">${esc(it.fr)}</div>${it.note ? `<p class="mn">💡 ${esc(it.note)}</p>` : ''}${sayBtn(it.kana, 'big')}`;
  if (cid.endsWith('#p')) return {
    ask: 'Comment dit-on en japonais ?', front: `<div class="fr-prompt big">« ${esc(it.fr)} »</div><p class="small muted">Dis-le à voix haute, puis vérifie.</p>`, audio: it.kana,
    back: bothBack.replace(/<div class="fr big">.*?<\/div>/, ''),
  };
  return {
    ask: 'Que signifie ce mot ?', front: `<div class="jp word">${jp(it.jp)}</div>`, audio: it.kana,
    back: `${hasKanji(it.jp) ? `<div class="jp muted">${esc(it.kana)}</div>` : ''}<div class="fr big">${esc(it.fr)}</div>${it.note ? `<p class="mn">💡 ${esc(it.note)}</p>` : ''}${sayBtn(it.kana, 'big')}`,
  };
}

function nextDueText() {
  const future = Object.values(state.cards).map((c) => c.due).filter((d) => d > Date.now()).sort((a, b) => a - b);
  if (!future.length) return 'aucune pour l’instant';
  const d = future[0];
  const days = Math.round((dayStart(d) - dayStart()) / DAY);
  return days <= 0 ? `dans ${fmtInterval(d)}` : days === 1 ? 'demain' : `dans ${days} jours`;
}

function viewNoReview() {
  const n = Object.keys(state.cards).length;
  const next = nextLesson();
  app.innerHTML = `<header class="top"><h1>Révisions</h1></header>
    <div class="empty"><div class="trophy">🌸</div>
    <h2>${n ? 'Tout est à jour !' : 'Pas encore de cartes'}</h2>
    <p class="muted">${n ? `Prochaines révisions : ${nextDueText()}.` : 'Termine une leçon : ses mots et ses signes arriveront ici, et l’app te les fera revoir au bon moment.'}</p>
    ${next ? `<a class="btn primary" href="#/lecon/${next}">Leçon suivante<small>${esc(LESSONS[next].title)}</small></a>` : ''}</div>
    ${n ? forecastHtml() : ''}`;
}

// ---------- Test de niveau ----------
const TIERS = ['hira', 'kata', 'u1', 'u2', 'u3'];
const TIER_NAMES = { hira: 'Hiragana', kata: 'Katakana', u1: 'Unité 1 · Se présenter', u2: 'Unité 2 · Ceci, cela', u3: 'Unité 3 · Nombres, heure, prix' };
const PASS = 0.75;

function runPlacement(only) {
  const single = TIERS.includes(only);
  const tiers = single ? [only] : TIERS;
  const results = []; // { id, score, total, wrong:Set }
  let ti = 0, qs = [], qi = 0, correct = 0, wrong = new Set();
  leaveGuard = () => true;

  function startTier() {
    qs = buildTier(tiers[ti], single ? 12 : 10);
    qi = 0; correct = 0; wrong = new Set();
    show();
  }

  function frame(inner, foot) {
    app.innerHTML = `<div class="player">
      <div class="ptop"><button class="icon" id="quit" aria-label="Quitter">${I.close}</button><div class="bar big"><i style="width:${(qi / qs.length) * 100}%"></i></div></div>
      <div class="pbody"><p class="kicker">${single ? 'Tester mes acquis' : `Test de niveau · palier ${ti + 1}/${tiers.length}`} · ${esc(TIER_NAMES[tiers[ti]])}</p>${inner}</div>
      <div class="pfoot">${foot}</div></div>`;
    $('#quit').onclick = async () => { if (await ask('Arrêter le test ?', 'Les paliers déjà réussis seront quand même validés.', 'Arrêter')) finish(true); };
  }

  function show() {
    if (qi >= qs.length) return endTier();
    const q = qs[qi];
    const btns = `<div class="row gap"><button class="btn ghost" id="idk" style="flex:1">Je ne sais pas</button><button class="btn primary" id="ok" style="flex:1.4" disabled>Valider</button></div>`;
    if (q.t === 'mcq') {
      frame(`<p class="q">${esc(q.q)}</p><div class="prompt">${q.prompt || ''}${q.audio ? sayBtn(q.audio) : ''}</div>
        <div class="options ${q.big ? 'big' : ''} ${q.optsCls || ''}">${q.options.map((o) => `<button class="opt" data-k="${esc(o.key)}">${o.html}</button>`).join('')}</div>`, btns);
      let sel = null;
      $$('.opt').forEach((b) => (b.onclick = () => { $$('.opt').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); sel = b.dataset.k; $('#ok').disabled = false; }));
      $('#ok').onclick = () => answer(sel === q.answer);
    } else {
      frame(`<p class="q">${esc(q.q)}</p><div class="prompt">${q.prompt || ''}</div>
        <input class="answer jp" id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(q.placeholder || '')}">`, btns);
      const inp = $('#ans');
      if (!q.romajiMode) attachKanaInput(inp);
      inp.addEventListener('input', () => ($('#ok').disabled = !inp.value.trim()));
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && inp.value.trim()) $('#ok').click(); });
      $('#ok').onclick = () => {
        const v = inp.value.trim();
        answer(q.answers.includes(normalize(toKana(v, true))) || (q.romaji || []).includes(v.toLowerCase()));
      };
    }
    $('#idk').onclick = () => answer(false);
  }

  function answer(ok) {
    const q = qs[qi];
    if (ok) correct++; else (q.items || []).forEach((i) => wrong.add(i));
    qi++;
    show();
  }

  function endTier() {
    const r = { id: tiers[ti], score: correct, total: qs.length, wrong };
    results.push(r);
    const passed = correct / qs.length >= PASS;
    if (passed && ti + 1 < tiers.length) {
      app.innerHTML = `<div class="done-screen"><div class="trophy">✅</div><h1>Palier réussi</h1>
        <p class="muted">${esc(TIER_NAMES[r.id])} : ${r.score}/${r.total}</p>
        <p>Prochain palier : <b>${esc(TIER_NAMES[tiers[ti + 1]])}</b></p>
        <div class="col-btns"><button class="btn primary wide" id="nexttier">Continuer</button><button class="btn ghost wide" id="stop">M’arrêter là</button></div></div>`;
      $('#nexttier').onclick = () => { ti++; startTier(); };
      $('#stop').onclick = () => finish(false);
    } else finish(false);
  }

  function finish(aborted) {
    if (aborted && qi < qs.length) { /* palier en cours non compté */ }
    const passed = results.filter((r) => r.score / r.total >= (single ? 0.8 : PASS));
    const now = Date.now();
    let total = 0;
    const toAdd = new Map(); // carte -> erreur pendant le test
    for (const r of passed) {
      const S = SECTIONS.find((x) => x.id === r.id);
      for (const l of S.lessons) {
        if (l.kind === 'test') continue;
        const rec = (state.lessons[l.id] ||= { count: 0 });
        if (!rec.done) Object.assign(rec, { done: true, placed: true, last: now });
        for (const id of l.items) for (const cid of cardIds(ITEMS[id])) if (!state.cards[cid]) toAdd.set(cid, r.wrong.has(id));
      }
    }
    const spread = Math.min(21, Math.max(3, Math.ceil(toAdd.size / 25)));
    for (const [cid, err] of toAdd) { state.cards[cid] = err ? cardFromLesson(true, now) : cardFromPlacement(spread, now); total++; }
    if (results.length) logActivity({ xp: 10 });
    else save();
    leaveGuard = null;
    const nx = nextLesson();
    app.innerHTML = `<div class="done-screen"><div class="trophy">🎯</div><h1>${single ? (passed.length ? 'Section validée' : 'Pas encore validée') : 'Résultat du test'}</h1>
      <div class="card"><ul class="tiers">${results.map((r) => `<li><span>${esc(TIER_NAMES[r.id])}</span><b class="${r.score / r.total >= (single ? 0.8 : PASS) ? 'good' : 'muted'}">${r.score}/${r.total} ${r.score / r.total >= (single ? 0.8 : PASS) ? '✓' : ''}</b></li>`).join('') || '<li>Aucun palier terminé.</li>'}</ul></div>
      ${passed.length ? `<p class="card small">✅ ${passed.length > 1 ? 'Ces sections sont validées' : 'Cette section est validée'}. <b>${total}</b> carte${total > 1 ? 's' : ''} entre${total > 1 ? 'nt' : ''} dans tes révisions, étalée${total > 1 ? 's' : ''} sur ${spread} jours : si tu les connais vraiment, ils s’espaceront vite ; sinon, les révisions repéreront les trous.</p>` : `<p class="card small">${single ? 'Il faut 80 % de bonnes réponses pour valider la section. Pas de souci : les leçons sont faites pour ça !' : 'Pas de souci : on commence au début, à ton rythme.'}</p>`}
      ${nx ? `<p>Ton point de départ : <b>${esc(LESSONS[nx].title)}</b></p>` : ''}
      <div class="col-btns">${nx ? `<a class="btn primary wide" href="#/lecon/${nx}">Commencer<small>${esc(LESSONS[nx].title)}</small></a>` : ''}<a class="btn ghost wide" href="#/">Voir le parcours</a></div></div>`;
  }

  startTier();
}

// ---------- Lexique ----------
const LV_CLS = ['l0', 'l1', 'l2', 'l3'];

function viewLexicon(tab) {
  const seg = (id, label) => `<a class="seg ${tab === id ? 'on' : ''}" href="#/lexique/${id}">${label}</a>`;
  let html = `<header class="top"><h1>Lexique</h1></header><div class="segs">${seg('kana', 'Kana')}${seg('kanji', 'Kanji')}${seg('mots', 'Mots')}</div>
    <div class="legend">${LEVELS.map((l, i) => `<span><i class="${LV_CLS[i]}"></i>${l}</span>`).join('')}</div>`;
  if (tab === 'kana') {
    for (const [script, title] of [['hira', 'Hiragana'], ['kata', 'Katakana']]) {
      html += `<h3>${title}</h3><div class="kgrid">${GRID_BASIC.flat().map((r) => {
        const x = r && Object.values(ITEMS).find((y) => y.kind === 'kana' && y.script === script && y.romaji === r && isBasic(y.char));
        return x ? `<button class="kc ${LV_CLS[itemLevel(x)]}" data-item="${x.id}"><span class="jp">${x.char}</span><small>${x.romaji}</small></button>` : '<span></span>';
      }).join('')}</div>
      <div class="kgrid small">${Object.values(ITEMS).filter((x) => x.kind === 'kana' && x.script === script && !isBasic(x.char)).map((x) => `<button class="kc ${LV_CLS[itemLevel(x)]}" data-item="${x.id}"><span class="jp">${x.char}</span><small>${x.romaji}</small></button>`).join('')}</div>`;
    }
  } else if (tab === 'kanji') {
    const inCourse = Object.values(ITEMS).filter((x) => x.kind === 'kanji');
    const chars = new Set(inCourse.map((x) => x.char));
    html += `<h3>Dans le parcours (${inCourse.length})</h3><div class="kjgrid">${inCourse.map((x) => `<button class="kj ${LV_CLS[itemLevel(x)]}" data-item="${x.id}"><span class="jp">${x.char}</span><small>${esc(x.fr.split(/[,;]/)[0])}</small></button>`).join('')}</div>
      <h3>Autres kanji du N5 <small class="muted">(unités à venir)</small></h3><div class="kjgrid future">${N5_KANJI.filter((c) => !chars.has(c)).map((c) => `<span class="kj"><span class="jp">${c}</span></span>`).join('')}</div>`;
  } else {
    html += `<input class="search" id="q" placeholder="Rechercher (français, kana, romaji…)" autocomplete="off" autocorrect="off" autocapitalize="off"><div id="vlist" class="vlist"></div>`;
  }
  app.innerHTML = html;
  if (tab === 'mots') {
    const all = Object.values(ITEMS).filter((x) => x.kind === 'vocab');
    const render = (q = '') => {
      const nq = q.trim().toLowerCase();
      const kq = normalize(toKana(nq, true));
      const list = all.filter((x) => !nq || x.fr.toLowerCase().includes(nq) || normalize(x.kana).includes(kq) || x.plain.includes(q.trim()));
      $('#vlist').innerHTML = list.length ? list.map((x) => `<button class="vrow" data-item="${x.id}"><i class="${LV_CLS[itemLevel(x)]}"></i><span class="jp">${jp(x.jp, 'always')}</span><span class="fr">${esc(x.fr)}</span></button>`).join('') : '<p class="muted center">Aucun résultat</p>';
    };
    render();
    $('#q').addEventListener('input', (e) => render(e.target.value));
  }
}
const isBasic = (c) => /^[ぁ-んァ-ン]$/.test(c) && !/[がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポ]/.test(c);

// ---------- Fiche d'un élément ----------
function openItem(id) {
  const it = ITEMS[id];
  if (!it) return;
  let h = '';
  if (it.kind === 'kana') h = `<div class="jp giant">${esc(it.char)}</div><div class="romaji big">${esc(it.romaji)}</div>${it.mn ? `<p class="mn">💡 ${esc(it.mn)}</p>` : ''}${sayBtn(it.char, 'big')}`;
  else if (it.kind === 'kanji') h = kanjiCard(it);
  else h = `<div class="jp word">${jp(it.jp, 'always')}</div>${hasKanji(it.jp) ? `<div class="jp muted">${esc(it.kana)}</div>` : ''}<div class="fr big">${esc(it.fr)}</div>${it.note ? `<p class="mn">💡 ${esc(it.note)}</p>` : ''}${sayBtn(it.kana, 'big')}`;
  const cards = cardIds(it).map((c) => [c, state.cards[c]]).filter(([, c]) => c);
  const lv = itemLevel(it);
  h += `<div class="status"><span class="lv ${LV_CLS[lv]}">${LEVELS[lv]}</span>`;
  if (cards.length) {
    h += cards.map(([cid, c]) => `<div class="small muted">${cid.endsWith('#p') ? 'Production (FR → JP)' : cid.endsWith('#r') ? 'Reconnaissance (JP → FR)' : 'Carte'} : prochaine révision ${c.due <= Date.now() ? 'maintenant' : 'dans ' + fmtInterval(c.due)} · ${c.reps} révision${c.reps > 1 ? 's' : ''}${c.lapses ? ` · ${c.lapses} oubli${c.lapses > 1 ? 's' : ''}` : ''}</div>`).join('');
  } else if (it.lesson) h += `<div class="small muted">Appris dans : ${esc(LESSONS[it.lesson].title)}</div>`;
  h += '</div>';
  showSheet(`<div class="itemsheet">${h}</div>`);
}

function showSheet(inner) {
  closeSheet();
  const el = document.createElement('div');
  el.className = 'sheet-wrap';
  el.innerHTML = `<div class="sheet"><button class="icon close" aria-label="Fermer">${I.close}</button>${inner}</div>`;
  el.addEventListener('click', (e) => { if (e.target === el || e.target.closest('.close')) closeSheet(); });
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('open'));
  return el;
}
// Boîte de dialogue intégrée (remplace confirm/alert)
function ask(title, text, okLabel, cancel = true) {
  return new Promise((resolve) => {
    const el = document.createElement('div');
    el.className = 'sheet-wrap dialog';
    el.innerHTML = `<div class="sheet"><h2>${esc(title)}</h2>${text ? `<p class="muted">${esc(text)}</p>` : ''}
      <div class="col-btns"><button class="btn primary wide" data-r="1">${esc(okLabel)}</button>${cancel ? '<button class="btn ghost wide" data-r="0">Annuler</button>' : ''}</div></div>`;
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-r]');
      if (b || e.target === el) { el.remove(); resolve(!!b && b.dataset.r === '1'); }
    });
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('open'));
  });
}
function closeSheet() { $$('.sheet-wrap').forEach((x) => x.remove()); }

// ---------- Progrès ----------
function coverage() {
  const items = Object.values(ITEMS);
  const kana = items.filter((x) => x.kind === 'kana');
  const vocab = items.filter((x) => x.kind === 'vocab' && !x.brand);
  const seenK = new Set(), acqK = new Set();
  for (const it of items) {
    const lv = itemLevel(it);
    if (!lv) continue;
    const chars = it.kind === 'kanji' ? [it.char] : it.kind === 'vocab' ? [...it.plain].filter(hasKanji) : [];
    chars.forEach((c) => { if (N5_KANJI.includes(c)) { seenK.add(c); if (lv >= 2) acqK.add(c); } });
  }
  const gDone = new Set(ORDER.filter((id) => state.lessons[id]?.done).flatMap((id) => LESSONS[id].grammar).filter((g) => UNIT_GRAMMAR.includes(g)));
  return [
    { label: 'Kana', total: kana.length, seen: kana.filter((x) => itemLevel(x) >= 1).length, acq: kana.filter((x) => itemLevel(x) >= 2).length },
    { label: 'Kanji N5', total: N5_KANJI.length, seen: seenK.size, acq: acqK.size },
    { label: 'Vocabulaire N5', total: N5_VOCAB_TARGET, seen: vocab.filter((x) => itemLevel(x) >= 1).length, acq: vocab.filter((x) => itemLevel(x) >= 2).length, approx: true },
    { label: 'Grammaire N5', total: N5_GRAMMAR_TARGET, seen: gDone.size, acq: gDone.size, approx: true },
  ];
}

function forecastHtml() {
  const start = dayStart();
  const days = Array.from({ length: 7 }, (_, i) => 0);
  for (const c of Object.values(state.cards)) {
    const i = Math.max(0, Math.floor((c.due - start) / DAY));
    if (i < 7) days[i]++;
  }
  const max = Math.max(1, ...days);
  const names = ['Auj.', 'Dem.', ...Array.from({ length: 5 }, (_, i) => new Date(start + (i + 2) * DAY).toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', ''))];
  return `<section class="card"><b>Révisions à venir</b><div class="fcast">${days.map((n, i) => `<div><span class="v">${n || ''}</span><i style="height:${(n / max) * 100}%"></i><small>${names[i]}</small></div>`).join('')}</div></section>`;
}

function heatmapHtml() {
  const weeks = 15;
  const start = dayStart() - (weeks * 7 - 1) * DAY;
  // aligne sur lundi
  const d0 = new Date(start);
  const shift = (d0.getDay() + 6) % 7;
  const cells = [];
  for (let i = -shift; i < weeks * 7; i++) {
    const t = start + i * DAY;
    if (t > Date.now()) { cells.push('<i class="h-none"></i>'); continue; }
    const d = state.days[dayKey(t + 5 * 3600e3)];
    const v = d ? d.xp + d.reviews : 0;
    const lvl = v === 0 ? 0 : v < 15 ? 1 : v < 40 ? 2 : v < 80 ? 3 : 4;
    cells.push(`<i class="h${lvl}" title="${new Date(t).toLocaleDateString('fr-FR')} : ${v}"></i>`);
  }
  return `<section class="card"><b>Activité</b><div class="heat">${cells.join('')}</div></section>`;
}

function viewProgress() {
  const cov = coverage();
  const cards = Object.values(state.cards);
  const dist = [0, 0, 0, 0];
  for (const it of Object.values(ITEMS)) dist[itemLevel(it)]++;
  const seenTotal = dist[1] + dist[2] + dist[3];
  const last30 = Object.entries(state.days).filter(([k]) => k >= dayKey(Date.now() - 30 * DAY));
  const rv = last30.reduce((a, [, d]) => a + d.reviews, 0), ok = last30.reduce((a, [, d]) => a + d.correct, 0);
  const lessonsDone = ORDER.filter((id) => state.lessons[id]?.done).length;
  const test = state.lessons['b1-test'];
  app.innerHTML = `<header class="top"><h1>Progrès</h1><a class="icon" href="#/reglages" aria-label="Réglages">${I.gear}</a></header>
  <div class="stats4">
    <div><b>🔥 ${streak()}</b><span>série (record ${bestStreak()})</span></div>
    <div><b>⭐ ${state.xp}</b><span>XP total</span></div>
    <div><b>${lessonsDone}/${ORDER.length}</b><span>leçons</span></div>
    <div><b>${rv ? Math.round((ok / rv) * 100) + ' %' : '—'}</b><span>retenue (30 j)</span></div>
  </div>
  <section class="card"><b>Vers le JLPT N5</b>
    ${cov.map((c) => `<div class="cov"><div class="row between"><span>${c.label}</span><span class="muted small">${c.acq} acquis · ${c.seen} vus / ${c.approx ? '~' : ''}${c.total}</span></div>
      <div class="bar stacked"><i class="seen" style="width:${(c.seen / c.total) * 100}%"></i><i class="acq" style="width:${(c.acq / c.total) * 100}%"></i></div></div>`).join('')}
    <p class="small muted">« Vu » : appris en leçon. « Acquis » : retenu plusieurs jours de suite en révision.</p>
  </section>
  <section class="card"><b>Maîtrise des ${seenTotal} éléments appris</b>
    <div class="bar dist">${[1, 2, 3].map((i) => `<i class="${LV_CLS[i]}" style="flex:${dist[i]}"></i>`).join('')}${seenTotal ? '' : '<i class="l0" style="flex:1"></i>'}</div>
    <div class="legend">${[1, 2, 3].map((i) => `<span><i class="${LV_CLS[i]}"></i>${LEVELS[i]} : ${dist[i]}</span>`).join('')}</div>
  </section>
  ${test?.best != null ? `<section class="card"><b>Test du bloc 1</b><p>Meilleur score : <b>${test.best} %</b> ${test.best >= 80 ? '✅' : '(objectif : 80 %)'}</p></section>` : ''}
  ${forecastHtml()}
  ${heatmapHtml()}
  <p class="center"><a class="btn ghost" href="#/reglages">${I.gear} Réglages et sauvegarde</a></p>`;
}

// ---------- Réglages ----------
function viewSettings() {
  const s = state.settings;
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  app.innerHTML = `<header class="top"><a class="icon" href="#/progres" aria-label="Retour">${I.back}</a><h1>Réglages</h1><span></span></header>
  <section class="card form">
    <label>Furigana (lecture au-dessus des kanji)
      <select id="furi"><option value="auto">Automatique : cachés pour les kanji acquis</option><option value="always">Toujours</option><option value="never">Jamais</option></select></label>
    <label>Objectif quotidien
      <select id="goal">${[10, 20, 30, 50, 80].map((g) => `<option value="${g}">${g} XP${g === 30 ? ' (≈ 15-20 min)' : ''}</option>`).join('')}</select></label>
    <label>Vitesse de la voix : <span id="rv">${s.rate}</span>
      <input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${s.rate}"></label>
    <label class="check"><input type="checkbox" id="auto" ${s.autoplay ? 'checked' : ''}> Lecture audio automatique</label>
    <button class="btn ghost" id="testv">${I.speaker} Tester la voix</button>
    <p class="small muted" id="vname">${ttsAvailable() ? (voiceName() ? 'Voix : ' + esc(voiceName()) : 'Voix japonaise par défaut de l’appareil') : 'La synthèse vocale n’est pas disponible sur cet appareil.'}</p>
  </section>
  <section class="card"><b>Sauvegarde</b>
    <p class="small muted">Ta progression est enregistrée sur cet appareil uniquement. Exporte-la de temps en temps (iCloud Drive, e-mail…) pour pouvoir la restaurer.</p>
    <div class="row gap"><button class="btn ghost" id="exp">Exporter</button><label class="btn ghost">Importer<input type="file" id="imp" accept="application/json,.json" hidden></label></div>
  </section>
  ${standalone ? '' : `<section class="card"><b>Installer sur l’iPhone</b><ol class="small"><li>Ouvre cette page dans <b>Safari</b>.</li><li>Touche le bouton <b>Partager</b> (carré avec une flèche).</li><li>Choisis <b>« Sur l’écran d’accueil »</b>, puis <b>Ajouter</b>.</li></ol><p class="small muted">L’app s’ouvrira alors en plein écran et fonctionnera hors ligne.</p></section>`}
  <section class="card"><b>La méthode</b>
    <ul class="small"><li><b>Chaque jour, révisions d’abord</b>, puis une nouvelle leçon. La régularité compte plus que la durée.</li>
    <li><b>Sois honnête</b> avec les boutons de révision : « À revoir » si tu as hésité longtemps. L’algorithme (FSRS, celui d’Anki) s’adapte à ta mémoire.</li>
    <li><b>Dis les mots à voix haute</b>, surtout pour les cartes « Comment dit-on… ? ».</li>
    <li><b>Ne reste pas sur l’app seule :</b> écoute et lis du japonais simple chaque semaine.</li></ul>
    <p class="small"><b>Ressources gratuites :</b> NHK News Web Easy (actualités simplifiées), les livres gradués de Tadoku (niveau 0-1), le dictionnaire Jisho.org.</p>
  </section>
  <section class="card"><b>Test de niveau</b><p class="small muted">Valide d’un coup ce que tu connais déjà, pour reprendre au bon endroit.</p><a class="btn ghost" href="#/niveau">Faire le test de niveau</a></section>
  <section class="card danger"><b>Zone sensible</b><p class="small muted">Efface toute ta progression sur cet appareil.</p><button class="btn bad" id="reset">Tout réinitialiser</button></section>
  <p class="center small muted">日本語 N5 · version 1.1</p>`;
  $('#furi').value = s.furigana;
  $('#goal').value = String(s.goal);
  $('#furi').onchange = (e) => { s.furigana = e.target.value; save(); };
  $('#goal').onchange = (e) => { s.goal = Number(e.target.value); save(); };
  $('#rate').oninput = (e) => { s.rate = Number(e.target.value); $('#rv').textContent = s.rate; };
  $('#rate').onchange = () => save();
  $('#auto').onchange = (e) => { s.autoplay = e.target.checked; save(); };
  $('#testv').onclick = () => speak('こんにちは。にほんごを べんきょうしましょう。');
  $('#exp').onclick = exportData;
  $('#imp').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try { importJSON(await f.text()); await ask('Progression restaurée ✅', '', 'OK', false); location.hash = '#/'; } catch (err) { ask('Import impossible', 'Ce fichier n’est pas reconnu : ' + err.message, 'OK', false); }
  };
  $('#reset').onclick = async () => {
    if (await ask('Tout effacer ?', 'Toute ta progression sur cet appareil sera supprimée. Cette action est irréversible.', 'Tout effacer')) { resetAll(); location.hash = '#/'; }
  };
}

async function exportData() {
  const name = `nihongo-n5-${dayKey()}.json`;
  const blob = new Blob([exportJSON()], { type: 'application/json' });
  const file = new File([blob], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'Sauvegarde 日本語 N5' }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

// ---------- Accueil la première fois ----------
function showOnboarding() {
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const el = showSheet(`<div class="onboard">
    <div class="jp giant">日本語</div>
    <h2>Bienvenue !</h2>
    <p>Objectif : le niveau <b>JLPT N5</b>, pas à pas.</p>
    <div class="steps">
      <div><b>📖 Les leçons</b><span>Découvre les kana, les mots, la grammaire et les kanji avec des exercices variés.</span></div>
      <div><b>🔁 Les révisions</b><span>Comme dans Anki : l’app te refait voir chaque élément juste avant que tu l’oublies.</span></div>
      <div><b>📈 Les progrès</b><span>Suis ta série de jours et ta couverture du programme N5.</span></div>
    </div>
    <p class="small muted">Le secret : 15 à 30 minutes <b>chaque jour</b>. Révisions d’abord, nouvelle leçon ensuite.</p>
    ${standalone ? '' : '<p class="small card">📲 Pour installer l’app : dans Safari, touche <b>Partager</b> puis <b>« Sur l’écran d’accueil »</b>.</p>'}
    <div class="col-btns"><button class="btn primary wide" id="gogo">Je débute : c’est parti</button>
    <button class="btn ghost wide" id="lvl">J’ai déjà des bases : test de niveau</button></div></div>`);
  $('#lvl', el).onclick = () => { state.onboarded = true; save(); closeSheet(); location.hash = '#/niveau'; };
  $('#gogo', el).onclick = () => { state.onboarded = true; save(); closeSheet(); };
}

function confetti() {
  const c = document.createElement('div');
  c.className = 'confetti';
  for (let i = 0; i < 40; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDelay = Math.random() * 0.6 + 's';
    s.style.background = ['#d6453d', '#e9a23b', '#2a9d8f', '#3d5a98'][i % 4];
    c.appendChild(s);
  }
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 2600);
}

// ---------- Démarrage ----------
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
navigator.storage?.persist?.();
route();
