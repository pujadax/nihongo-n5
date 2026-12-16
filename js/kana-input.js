// Conversion romaji → hiragana, à la manière d'un clavier japonais.
const M = {
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
  sa: 'さ', si: 'し', shi: 'し', su: 'す', se: 'せ', so: 'そ',
  ta: 'た', ti: 'ち', chi: 'ち', tu: 'つ', tsu: 'つ', te: 'て', to: 'と',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  ha: 'は', hi: 'ひ', hu: 'ふ', fu: 'ふ', he: 'へ', ho: 'ほ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
  la: 'ら', li: 'り', lu: 'る', le: 'れ', lo: 'ろ',
  wa: 'わ', wo: 'を',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  za: 'ざ', zi: 'じ', ji: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ',
  sha: 'しゃ', shu: 'しゅ', sho: 'しょ', she: 'しぇ',
  cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', che: 'ちぇ',
  ja: 'じゃ', ju: 'じゅ', jo: 'じょ', je: 'じぇ',
  xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ',
  xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', xtu: 'っ', xtsu: 'っ',
  '-': 'ー',
};
for (const [c, k] of [['k', 'き'], ['g', 'ぎ'], ['n', 'に'], ['h', 'ひ'], ['b', 'び'], ['p', 'ぴ'], ['m', 'み'], ['r', 'り'], ['s', 'し'], ['z', 'じ'], ['j', 'じ'], ['t', 'ち'], ['c', 'ち'], ['d', 'ぢ']]) {
  M[c + 'ya'] = k + 'ゃ'; M[c + 'yu'] = k + 'ゅ'; M[c + 'yo'] = k + 'ょ';
}

const VOWEL_Y = /[aiueoy]/;

// final = true : un « n » final devient ん
export function toKana(input, final = false) {
  const s = input.toLowerCase();
  let out = '';
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (!/[a-z'\-]/.test(c)) { out += c; i++; continue; }
    const nx = s[i + 1];
    if (c === 'n') {
      if (nx === undefined) { out += final ? 'ん' : 'n'; i++; continue; }
      if (nx === "'") { out += 'ん'; i += 2; continue; }
      if (nx === 'n') {
        const n2 = s[i + 2];
        if (n2 !== undefined && VOWEL_Y.test(n2)) { out += 'ん'; i += 1; continue; }
        out += 'ん'; i += 2; continue;
      }
      if (!VOWEL_Y.test(nx)) { out += 'ん'; i++; continue; }
    }
    if (nx && c === nx && /[bcdfghjkmpqrstvwxz]/.test(c)) { out += 'っ'; i++; continue; }
    if (c === 't' && nx === 'c' && s[i + 2] === 'h') { out += 'っ'; i++; continue; }
    let done = false;
    for (let L = 4; L >= 1; L--) {
      const sub = s.substr(i, L);
      if (M[sub]) { out += M[sub]; i += L; done = true; break; }
    }
    if (!done) { out += c; i++; }
  }
  return out;
}

// Branche la conversion sur un champ de saisie
export function attachKanaInput(input) {
  input.addEventListener('input', () => {
    const v = input.value;
    const k = toKana(v, false);
    if (k !== v) input.value = k;
  });
}
