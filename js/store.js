// Sauvegarde locale de la progression (sur l'appareil)
import { dayStart, DAY, level } from './srs.js';
import { ITEMS } from './data/course.js';
import { plain, hasKanji } from './text.js';

const KEY = 'nihongo-n5';
const defaults = () => ({
  v: 1, cards: {}, lessons: {}, xp: 0, days: {},
  settings: { furigana: 'auto', rate: 0.85, autoplay: true, goal: 30 },
  onboarded: false, created: Date.now(),
});

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.v === 1) return { ...defaults(), ...s, settings: { ...defaults().settings, ...s.settings } };
  } catch (e) { /* données illisibles : on repart de zéro */ }
  return defaults();
}

export const state = load();
let version = 0;
export const getVersion = () => version;

export function save() {
  version++;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.error(e); }
}

export function dayKey(t = Date.now()) {
  const d = new Date(dayStart(t));
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function logActivity({ xp = 0, reviews = 0, correct = 0, lessons = 0 }) {
  const k = dayKey();
  const d = (state.days[k] ||= { xp: 0, reviews: 0, correct: 0, lessons: 0 });
  d.xp += xp; d.reviews += reviews; d.correct += correct; d.lessons += lessons;
  state.xp += xp;
  save();
}

export const today = () => state.days[dayKey()] || { xp: 0, reviews: 0, correct: 0, lessons: 0 };

export function streak() {
  let n = 0;
  let t = Date.now();
  const active = (k) => state.days[k] && (state.days[k].xp > 0 || state.days[k].reviews > 0);
  if (!active(dayKey(t))) t -= DAY; // la série tient encore si on n'a pas encore joué aujourd'hui
  while (active(dayKey(t))) { n++; t -= DAY; }
  return n;
}

export function bestStreak() {
  const keys = Object.keys(state.days).filter((k) => state.days[k].xp > 0 || state.days[k].reviews > 0).sort();
  let best = 0, cur = 0, prev = null;
  for (const k of keys) {
    const d = new Date(k + 'T12:00:00').getTime();
    cur = prev !== null && Math.round((d - prev) / DAY) === 1 ? cur + 1 : 1;
    best = Math.max(best, cur);
    prev = d;
  }
  return best;
}

// ----- Cartes -----
export function cardIds(item) {
  return item.kind === 'vocab' ? [item.id + '#r', item.id + '#p'] : [item.id];
}
export const itemOfCard = (cid) => ITEMS[cid.replace(/#[rp]$/, '')];

export function itemLevel(item) {
  const cs = cardIds(item).map((c) => state.cards[c]).filter(Boolean);
  if (!cs.length) return 0;
  return Math.min(...cs.map(level));
}

export function dueCards(now = Date.now()) {
  return Object.entries(state.cards).filter(([id, c]) => c.due <= now && ITEMS[id.replace(/#[rp]$/, '')]).map(([id]) => id);
}

// Kanji déjà acquis (pour masquer leurs furigana en mode auto)
let knownCache = { v: -1, set: null };
export function knownKanji() {
  if (knownCache.v === version) return knownCache.set;
  const set = new Set();
  for (const [cid, c] of Object.entries(state.cards)) {
    if (level(c) < 2) continue;
    const it = itemOfCard(cid);
    if (!it) continue;
    if (it.kind === 'kanji') set.add(it.char);
    else if (it.kind === 'vocab' && cid.endsWith('#r')) for (const ch of plain(it.jp)) if (hasKanji(ch)) set.add(ch);
  }
  knownCache = { v: version, set };
  return set;
}

// ----- Sauvegarde / restauration -----
export function exportJSON() {
  return JSON.stringify({ app: 'nihongo-n5', exported: new Date().toISOString(), data: state });
}
export function importJSON(text) {
  const o = JSON.parse(text);
  const data = o && o.app === 'nihongo-n5' ? o.data : o;
  if (!data || data.v !== 1 || typeof data.cards !== 'object') throw new Error('Fichier non reconnu');
  for (const k of Object.keys(state)) delete state[k];
  Object.assign(state, { ...defaults(), ...data, settings: { ...defaults().settings, ...data.settings } });
  save();
}
export function resetAll() {
  for (const k of Object.keys(state)) delete state[k];
  Object.assign(state, defaults(), { onboarded: true });
  save();
}
