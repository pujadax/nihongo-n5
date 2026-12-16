// Kanji : sens, lectures on (katakana) et kun (hiragana), moyen mnémotechnique, mots d'exemple.
export const KANJI = {
  '人': { fr: 'personne', on: 'ジン・ニン', kun: 'ひと', mn: 'Une personne qui marche, les deux jambes écartées.',
    ex: [['{人|ひと}', 'personne'], ['{日本人|にほんじん}', 'Japonais(e)'], ['{三人|さんにん}', 'trois personnes']] },
  '日': { fr: 'jour, soleil', on: 'ニチ・ジツ', kun: 'ひ・か', mn: 'Le soleil, dessiné en carré avec un trait au milieu.',
    ex: [['{日本|にほん}', 'Japon (« l’origine du soleil »)'], ['{毎日|まいにち}', 'tous les jours'], ['{日|ひ}', 'jour, soleil']] },
  '本': { fr: 'livre, origine', on: 'ホン', kun: 'もと', mn: 'Un arbre (木) avec un trait à sa base : la racine, l’origine. Et les livres sont faits de bois.',
    ex: [['{本|ほん}', 'livre'], ['{日本|にほん}', 'Japon']] },
  '私': { fr: 'je, moi ; privé', on: 'シ', kun: 'わたし', mn: 'Une céréale (禾) et un coude replié (ム) : je garde ma part de récolte pour moi !',
    ex: [['{私|わたし}', 'je, moi']] },
  '学': { fr: 'étudier', on: 'ガク', kun: 'まな(ぶ)', mn: 'Un enfant (子) sous le toit de l’école, des étincelles de savoir au-dessus.',
    ex: [['{学生|がくせい}', 'étudiant(e)'], ['{大学|だいがく}', 'université']] },
  '生': { fr: 'vie, naître', on: 'セイ・ショウ', kun: 'い(きる)・う(まれる)', mn: 'Une pousse qui sort de terre : la vie.',
    ex: [['{学生|がくせい}', 'étudiant(e)'], ['{先生|せんせい}', 'professeur']] },
  '先': { fr: 'avant, précédent', on: 'セン', kun: 'さき', mn: 'Des pieds qui avancent devant les autres : en premier.',
    ex: [['{先生|せんせい}', 'professeur (« né avant »)'], ['{先週|せんしゅう}', 'la semaine dernière']] },
  '名': { fr: 'nom', on: 'メイ・ミョウ', kun: 'な', mn: 'Le soir (夕), dans le noir, on crie son nom avec la bouche (口).',
    ex: [['{名前|なまえ}', 'nom'], ['{有名|ゆうめい}', 'célèbre']] },

  '何': { fr: 'quoi', on: 'カ', kun: 'なに・なん', mn: 'Une personne (亻) qui porte une boîte : « Qu’est-ce qu’il y a dedans ? »',
    ex: [['{何|なん}ですか', 'qu’est-ce que c’est ?'], ['{何時|なんじ}', 'quelle heure ?'], ['{何人|なにじん}', 'quelle nationalité ?']] },
  '車': { fr: 'voiture, véhicule', on: 'シャ', kun: 'くるま', mn: 'Un chariot vu de dessus : un essieu et ses deux roues.',
    ex: [['{車|くるま}', 'voiture'], ['{電車|でんしゃ}', 'train']] },
  '語': { fr: 'langue, mot', on: 'ゴ', kun: 'かた(る)', mn: 'Les paroles (言) de cinq (五) bouches (口) : une langue.',
    ex: [['{日本語|にほんご}', 'japonais (langue)'], ['{英語|えいご}', 'anglais (langue)']] },
  '話': { fr: 'parler, histoire', on: 'ワ', kun: 'はな(す)・はなし', mn: 'Des paroles (言) et une langue (舌) : on parle.',
    ex: [['{電話|でんわ}', 'téléphone'], ['{話|はなし}', 'histoire, conversation']] },
  '電': { fr: 'électricité', on: 'デン', kun: '—', mn: 'La pluie (雨) et un éclair qui frappe une rizière (田) : l’électricité.',
    ex: [['{電話|でんわ}', 'téléphone'], ['{電車|でんしゃ}', 'train']] },

  '百': { fr: 'cent', on: 'ヒャク', kun: '—', mn: 'Un (一) posé sur « blanc » (白) : cent.',
    ex: [['{百|ひゃく}', '100'], ['{三百|さんびゃく}', '300'], ['{百円|ひゃくえん}', '100 yens']] },
  '千': { fr: 'mille', on: 'セン', kun: 'ち', mn: 'Un dix (十) coiffé d’un petit trait penché : mille.',
    ex: [['{千|せん}', '1 000'], ['{三千|さんぜん}', '3 000']] },
  '万': { fr: 'dix mille', on: 'マン・バン', kun: '—', mn: 'Une table au pied tordu, qui plie sous dix mille objets.',
    ex: [['{一万円|いちまんえん}', '10 000 yens'], ['{万|まん}', '10 000']] },
  '円': { fr: 'yen ; cercle', on: 'エン', kun: 'まる(い)', mn: 'Une caisse enregistreuse vue de face.',
    ex: [['{円|えん}', 'yen'], ['{百円|ひゃくえん}', '100 yens']] },
  '時': { fr: 'heure, temps', on: 'ジ', kun: 'とき', mn: 'Le soleil (日) et un temple (寺) : au temple, on sonne les heures.',
    ex: [['{何時|なんじ}', 'quelle heure ?'], ['{時計|とけい}', 'montre, horloge'], ['{三時|さんじ}', '3 heures']] },
  '分': { fr: 'minute ; partager', on: 'フン・ブン', kun: 'わ(かる)', mn: 'Un sabre (刀) qui coupe en deux (八) : on découpe le temps en minutes.',
    ex: [['{五分|ごふん}', '5 minutes'], ['{分|わ}かります', 'je comprends']] },
  '半': { fr: 'moitié', on: 'ハン', kun: 'なか(ば)', mn: 'Un long trait vertical qui coupe tout en deux : la moitié.',
    ex: [['{半|はん}', 'et demie'], ['{三時半|さんじはん}', '3 h 30']] },
  '今': { fr: 'maintenant', on: 'コン', kun: 'いま', mn: 'Un toit au-dessus d’une aiguille d’horloge : l’heure qu’il est maintenant.',
    ex: [['{今|いま}', 'maintenant'], ['{今日|きょう}', 'aujourd’hui']] },
};

// Liste de référence des ~100 kanji du JLPT N5 (pour mesurer la couverture).
export const N5_KANJI = [...new Set((
  '一二三四五六七八九十百千万円' +
  '日月火水木金土年時分半今午前後週毎' +
  '上下中外右左東西南北' +
  '人男女子父母友名' +
  '学校生先何本語国' +
  '山川天気雨' +
  '電車駅道店社会' +
  '書読聞話言見行来出入食飲買休立' +
  '高安新古長大小白多少' +
  '間私口目耳手足'
).split(''))];

export const N5_VOCAB_TARGET = 800;
export const N5_GRAMMAR_TARGET = 80;
