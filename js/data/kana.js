// Kana : [caractère, romaji, moyen mnémotechnique]
// Les lignes vides du tableau (null) servent seulement à l'affichage en grille.

export const HIRA_ROWS = [
  { id: 'a', title: 'あ い う え お', chars: [
    ['あ', 'a', 'Une croix et une grande boucle : un acrobate qui fait la roue.'],
    ['い', 'i', 'Deux petits traits côte à côte, comme deux « i ».'],
    ['う', 'u', 'Une bouche de profil, un petit trait au-dessus : « Ouh ! »'],
    ['え', 'e', 'Un échassier qui avance d’un pas, une plume sur la tête : « é ».'],
    ['お', 'o', 'Comme あ avec un petit trait en plus : « Oh ! Il a perdu un morceau. »'],
  ]},
  { id: 'k', title: 'か き く け こ', chars: [
    ['か', 'ka', 'Un « k » tracé vite, suivi d’un petit trait : « ka ».'],
    ['き', 'ki', 'Une clé (« key » en anglais) avec ses deux dents.'],
    ['く', 'ku', 'Le bec ouvert d’un coucou : « kou-kou ! »'],
    ['け', 'ke', 'Une porte de cage (« ke ») ouverte, avec un pilier à gauche.'],
    ['こ', 'ko', 'Deux coquillettes (« ko ») posées l’une au-dessus de l’autre.'],
  ]},
  { id: 's', title: 'さ し す せ そ', chars: [
    ['さ', 'sa', 'Un bonhomme qui saute (« sa ») par-dessus une barre.'],
    ['し', 'shi', 'Un hameçon : « Chut ! » (« chi »), le poisson approche.'],
    ['す', 'su', 'Un sucre d’orge (« sou ») qui pend au bout d’un fil.'],
    ['せ', 'se', 'Une étagère avec un livre qui dépasse : « C’est (« sé ») rangé ! »'],
    ['そ', 'so', 'Un zigzag puis une glissade : un soldat (« so ») sur un toboggan.'],
  ]},
  { id: 't', title: 'た ち つ て と', chars: [
    ['た', 'ta', 'Un « t » et un « a » collés : « ta ».'],
    ['ち', 'chi', 'Un chien (« tchi ») assis, vu de profil.'],
    ['つ', 'tsu', 'Une vague qui déferle : « tsunami ! »'],
    ['て', 'te', 'Un bras tendu qui dit bonjour (« te » veut dire « main »).'],
    ['と', 'to', 'Un orteil (« toe » en anglais) avec une épine plantée dedans.'],
  ]},
  { id: 'n', title: 'な に ぬ ね の', chars: [
    ['な', 'na', 'Une croix et un nœud : le mât et la voile d’un navire (« na »).'],
    ['に', 'ni', 'Une barre et deux traits : on y lit presque « ni ».'],
    ['ぬ', 'nu', 'Des nouilles (« nou ») enroulées, avec une boucle au bout.'],
    ['ね', 'ne', 'Un chat (« neko ») qui enroule sa queue.'],
    ['の', 'no', 'Un panneau de sens interdit : « No ! »'],
  ]},
  { id: 'h', title: 'は ひ ふ へ ほ', chars: [
    ['は', 'ha', 'Un « h » et un « a » côte à côte : « ha ». Comme particule, il se lit « wa ».'],
    ['ひ', 'hi', 'Un grand sourire : « Hi hi ! »'],
    ['ふ', 'fu', 'Le mont Fuji (« fou ») avec ses nuages autour.'],
    ['へ', 'he', 'Une petite colline : « Hé ! » on monte, on descend.'],
    ['ほ', 'ho', 'Comme は avec un toit en plus : le père Noël descend la cheminée, « Ho ho ho ! »'],
  ]},
  { id: 'm', title: 'ま み む め も', chars: [
    ['ま', 'ma', 'Un mât (« ma ») avec deux voiles et une ancre en bas.'],
    ['み', 'mi', 'Comme le nombre 21 penché : à 21 ans, on est à mi-chemin.'],
    ['む', 'mu', 'Une vache qui fait « Meuh ! » (« mou »), la queue en l’air.'],
    ['め', 'me', 'Un œil (« me » veut dire « œil ») avec une larme. Ne pas confondre avec ぬ.'],
    ['も', 'mo', 'Un hameçon avec deux appâts : encore plus (« mo ») de poissons !'],
  ]},
  { id: 'y', title: 'や ゆ よ', chars: [
    ['や', 'ya', 'Un yak avec ses grandes cornes.'],
    ['ゆ', 'yu', 'Un poisson traversé par une ligne : « You-pi ! » crie le pêcheur.'],
    ['よ', 'yo', 'Un yo-yo qui pend au bout d’un doigt.'],
  ]},
  { id: 'r', title: 'ら り る れ ろ', chars: [
    ['ら', 'ra', 'Un rat (« ra ») accroupi, une oreille dressée.'],
    ['り', 'ri', 'Deux traits comme deux rivières (« ri ») qui coulent.'],
    ['る', 'ru', 'Une route (« rou ») qui finit par une boucle.'],
    ['れ', 're', 'Un homme qui fait une révérence (« ré »), la jambe tendue.'],
    ['ろ', 'ro', 'Comme る mais sans boucle : la route (« ro ») s’arrête net.'],
  ]},
  { id: 'w', title: 'わ を ん', chars: [
    ['わ', 'wa', 'Comme ね mais sans queue : le chat a perdu sa queue, « Wa ! »'],
    ['を', 'wo', 'Un bonhomme qui tombe à l’eau : « Whoa ! » Se prononce « o » ; ne sert que de particule.'],
    ['ん', 'n', 'Un « n » écrit à la main. C’est le seul son sans voyelle.'],
  ]},
];

export const HIRA_DAKUTEN = [
  ['が', 'ga'], ['ぎ', 'gi'], ['ぐ', 'gu'], ['げ', 'ge'], ['ご', 'go'],
  ['ざ', 'za'], ['じ', 'ji'], ['ず', 'zu'], ['ぜ', 'ze'], ['ぞ', 'zo'],
  ['だ', 'da'], ['ぢ', 'ji', 'di'], ['づ', 'zu', 'du'], ['で', 'de'], ['ど', 'do'],
  ['ば', 'ba'], ['び', 'bi'], ['ぶ', 'bu'], ['べ', 'be'], ['ぼ', 'bo'],
  ['ぱ', 'pa'], ['ぴ', 'pi'], ['ぷ', 'pu'], ['ぺ', 'pe'], ['ぽ', 'po'],
];

const YOON_BASE = [
  ['き', 'ky'], ['し', 'sh'], ['ち', 'ch'], ['に', 'ny'], ['ひ', 'hy'],
  ['み', 'my'], ['り', 'ry'], ['ぎ', 'gy'], ['じ', 'j'], ['び', 'by'], ['ぴ', 'py'],
];
export const HIRA_YOON = YOON_BASE.flatMap(([c, r]) => [
  [c + 'ゃ', r + 'a'], [c + 'ゅ', r + 'u'], [c + 'ょ', r + 'o'],
]);

export const KATA_ROWS = [
  { id: 'a', title: 'ア イ ウ エ オ', chars: [
    ['ア', 'a', 'Une hache : un manche et une lame recourbée.'],
    ['イ', 'i', 'Un trait penché qui s’appuie contre un pilier.'],
    ['ウ', 'u', 'Comme う avec un toit : « Ouh ! » crie-t-on dans la maison.'],
    ['エ', 'e', 'Une poutre en « I » couchée : un échafaudage (« é »).'],
    ['オ', 'o', 'Un bonhomme qui lève un bras : « Oh ! »'],
  ]},
  { id: 'k', title: 'カ キ ク ケ コ', chars: [
    ['カ', 'ka', 'Comme か, sans le petit trait.'],
    ['キ', 'ki', 'Comme き en plus simple : une clé à deux dents.'],
    ['ク', 'ku', 'Le bec d’un coucou, coiffé d’un chapeau.'],
    ['ケ', 'ke', 'Un « K » penché.'],
    ['コ', 'ko', 'Le coin (« ko ») d’une boîte.'],
  ]},
  { id: 's', title: 'サ シ ス セ ソ', chars: [
    ['サ', 'sa', 'Comme さ, mais avec deux piliers.'],
    ['シ', 'shi', 'Deux traits empilés à gauche, un long trait qui MONTE depuis le bas. Ne pas confondre avec ツ.'],
    ['ス', 'su', 'Un skieur (« sou ») qui dévale la pente.'],
    ['セ', 'se', 'Comme せ : une étagère.'],
    ['ソ', 'so', 'Deux traits ; le long trait DESCEND depuis le haut. Ne pas confondre avec ン.'],
  ]},
  { id: 't', title: 'タ チ ツ テ ト', chars: [
    ['タ', 'ta', 'Comme ク avec un petit trait à l’intérieur.'],
    ['チ', 'chi', 'Le kanji 千 (mille) penché : « tchi ».'],
    ['ツ', 'tsu', 'Deux petits traits en haut, un long trait qui DESCEND : une vague, comme つ.'],
    ['テ', 'te', 'Un « T » coiffé d’un toit.'],
    ['ト', 'to', 'Un poteau avec une branche : un totem.'],
  ]},
  { id: 'n', title: 'ナ ニ ヌ ネ ノ', chars: [
    ['ナ', 'na', 'Une croix penchée : le mât d’un navire.'],
    ['ニ', 'ni', 'Deux traits : « ni » veut dire « deux » (二).'],
    ['ヌ', 'nu', 'Des baguettes qui attrapent des nouilles.'],
    ['ネ', 'ne', 'Un chat (« neko ») assis, la queue sur le côté.'],
    ['ノ', 'no', 'Un seul trait qui balaie : « No ! »'],
  ]},
  { id: 'h', title: 'ハ ヒ フ ヘ ホ', chars: [
    ['ハ', 'ha', 'Deux traits qui s’écartent : un éclat de rire, « Ha ! »'],
    ['ヒ', 'hi', 'Une cuillère : « Hi hi », c’est l’heure de manger.'],
    ['フ', 'fu', 'Comme ふ en plus simple : la pente du mont Fuji.'],
    ['ヘ', 'he', 'Identique à へ.'],
    ['ホ', 'ho', 'Une croix et deux petits traits : un sapin de Noël, « Ho ho ho ! »'],
  ]},
  { id: 'm', title: 'マ ミ ム メ モ', chars: [
    ['マ', 'ma', 'Une tête de mammouth (« ma ») vue de face.'],
    ['ミ', 'mi', 'Trois traits : « mi » comme « mittsu » (trois).'],
    ['ム', 'mu', 'Un gros nez de vache qui fait « Meuh ! »'],
    ['メ', 'me', 'Une croix sur un œil (« me »).'],
    ['モ', 'mo', 'Comme も, avec un trait de plus en haut.'],
  ]},
  { id: 'y', title: 'ヤ ユ ヨ', chars: [
    ['ヤ', 'ya', 'Comme や en plus simple : un yak.'],
    ['ユ', 'yu', 'Un « U » (« you ») carré et couché.'],
    ['ヨ', 'yo', 'Un « E » à l’envers : « Yo ! »'],
  ]},
  { id: 'r', title: 'ラ リ ル レ ロ', chars: [
    ['ラ', 'ra', 'Comme ら, avec un toit plat.'],
    ['リ', 'ri', 'Comme り : deux rivières.'],
    ['ル', 'ru', 'Deux jambes qui courent sur la route.'],
    ['レ', 're', 'Un « L » penché.'],
    ['ロ', 'ro', 'Un carré : la tête d’un robot (« ro »).'],
  ]},
  { id: 'w', title: 'ワ ヲ ン', chars: [
    ['ワ', 'wa', 'Comme ウ sans le petit trait du haut.'],
    ['ヲ', 'wo', 'Très rare en katakana. Se lit « o ».'],
    ['ン', 'n', 'Comme ソ, mais le long trait MONTE depuis le bas.'],
  ]},
];

const toKata = (s) => s.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
export const KATA_DAKUTEN = HIRA_DAKUTEN.map(([c, ...r]) => [toKata(c), ...r]);
export const KATA_YOON = HIRA_YOON.map(([c, r]) => [toKata(c), r]);

// Grille d'affichage (null = case vide)
export const GRID_BASIC = [
  ['a', 'i', 'u', 'e', 'o'],
  ['ka', 'ki', 'ku', 'ke', 'ko'],
  ['sa', 'shi', 'su', 'se', 'so'],
  ['ta', 'chi', 'tsu', 'te', 'to'],
  ['na', 'ni', 'nu', 'ne', 'no'],
  ['ha', 'hi', 'fu', 'he', 'ho'],
  ['ma', 'mi', 'mu', 'me', 'mo'],
  ['ya', null, 'yu', null, 'yo'],
  ['ra', 'ri', 'ru', 're', 'ro'],
  ['wa', null, null, null, 'wo'],
  ['n', null, null, null, null],
];
