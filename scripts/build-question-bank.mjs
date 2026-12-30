import { writeFileSync } from "node:fs";

const ROUND_NOTE = 300;

function kinderQuestion(prompt, answer, wrongA, wrongB) {
  return {
    prompt: [prompt],
    say: prompt,
    choices: [[answer], [wrongA], [wrongB]],
    answer,
  };
}

function part(kanji, yomi) {
  return { kanji, yomi };
}

function elementaryQuestion(prompt, say, choices, answer) {
  return { prompt, say, choices, answer };
}

function uniquePush(list, question, seen) {
  const key = question.say;
  if (seen.has(key)) return;
  const labels = question.choices.map((choice) =>
    choice.map((piece) => (typeof piece === "string" ? piece : piece.kanji)).join(""),
  );
  if (new Set(labels).size !== 3) {
    throw new Error(`choices are not unique: ${key}`);
  }
  if (!labels.includes(question.answer)) {
    throw new Error(`answer missing: ${key}`);
  }
  seen.add(key);
  list.push(question);
}

function numberChoices(answer) {
  const wrong = [answer + 1, answer - 1, answer + 2, answer + 3].filter(
    (value, index, all) => value !== answer && value >= 0 && all.indexOf(value) === index,
  );
  return [String(answer), String(wrong[0]), String(wrong[1])];
}

const kinder = [];
const kinderSeen = new Set();

const sounds = [
  ["いぬ", "わんわん"],
  ["ねこ", "にゃあにゃあ"],
  ["うし", "もーもー"],
  ["ぶた", "ぶーぶー"],
  ["ひつじ", "めーめー"],
  ["にわとり", "こけこっこー"],
  ["からす", "かーかー"],
  ["すずめ", "ちゅんちゅん"],
  ["かえる", "けろけろ"],
  ["うま", "ひひーん"],
  ["ライオン", "がおー"],
  ["ぞう", "ぱおー"],
  ["さる", "うきー"],
  ["ねずみ", "ちゅーちゅー"],
  ["あひる", "があがあ"],
  ["はと", "ぽっぽ"],
  ["ふくろう", "ほーほー"],
  ["せみ", "みーんみーん"],
  ["すずむし", "りんりん"],
  ["やぎ", "めええ"],
];
for (let i = 0; i < sounds.length; i += 1) {
  const [animal, sound] = sounds[i];
  const otherA = sounds[(i + 1) % sounds.length][1];
  const otherB = sounds[(i + 2) % sounds.length][1];
  uniquePush(kinder, kinderQuestion(`${animal}は なんて なく？`, sound, otherA, otherB), kinderSeen);
}

const colors = [
  ["いちご", "あか"],
  ["トマト", "あか"],
  ["りんご", "あか"],
  ["ポスト", "あか"],
  ["バナナ", "きいろ"],
  ["レモン", "きいろ"],
  ["ひまわり", "きいろ"],
  ["とうもろこし", "きいろ"],
  ["くさ", "みどり"],
  ["かえるの からだ", "みどり"],
  ["ピーマン", "みどり"],
  ["はれた ひの そら", "あお"],
  ["うみ", "あお"],
  ["ゆき", "しろ"],
  ["くも", "しろ"],
  ["ひつじの け", "しろ"],
  ["なす", "むらさき"],
  ["ぶどう", "むらさき"],
  ["みかん", "オレンジいろ"],
  ["にんじん", "オレンジいろ"],
  ["ぞう", "はいいろ"],
  ["ねずみの からだ", "はいいろ"],
  ["チョコレート", "ちゃいろ"],
  ["くり", "ちゃいろ"],
  ["さくらもちの はっぱ", "みどり"],
  ["たんぽぽ", "きいろ"],
  ["もも", "ピンク"],
  ["さくらの はな", "ピンク"],
  ["からすの はね", "くろ"],
  ["よるの そら", "くろっぽい"],
];
const colorNames = ["あか", "きいろ", "みどり", "あお", "しろ", "むらさき", "オレンジいろ", "はいいろ", "ちゃいろ", "ピンク", "くろ"];
for (let i = 0; i < colors.length; i += 1) {
  const [thing, color] = colors[i];
  const wrong = colorNames.filter((name) => name !== color);
  uniquePush(
    kinder,
    kinderQuestion(`${thing}の いろは？`, color, wrong[i % wrong.length], wrong[(i + 3) % wrong.length]),
    kinderSeen,
  );
}

const homes = [
  ["さかな", "みずの なか"],
  ["とり", "す"],
  ["ひと", "いえ"],
  ["もぐら", "つちの なか"],
  ["みつばち", "はちの す"],
  ["くま", "ほらあな"],
  ["ぺんぎん", "つめたい ところ"],
  ["らくだ", "さばく"],
  ["かえる", "いけの ちかく"],
  ["あり", "ありの す"],
];
const homeWrong = ["そらの うえ", "くもの うえ", "ひの なか", "つきの うえ"];
for (let i = 0; i < homes.length; i += 1) {
  const [who, place] = homes[i];
  uniquePush(
    kinder,
    kinderQuestion(`${who}は どこに いることが おおい？`, place, homeWrong[i % homeWrong.length], homeWrong[(i + 1) % homeWrong.length]),
    kinderSeen,
  );
}

const tools = [
  ["あめの ひに さすもの", "かさ"],
  ["ごはんを たべる とき つかうもの", "おはし"],
  ["えを かく もの", "クレヨン"],
  ["ほんを よむ とき つかうもの", "め"],
  ["おとを きく もの", "みみ"],
  ["においを かぐ もの", "はな"],
  ["あるく もの", "あし"],
  ["ものを つかむ もの", "て"],
  ["さむい ひに きるもの", "コート"],
  ["あつい ひに かぶるもの", "ぼうし"],
  ["よる ねる もの", "ふとん"],
  ["はを みがく もの", "はブラシ"],
  ["かおを あらう もの", "みず"],
  ["えんぴつを けずる もの", "えんぴつけずり"],
  ["かみを きる もの", "はさみ"],
  ["のりを つける もの", "のり"],
  ["とけいが おしえる もの", "じかん"],
  ["でんしゃが はしる ところ", "せんろ"],
  ["くるまが はしる ところ", "みち"],
  ["ふねが すすむ ところ", "うみ"],
  ["ひこうきが とぶ ところ", "そら"],
  ["じてんしゃを こぐ もの", "あし"],
];
const toolWrong = ["かさ", "ぼうし", "くつ", "てぶくろ", "えんぴつ", "さら", "まくら", "いす"];
for (let i = 0; i < tools.length; i += 1) {
  const [prompt, answer] = tools[i];
  const wrong = toolWrong.filter((item) => item !== answer);
  uniquePush(kinder, kinderQuestion(`${prompt}は？`, answer, wrong[i % wrong.length], wrong[(i + 2) % wrong.length]), kinderSeen);
}

const opposites = [
  ["おおきい", "ちいさい"],
  ["たかい", "ひくい"],
  ["ながい", "みじかい"],
  ["おもい", "かるい"],
  ["あつい", "さむい"],
  ["はやい", "おそい"],
  ["あかるい", "くらい"],
  ["うえ", "した"],
  ["まえ", "うしろ"],
  ["みぎ", "ひだり"],
  ["おおい", "すくない"],
  ["あたらしい", "ふるい"],
  ["きれい", "きたない"],
  ["つよい", "よわい"],
  ["ふとい", "ほそい"],
  ["ひろい", "せまい"],
  ["とおい", "ちかい"],
  ["あまい", "からい"],
  ["しろい", "くろい"],
  ["あさ", "よる"],
];
for (let i = 0; i < opposites.length; i += 1) {
  const [word, opposite] = opposites[i];
  const other = opposites[(i + 4) % opposites.length][1];
  const otherB = opposites[(i + 7) % opposites.length][0];
  uniquePush(kinder, kinderQuestion(`${word}の はんたいは？`, opposite, other === opposite ? "ふつう" : other, otherB === opposite ? "まま" : otherB), kinderSeen);
}

for (let n = 1; n <= 20; n += 1) {
  const [answer, wrongA, wrongB] = numberChoices(n + 1);
  uniquePush(kinder, kinderQuestion(`${n}の つぎの かずは？`, answer, wrongA, wrongB), kinderSeen);
}

for (let a = 1; a <= 9; a += 1) {
  for (let b = 1; b <= 9; b += 1) {
    if (a + b > 10) continue;
    const sum = a + b;
    const [answer, wrongA, wrongB] = numberChoices(sum);
    uniquePush(kinder, kinderQuestion(`${a}と ${b}を たすと？`, answer, wrongA, wrongB), kinderSeen);
  }
}

for (let a = 2; a <= 10; a += 1) {
  for (let b = 1; b < a; b += 1) {
    const diff = a - b;
    const [answer, wrongA, wrongB] = numberChoices(diff);
    uniquePush(kinder, kinderQuestion(`${a}から ${b}を ひくと？`, answer, wrongA, wrongB), kinderSeen);
  }
}

const bodies = [
  ["め", "みる"],
  ["みみ", "きく"],
  ["はな", "においを かぐ"],
  ["くち", "たべる"],
  ["て", "つかむ"],
  ["あし", "あるく"],
  ["は", "かむ"],
  ["した", "あじを みる"],
];
for (let i = 0; i < bodies.length; i += 1) {
  const [body, action] = bodies[i];
  const wrong = bodies.filter((item) => item[1] !== action);
  uniquePush(
    kinder,
    kinderQuestion(`${body}で することは？`, action, wrong[i % wrong.length][1], wrong[(i + 2) % wrong.length][1]),
    kinderSeen,
  );
}

const extras = [
  ["たいようが でる ほう", "ひがし"],
  ["たいようが しずむ ほう", "にし"],
  ["1しゅうかんの ひは", "なのか"],
  ["いちごが なる きせつ", "はる"],
  ["ゆきが ふる きせつ", "ふゆ"],
  ["あさがおに みずを あげる もの", "じょうろ"],
  ["パンを やく もの", "オーブン"],
  ["ごはんを たく もの", "すいはんき"],
  ["へやを あかるく する もの", "でんき"],
  ["そとを みる もの", "まど"],
  ["へやに はいる もの", "ドア"],
  ["ほんを しまう もの", "ほんだな"],
  ["ようふくを かける もの", "ハンガー"],
  ["あめが ふると できる もの", "みずたまり"],
  ["はれた ひるに でる もの", "たいよう"],
  ["よるに みえる もの", "おつきさま"],
  ["にじの いろの かず", "なないろ"],
  ["さんかくの かどの かず", "みっつ"],
  ["しかくの かどの かず", "よっつ"],
  ["1ねんの きせつの かず", "よっつ"],
];
for (let i = 0; i < extras.length; i += 1) {
  const [prompt, answer] = extras[i];
  const wrongPool = ["にし", "みなみ", "ふゆ", "なつ", "いつか", "とおか", "ふたつ", "やっつ"];
  const wrong = wrongPool.filter((item) => item !== answer);
  uniquePush(kinder, kinderQuestion(`${prompt}は？`, answer, wrong[i % wrong.length], wrong[(i + 3) % wrong.length]), kinderSeen);
}

for (let a = 1; a <= 12 && kinder.length < ROUND_NOTE + 20; a += 1) {
  for (let b = 1; b <= 12 && kinder.length < ROUND_NOTE + 20; b += 1) {
    const sum = a + b;
    if (sum <= 10 || sum > 15) continue;
    const [answer, wrongA, wrongB] = numberChoices(sum);
    uniquePush(kinder, kinderQuestion(`${a}と ${b}を たすと？`, answer, wrongA, wrongB), kinderSeen);
  }
}

const kinderMore = [
  ["いぬの こども", "こいぬ"],
  ["ねこの こども", "こねこ"],
  ["うしの こども", "こうし"],
  ["にわとりの こども", "ひよこ"],
  ["かえるの こども", "おたまじゃくし"],
  ["ちょうちょの こども", "いもむし"],
  ["月曜日の つぎ", "かようび"],
  ["火曜日の つぎ", "すいようび"],
  ["水曜日の つぎ", "もくようび"],
  ["木曜日の つぎ", "きんようび"],
  ["金曜日の つぎ", "どようび"],
  ["土曜日の つぎ", "にちようび"],
  ["日曜日の つぎ", "げつようび"],
  ["はるの つぎの きせつ", "なつ"],
  ["なつの つぎの きせつ", "あき"],
  ["あきの つぎの きせつ", "ふゆ"],
  ["ふゆの つぎの きせつ", "はる"],
  ["みずを こおらせた もの", "こおり"],
  ["こおりを とかすと なる もの", "みず"],
  ["パンの ざいりょう", "こむぎこ"],
  ["ごはんの ざいりょう", "こめ"],
  ["とうふの ざいりょう", "だいず"],
  ["しょうゆの ざいりょう", "だいず"],
];
for (let i = 0; i < kinderMore.length; i += 1) {
  const [prompt, answer] = kinderMore[i];
  const wrong = kinderMore.filter((item) => item[1] !== answer);
  uniquePush(
    kinder,
    kinderQuestion(`${prompt}は？`, answer, wrong[i % wrong.length][1], wrong[(i + 5) % wrong.length][1]),
    kinderSeen,
  );
}

if (kinder.length < ROUND_NOTE) {
  throw new Error(`kindergarten bank has ${kinder.length}, need ${ROUND_NOTE}`);
}
const kinderBank = kinder.slice(0, ROUND_NOTE);

const elementary = [];
const elementarySeen = new Set();

const capitals = [
  ["北海道", "ほっかいどう", "札幌", "さっぽろ"],
  ["青森県", "あおもりけん", "青森", "あおもり"],
  ["岩手県", "いわてけん", "盛岡", "もりおか"],
  ["宮城県", "みやぎけん", "仙台", "せんだい"],
  ["秋田県", "あきたけん", "秋田", "あきた"],
  ["山形県", "やまがたけん", "山形", "やまがた"],
  ["福島県", "ふくしまけん", "福島", "ふくしま"],
  ["茨城県", "いばらきけん", "水戸", "みと"],
  ["栃木県", "とちぎけん", "宇都宮", "うつのみや"],
  ["群馬県", "ぐんまけん", "前橋", "まえばし"],
  ["埼玉県", "さいたまけん", "さいたま市", "さいたまし"],
  ["千葉県", "ちばけん", "千葉", "ちば"],
  ["神奈川県", "かながわけん", "横浜", "よこはま"],
  ["新潟県", "にいがたけん", "新潟", "にいがた"],
  ["富山県", "とやまけん", "富山", "とやま"],
  ["石川県", "いしかわけん", "金沢", "かなざわ"],
  ["福井県", "ふくいけん", "福井", "ふくい"],
  ["山梨県", "やまなしけん", "甲府", "こうふ"],
  ["長野県", "ながのけん", "長野", "ながの"],
  ["岐阜県", "ぎふけん", "岐阜", "ぎふ"],
  ["静岡県", "しずおかけん", "静岡", "しずおか"],
  ["愛知県", "あいちけん", "名古屋", "なごや"],
  ["三重県", "みえけん", "津", "つ"],
  ["滋賀県", "しがけん", "大津", "おおつ"],
  ["京都府", "きょうとふ", "京都", "きょうと"],
  ["大阪府", "おおさかふ", "大阪", "おおさか"],
  ["兵庫県", "ひょうごけん", "神戸", "こうべ"],
  ["奈良県", "ならけん", "奈良", "なら"],
  ["和歌山県", "わかやまけん", "和歌山", "わかやま"],
  ["鳥取県", "とっとりけん", "鳥取", "とっとり"],
  ["島根県", "しまねけん", "松江", "まつえ"],
  ["岡山県", "おかやまけん", "岡山", "おかやま"],
  ["広島県", "ひろしまけん", "広島", "ひろしま"],
  ["山口県", "やまぐちけん", "山口", "やまぐち"],
  ["徳島県", "とくしまけん", "徳島", "とくしま"],
  ["香川県", "かがわけん", "高松", "たかまつ"],
  ["愛媛県", "えひめけん", "松山", "まつやま"],
  ["高知県", "こうちけん", "高知", "こうち"],
  ["福岡県", "ふくおかけん", "福岡", "ふくおか"],
  ["佐賀県", "さがけん", "佐賀", "さが"],
  ["長崎県", "ながさきけん", "長崎", "ながさき"],
  ["熊本県", "くまもとけん", "熊本", "くまもと"],
  ["大分県", "おおいたけん", "大分", "おおいた"],
  ["宮崎県", "みやざきけん", "宮崎", "みやざき"],
  ["鹿児島県", "かごしまけん", "鹿児島", "かごしま"],
  ["沖縄県", "おきなわけん", "那覇", "なは"],
];

for (let i = 0; i < capitals.length; i += 1) {
  const [pref, prefYomi, city, cityYomi] = capitals[i];
  const office =
    pref === "北海道"
      ? ["道庁所在地", "どうちょうしょざいち"]
      : pref.endsWith("府")
        ? ["府庁所在地", "ふちょうしょざいち"]
        : ["県庁所在地", "けんちょうしょざいち"];
  const wrongA = capitals[(i + 5) % capitals.length];
  const wrongB = capitals[(i + 11) % capitals.length];
  uniquePush(
    elementary,
    elementaryQuestion(
      [part(pref, prefYomi), "の", part(office[0], office[1]), "は？"],
      `${pref}の${office[0]}は？`,
      [[part(city, cityYomi)], [part(wrongA[2], wrongA[3])], [part(wrongB[2], wrongB[3])]],
      city,
    ),
    elementarySeen,
  );
}

for (let a = 1; a <= 9; a += 1) {
  for (let b = 1; b <= 9; b += 1) {
    const product = a * b;
    const [answer, wrongA, wrongB] = numberChoices(product);
    uniquePush(
      elementary,
      elementaryQuestion([`${a} × ${b} は？`], `${a}かける${b}は？`, [[answer], [wrongA], [wrongB]], answer),
      elementarySeen,
    );
  }
}

for (let b = 2; b <= 9; b += 1) {
  for (let answer = 2; answer <= 9; answer += 1) {
    const product = b * answer;
    const [label, wrongA, wrongB] = numberChoices(answer);
    uniquePush(
      elementary,
      elementaryQuestion([`${product} ÷ ${b} は？`], `${product}わる${b}は？`, [[label], [wrongA], [wrongB]], label),
      elementarySeen,
    );
  }
}

for (let a = 11; a <= 40; a += 1) {
  const b = (a % 9) + 2;
  const sum = a + b;
  const [answer, wrongA, wrongB] = numberChoices(sum);
  uniquePush(
    elementary,
    elementaryQuestion([`${a} + ${b} は？`], `${a}たす${b}は？`, [[answer], [wrongA], [wrongB]], answer),
    elementarySeen,
  );
}

const facts = [
  [["日本", "にほん"], "の", ["首都", "しゅと"], "は？", "日本の首都は？", ["東京", "とうきょう"], ["大阪", "おおさか"], ["京都", "きょうと"]],
  [["富士山", "ふじさん"], "は ", ["静岡県", "しずおかけん"], "とどこにまたがる？", "富士山は静岡県とどこにまたがる？", ["山梨県", "やまなしけん"], ["長野県", "ながのけん"], ["神奈川県", "かながわけん"]],
  ["ふつうの", ["1年", "いちねん"], "は", ["何日", "なんにち"], "？", "ふつうの1年は何日？", "365日", "100日", "10日"],
  [["水", "みず"], "が", ["氷", "こおり"], "になるのは？", "水が氷になるのは？", ["冷たいとき", "つめたいとき"], ["熱いとき", "あついとき"], ["風がふくとき", "かぜがふくとき"]],
  [["三角形", "さんかくけい"], "の", ["角", "かど"], "はいくつ？", "三角形の角はいくつ？", "3つ", "4つ", "2つ"],
  [["地球", "ちきゅう"], "のまわりをまわるのは？", "地球のまわりをまわるのは？", ["月", "つき"], ["太陽", "たいよう"], ["火星", "かせい"]],
  [["春", "はる"], "のつぎの", ["季節", "きせつ"], "は？", "春のつぎの季節は？", ["夏", "なつ"], ["冬", "ふゆ"], ["秋", "あき"]],
  [["1週間", "いっしゅうかん"], "は", ["何日", "なんにち"], "？", "1週間は何日？", "7日", "5日", "10日"],
  [["植物", "しょくぶつ"], "が育つのに必要なのは？", "植物が育つのに必要なのは？", ["水と日光", "みずとにっこう"], ["石だけ", "いしだけ"], ["砂だけ", "すなだけ"]],
  [["日本", "にほん"], "でいちばん高い", ["山", "やま"], "は？", "日本でいちばん高い山は？", ["富士山", "ふじさん"], ["高尾山", "たかおさん"], ["六甲山", "ろっこうさん"]],
  [["夏", "なつ"], "のつぎの", ["季節", "きせつ"], "は？", "夏のつぎの季節は？", ["秋", "あき"], ["春", "はる"], ["冬", "ふゆ"]],
  [["秋", "あき"], "のつぎの", ["季節", "きせつ"], "は？", "秋のつぎの季節は？", ["冬", "ふゆ"], ["春", "はる"], ["夏", "なつ"]],
  [["冬", "ふゆ"], "のつぎの", ["季節", "きせつ"], "は？", "冬のつぎの季節は？", ["春", "はる"], ["夏", "なつ"], ["秋", "あき"]],
  [["1日", "いちにち"], "は", ["何時間", "なんじかん"], "？", "1日は何時間？", "24時間", "12時間", "10時間"],
  [["1時間", "いちじかん"], "は", ["何分", "なんぷん"], "？", "1時間は何分？", "60分", "30分", "100分"],
  [["1分", "いっぷん"], "は", ["何秒", "なんびょう"], "？", "1分は何秒？", "60秒", "10秒", "100秒"],
  [["直角", "ちょっかく"], "は", ["何度", "なんど"], "？", "直角は何度？", "90度", "45度", "180度"],
  [["正方形", "せいほうけい"], "の", ["角", "かど"], "はいくつ？", "正方形の角はいくつ？", "4つ", "3つ", "5つ"],
  [["円", "えん"], "の", ["中心", "ちゅうしん"], "からまわりまでの長さを何という？", "円の中心からまわりまでの長さを何という？", ["半径", "はんけい"], ["直径", "ちょっけい"], ["円周", "えんしゅう"]],
  [["太陽", "たいよう"], "がのぼる方角は？", "太陽がのぼる方角は？", ["東", "ひがし"], ["西", "にし"], ["北", "きた"]],
  [["太陽", "たいよう"], "がしずむ方角は？", "太陽がしずむ方角は？", ["西", "にし"], ["東", "ひがし"], ["南", "みなみ"]],
  [["昆虫", "こんちゅう"], "の足は何本？", "昆虫の足は何本？", "6本", "4本", "8本"],
  [["クモ", "くも"], "の足は何本？", "クモの足は何本？", "8本", "6本", "4本"],
  [["人間", "にんげん"], "の手の指は、両手で何本？", "人間の手の指は両手で何本？", "10本", "8本", "12本"],
  [["信号", "しんごう"], "で止まれの色は？", "信号で止まれの色は？", ["赤", "あか"], ["青", "あお"], ["黄", "き"]],
  [["信号", "しんごう"], "ですすめの色は？", "信号ですすめの色は？", ["青", "あお"], ["赤", "あか"], ["黄", "き"]],
  [["水", "みず"], "を熱すると出てくるものは？", "水を熱すると出てくるものは？", ["湯気", "ゆげ"], ["氷", "こおり"], ["石", "いし"]],
  [["氷", "こおり"], "がとけると何になる？", "氷がとけると何になる？", ["水", "みず"], ["石", "いし"], ["砂", "すな"]],
  [["磁石", "じしゃく"], "が引きつけるものは？", "磁石が引きつけるものは？", ["鉄", "てつ"], ["木", "き"], ["紙", "かみ"]],
  [["音", "おと"], "が聞こえない場所は？", "音が聞こえない場所は？", ["真空", "しんくう"], ["空気中", "くうきちゅう"], ["水中", "すいちゅう"]],
];

function factChoice(value) {
  if (Array.isArray(value)) return [part(value[0], value[1])];
  const match = String(value).match(/^(\d+)(.+)$/);
  if (match) return [match[1], part(match[2], readingForUnit(match[2]))];
  return [value];
}

function readingForUnit(unit) {
  const readings = {
    日: "にち",
    時間: "じかん",
    分: "ふん",
    秒: "びょう",
    度: "ど",
    本: "ほん",
    つ: "つ",
  };
  const reading = readings[unit];
  if (!reading) throw new Error(`no reading for ${unit}`);
  return reading;
}

function factAnswer(value) {
  if (Array.isArray(value)) return value[0];
  return String(value);
}

function factPrompt(pieces) {
  return pieces.map((piece) => (Array.isArray(piece) ? part(piece[0], piece[1]) : piece));
}

for (const fact of facts) {
  const say = fact[fact.length - 4];
  const answerRaw = fact[fact.length - 3];
  const wrongA = fact[fact.length - 2];
  const wrongB = fact[fact.length - 1];
  const promptPieces = fact.slice(0, fact.length - 4);
  uniquePush(
    elementary,
    elementaryQuestion(factPrompt(promptPieces), say, [factChoice(answerRaw), factChoice(wrongA), factChoice(wrongB)], factAnswer(answerRaw)),
    elementarySeen,
  );
}

const months = [
  ["1月", "いちがつ", "睦月", "むつき"],
  ["2月", "にがつ", "如月", "きさらぎ"],
  ["3月", "さんがつ", "弥生", "やよい"],
  ["4月", "しがつ", "卯月", "うづき"],
  ["5月", "ごがつ", "皐月", "さつき"],
  ["6月", "ろくがつ", "水無月", "みなづき"],
  ["7月", "しちがつ", "文月", "ふみづき"],
  ["8月", "はちがつ", "葉月", "はづき"],
  ["9月", "くがつ", "長月", "ながつき"],
  ["10月", "じゅうがつ", "神無月", "かんなづき"],
  ["11月", "じゅういちがつ", "霜月", "しもつき"],
  ["12月", "じゅうにがつ", "師走", "しわす"],
];
for (let i = 0; i < months.length; i += 1) {
  const [month, monthYomi, oldName, oldYomi] = months[i];
  const wrongA = months[(i + 3) % months.length];
  const wrongB = months[(i + 6) % months.length];
  uniquePush(
    elementary,
    elementaryQuestion(
      [part(month, monthYomi), "の", part("和風月名", "わふうげつめい"), "は？"],
      `${month}の和風月名は？`,
      [[part(oldName, oldYomi)], [part(wrongA[2], wrongA[3])], [part(wrongB[2], wrongB[3])]],
      oldName,
    ),
    elementarySeen,
  );
}

const prefectureNotes = [
  ["北海道", "ほっかいどう", "いちばん北の都道府県", "きた"],
  ["沖縄県", "おきなわけん", "いちばん南の都道府県", "みなみ"],
  ["東京都", "とうきょうと", "日本の首都があるところ", "しゅと"],
  ["大阪府", "おおさかふ", "近畿地方の大きな都市があるところ", "きんき"],
];
for (const [name, yomi, note] of prefectureNotes) {
  const wrong = capitals.filter((item) => item[0] !== name).slice(0, 2);
  uniquePush(
    elementary,
    elementaryQuestion(
      [note, "は？"],
      `${note}は？`,
      [[part(name, yomi)], [part(wrong[0][0], wrong[0][1])], [part(wrong[1][0], wrong[1][1])]],
      name,
    ),
    elementarySeen,
  );
}

for (let a = 20; a <= 60 && elementary.length < ROUND_NOTE + 10; a += 1) {
  const b = (a % 7) + 3;
  const diff = a - b;
  const [answer, wrongA, wrongB] = numberChoices(diff);
  uniquePush(
    elementary,
    elementaryQuestion([`${a} - ${b} は？`], `${a}ひく${b}は？`, [[answer], [wrongA], [wrongB]], answer),
    elementarySeen,
  );
}

if (elementary.length < ROUND_NOTE) {
  throw new Error(`elementary bank has ${elementary.length}, need ${ROUND_NOTE}`);
}
const elementaryBank = elementary.slice(0, ROUND_NOTE);

function renderQuestion(question) {
  return JSON.stringify(question, null, 2);
}

const output = `import type { Question } from "./questions";

export const kinderQuestions: Question[] = ${JSON.stringify(kinderBank, null, 2)};

export const elementaryQuestions: Question[] = ${JSON.stringify(elementaryBank, null, 2)};
`;

writeFileSync(new URL("../src/question-bank.ts", import.meta.url), output);
console.log(`kinder ${kinderBank.length}, elementary ${elementaryBank.length}`);
console.log(`generated extras kinder ${kinder.length}, elementary ${elementary.length}`);
