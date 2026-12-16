// Points de grammaire et notes. Les exemples utilisent la notation {漢字|かな} pour les furigana.
// Dans les exemples, les espaces séparent les mots ; ils ne sont pas affichés.

export const GRAMMAR = {
  // ---------- Kana ----------
  k_hira: {
    title: 'Les hiragana',
    html: `<p>Le japonais s’écrit avec trois systèmes : les <b>hiragana</b>, les <b>katakana</b> et les <b>kanji</b>.</p>
<p>Les hiragana (46 signes de base) notent chacun une syllabe. Ils servent aux mots japonais, aux terminaisons et aux particules. C’est la base de tout : on les apprend en premier.</p>
<p>Le <b>romaji</b> (l’écriture en lettres latines) n’est qu’une béquille pour démarrer. Dès que tu connais les kana, l’app ne l’affiche plus.</p>
<h4>Prononciation (pour un francophone)</h4>
<ul>
<li><b>u</b> se dit « ou » : <i>su</i> = « sou »</li>
<li><b>e</b> se dit « é » : <i>se</i> = « sé »</li>
<li><b>shi</b> = « chi », <b>chi</b> = « tchi », <b>tsu</b> = « tsou », <b>fu</b> = un « fou » soufflé</li>
<li><b>r</b> est un r très léger, entre r et l</li>
<li><b>h</b> est toujours aspiré, comme en anglais</li>
</ul>
<p>Conseil : à chaque nouveau signe, lis le moyen mnémotechnique et écoute le son.</p>`,
  },
  k_dakuten: {
    title: 'Les signes ゛ et ゜',
    html: `<p>Deux petits signes en haut à droite modifient le son d’un kana :</p>
<ul>
<li><b>゛</b> (<i>dakuten</i>, deux traits) rend le son sonore : か <b>ka</b> → が <b>ga</b>, さ <b>sa</b> → ざ <b>za</b>, た <b>ta</b> → だ <b>da</b>, は <b>ha</b> → ば <b>ba</b>.</li>
<li><b>゜</b> (<i>handakuten</i>, petit rond) ne s’ajoute qu’à la série は : は <b>ha</b> → ぱ <b>pa</b>.</li>
</ul>
<p>À noter : <b>じ</b> se dit « dji » et <b>ず</b> « zou ». ぢ et づ se prononcent pareil mais sont rares.</p>
<p>Ce ne sont pas de nouveaux signes à mémoriser : il suffit de retenir la règle.</p>`,
  },
  k_yoon: {
    title: 'Sons combinés, petit っ, voyelles longues',
    html: `<h4>Les sons combinés</h4>
<p>Un kana en <i>-i</i> suivi d’un <b>petit</b> ゃ, ゅ ou ょ forme une seule syllabe : き + ゃ = <b>きゃ</b> « kya », し + ょ = <b>しょ</b> « sho », ち + ゅ = <b>ちゅ</b> « tchou ».</p>
<p>Compare : <span class="jp">きや</span> (ki-ya, deux syllabes) et <span class="jp">きゃ</span> (kya, une syllabe).</p>
<h4>Le petit っ</h4>
<p>Un <b>petit っ</b> double la consonne qui suit : on marque un court arrêt. <span class="jp">きって</span> « kitte » (timbre), <span class="jp">がっこう</span> « gakkou » (école).</p>
<h4>Les voyelles longues</h4>
<p>Une voyelle peut durer deux temps : <span class="jp">おかあさん</span> (o-ka-a-san, maman). Le son <b>ou</b> long s’écrit souvent う : <span class="jp">がっこう</span>. Le son <b>o</b> long aussi : <span class="jp">ありがとう</span>.</p>
<p><b>Pour taper dans l’app :</b> double la consonne pour っ (« kitte »). Tape « nn » pour ん si besoin.</p>`,
  },
  k_kata: {
    title: 'Les katakana',
    html: `<p>Les katakana notent <b>les mêmes sons</b> que les hiragana, avec des formes plus anguleuses.</p>
<p>Ils servent surtout aux <b>mots étrangers</b> (<span class="jp">フランス</span> France, <span class="jp">コーヒー</span> café), aux noms étrangers (<span class="jp">マリー</span>) et aux onomatopées.</p>
<p>Le trait <b>ー</b> allonge la voyelle précédente : <span class="jp">コーヒー</span> « kôhî ».</p>
<p>Attention aux paires piégeuses : <b>シ / ツ</b> et <b>ソ / ン</b>. Pour シ et ン, le dernier trait <b>monte</b>. Pour ツ et ソ, il <b>descend</b>.</p>`,
  },

  k_fonts: {
    title: 'Un même kana, plusieurs visages',
    html: `<p>Comme en français, la forme des lettres change selon la police : manuscrite, au pinceau, « mincho » (avec empattements, celle des livres)…</p>
<p>Certains kana changent beaucoup. En écriture manuscrite et dans beaucoup de polices :</p>
<ul>
<li><b>き</b> et <b>さ</b> : le dernier trait est souvent <b>détaché</b> (き s’écrit alors un peu comme « ｷ » + « し »).</li>
<li><b>そ</b> a deux formes : d’un seul trait en zigzag, ou avec le petit trait du haut séparé.</li>
<li><b>り</b> s’écrit souvent d’un seul trait, comme un « J » avec une virgule.</li>
<li><b>ふ</b> ressemble parfois à un petit visage, ses quatre traits très espacés.</li>
<li><b>ゆ</b> et <b>ら</b> varient aussi beaucoup.</li>
</ul>
<p>Pour <b>シ / ツ</b> et <b>ソ / ン</b>, c’est encore plus piégeux à la main : regarde la <b>direction</b> du long trait plutôt que la position des petits traits.</p>`,
  },

  // ---------- Unité 1 ----------
  g1_greet: {
    title: 'Les salutations',
    html: `<p>Au Japon, on salue selon le moment de la journée :</p>
<ul>
<li><span class="jp">おはようございます</span> : le matin (avec des amis, juste <span class="jp">おはよう</span>)</li>
<li><span class="jp">こんにちは</span> : en journée</li>
<li><span class="jp">こんばんは</span> : le soir</li>
</ul>
<p>Dans <span class="jp">こんにちは</span> et <span class="jp">こんばんは</span>, le は final se prononce <b>« wa »</b>. C’est un ancien usage de la particule は.</p>
<p><span class="jp">すみません</span> est très polyvalent : « excusez-moi », « pardon », et parfois même « merci ».</p>
<p><span class="jp">さようなら</span> est un adieu assez solennel. Entre amis, on dit plutôt <span class="jp">じゃあね</span> (« à plus ! »).</p>`,
    ex: [
      ['おはようございます', 'Bonjour (le matin).'],
      ['ありがとうございます', 'Merci beaucoup.'],
    ],
  },
  g1_wa_desu: {
    title: 'A は B です : « A est B »',
    html: `<p>La phrase la plus utile du japonais :</p>
<p class="formula"><span class="jp">A <b>は</b> B <b>です</b></span></p>
<ul>
<li><b>は</b> marque le <b>thème</b> : « en ce qui concerne A ». Comme particule, il se prononce <b>« wa »</b>.</li>
<li><b>です</b> termine la phrase poliment, un peu comme « est ».</li>
</ul>
<p>Pas d’article (« un », « le ») ni de pluriel : <span class="jp">がくせい</span> veut dire « un étudiant », « l’étudiant » ou « des étudiants ».</p>
<p>Quand le thème est évident, on l’omet : <span class="jp">がくせいです</span> = « (Je) suis étudiant ».</p>`,
    ex: [
      ['{私|わたし} は {学生|がくせい} です', 'Je suis étudiant(e).'],
      ['はじめまして、 マリー です', 'Enchantée, je suis Marie.'],
    ],
  },
  g1_san: {
    title: '〜さん : M. / Mme',
    html: `<p><b>さん</b> se place <b>après</b> le nom (ou le prénom) d’une autre personne. Il remplace « Monsieur », « Madame », « Mademoiselle ».</p>
<p>⚠️ On ne l’emploie <b>jamais pour soi-même</b> : <span class="jp">わたしは マリーです</span>, et non <s>マリーさんです</s>.</p>
<p>Pour la nationalité, on ajoute <b>じん</b> (人, « personne ») au nom du pays : <span class="jp">フランス</span> → <span class="jp">フランスじん</span> (Français·e).</p>`,
    ex: [
      ['ケン さん は {日本人|にほんじん} です', 'Ken est japonais.'],
      ['{田中|たなか} さん は {医者|いしゃ} です', 'M. / Mme Tanaka est médecin.'],
    ],
  },
  g1_ja: {
    title: 'La négation : じゃありません',
    html: `<p>Pour dire « A n’est pas B », on remplace です par <b>じゃありません</b> :</p>
<p class="formula"><span class="jp">A は B <b>じゃありません</b></span></p>
<p>Il existe aussi une forme plus soutenue, <span class="jp">ではありません</span>. Le sens est le même.</p>`,
    ex: [
      ['{私|わたし} は {先生|せんせい} じゃありません', 'Je ne suis pas professeur.'],
    ],
  },
  g1_ka: {
    title: 'Poser une question avec か',
    html: `<p>Pour poser une question, il suffit d’ajouter <b>か</b> à la fin de la phrase, avec une intonation montante. L’ordre des mots ne change pas.</p>
<p class="formula"><span class="jp">A は B です<b>か</b></span></p>
<p>On termine par 「。」, pas par un point d’interrogation.</p>
<p>Pour répondre : <span class="jp">はい、そうです</span> (oui, c’est ça) ou <span class="jp">いいえ、ちがいます</span> (non, ce n’est pas ça).</p>
<p>💡 <span class="jp">あなた</span> (« tu / vous ») existe, mais il paraît souvent trop direct. Les Japonais utilisent plutôt le nom de la personne + さん.</p>`,
    ex: [
      ['ケン さん は {学生|がくせい} です か', 'Ken, tu es étudiant ?'],
      ['はい、 そう です', 'Oui, c’est ça.'],
    ],
  },

  // ---------- Unité 2 ----------
  g2_kosoado: {
    title: 'これ・それ・あれ・どれ',
    html: `<p>Le japonais distingue trois distances :</p>
<ul>
<li><span class="jp"><b>これ</b></span> : ceci, près de <b>moi</b></li>
<li><span class="jp"><b>それ</b></span> : cela, près de <b>toi</b></li>
<li><span class="jp"><b>あれ</b></span> : cela, <b>loin de nous deux</b></li>
<li><span class="jp"><b>どれ</b></span> : lequel ? (question)</li>
</ul>
<p>Ce sont des pronoms : ils remplacent un nom. <span class="jp">これは ほんです</span> = « Ceci est un livre ».</p>
<p>Pour demander ce qu’est une chose : <span class="jp">これは <b>なん</b>ですか</span> (なん = quoi).</p>`,
    ex: [
      ['これ は {本|ほん} です', 'Ceci est un livre.'],
      ['それ は {何|なん} です か', 'Qu’est-ce que c’est (près de toi) ?'],
    ],
  },
  g2_kono: {
    title: 'この・その・あの・どの + nom',
    html: `<p>Même logique de distance, mais suivis <b>directement d’un nom</b> :</p>
<ul>
<li><span class="jp"><b>この</b> ほん</span> : ce livre-ci</li>
<li><span class="jp"><b>その</b> ほん</span> : ce livre (près de toi)</li>
<li><span class="jp"><b>あの</b> ほん</span> : ce livre là-bas</li>
<li><span class="jp"><b>どの</b> ほん</span> : quel livre ?</li>
</ul>
<p>⚠️ <span class="jp">これ</span> s’emploie seul, <span class="jp">この</span> toujours avec un nom.</p>
<p>Pour demander « qui ? » : <span class="jp"><b>だれ</b></span>.</p>`,
    ex: [
      ['この {車|くるま} は トヨタ です', 'Cette voiture est une Toyota.'],
      ['あの {人|ひと} は だれ です か', 'Qui est cette personne là-bas ?'],
    ],
  },
  g2_no: {
    title: 'La particule の : « de »',
    html: `<p><b>の</b> relie deux noms. Le premier précise le second :</p>
<p class="formula"><span class="jp">A <b>の</b> B</span> = « le B de A »</p>
<ul>
<li>Possession : <span class="jp">わたし<b>の</b> ほん</span> (mon livre)</li>
<li>Contenu ou origine : <span class="jp">にほんご<b>の</b> ほん</span> (un livre de japonais)</li>
</ul>
<p>⚠️ L’ordre est l’inverse du français : on commence par le propriétaire.</p>
<p>Quand le nom est évident, on peut l’omettre : <span class="jp">わたし<b>の</b>です</span> = « c’est le mien ».</p>
<p>« À qui ? » se dit <span class="jp">だれの</span>.</p>`,
    ex: [
      ['これ は {私|わたし} の {本|ほん} です', 'C’est mon livre.'],
      ['それ は だれ の かばん です か', 'À qui est ce sac ?'],
    ],
  },
  g2_mo: {
    title: 'La particule も : « aussi »',
    html: `<p><b>も</b> veut dire « aussi ». Il <b>remplace</b> は :</p>
<p class="formula"><span class="jp">A <b>も</b> B です</span> = « A aussi est B »</p>
<p>Dans une phrase négative, も veut dire « non plus ».</p>`,
    ex: [
      ['{私|わたし} も {学生|がくせい} です', 'Moi aussi, je suis étudiant(e).'],
      ['マリー さん も {先生|せんせい} じゃありません', 'Marie n’est pas professeure non plus.'],
    ],
  },

  // ---------- Unité 3 ----------
  g3_num: {
    title: 'Les nombres de 0 à 10',
    html: `<p>Les nombres ont des kanji très simples. Quelques-uns ont deux lectures :</p>
<ul>
<li><b>4</b> : <span class="jp">よん</span> (le plus courant) ou <span class="jp">し</span></li>
<li><b>7</b> : <span class="jp">なな</span> (le plus courant) ou <span class="jp">しち</span></li>
<li><b>9</b> : <span class="jp">きゅう</span> (le plus courant) ou <span class="jp">く</span></li>
<li><b>0</b> : <span class="jp">ゼロ</span> ou <span class="jp">れい</span></li>
</ul>
<p>し (4) se prononce comme « mort », く (9) comme « souffrance » : c’est pour ça qu’on leur préfère よん et きゅう.</p>`,
  },
  g3_tens: {
    title: 'De 11 à 99',
    html: `<p>Le système est parfaitement logique : on combine les chiffres.</p>
<ul>
<li>11 = 10 + 1 → <span class="jp">じゅう・いち</span></li>
<li>20 = 2 × 10 → <span class="jp">に・じゅう</span></li>
<li>35 = 3 × 10 + 5 → <span class="jp">さん・じゅう・ご</span></li>
<li>99 → <span class="jp">きゅう・じゅう・きゅう</span></li>
</ul>
<p>Pour 40, 70 et 90, on utilise <span class="jp">よんじゅう</span>, <span class="jp">ななじゅう</span> et <span class="jp">きゅうじゅう</span>.</p>`,
  },
  g3_big: {
    title: 'Centaines, milliers et 万',
    html: `<p><b>百</b> <span class="jp">ひゃく</span> = 100, <b>千</b> <span class="jp">せん</span> = 1 000, <b>万</b> <span class="jp">まん</span> = 10 000.</p>
<p>Quelques sons changent, à apprendre par cœur :</p>
<ul>
<li>300 <span class="jp">さん<b>びゃく</b></span>, 600 <span class="jp"><b>ろっぴゃく</b></span>, 800 <span class="jp"><b>はっぴゃく</b></span></li>
<li>3 000 <span class="jp">さん<b>ぜん</b></span>, 8 000 <span class="jp"><b>はっせん</b></span></li>
</ul>
<p>⚠️ On compte par <b>10 000</b> et non par 1 000 : 20 000 = <span class="jp">にまん</span> (2 × 万), 50 000 = <span class="jp">ごまん</span>.</p>
<p>100 et 1 000 se disent sans « un » : <span class="jp">ひゃく</span>, <span class="jp">せん</span>. Mais 10 000 se dit <span class="jp">いちまん</span>.</p>`,
    ex: [
      ['{三百|さんびゃく}', '300'],
      ['{八千|はっせん}', '8 000'],
      ['{二万|にまん}', '20 000'],
    ],
  },
  g3_ji: {
    title: 'Dire l’heure',
    html: `<p><b>〜時</b> <span class="jp">じ</span> = « heure(s) », <b>〜分</b> <span class="jp">ふん / ぷん</span> = « minute(s) ».</p>
<p>Heures irrégulières : <span class="jp"><b>よ</b>じ</span> (4 h), <span class="jp"><b>しち</b>じ</span> (7 h), <span class="jp"><b>く</b>じ</span> (9 h).</p>
<p>Minutes : la lecture change selon le chiffre :</p>
<table class="mini">
<tr><td>1</td><td class="jp">いっぷん</td><td>6</td><td class="jp">ろっぷん</td></tr>
<tr><td>2</td><td class="jp">にふん</td><td>7</td><td class="jp">ななふん</td></tr>
<tr><td>3</td><td class="jp">さんぷん</td><td>8</td><td class="jp">はっぷん</td></tr>
<tr><td>4</td><td class="jp">よんぷん</td><td>9</td><td class="jp">きゅうふん</td></tr>
<tr><td>5</td><td class="jp">ごふん</td><td>10</td><td class="jp">じゅっぷん</td></tr>
</table>
<p><b>半</b> <span class="jp">はん</span> = « et demie ». <span class="jp">ごぜん</span> = matin (a.m.), <span class="jp">ごご</span> = après-midi (p.m.), placés <b>avant</b> l’heure.</p>
<p>Question : <span class="jp">いま なんじですか</span> (Quelle heure est-il ?)</p>`,
    ex: [
      ['{今|いま} {何時|なんじ} です か', 'Quelle heure est-il ?'],
      ['{午後|ごご} {四時半|よじはん} です', 'Il est 16 h 30.'],
    ],
  },
  g3_ikura: {
    title: 'Les prix et ください',
    html: `<p><span class="jp"><b>いくら</b>ですか</span> = « Combien ça coûte ? »</p>
<p>Le yen se dit <b>円</b> <span class="jp">えん</span> : <span class="jp">ひゃくえん</span> = 100 yens.</p>
<p>Pour acheter : <span class="jp">これ<b>を</b> <b>ください</b></span> = « Donnez-moi ceci, s’il vous plaît ».</p>
<ul>
<li><b>を</b> (prononcé « o ») marque l’objet de l’action. On le reverra avec les verbes.</li>
<li><b>ください</b> = « donnez-moi, s’il vous plaît ».</li>
</ul>`,
    ex: [
      ['これ は いくら です か', 'Combien coûte ceci ?'],
      ['それ を ください', 'Donnez-moi ça, s’il vous plaît.'],
    ],
  },
};
