// Lecture des nombres, heures et prix en japonais (hiragana)
const D = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];

function below10000(n) {
  const th = Math.floor(n / 1000), h = Math.floor((n % 1000) / 100), t = Math.floor((n % 100) / 10), u = n % 10;
  let out = '';
  if (th) out += th === 1 ? 'せん' : th === 3 ? 'さんぜん' : th === 8 ? 'はっせん' : D[th] + 'せん';
  if (h) out += h === 1 ? 'ひゃく' : h === 3 ? 'さんびゃく' : h === 6 ? 'ろっぴゃく' : h === 8 ? 'はっぴゃく' : D[h] + 'ひゃく';
  if (t) out += (t === 1 ? '' : D[t]) + 'じゅう';
  if (u) out += D[u];
  return out;
}

export function readNumber(n) {
  if (n === 0) return 'ぜろ';
  const man = Math.floor(n / 10000), rest = n % 10000;
  return (man ? below10000(man) + 'まん' : '') + (rest ? below10000(rest) : '');
}

const variants = (s, extra = []) => {
  const v = new Set([s, ...extra]);
  for (const x of [...v]) {
    v.add(x.replace(/なな/g, 'しち'));
    v.add(x.replace(/じゅっぷん/g, 'じっぷん'));
    v.add(x.replace(/はっぷん/g, 'はちふん'));
  }
  return [...v];
};

export const numberAnswers = (n) => variants(readNumber(n), n === 0 ? ['れい'] : []);

const H = ['', 'いちじ', 'にじ', 'さんじ', 'よじ', 'ごじ', 'ろくじ', 'しちじ', 'はちじ', 'くじ', 'じゅうじ', 'じゅういちじ', 'じゅうにじ'];
const MU = ['', 'いっぷん', 'にふん', 'さんぷん', 'よんぷん', 'ごふん', 'ろっぷん', 'ななふん', 'はっぷん', 'きゅうふん', 'じゅっぷん'];

function readMinutes(m) {
  if (m === 0) return '';
  if (m <= 10) return MU[m];
  const t = Math.floor(m / 10), u = m % 10;
  const tens = (t === 1 ? '' : D[t]) + 'じゅう';
  if (u === 0) return tens.replace(/じゅう$/, 'じゅっぷん');
  return tens + MU[u];
}

export function readTime(h, m) {
  return H[h] + (m === 30 ? 'はん' : readMinutes(m));
}
export function timeAnswers(h, m) {
  const extra = [];
  if (m === 30) extra.push(H[h] + readMinutes(30));
  if (h === 7) extra.push('ななじ' + (m === 30 ? 'はん' : readMinutes(m)));
  return variants(readTime(h, m), extra);
}
export const priceAnswers = (n) => variants(readNumber(n) + 'えん');
export const readPrice = (n) => readNumber(n) + 'えん';

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

export function randomNumber(min, max) {
  if (max <= 99) return rnd(min, max);
  // Nombres « ronds » mais variés, pour travailler les irrégularités
  const shapes = [
    () => rnd(1, 9) * 100 + rnd(0, 9) * 10,
    () => rnd(1, 9) * 1000 + rnd(0, 9) * 100,
    () => rnd(1, 9) * 100,
    () => rnd(1, 9) * 1000,
    () => rnd(1, 9) * 10000 + rnd(0, 9) * 1000,
  ];
  let n;
  do n = shapes[rnd(0, shapes.length - 1)](); while (n < min || n > max);
  return n;
}
export const randomTime = () => [rnd(1, 12), [0, 0, 5, 10, 15, 20, 30, 30, 40, 45, 50][rnd(0, 10)]];
export const randomPrice = () => [rnd(1, 9) * 10, rnd(1, 9) * 100 + rnd(0, 9) * 10, rnd(1, 9) * 1000, rnd(1, 9) * 1000 + rnd(1, 9) * 100, rnd(1, 3) * 10000][rnd(0, 4)];

export const fmtNumber = (n) => n.toLocaleString('fr-FR');
export const fmtTime = (h, m) => `${h}:${String(m).padStart(2, '0')}`;

// Nombres proches (pour les QCM)
export function nearNumbers(n, k = 3) {
  const set = new Set([n]);
  const s = String(n);
  const cands = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '0' && i === 0) continue;
    for (const d of '0123456789') if (d !== s[i] && !(i === 0 && d === '0')) cands.push(Number(s.slice(0, i) + d + s.slice(i + 1)));
  }
  cands.push(n * 10, Math.round(n / 10) || 1, n + (n < 100 ? 1 : 100));
  while (set.size < k + 1 && cands.length) {
    const c = cands.splice(Math.floor(Math.random() * cands.length), 1)[0];
    if (c > 0 && c < 100000) set.add(c);
  }
  set.delete(n);
  return [...set].slice(0, k);
}
