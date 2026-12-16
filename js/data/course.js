import { HIRA_ROWS, HIRA_DAKUTEN, HIRA_YOON, KATA_ROWS, KATA_DAKUTEN, KATA_YOON } from './kana.js';
import { KANJI } from './kanji.js';
import { GRAMMAR } from './grammar.js';
import { plain, kana } from '../text.js';
import { SIGN_LESSONS, FONT_KANA } from './signs.js';

// ---------------------------------------------------------------------------
// Contenu des unités. Vocabulaire : [japonais, français, options]
// Phrases : [japonais (mots séparés par des espaces), français]
// ---------------------------------------------------------------------------

const UNITS = [
  {
    id: 'u1', title: 'Unité 1 · Se présenter', sub: 'Saluer, dire qui on est, poser une question',
    lessons: [
      { id: 'u1-1', title: 'Saluer', kind: 'vocab', grammar: ['g1_greet'],
        vocab: [
          ['おはようございます', 'bonjour (le matin)'],
          ['こんにちは', 'bonjour (la journée)', { note: 'Le は final se prononce « wa ».' }],
          ['こんばんは', 'bonsoir', { note: 'Le は final se prononce « wa ».' }],
          ['さようなら', 'au revoir (adieu)'],
          ['ありがとうございます', 'merci (beaucoup)'],
          ['すみません', 'excusez-moi, pardon'],
        ] },
      { id: 'u1-2', title: 'Je suis…', kind: 'vocab', grammar: ['g1_wa_desu'],
        vocab: [
          ['{私|わたし}', 'je, moi'],
          ['はじめまして', 'enchanté(e) (1re rencontre)'],
          ['よろしくおねがいします', 'ravi(e) de vous connaître', { note: 'Littéralement « je compte sur votre bienveillance ». Se dit après s’être présenté.' }],
          ['{学生|がくせい}', 'étudiant(e)'],
          ['{先生|せんせい}', 'professeur'],
        ],
        sentences: [
          ['{私|わたし} は {学生|がくせい} です', 'Je suis étudiant(e).'],
          ['{私|わたし} は {先生|せんせい} です', 'Je suis professeur.'],
          ['はじめまして、 マリー です', 'Enchantée, je suis Marie.'],
          ['{私|わたし} は ルカ です。 よろしく おねがいします', 'Je suis Luca. Ravi de vous connaître.'],
          ['ケン さん は {学生|がくせい} です', 'Ken est étudiant.'],
        ] },
      { id: 'u1-3', title: 'Métiers et pays', kind: 'vocab', grammar: ['g1_san'],
        vocab: [
          ['{会社員|かいしゃいん}', 'employé(e) de bureau'],
          ['{医者|いしゃ}', 'médecin'],
          ['{日本|にほん}', 'Japon'],
          ['{日本人|にほんじん}', 'Japonais(e)'],
          ['フランス', 'France'],
          ['フランス{人|じん}', 'Français(e)'],
        ],
        sentences: [
          ['ケン さん は {日本人|にほんじん} です', 'Ken est japonais.'],
          ['マリー さん は フランス{人|じん} です', 'Marie est française.'],
          ['{田中|たなか} さん は {会社員|かいしゃいん} です', 'M. Tanaka est employé de bureau.'],
          ['{鈴木|すずき} さん は {医者|いしゃ} です', 'Mme Suzuki est médecin.'],
          ['{私|わたし} は フランス{人|じん} です', 'Je suis français(e).'],
        ] },
      { id: 'u1-4', title: 'Négation et questions', kind: 'vocab', grammar: ['g1_ja', 'g1_ka'],
        vocab: [
          ['はい', 'oui'],
          ['いいえ', 'non'],
          ['そうです', 'c’est ça, oui'],
          ['ちがいます', 'non, ce n’est pas ça'],
          ['あなた', 'tu, vous'],
          ['{名前|なまえ}', 'nom'],
        ],
        sentences: [
          ['{私|わたし} は {先生|せんせい} じゃありません', 'Je ne suis pas professeur.'],
          ['ケン さん は {学生|がくせい} です か', 'Ken est-il étudiant ?'],
          ['はい、 そう です', 'Oui, c’est ça.'],
          ['あなた は {日本人|にほんじん} です か', 'Êtes-vous japonais(e) ?'],
          ['いいえ、 {日本人|にほんじん} じゃありません', 'Non, je ne suis pas japonais(e).'],
          ['マリー さん は {医者|いしゃ} じゃありません', 'Marie n’est pas médecin.'],
        ] },
      { id: 'u1-5', title: 'Kanji : 人 日 本 私', kind: 'kanji', kanji: ['人', '日', '本', '私'] },
      { id: 'u1-6', title: 'Kanji : 学 生 先 名', kind: 'kanji', kanji: ['学', '生', '先', '名'] },
      { id: 'u1-7', title: 'Révision de l’unité 1', kind: 'review' },
    ],
  },
  {
    id: 'u2', title: 'Unité 2 · Ceci, cela', sub: 'Désigner les objets, la possession, « aussi »',
    lessons: [
      { id: 'u2-1', title: 'Objets du quotidien', kind: 'vocab',
        vocab: [
          ['{本|ほん}', 'livre'],
          ['かばん', 'sac'],
          ['ペン', 'stylo'],
          ['{時計|とけい}', 'montre, horloge'],
          ['{傘|かさ}', 'parapluie'],
          ['{辞書|じしょ}', 'dictionnaire'],
        ] },
      { id: 'u2-2', title: 'これ・それ・あれ', kind: 'vocab', grammar: ['g2_kosoado'],
        vocab: [
          ['これ', 'ceci (près de moi)'],
          ['それ', 'cela (près de toi)'],
          ['あれ', 'cela (là-bas)'],
          ['どれ', 'lequel ?'],
          ['{何|なん}', 'quoi ?', { alt: ['なに'] }],
        ],
        sentences: [
          ['これ は {本|ほん} です', 'Ceci est un livre.'],
          ['それ は ペン です', 'Ça (près de toi), c’est un stylo.'],
          ['あれ は {時計|とけい} です', 'Ça, là-bas, c’est une horloge.'],
          ['これ は {何|なん} です か', 'Qu’est-ce que c’est ?'],
          ['それ は {辞書|じしょ} です', 'Ça, c’est un dictionnaire.'],
          ['あれ は {傘|かさ} じゃありません', 'Ça, là-bas, ce n’est pas un parapluie.'],
        ] },
      { id: 'u2-3', title: 'この・その・あの', kind: 'vocab', grammar: ['g2_kono'],
        vocab: [
          ['この', 'ce… -ci (+ nom)'],
          ['その', 'ce… (près de toi) (+ nom)'],
          ['あの', 'ce… là-bas (+ nom)'],
          ['どの', 'quel… ? (+ nom)'],
          ['{車|くるま}', 'voiture'],
          ['{電話|でんわ}', 'téléphone'],
          ['{新聞|しんぶん}', 'journal'],
          ['だれ', 'qui ?'],
        ],
        sentences: [
          ['この {車|くるま} は トヨタ です', 'Cette voiture est une Toyota.'],
          ['あの {人|ひと} は {先生|せんせい} です', 'Cette personne là-bas est professeur.'],
          ['あの {人|ひと} は だれ です か', 'Qui est cette personne là-bas ?'],
          ['この {本|ほん} は {辞書|じしょ} です', 'Ce livre est un dictionnaire.'],
          ['その {新聞|しんぶん} は {何|なん} です か', 'C’est quoi, ce journal ?'],
          ['どの {傘|かさ} です か', 'Quel parapluie ?'],
        ] },
      { id: 'u2-4', title: 'À qui ? の et も', kind: 'vocab', grammar: ['g2_no', 'g2_mo'],
        vocab: [
          ['{日本語|にほんご}', 'japonais (la langue)'],
          ['{英語|えいご}', 'anglais (la langue)'],
          ['{雑誌|ざっし}', 'magazine'],
          ['フランス{語|ご}', 'français (la langue)'],
        ],
        sentences: [
          ['これ は {私|わたし} の {本|ほん} です', 'C’est mon livre.'],
          ['それ は だれ の かばん です か', 'À qui est ce sac ?'],
          ['{先生|せんせい} の です', 'C’est celui du professeur.'],
          ['これ は {日本語|にほんご} の {本|ほん} です', 'C’est un livre de japonais.'],
          ['{私|わたし} も {学生|がくせい} です', 'Moi aussi, je suis étudiant(e).'],
          ['あれ は {英語|えいご} の {雑誌|ざっし} です', 'Ça, là-bas, c’est un magazine en anglais.'],
          ['この {時計|とけい} も ケン さん の です', 'Cette montre aussi est à Ken.'],
        ] },
      { id: 'u2-5', title: 'Kanji : 何 車 語 話 電', kind: 'kanji', kanji: ['何', '車', '語', '話', '電'] },
      { id: 'u2-6', title: 'Révision de l’unité 2', kind: 'review' },
    ],
  },
  {
    id: 'u3', title: 'Unité 3 · Nombres, heure, prix', sub: 'Compter, lire l’heure, faire des achats',
    lessons: [
      { id: 'u3-1', title: 'Nombres de 0 à 10', kind: 'vocab', grammar: ['g3_num'], numbers: { kind: 'n', max: 10, count: 4 },
        vocab: [
          ['ゼロ', 'zéro (0)', { alt: ['れい'] }],
          ['{一|いち}', 'un (1)'],
          ['{二|に}', 'deux (2)'],
          ['{三|さん}', 'trois (3)'],
          ['{四|よん}', 'quatre (4)', { alt: ['し'] }],
          ['{五|ご}', 'cinq (5)'],
          ['{六|ろく}', 'six (6)'],
          ['{七|なな}', 'sept (7)', { alt: ['しち'] }],
          ['{八|はち}', 'huit (8)'],
          ['{九|きゅう}', 'neuf (9)', { alt: ['く'] }],
          ['{十|じゅう}', 'dix (10)'],
        ] },
      { id: 'u3-2', title: 'De 11 à 99', kind: 'numbers', grammar: ['g3_tens'], numbers: { kind: 'n', min: 11, max: 99, count: 12 } },
      { id: 'u3-3', title: 'Centaines et milliers', kind: 'vocab', grammar: ['g3_big'], numbers: { kind: 'n', min: 100, max: 99999, count: 8 },
        vocab: [
          ['{百|ひゃく}', 'cent (100)'],
          ['{千|せん}', 'mille (1 000)'],
          ['{一万|いちまん}', 'dix mille (10 000)'],
        ] },
      { id: 'u3-4', title: 'Quelle heure est-il ?', kind: 'vocab', grammar: ['g3_ji'], numbers: { kind: 't', count: 5 },
        vocab: [
          ['{今|いま}', 'maintenant'],
          ['{何時|なんじ}', 'quelle heure ?'],
          ['{午前|ごぜん}', 'le matin, a.m.'],
          ['{午後|ごご}', 'l’après-midi, p.m.'],
          ['{半|はん}', 'et demie'],
        ],
        sentences: [
          ['{今|いま} {何時|なんじ} です か', 'Quelle heure est-il ?'],
          ['{三時|さんじ} です', 'Il est trois heures.'],
          ['{四時半|よじはん} です', 'Il est quatre heures et demie.'],
          ['{午前|ごぜん} {九時|くじ} です', 'Il est neuf heures du matin.'],
          ['{午後|ごご} {七時|しちじ} {十分|じゅっぷん} です', 'Il est 19 h 10.'],
        ] },
      { id: 'u3-5', title: 'Combien ça coûte ?', kind: 'vocab', grammar: ['g3_ikura'], numbers: { kind: 'p', count: 4 },
        vocab: [
          ['いくら', 'combien (prix) ?'],
          ['{円|えん}', 'yen'],
          ['ください', 'donnez-moi, s’il vous plaît'],
        ],
        sentences: [
          ['これ は いくら です か', 'Combien coûte ceci ?'],
          ['{三百円|さんびゃくえん} です', 'C’est 300 yens.'],
          ['この {傘|かさ} は {千円|せんえん} です', 'Ce parapluie coûte 1 000 yens.'],
          ['それ を ください', 'Donnez-moi ça, s’il vous plaît.'],
          ['この {時計|とけい} は いくら です か', 'Combien coûte cette montre ?'],
          ['{八千円|はっせんえん} です', 'C’est 8 000 yens.'],
        ] },
      { id: 'u3-6', title: 'Kanji : 百 千 万 円', kind: 'kanji', kanji: ['百', '千', '万', '円'] },
      { id: 'u3-7', title: 'Kanji : 時 分 半 今', kind: 'kanji', kanji: ['時', '分', '半', '今'] },
      { id: 'u3-8', title: 'Révision de l’unité 3', kind: 'review', numbers: { kind: 'mix', count: 3 } },
    ],
  },
];

// ---------------------------------------------------------------------------
// Construction du parcours complet
// ---------------------------------------------------------------------------

export const ITEMS = {};      // id -> item
export const LESSONS = {};    // id -> leçon
export const ORDER = [];      // ids des leçons dans l'ordre
export const SECTIONS = [];

function addKana(script, row) {
  const [c, r, mn, alt] = row;
  const id = (script === 'hira' ? 'h:' : 'k:') + c;
  if (!ITEMS[id]) ITEMS[id] = { id, kind: 'kana', script, char: c, romaji: r, mn: mn || '', alt: alt ? [alt] : [] };
  return id;
}

function kanaSection(script) {
  const H = script === 'hira';
  const rows = H ? HIRA_ROWS : KATA_ROWS;
  const lessons = rows.map((row, i) => ({
    id: `${script}-${i + 1}`, title: row.title, kind: 'kana', script,
    items: row.chars.map((ch) => addKana(script, ch)),
    grammar: i === 0 ? [H ? 'k_hira' : 'k_kata'] : [],
  }));
  lessons.push({
    id: `${script}-dk`, title: H ? 'が ざ だ ば ぱ' : 'ガ ザ ダ バ パ', kind: 'kana', script, intro: 'table',
    items: (H ? HIRA_DAKUTEN : KATA_DAKUTEN).map((ch) => addKana(script, [ch[0], ch[1], '', ch[2]])),
    grammar: ['k_dakuten'],
  });
  lessons.push({
    id: `${script}-yo`, title: H ? 'きゃ しゅ ちょ…' : 'キャ シュ チョ…', kind: 'kana', script, intro: 'table',
    items: (H ? HIRA_YOON : KATA_YOON).map((ch) => addKana(script, ch)),
    grammar: H ? ['k_yoon'] : [],
  });
  lessons.push(H ? {
    id: 'hira-words', title: 'Lire des mots', kind: 'vocab', reading: true,
    vocab: [
      ['ねこ', 'chat'], ['いぬ', 'chien'], ['さかな', 'poisson'], ['すし', 'sushi'],
      ['おかあさん', 'mère, maman'], ['おとうさん', 'père, papa'], ['きって', 'timbre'], ['ちょっと', 'un peu'],
    ],
  } : {
    id: 'kata-words', title: 'Lire des mots', kind: 'vocab', reading: true,
    vocab: [
      ['コーヒー', 'café'], ['テレビ', 'télévision'], ['パン', 'pain'], ['ホテル', 'hôtel'],
      ['レストラン', 'restaurant'], ['トイレ', 'toilettes'], ['カメラ', 'appareil photo'], ['パソコン', 'ordinateur'],
    ],
  });
  return {
    id: script, kanaSection: true,
    title: H ? 'Hiragana' : 'Katakana',
    sub: H ? 'L’alphabet de base : à apprendre en premier' : 'Pour les mots étrangers',
    lessons,
  };
}

function vocabId(jp) { return 'v:' + plain(jp); }

function register(section) {
  SECTIONS.push(section);
  for (const l of section.lessons) {
    l.section = section.id;
    if (l.vocab) {
      l.items = l.vocab.map(([jp, fr, o = {}]) => {
        const id = vocabId(jp);
        if (!ITEMS[id]) ITEMS[id] = { id, kind: 'vocab', jp, fr, kana: kana(jp), plain: plain(jp), alt: o.alt || [], note: o.note || '', lesson: l.id };
        if (o.sign) Object.assign(ITEMS[id], { sign: o.sign, brand: !!o.brand, signLesson: l.id }, o.note ? { note: o.note } : {}, l.kind === 'signs' ? { fr } : {});
        return id;
      });
    }
    if (l.kanji) {
      l.items = l.kanji.map((c) => {
        const id = 'kj:' + c;
        if (!ITEMS[id]) ITEMS[id] = { id, kind: 'kanji', char: c, ...KANJI[c], lesson: l.id };
        return id;
      });
    }
    l.items ||= [];
    for (const id of l.items) ITEMS[id].lesson ||= l.id;
    l.sentences = (l.sentences || []).map(([jp, fr]) => ({ jp, fr }));
    l.grammar ||= [];
    for (const g of l.grammar) if (!GRAMMAR[g]) console.warn('grammaire inconnue', g);
    LESSONS[l.id] = l;
    ORDER.push(l.id);
  }
  // Leçons de révision : tout le contenu de l'unité
  for (const l of section.lessons) {
    if (l.kind === 'review') {
      l.items = section.lessons.filter((x) => x !== l).flatMap((x) => x.items);
      l.sentences = section.lessons.filter((x) => x !== l).flatMap((x) => x.sentences);
    }
  }
}

register(kanaSection('hira'));
register(kanaSection('kata'));
register(UNITS[0]);
// Section « Lire au Japon » : enseignes et polices
register({
  id: 'rue', title: 'Lire au Japon', sub: 'Enseignes, marques et polices de caractères variées',
  lessons: [
    ...SIGN_LESSONS.map((L) => ({
      id: L.id, title: L.title, kind: 'signs', brand: !!L.brand,
      vocab: L.signs.map(([text, jp, fr, scenes, o = {}]) => [jp, fr, { ...o, sign: { text, scenes }, brand: !!L.brand }]),
    })),
    { id: 'rue-4', title: 'Les kana dans tous leurs états', kind: 'fonts', items: FONT_KANA, grammar: ['k_fonts'] },
  ],
});
UNITS.slice(1).forEach(register);
register({
  id: 'b1', title: 'Bilan · Bloc 1', sub: 'Test façon JLPT sur les unités 1 à 3',
  lessons: [{ id: 'b1-test', title: 'Test du bloc 1', kind: 'test', units: ['u1', 'u2', 'u3'] }],
});
// Le test reprend tout le contenu des unités 1 à 3
{
  const t = LESSONS['b1-test'];
  const units = SECTIONS.filter((s) => t.units.includes(s.id));
  t.items = [...new Set(units.flatMap((s) => s.lessons.filter((l) => l.kind !== 'review').flatMap((l) => l.items)))];
  t.sentences = units.flatMap((s) => s.lessons.filter((l) => l.kind !== 'review').flatMap((l) => l.sentences));
}

export const UPCOMING = [
  'Unité 4 · Lieux et existence (ここ・そこ, あります・います)',
  'Unité 5 · Manger et boire : les verbes en -ます, au restaurant',
  'Unité 6 · Le temps : jours, mois, hier, demain',
  'Unité 7 · Les adjectifs en -い et en -な',
  'Unités 8 à 25 · Forme en -て, envies, comparaisons, forme neutre…',
];

export const lessonIndex = (id) => ORDER.indexOf(id);

// Items introduits jusqu'à cette leçon incluse (pour choisir les distracteurs)
export function introducedUpTo(lessonId, pred = () => true) {
  const idx = lessonIndex(lessonId);
  const out = [];
  for (let i = 0; i <= idx; i++) {
    for (const id of LESSONS[ORDER[i]].items) if (pred(ITEMS[id]) && !out.includes(id)) out.push(id);
  }
  return out;
}

// Points de grammaire des unités (comptent pour la couverture N5)
export const UNIT_GRAMMAR = SECTIONS.filter((s) => !s.kanaSection).flatMap((s) => s.lessons.flatMap((l) => l.grammar));
