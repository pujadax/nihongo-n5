// Notation : {漢字|かんじ} pour les furigana ; les espaces séparent les mots.
const RE = /\{([^|}]+)\|([^}]+)\}/g;

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const plain = (s) => s.replace(RE, '$1').replace(/ /g, '');
export const kana = (s) => s.replace(RE, '$2').replace(/ /g, '');
export const hasKanji = (s) => /[\u4e00-\u9fff々]/.test(s);

// mode : 'always' | 'never' | 'auto' (auto = cache les furigana des kanji déjà acquis)
export function ruby(s, mode = 'always', known = null) {
  let out = '';
  let last = 0;
  s.replace(RE, (m, base, reading, idx) => {
    out += esc(s.slice(last, idx));
    let show = mode === 'always';
    if (mode === 'auto') show = !known || [...base].some((c) => hasKanji(c) && !known.has(c));
    out += show ? `<ruby>${esc(base)}<rt>${esc(reading)}</rt></ruby>` : esc(base);
    last = idx + m.length;
    return m;
  });
  out += esc(s.slice(last));
  return out.replace(/ /g, '');
}

export const tokens = (s) => s.split(' ').filter(Boolean);
export const endPunct = (s) => (/[。？！?!]$/.test(plain(s)) ? '' : '。');

// Kana → hiragana, sans ponctuation ni espaces (pour comparer les réponses)
export function normalize(s) {
  return s
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s、。，,．.!?！？「」〜~・]/g, '')
    .toLowerCase();
}
