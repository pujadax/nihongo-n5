// Génération des exercices d'une leçon
import { ITEMS, LESSONS, introducedUpTo } from './data/course.js';
import { GRAMMAR } from './data/grammar.js';
import { ruby, plain, kana, tokens, endPunct, normalize, esc, hasKanji } from './text.js';
import { state, knownKanji } from './store.js';
import { ttsAvailable } from './tts.js';
import * as N from './numbers.js';
import { SECTIONS } from './data/course.js';
import { signHtml, randomLook, kanaInFont, randomFancy, fontStyle, fontLabel } from './signs.js';

export const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const PARTICLES = ['は', 'も', 'の', 'か', 'を', 'に', 'で', 'へ', 'と', 'が'];

export const jp = (s, mode) => ruby(s, mode || state.settings.furigana, knownKanji());
export const sentenceHtml = (s, mode) => jp(s, mode) + endPunct(s);

// ---------- Affichage des items ----------
export function itemJp(it, mode) {
  if (it.kind === 'kana' || it.kind === 'kanji') return esc(it.char);
  return jp(it.jp, mode);
}
export const itemAudio = (it) => (it.kind === 'kana' ? it.char : it.kind === 'kanji' ? null : it.kana);
export function itemReveal(it) {
  if (it.kind === 'kana') return `<span class="jp big2">${esc(it.char)}</span> <span class="romaji">${esc(it.romaji)}</span>`;
  if (it.kind === 'kanji') return `<span class="jp big2">${esc(it.char)}</span> ${esc(it.fr)} <small class="muted">· ${esc(it.on)} · ${esc(it.kun)}</small>`;
  return `<span class="jp">${jp(it.jp, 'always')}</span> ${hasKanji(it.jp) ? `<small class="muted jp">(${esc(it.kana)})</small>` : ''} — ${esc(it.fr)}`;
}

// ---------- Distracteurs ----------
function distractors(answerKey, pool, keyFn, n = 3) {
  const seen = new Set([answerKey]);
  const out = [];
  for (const x of pool) {
    const k = keyFn(x);
    if (!seen.has(k)) { seen.add(k); out.push(x); }
    if (out.length >= n) break;
  }
  return out;
}

function poolFor(lesson, it) {
  const same = (x) => x.kind === it.kind && (x.kind !== 'kana' || (x.script === it.script && x.char.length === it.char.length));
  let ids = shuffle(lesson.items.filter((id) => same(ITEMS[id])));
  const more = introducedUpTo(lesson.id, same).filter((id) => !ids.includes(id));
  ids = [...ids, ...shuffle(more)];
  if (ids.length < 4) ids = [...ids, ...shuffle(Object.keys(ITEMS).filter((id) => same(ITEMS[id]) && !ids.includes(id)))];
  return ids.map((id) => ITEMS[id]).filter((x) => x !== it);
}

function mcq({ q, prompt, audio, autoplay, answer, others, render, key, items, reveal, big, revealAudio, optsCls }) {
  const opts = shuffle([answer, ...others]).map((x) => ({ key: key(x), html: render(x) }));
  return { t: 'mcq', q, prompt, audio, autoplay, options: opts, answer: key(answer), items, reveal, big, revealAudio: revealAudio || audio, optsCls };
}

// ---------- Exercices sur les kana ----------
const kanaEx = {
  toRomaji: (it, L) => mcq({
    q: 'Comment se lit ce kana ?', prompt: `<div class="jp huge">${esc(it.char)}</div>`, audio: null,
    answer: it, others: distractors(it.romaji, poolFor(L, it), (x) => x.romaji), render: (x) => esc(x.romaji), key: (x) => x.romaji,
    items: [it.id], reveal: itemReveal(it), revealAudio: it.char,
  }),
  fromRomaji: (it, L) => mcq({
    q: `Quel kana se lit « ${it.romaji} » ?`, prompt: `<div class="romaji huge">${esc(it.romaji)}</div>`,
    answer: it, others: distractors(it.char, poolFor(L, it), (x) => x.char), render: (x) => `<span class="jp">${esc(x.char)}</span>`, key: (x) => x.char,
    items: [it.id], reveal: itemReveal(it), big: true,
  }),
  listen: (it, L) => mcq({
    q: 'Quel kana entends-tu ?', prompt: '', audio: it.char, autoplay: true,
    answer: it, others: distractors(it.char, poolFor(L, it), (x) => x.char), render: (x) => `<span class="jp">${esc(x.char)}</span>`, key: (x) => x.char,
    items: [it.id], reveal: itemReveal(it), big: true,
  }),
  type: (it) => ({
    t: 'type', q: 'Écris la lecture de ce kana', prompt: `<div class="jp huge">${esc(it.char)}</div>`,
    answers: [normalize(it.char)], romaji: [it.romaji, ...it.alt], romajiMode: true, items: [it.id], reveal: itemReveal(it), audio: null, revealAudio: it.char,
    placeholder: 'en romaji, ex. « ka »',
  }),
};

// ---------- Exercices de vocabulaire ----------
const vocabEx = {
  meaning: (it, L) => mcq({
    q: 'Que signifie ce mot ?', prompt: `<div class="jp prompt-jp">${jp(it.jp)}</div>`, audio: it.kana,
    answer: it, others: distractors(it.fr, poolFor(L, it), (x) => x.fr), render: (x) => esc(x.fr), key: (x) => x.fr,
    items: [it.id], reveal: itemReveal(it),
  }),
  listen: (it, L) => mcq({
    q: 'Qu’entends-tu ?', prompt: '', audio: it.kana, autoplay: true,
    answer: it, others: distractors(it.fr, poolFor(L, it), (x) => x.fr), render: (x) => esc(x.fr), key: (x) => x.fr,
    items: [it.id], reveal: itemReveal(it),
  }),
  produce: (it, L) => mcq({
    q: `Comment dit-on « ${it.fr} » ?`, prompt: '',
    answer: it, others: distractors(it.plain, poolFor(L, it), (x) => x.plain), render: (x) => `<span class="jp">${jp(x.jp)}</span>`, key: (x) => x.plain,
    items: [it.id], reveal: itemReveal(it), revealAudio: it.kana,
  }),
  read: (it, L) => mcq({ // lecture d'un mot en kanji
    q: 'Comment se lit ce mot ?', prompt: `<div class="jp prompt-jp">${esc(it.plain)}</div>`,
    answer: it, others: distractors(it.kana, poolFor(L, it), (x) => x.kana), render: (x) => `<span class="jp">${esc(x.kana)}</span>`, key: (x) => x.kana,
    items: [it.id], reveal: itemReveal(it), revealAudio: it.kana,
  }),
  type: (it) => ({
    t: 'type', q: hasKanji(it.jp) ? 'Écris la lecture en kana' : 'Écris en japonais',
    prompt: `<div class="fr-prompt">« ${esc(it.fr)} »</div>${hasKanji(it.jp) ? `<div class="jp prompt-jp">${esc(it.plain)}</div>` : ''}`,
    answers: [it.kana, ...it.alt].map(normalize), items: [it.id], reveal: itemReveal(it), revealAudio: it.kana,
    placeholder: 'tape en romaji : ça devient des kana',
  }),
};

// ---------- Exercices sur les kanji ----------
function kanjiExamples(lesson) {
  return introducedUpTo(lesson.id, (x) => x.kind === 'kanji').flatMap((id) => ITEMS[id].ex.map(([j, f]) => ({ jp: j, fr: f, kana: kana(j), plain: plain(j), kanji: id })));
}
const kanjiEx = {
  meaning: (it, L) => mcq({
    q: 'Que signifie ce kanji ?', prompt: `<div class="jp huge">${esc(it.char)}</div>`,
    answer: it, others: distractors(it.fr, poolFor(L, it), (x) => x.fr), render: (x) => esc(x.fr), key: (x) => x.fr,
    items: [it.id], reveal: itemReveal(it),
  }),
  fromMeaning: (it, L) => mcq({
    q: `Quel kanji signifie « ${it.fr} » ?`, prompt: '',
    answer: it, others: distractors(it.char, poolFor(L, it), (x) => x.char), render: (x) => `<span class="jp">${esc(x.char)}</span>`, key: (x) => x.char,
    items: [it.id], reveal: itemReveal(it), big: true,
  }),
  reading: (it, L) => {
    const ex = it.ex.map(([j, f]) => ({ jp: j, fr: f, kana: kana(j), plain: plain(j) }));
    const w = pick(ex);
    const pool = kanjiExamples(L).filter((x) => x.kana !== w.kana);
    return mcq({
      q: 'Comment se lit ce mot ?', prompt: `<div class="jp prompt-jp">${esc(w.plain)}</div><div class="muted">${esc(w.fr)}</div>`,
      answer: w, others: distractors(w.kana, pool, (x) => x.kana), render: (x) => `<span class="jp">${esc(x.kana)}</span>`, key: (x) => x.kana,
      items: [it.id], reveal: `<span class="jp">${jp(w.jp, 'always')}</span> — ${esc(w.fr)}`, revealAudio: w.kana,
    });
  },
  type: (it) => {
    const [j, f] = it.ex[0];
    return {
      t: 'type', q: 'Écris la lecture en kana', prompt: `<div class="jp prompt-jp">${esc(plain(j))}</div><div class="muted">${esc(f)}</div>`,
      answers: [normalize(kana(j))], items: [it.id], reveal: `<span class="jp">${jp(j, 'always')}</span> — ${esc(f)}`, revealAudio: kana(j),
      placeholder: 'tape en romaji : ça devient des kana',
    };
  },
};

// ---------- Paires ----------
function match(its) {
  const k = its[0].kind;
  return {
    t: 'match', q: 'Associe les paires',
    pairs: its.map((it) => ({
      key: it.id,
      l: `<span class="jp">${k === 'vocab' ? jp(it.jp) : esc(it.char)}</span>`,
      r: k === 'kana' ? esc(it.romaji) : esc(it.fr),
      audio: itemAudio(it),
    })),
    items: its.map((x) => x.id),
  };
}

// ---------- Phrases ----------
function sentenceEx(s, type, allSentences) {
  const toks = tokens(s.jp);
  const reveal = `<span class="jp">${sentenceHtml(s.jp, 'always')}</span><br>${esc(s.fr)}`;
  const audio = plain(s.jp);
  if (type === 'order') {
    const extraPool = shuffle(allSentences.filter((x) => x !== s).flatMap((x) => tokens(x.jp))).filter((t) => !toks.includes(t));
    const extra = [...new Set(extraPool)].slice(0, Math.min(3, Math.max(1, 6 - toks.length)));
    return {
      t: 'order', q: 'Traduis en japonais', fr: s.fr, answer: toks.map(plain).join(''),
      tiles: shuffle([...toks, ...extra]).map((t, i) => ({ id: i, jp: t })), items: [], reveal, revealAudio: audio,
    };
  }
  if (type === 'particle') {
    const idxs = toks.map((t, i) => (PARTICLES.includes(t) ? i : -1)).filter((i) => i >= 0);
    const i = pick(idxs);
    const ans = toks[i];
    const shown = toks.map((t, j) => (j === i ? '<span class="blank">？</span>' : jp(t))).join('') + endPunct(s.jp);
    const others = shuffle(['は', 'も', 'の', 'か', 'を'].filter((p) => p !== ans)).slice(0, 3);
    return mcq({
      q: 'Choisis la bonne particule', prompt: `<div class="jp prompt-sent">${shown}</div><div class="muted">${esc(s.fr)}</div>`,
      answer: ans, others, render: (x) => `<span class="jp">${x}</span>`, key: (x) => x, items: [], reveal, big: true, revealAudio: audio,
    });
  }
  const others = distractors(s.fr, allSentences.filter((x) => x !== s), (x) => x.fr);
  if (type === 'listen') {
    return mcq({
      q: 'Qu’entends-tu ?', prompt: '', audio, autoplay: true,
      answer: s, others, render: (x) => esc(x.fr), key: (x) => x.fr, items: [], reveal,
    });
  }
  return mcq({
    q: 'Que signifie cette phrase ?', prompt: `<div class="jp prompt-sent">${sentenceHtml(s.jp)}</div>`, audio,
    answer: s, others, render: (x) => esc(x.fr), key: (x) => x.fr, items: [], reveal,
  });
}

function sentenceTypes(s) {
  const toks = tokens(s.jp);
  const t = ['meaning'];
  if (toks.length >= 3) t.push('order', 'order');
  if (toks.some((x) => PARTICLES.includes(x))) t.push('particle');
  if (ttsAvailable()) t.push('listen');
  return t;
}
function sentenceRound(sentences, max, pool) {
  return shuffle(sentences).slice(0, max).map((s) => sentenceEx(s, pick(sentenceTypes(s)), pool.length >= 4 ? pool : sentences));
}

// ---------- Nombres ----------
function numberEx(kind, cfg = {}) {
  const listen = !cfg.noListen && ttsAvailable() && Math.random() < 0.35;
  if (kind === 'mix') kind = pick(['n', 't', 'p']);
  if (kind === 't') {
    const [h, m] = N.randomTime();
    if (listen) {
      const opts = new Set([N.fmtTime(h, m)]);
      while (opts.size < 4) { const [h2, m2] = N.randomTime(); opts.add(N.fmtTime(Math.random() < 0.5 ? h : h2, m2)); }
      return mcq({ q: 'Quelle heure entends-tu ?', prompt: '', audio: `${h}時${m ? (m === 30 ? '半' : m + '分') : ''}`, autoplay: true,
        answer: N.fmtTime(h, m), others: [...opts].slice(1), render: (x) => esc(x), key: (x) => x, items: [], big: true,
        reveal: `<span class="jp">${N.readTime(h, m)}</span> — ${N.fmtTime(h, m)}` });
    }
    return { t: 'type', q: 'Lis cette heure en japonais', prompt: `<div class="huge num">${N.fmtTime(h, m)}</div>`,
      answers: N.timeAnswers(h, m), items: [], reveal: `<span class="jp">${N.readTime(h, m)}</span>`, revealAudio: N.readTime(h, m), placeholder: 'ex. « yoji han »' };
  }
  if (kind === 'p') {
    const p = N.randomPrice();
    if (listen) {
      const others = N.nearNumbers(p).map((x) => N.fmtNumber(x) + ' ¥');
      return mcq({ q: 'Quel prix entends-tu ?', prompt: '', audio: `${p}円`, autoplay: true,
        answer: N.fmtNumber(p) + ' ¥', others, render: (x) => esc(x), key: (x) => x, items: [], big: true,
        reveal: `<span class="jp">${N.readPrice(p)}</span> — ${N.fmtNumber(p)} ¥` });
    }
    return { t: 'type', q: 'Dis ce prix en japonais', prompt: `<div class="huge num">${N.fmtNumber(p)} 円</div>`,
      answers: N.priceAnswers(p), items: [], reveal: `<span class="jp">${N.readPrice(p)}</span>`, revealAudio: N.readPrice(p), placeholder: 'ex. « sanbyakuen »' };
  }
  const n = N.randomNumber(cfg.min ?? 0, cfg.max ?? 10);
  if (listen) {
    return mcq({ q: 'Quel nombre entends-tu ?', prompt: '', audio: String(n), autoplay: true,
      answer: N.fmtNumber(n), others: N.nearNumbers(n).map(N.fmtNumber), render: (x) => esc(x), key: (x) => x, items: [], big: true,
      reveal: `<span class="jp">${N.readNumber(n)}</span> — ${N.fmtNumber(n)}` });
  }
  return { t: 'type', q: 'Écris ce nombre en japonais', prompt: `<div class="huge num">${N.fmtNumber(n)}</div>`,
    answers: N.numberAnswers(n), items: [], reveal: `<span class="jp">${N.readNumber(n)}</span>`, revealAudio: N.readNumber(n), placeholder: 'en romaji ou en kana' };
}
const numberRound = (cfg, count = cfg.count) => Array.from({ length: count }, () => numberEx(cfg.kind, cfg));

// ---------- Étapes d'introduction ----------
const grammarSteps = (L) => L.grammar.map((g) => ({ t: 'grammar', g: GRAMMAR[g], id: g }));
const introSteps = (its) => its.map((it) => ({ t: 'intro', item: it }));

const chunk = (a, n) => { const out = []; for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); return out; };


// ---------- Enseignes (Lire au Japon) ----------
const signReveal = (it) => `<span class="jp">${jp(it.jp, 'always')}</span>${it.brand ? '' : ` <small class="muted jp">(${esc(it.kana)})</small>`} — ${esc(it.fr)}`;
export const signEx = {
  meaning: (it, L) => mcq({
    q: it.brand ? 'Que lis-tu sur cette affiche ?' : 'Que signifie cette enseigne ?', prompt: `<div class="signbox">${signHtml(it)}</div>`,
    answer: it, others: distractors(it.fr, poolFor(L, it).filter((x) => !!x.sign === true || !it.brand), (x) => x.fr), render: (x) => esc(x.fr), key: (x) => x.fr,
    items: [it.id], reveal: signReveal(it), revealAudio: it.kana,
  }),
  reading: (it, L) => mcq({
    q: 'Comment se lit cette enseigne ?', prompt: `<div class="signbox">${signHtml(it)}</div>`,
    answer: it, others: distractors(it.kana, poolFor(L, it), (x) => x.kana), render: (x) => `<span class="jp">${esc(x.kana)}</span>`, key: (x) => x.kana,
    items: [it.id], reveal: signReveal(it), revealAudio: it.kana,
  }),
  find: (it, L) => {
    const others = distractors(it.sign.text, poolFor(L, it).filter((x) => x.sign), (x) => x.sign.text);
    return mcq({
      q: `Où est écrit « ${it.fr} » ?`, prompt: '', optsCls: 'signs',
      answer: it, others, render: (x) => signHtml(x, randomLook(x), 's'), key: (x) => x.sign.text,
      items: [it.id], reveal: signReveal(it), revealAudio: it.kana,
    });
  },
  type: (it) => ({
    t: 'type', q: it.brand ? 'Écris ce nom en kana' : 'Écris la lecture de cette enseigne', prompt: `<div class="signbox">${signHtml(it)}</div>`,
    answers: [it.kana, ...it.alt].map(normalize), items: [it.id], reveal: signReveal(it), revealAudio: it.kana,
    placeholder: 'tape en romaji : ça devient des kana',
  }),
};
function signMatch(its) {
  return {
    t: 'match', q: 'Associe les paires',
    pairs: its.map((it) => ({ key: it.id, l: `<span style="${fontStyle(randomLook(it).font)};font-size:22px">${esc(it.sign.text)}</span>`, r: esc(it.fr), audio: it.kana })),
    items: its.map((x) => x.id),
  };
}

// ---------- Kana dans des polices variées ----------
const LOOKALIKE = {
  'き': ['さ', 'ち', 'ま'], 'さ': ['き', 'ち', 'そ'], 'そ': ['ろ', 'る', 'て'], 'り': ['い', 'け', 'ら'], 'ふ': ['ぶ', 'ぷ', 'み'],
  'ゆ': ['ぬ', 'よ', 'ね'], 'ら': ['ち', 'う', 'さ'], 'シ': ['ツ', 'ソ', 'ン'], 'ツ': ['シ', 'ソ', 'ン'], 'ソ': ['ン', 'ツ', 'シ'], 'ン': ['ソ', 'シ', 'ツ'],
};
export const fontEx = {
  same: (it) => {
    const f = randomFancy();
    return mcq({
      q: 'Quel est ce caractère ?', prompt: `<div>${kanaInFont(it.char, f)}</div><div class="small muted">police : ${esc(fontLabel(f))}</div>`,
      answer: it.char, others: LOOKALIKE[it.char] || [], render: (x) => `<span class="jp">${esc(x)}</span>`, key: (x) => x,
      items: [it.id], reveal: `${kanaInFont(it.char, f, 'big2')} = <span class="jp big2">${esc(it.char)}</span> <span class="romaji">${esc(it.romaji)}</span>`, big: true, revealAudio: it.char,
    });
  },
  romaji: (it, L) => {
    const f = randomFancy();
    return mcq({
      q: 'Comment se lit ce kana ?', prompt: `<div>${kanaInFont(it.char, f)}</div><div class="small muted">police : ${esc(fontLabel(f))}</div>`,
      answer: it, others: distractors(it.romaji, (LOOKALIKE[it.char] || []).map((c) => Object.values(ITEMS).find((x) => x.char === c)).filter(Boolean), (x) => x.romaji),
      render: (x) => esc(x.romaji), key: (x) => x.romaji, items: [it.id], reveal: itemReveal(it), revealAudio: it.char,
    });
  },
};

// ---------- Test de niveau : questions d'un palier ----------
export function buildTier(secId, n = 10) {
  const S = SECTIONS.find((x) => x.id === secId);
  const ls = S.lessons.filter((l) => !['review', 'test'].includes(l.kind));
  const L = S.lessons[S.lessons.length - 1];
  const items = [...new Set(ls.flatMap((l) => l.items))].map((id) => ITEMS[id]);
  const sents = ls.flatMap((l) => l.sentences);
  let qs = [];
  if (S.kanaSection) {
    const kana = items.filter((x) => x.kind === 'kana');
    const basic = kana.filter((x) => x.char.length === 1 && x.lesson && !/-(dk|yo)$/.test(x.lesson));
    const dk = kana.filter((x) => /-dk$/.test(x.lesson)), yo = kana.filter((x) => /-yo$/.test(x.lesson));
    const words = items.filter((x) => x.kind === 'vocab');
    qs = [
      ...shuffle(basic).slice(0, 4).map((it, i) => (i % 2 ? kanaEx.fromRomaji(it, L) : kanaEx.toRomaji(it, L))),
      ...shuffle(basic).slice(0, 1).map((it) => kanaEx.type(it)),
      ...shuffle(dk).slice(0, 2).map((it) => kanaEx.toRomaji(it, L)),
      ...shuffle(yo).slice(0, 1).map((it) => kanaEx.toRomaji(it, L)),
      ...shuffle(words).slice(0, 2).map((it, i) => (i ? vocabEx.type(it) : vocabEx.meaning(it, L))),
    ];
  } else {
    const vocab = items.filter((x) => x.kind === 'vocab'), kanji = items.filter((x) => x.kind === 'kanji');
    qs = [
      ...shuffle(vocab).slice(0, 4).map((it, i) => [vocabEx.meaning, vocabEx.produce, vocabEx.produce, vocabEx.meaning][i](it, L)),
      ...shuffle(kanji).slice(0, 2).map((it, i) => (i ? kanjiEx.reading(it, L) : kanjiEx.meaning(it, L))),
      ...shuffle(sents).slice(0, 3).map((s, i) => sentenceEx(s, i === 1 && tokens(s.jp).some((t) => PARTICLES.includes(t)) ? 'particle' : 'meaning', sents)),
      ...(S.lessons.some((l) => l.numbers) ? [numberEx(pick(['t', 'p']), { noListen: true })] : shuffle(vocab).slice(0, 1).map((it) => vocabEx.type(it))),
    ];
  }
  // Pas d'audio automatique dans le test : tout doit être faisable sans le son
  return qs.slice(0, n).map((q) => ({ ...q, autoplay: false }));
}

// ---------- Construction d'une leçon ----------
export function buildLesson(lessonId) {
  const L = LESSONS[lessonId];
  const its = L.items.map((id) => ITEMS[id]);
  const tts = ttsAvailable();
  const steps = [];
  let exs = [];

  if (L.kind === 'kana') {
    steps.push(...grammarSteps(L));
    if (L.intro === 'table') steps.push({ t: 'table', items: its });
    else steps.push(...introSteps(its));
    const sample = its.length > 8 ? shuffle(its).slice(0, 8) : its;
    const r1 = shuffle(sample).map((it) => kanaEx.toRomaji(it, L));
    const m = chunk(shuffle(sample), 5).filter((c) => c.length >= 3).map(match);
    const r2 = shuffle(sample).map((it) => (tts && Math.random() < 0.5 ? kanaEx.listen(it, L) : kanaEx.fromRomaji(it, L)));
    const prev = introducedUpTo(L.id, (x) => x.kind === 'kana' && x.script === L.script && !L.items.includes(x.id)).map((id) => ITEMS[id]);
    const rev = shuffle(prev).slice(0, 3).map((it) => pick([kanaEx.toRomaji, kanaEx.fromRomaji])(it, L));
    const r3 = shuffle(sample).slice(0, 4).map((it) => kanaEx.type(it));
    exs = [...r1, ...m, ...shuffle([...r2, ...rev]), ...r3];
  } else if (L.kind === 'kanji') {
    steps.push(...introSteps(its));
    const r1 = shuffle(its).map((it) => kanjiEx.meaning(it, L));
    const m = its.length >= 3 ? [match(shuffle(its))] : [];
    const r2 = shuffle(its).map((it) => (Math.random() < 0.5 ? kanjiEx.fromMeaning(it, L) : kanjiEx.reading(it, L)));
    const r3 = shuffle(its).slice(0, 3).map((it) => (Math.random() < 0.5 ? kanjiEx.reading(it, L) : kanjiEx.type(it)));
    exs = [...r1, ...m, ...r2, ...r3];
  } else if (L.kind === 'signs') {
    steps.push(...its.map((it) => ({ t: 'intro', item: it })));
    const r1 = shuffle(its).map((it) => signEx.meaning(it, L));
    const m = [signMatch(shuffle(its).slice(0, 5))];
    const r2 = shuffle(its).slice(0, 6).map((it) => (it.brand || Math.random() < 0.5 ? signEx.find(it, L) : signEx.reading(it, L)));
    const r3 = shuffle(its).slice(0, 3).map((it) => signEx.type(it));
    exs = [...r1, ...m, ...r2, ...r3];
  } else if (L.kind === 'fonts') {
    steps.push(...grammarSteps(L), { t: 'fonttable', items: its });
    exs = [...shuffle(its).map((it) => fontEx.same(it)), ...shuffle(its).slice(0, 6).map((it) => fontEx.romaji(it, L))];
  } else if (L.kind === 'numbers') {
    steps.push(...grammarSteps(L));
    exs = numberRound(L.numbers);
  } else if (L.kind === 'vocab') {
    steps.push(...introSteps(its));
    const r1 = shuffle(its).map((it) => (tts && Math.random() < 0.35 ? vocabEx.listen(it, L) : vocabEx.meaning(it, L)));
    const m = chunk(shuffle(its), 5).filter((c) => c.length >= 3).slice(0, 1).map(match);
    const g = grammarSteps(L);
    const sents = sentenceRound(L.sentences, 5, L.sentences);
    const nums = L.numbers ? numberRound(L.numbers) : [];
    const r2 = shuffle(its).slice(0, 5).map((it) => (hasKanji(it.jp) && Math.random() < 0.4 ? vocabEx.read(it, L) : vocabEx.produce(it, L)));
    const r3 = shuffle(its).slice(0, L.reading ? 4 : 3).map((it) => vocabEx.type(it));
    // Les explications de grammaire arrivent après la découverte des mots
    steps.push(...r1, ...m, ...g);
    exs = [...sents, ...shuffle([...r2, ...nums]), ...r3];
  } else if (L.kind === 'review' || L.kind === 'test') {
    const vocab = its.filter((x) => x.kind === 'vocab');
    const kanji = its.filter((x) => x.kind === 'kanji');
    const n = L.kind === 'test' ? 20 : 15;
    const parts = [
      ...shuffle(vocab).slice(0, 4).map((it) => vocabEx.produce(it, L)),
      ...shuffle(vocab).slice(0, 2).map((it) => (tts ? vocabEx.listen(it, L) : vocabEx.meaning(it, L))),
      ...shuffle(vocab.filter((x) => hasKanji(x.jp))).slice(0, 2).map((it) => vocabEx.read(it, L)),
      ...shuffle(kanji).slice(0, 2).map((it) => pick([kanjiEx.meaning, kanjiEx.fromMeaning, kanjiEx.reading])(it, L)),
      ...sentenceRound(L.sentences, L.kind === 'test' ? 6 : 4, L.sentences),
      ...(L.kind === 'test' ? numberRound({ kind: 'mix' }, 2) : L.numbers ? numberRound(L.numbers) : []),
    ];
    exs = shuffle(parts);
    const typing = shuffle(vocab).slice(0, 3).map((it) => vocabEx.type(it));
    exs = [...exs.slice(0, n - typing.length - (L.kind === 'test' ? 0 : 1)), ...typing];
    if (L.kind === 'review' && vocab.length >= 3) exs.splice(2, 0, match(shuffle(vocab).slice(0, 5)));
  }
  return { lesson: L, steps: [...steps, ...exs], isTest: L.kind === 'test' };
}

// Exercice de remplacement quand une réponse est fausse (même item, autre forme)
export function retryOf(ex) { return { ...ex, retry: true, options: ex.options ? shuffle(ex.options) : ex.options, tiles: ex.tiles ? shuffle(ex.tiles) : ex.tiles }; }
