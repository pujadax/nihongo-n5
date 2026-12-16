// « Lire au Japon » : enseignes, panneaux et noms connus, dans des polices variées.
// Les enseignes sont recréées (pas de vrais logos) avec des polices libres (SIL Open Font License).

// Polices (fichiers dans /fonts, réduits aux caractères utilisés par l'app)
export const FONTS = {
  sys: { label: 'Gothique (standard)', family: 'var(--jp)' },
  min: { label: 'Mincho (avec empattements)', family: "'N5 Mincho'", file: 'Shippori Mincho', weight: 700 },
  brush: { label: 'Pinceau', family: "'N5 Brush'", file: 'Yuji Syuku' },
  marker: { label: 'Feutre', family: "'N5 Marker'", file: 'Yusei Magic' },
  pen: { label: 'Écriture à la main', family: "'N5 Pen'", file: 'Klee One', weight: 600 },
  round: { label: 'Gothique arrondie', family: "'N5 Round'", file: 'Zen Maru Gothic', weight: 700 },
  pop: { label: 'Manuscrite « kawaii »', family: "'N5 Pop'", file: 'Hachi Maru Pop' },
  heavy: { label: 'Gothique très grasse', family: "'N5 Heavy'", file: 'Dela Gothic One' },
  pixel: { label: 'Pixel rétro', family: "'N5 Pixel'", file: 'DotGothic16' },
  reggae: { label: 'Affiche', family: "'N5 Reggae'", file: 'Reggae One' },
  potta: { label: 'Pinceau pop', family: "'N5 Potta'", file: 'Potta One' },
};

// Décors et polices qu'on y rencontre
export const SCENES = {
  station: { fonts: ['sys', 'round', 'min'] },
  exit: { fonts: ['sys', 'heavy', 'round'] },
  door: { fonts: ['sys', 'round', 'heavy'] },
  wcm: { fonts: ['sys', 'round', 'min'] },
  wcf: { fonts: ['sys', 'round', 'min'] },
  ban: { fonts: ['sys', 'heavy', 'round'] },
  wood: { fonts: ['brush', 'min', 'potta'], vertical: true },
  noren: { fonts: ['brush', 'potta', 'min'], vertical: true },
  neon: { fonts: ['round', 'pop', 'reggae', 'pixel'] },
  paper: { fonts: ['pen', 'marker', 'pop'] },
  poster: { fonts: ['heavy', 'reggae', 'potta', 'pop', 'pixel', 'marker'] },
};

// [texte de l'enseigne, japonais (furigana), français, décors, options]
export const SIGN_LESSONS = [
  { id: 'rue-1', title: 'Se repérer', signs: [
    ['出口', '{出口|でぐち}', 'sortie', ['station', 'exit']],
    ['入口', '{入口|いりぐち}', 'entrée', ['station', 'door']],
    ['駅', '{駅|えき}', 'gare', ['station']],
    ['お手洗い', 'お{手洗|てあら}い', 'toilettes', ['station', 'wood']],
    ['男', '{男|おとこ}', 'hommes (toilettes)', ['wcm']],
    ['女', '{女|おんな}', 'femmes (toilettes)', ['wcf']],
    ['押', '{押|お}す', 'pousser (sur une porte)', ['door'], { note: 'Sur les portes, on écrit juste le kanji 押. Le verbe complet est 押す (osu).' }],
    ['引', '{引|ひ}く', 'tirer (sur une porte)', ['door'], { note: 'Sur les portes, on écrit juste le kanji 引. Le verbe complet est 引く (hiku).' }],
    ['禁煙', '{禁煙|きんえん}', 'non-fumeur', ['ban']],
  ] },
  { id: 'rue-2', title: 'Boutiques et restos', signs: [
    ['営業中', '{営業中|えいぎょうちゅう}', 'ouvert', ['wood', 'neon', 'paper']],
    ['準備中', '{準備中|じゅんびちゅう}', 'fermé (en préparation)', ['wood', 'paper']],
    ['すし', 'すし', 'sushi', ['noren', 'wood']],
    ['本屋', '{本屋|ほんや}', 'librairie', ['wood', 'station']],
    ['薬', '{薬|くすり}', 'médicaments (pharmacie)', ['neon', 'poster']],
    ['喫茶店', '{喫茶店|きっさてん}', 'café, salon de thé', ['wood', 'neon']],
    ['コンビニ', 'コンビニ', 'supérette (konbini)', ['neon', 'poster']],
    ['いらっしゃいませ', 'いらっしゃいませ', 'bienvenue (accueil en magasin)', ['paper', 'poster']],
  ] },
  { id: 'rue-menu', title: 'Au menu', signs: [
    ['ラーメン', 'ラーメン', 'ramen (soupe de nouilles)', ['noren', 'neon', 'poster']],
    ['うどん', 'うどん', 'udon (grosses nouilles de blé)', ['noren', 'paper', 'wood']],
    ['そば', 'そば', 'soba (nouilles de sarrasin)', ['noren', 'wood', 'paper']],
    ['てんぷら', 'てんぷら', 'tempura (beignets)', ['wood', 'paper']],
    ['カレー', 'カレー', 'curry japonais', ['poster', 'paper']],
    ['おにぎり', 'おにぎり', 'onigiri (boulette de riz)', ['paper', 'poster']],
    ['やきとり', 'やきとり', 'yakitori (brochettes de poulet)', ['noren', 'neon', 'wood']],
    ['とんかつ', 'とんかつ', 'tonkatsu (porc pané)', ['noren', 'paper']],
    ['みそしる', 'みそしる', 'soupe miso', ['paper', 'wood']],
  ] },
  { id: 'rue-3', title: 'Marques et pop culture', brand: true, signs: [
    ['マクドナルド', 'マクドナルド', 'McDonald’s', ['poster', 'neon'], { note: 'Les Japonais disent souvent マック (makku) en abrégé.' }],
    ['スターバックス', 'スターバックス', 'Starbucks', ['poster', 'neon'], { note: 'Abrégé en スタバ (sutaba).' }],
    ['セブンイレブン', 'セブンイレブン', '7-Eleven', ['poster', 'neon']],
    ['ユニクロ', 'ユニクロ', 'Uniqlo', ['poster']],
    ['トヨタ', 'トヨタ', 'Toyota', ['poster']],
    ['ポケモン', 'ポケモン', 'Pokémon', ['poster', 'neon'], { note: 'Abréviation de ポケットモンスター (« monstres de poche »).' }],
    ['ドラえもん', 'ドラえもん', 'Doraemon', ['poster'], { note: 'Mélange de katakana (ドラ) et de hiragana (えもん).' }],
    ['ディズニーランド', 'ディズニーランド', 'Disneyland', ['poster', 'neon'], { note: 'ディ note le son « di », qui n’existe pas en japonais traditionnel.' }],
  ] },
];

// Kana dont la forme change beaucoup selon la police
export const FONT_KANA = ['h:き', 'h:さ', 'h:そ', 'h:り', 'h:ふ', 'h:ゆ', 'h:ら', 'k:シ', 'k:ツ', 'k:ソ', 'k:ン'];
