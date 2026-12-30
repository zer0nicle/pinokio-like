export type Level = "kinder" | "elementary";

export type TextPart = string | { kanji: string; yomi: string };

export type Question = {
  prompt: TextPart[];
  say: string;
  choices: TextPart[][];
  answer: string;
};

export const levelCopy: Record<
  Level,
  {
    name: string;
    lead: string;
    startNote: string;
    correct: string;
    wrong: string;
    resultAllCorrect: string;
    resultGrew: string;
  }
> = {
  kinder: {
    name: "ようちえん",
    lead: "ちがう こたえを えらぶと、はなが のびるよ。",
    startNote: "よめない ときは、おとなの ひとと いっしょに あそんでね。",
    correct: "せいかい！ はなは そのまま。",
    wrong: "ざんねん。はなが のびたよ。",
    resultAllCorrect: "ぜんぶ せいかい！ はなは そのまま。",
    resultGrew: "ちがう こたえの ぶんだけ、はなが のびたよ。",
  },
  elementary: {
    name: "しょうがくせい",
    lead: "正解とちがう答えを選ぶと、鼻がのびます。",
    startNote: "漢字のあとに読み方があります。3つの答えから選んでね。",
    correct: "正解！ 鼻はそのまま。",
    wrong: "ちがうよ。鼻がのびた。",
    resultAllCorrect: "全部正解。鼻はそのままです。",
    resultGrew: "ちがう答えのぶんだけ、鼻がのびました。",
  },
};

const kinderQuestions: Question[] = [
  q("いぬは なんて なく？", ["わんわん", "にゃあにゃあ", "もーもー"], "わんわん"),
  q("ねこは なんて なく？", ["にゃあにゃあ", "わんわん", "けろけろ"], "にゃあにゃあ"),
  q("いちごの いろは？", ["あか", "あお", "きいろ"], "あか"),
  q("バナナの いろは？", ["きいろ", "むらさき", "くろ"], "きいろ"),
  q("1と 1を たすと？", ["2", "3", "5"], "2"),
  q("さかなは どこに いる？", ["みずの なか", "そらの うえ", "きの うえ"], "みずの なか"),
  q("よるに みえるのは どっち？", ["おつきさま", "たいよう", "にじ"], "おつきさま"),
  q("とりは なにで とぶ？", ["はね", "ひれ", "しっぽ"], "はね"),
  q("あめの ひに さすのは？", ["かさ", "ぼうし", "てぶくろ"], "かさ"),
  q("くるまは どこを はしる？", ["みち", "うみの なか", "くもの うえ"], "みち"),
];

const elementaryQuestions: Question[] = [
  q(
    [{ kanji: "日本", yomi: "にほん" }, "の", { kanji: "首都", yomi: "しゅと" }, "は？"],
    [
      [{ kanji: "東京", yomi: "とうきょう" }],
      [{ kanji: "大阪", yomi: "おおさか" }],
      [{ kanji: "京都", yomi: "きょうと" }],
    ],
    "東京",
    "日本の首都は？",
  ),
  q(
    [{ kanji: "富士山", yomi: "ふじさん" }, "が あるのは？"],
    [
      [{ kanji: "静岡県", yomi: "しずおかけん" }, "と", { kanji: "山梨県", yomi: "やまなしけん" }],
      [{ kanji: "北海道", yomi: "ほっかいどう" }, "と", { kanji: "青森県", yomi: "あおもりけん" }],
      [{ kanji: "沖縄県", yomi: "おきなわけん" }, "と", { kanji: "鹿児島県", yomi: "かごしまけん" }],
    ],
    "静岡県と山梨県",
    "富士山があるのは？",
  ),
  q(
    ["ふつうの", { kanji: "1年", yomi: "いちねん" }, "は", { kanji: "何日", yomi: "なんにち" }, "？"],
    [
      ["365", { kanji: "日", yomi: "にち" }],
      ["100", { kanji: "日", yomi: "にち" }],
      ["10", { kanji: "日", yomi: "にち" }],
    ],
    "365日",
    "ふつうの1年は何日？",
  ),
  q(
    [{ kanji: "水", yomi: "みず" }, "が", { kanji: "氷", yomi: "こおり" }, "に なるのは？"],
    [
      [{ kanji: "冷", yomi: "つめ" }, "たいとき"],
      [{ kanji: "熱", yomi: "あつ" }, "いとき"],
      [{ kanji: "風", yomi: "かぜ" }, "が ふくとき"],
    ],
    "冷たいとき",
    "水が氷になるのは？",
  ),
  q(
    [{ kanji: "三角形", yomi: "さんかくけい" }, "の", { kanji: "角", yomi: "かど" }, "は いくつ？"],
    [["3つ"], ["4つ"], ["2つ"]],
    "3つ",
    "三角形の角はいくつ？",
  ),
  q(
    [{ kanji: "地球", yomi: "ちきゅう" }, "の まわりを まわるのは？"],
    [[{ kanji: "月", yomi: "つき" }], [{ kanji: "太陽", yomi: "たいよう" }], [{ kanji: "火星", yomi: "かせい" }]],
    "月",
    "地球のまわりをまわるのは？",
  ),
  q(
    [{ kanji: "春", yomi: "はる" }, "の つぎの", { kanji: "季節", yomi: "きせつ" }, "は？"],
    [[{ kanji: "夏", yomi: "なつ" }], [{ kanji: "冬", yomi: "ふゆ" }], [{ kanji: "秋", yomi: "あき" }]],
    "夏",
    "春のつぎの季節は？",
  ),
  q(
    [{ kanji: "1週間", yomi: "いっしゅうかん" }, "は", { kanji: "何日", yomi: "なんにち" }, "？"],
    [
      ["7", { kanji: "日", yomi: "にち" }],
      ["5", { kanji: "日", yomi: "にち" }],
      ["10", { kanji: "日", yomi: "にち" }],
    ],
    "7日",
    "1週間は何日？",
  ),
  q(
    [{ kanji: "植物", yomi: "しょくぶつ" }, "が", { kanji: "育", yomi: "そだ" }, "つのに", { kanji: "必要", yomi: "ひつよう" }, "なのは？"],
    [
      [{ kanji: "水", yomi: "みず" }, "と", { kanji: "日光", yomi: "にっこう" }],
      [{ kanji: "石", yomi: "いし" }, "だけ"],
      [{ kanji: "砂", yomi: "すな" }, "だけ"],
    ],
    "水と日光",
    "植物が育つのに必要なのは？",
  ),
  q(
    [{ kanji: "日本", yomi: "にほん" }, "で いちばん", { kanji: "高", yomi: "たか" }, "い", { kanji: "山", yomi: "やま" }, "は？"],
    [
      [{ kanji: "富士山", yomi: "ふじさん" }],
      [{ kanji: "高尾山", yomi: "たかおさん" }],
      [{ kanji: "六甲山", yomi: "ろっこうさん" }],
    ],
    "富士山",
    "日本でいちばん高い山は？",
  ),
];

function q(
  prompt: string | TextPart[],
  choices: Array<string | TextPart[]>,
  answer: string,
  say?: string,
): Question {
  const promptParts = typeof prompt === "string" ? [prompt] : prompt;
  return {
    prompt: promptParts,
    say: say ?? plainText(promptParts),
    choices: choices.map((choice) => (typeof choice === "string" ? [choice] : choice)),
    answer,
  };
}

export function plainText(parts: TextPart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : part.kanji)).join("");
}

export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const current = copy[i];
    const swap = copy[j];
    if (current === undefined || swap === undefined) continue;
    copy[i] = swap;
    copy[j] = current;
  }
  return copy;
}

export function prepareRound(level: Level): Question[] {
  const source = level === "kinder" ? kinderQuestions : elementaryQuestions;
  return shuffle(source).map((question) => ({
    ...question,
    choices: shuffle(question.choices),
  }));
}
