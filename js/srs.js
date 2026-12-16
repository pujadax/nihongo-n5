// Répétition espacée : algorithme FSRS (v4.5, paramètres par défaut), celui d'Anki.
const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const DECAY = -0.5, FACTOR = 19 / 81, RETENTION = 0.9, MAX_IVL = 3 * 365;
export const MIN = 60e3, HOUR = 3600e3, DAY = 86400e3;
const DAY_START_HOUR = 4; // la « journée » commence à 4 h du matin

const clampD = (d) => Math.min(10, Math.max(1, d));
const initD = (g) => clampD(W[4] - (g - 3) * W[5]);
const initS = (g) => Math.max(0.1, W[g - 1]);
const nextD = (d, g) => clampD(W[7] * initD(3) + (1 - W[7]) * (d - W[6] * (g - 3)));
export const retrievability = (t, s) => Math.pow(1 + (FACTOR * t) / s, DECAY);
const recallS = (d, s, r, g) =>
  s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
const forgetS = (d, s, r) => Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]));
const ivl = (s) => Math.min(MAX_IVL, Math.max(1, Math.round((s / FACTOR) * (Math.pow(RETENTION, 1 / DECAY) - 1))));

export function dayStart(t = Date.now()) {
  const d = new Date(t - DAY_START_HOUR * HOUR);
  d.setHours(DAY_START_HOUR, 0, 0, 0);
  return d.getTime();
}
const dueInDays = (now, days) => dayStart(now) + days * DAY;

// Carte créée à la fin d'une leçon : première révision le lendemain
export function cardFromLesson(hadError, now = Date.now()) {
  return {
    state: 'review', s: hadError ? initS(1) : initS(2), d: hadError ? initD(1) : initD(3),
    due: dueInDays(now, 1), last: now, reps: 1, lapses: 0, created: now,
  };
}

// Carte validée par le test de niveau : révisions étalées sur plusieurs jours
export function cardFromPlacement(spreadDays, now = Date.now()) {
  return {
    state: 'review', s: 4, d: initD(3), due: dueInDays(now, 1 + Math.floor(Math.random() * spreadDays)),
    last: now, reps: 1, lapses: 0, created: now, placed: true,
  };
}

// Calcule le résultat des 4 boutons pour une carte
export function preview(c, now = Date.now()) {
  const out = {};
  if (c.state === 'learning') {
    out[1] = { ...c, due: now + MIN };
    out[2] = { ...c, due: now + 6 * MIN };
    out[3] = { ...c, state: 'review', due: dueInDays(now, ivl(c.s)) };
    const s4 = Math.max(c.s * 2.5, c.s + 1);
    out[4] = { ...c, state: 'review', s: s4, due: dueInDays(now, Math.max(ivl(s4), ivl(c.s) + 1)) };
  } else {
    const t = Math.max(0, (now - c.last) / DAY);
    const r = retrievability(t, c.s);
    out[1] = { ...c, state: 'learning', s: forgetS(c.d, c.s, r), d: nextD(c.d, 1), lapses: c.lapses + 1, due: now + 5 * MIN };
    const s2 = recallS(c.d, c.s, r, 2), s3 = recallS(c.d, c.s, r, 3), s4 = recallS(c.d, c.s, r, 4);
    let i2 = ivl(s2), i3 = ivl(s3), i4 = ivl(s4);
    i2 = Math.min(i2, i3); i3 = Math.max(i3, i2 + 1); i4 = Math.max(i4, i3 + 1);
    out[2] = { ...c, s: s2, d: nextD(c.d, 2), due: dueInDays(now, i2) };
    out[3] = { ...c, s: s3, d: nextD(c.d, 3), due: dueInDays(now, i3) };
    out[4] = { ...c, s: s4, d: nextD(c.d, 4), due: dueInDays(now, i4) };
  }
  for (const g of [1, 2, 3, 4]) { out[g].reps = c.reps + 1; out[g].last = now; }
  return out;
}

export function fmtInterval(due, now = Date.now()) {
  const ms = due - now;
  if (ms < HOUR) return `${Math.max(1, Math.round(ms / MIN))} min`;
  const days = Math.round((due - dayStart(now)) / DAY);
  if (days < 1) return `${Math.round(ms / HOUR)} h`;
  if (days < 31) return `${days} j`;
  if (days < 365) return `${Math.round(days / 30)} mois`;
  return `${(days / 365).toFixed(1).replace('.', ',')} an${days >= 730 ? 's' : ''}`;
}

// Niveau de maîtrise d'une carte
export function level(c) {
  if (!c) return 0;           // pas encore vu
  if (c.state === 'learning' || c.s < 5) return 1; // en apprentissage
  if (c.s < 30) return 2;     // acquis
  return 3;                   // maîtrisé
}
export const LEVELS = ['Pas encore vu', 'En apprentissage', 'Acquis', 'Maîtrisé'];
