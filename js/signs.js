// Rendu des enseignes et des kana dans différentes polices
import { FONTS, SCENES } from './data/signs.js';
import { esc } from './text.js';

const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const fontStyle = (f) => `font-family:${FONTS[f].family}, var(--jp);font-weight:${FONTS[f].weight || 400}`;

// Choisit un décor et une police (en évitant si possible la police déjà vue)
export function randomLook(item, avoidFont) {
  const scene = pick(item.sign.scenes);
  const fonts = SCENES[scene].fonts.filter((f) => f !== avoidFont);
  return { scene, font: pick(fonts.length ? fonts : SCENES[scene].fonts) };
}

export function signHtml(item, look = randomLook(item), size = 'm') {
  const text = item.sign.text;
  const n = [...text].length;
  const fs = { s: 0.55, m: 1, l: 1.25 }[size] * (n <= 1 ? 64 : n <= 2 ? 56 : n <= 4 ? 44 : n <= 6 ? 34 : 27);
  const v = SCENES[look.scene].vertical ? ' v' : '';
  const pal = look.scene === 'poster' ? ` p${[...text].reduce((a, c) => a + c.charCodeAt(0), 0) % 5}` : '';
  return `<div class="sign s-${look.scene}${v}${pal}" style="${fontStyle(look.font)};font-size:${Math.round(fs)}px"><span>${esc(text)}</span></div>`;
}

// Même texte, dans plusieurs polices différentes
export function variantsHtml(item, exclude) {
  const all = [...new Set(item.sign.scenes.flatMap((s) => SCENES[s].fonts))].filter((f) => f !== exclude);
  const extra = ['pen', 'brush', 'heavy', 'pop', 'min'].filter((f) => !all.includes(f) && f !== exclude);
  return [...all, ...extra].slice(0, 4).map((f) => `<span class="variant" style="${fontStyle(f)}" title="${esc(FONTS[f].label)}">${esc(item.sign.text)}</span>`).join('');
}

export const FANCY = ['pen', 'brush', 'marker', 'pop', 'min', 'potta', 'round', 'pixel'];
export const kanaInFont = (char, font, cls = 'huge') => `<span class="jp ${cls}" style="${fontStyle(font)}">${esc(char)}</span>`;
export const fontLabel = (f) => FONTS[f].label;
export const randomFancy = (avoid) => pick(FANCY.filter((f) => f !== avoid));
