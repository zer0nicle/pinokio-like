export type Question = {
  prompt: string;
  choices: [string, string, string];
  answer: string;
};

export const questions: Question[] = [
  {
    prompt: "日本の首都はどこでしょう？",
    choices: ["東京", "大阪", "京都"],
    answer: "東京",
  },
  {
    prompt: "富士山は、どの二つの県にまたがっていますか？",
    choices: ["静岡県と山梨県", "長野県と新潟県", "神奈川県と静岡県"],
    answer: "静岡県と山梨県",
  },
  {
    prompt: "うるう年ではない年は、何日ありますか？",
    choices: ["365日", "360日", "366日"],
    answer: "365日",
  },
  {
    prompt: "水の化学式はどれでしょう？",
    choices: ["H2O", "CO2", "O2"],
    answer: "H2O",
  },
  {
    prompt: "太陽系でいちばん大きい惑星はどれでしょう？",
    choices: ["木星", "土星", "地球"],
    answer: "木星",
  },
  {
    prompt: "日本でいちばん高い山はどれでしょう？",
    choices: ["富士山", "北岳", "槍ヶ岳"],
    answer: "富士山",
  },
  {
    prompt: "地球のまわりを回っている衛星はどれでしょう？",
    choices: ["月", "火星", "太陽"],
    answer: "月",
  },
  {
    prompt: "1ダースはいくつでしょう？",
    choices: ["12", "10", "24"],
    answer: "12",
  },
  {
    prompt: "虹の色は、ふつう何色とされますか？",
    choices: ["7色", "5色", "9色"],
    answer: "7色",
  },
  {
    prompt: "直角は何度でしょう？",
    choices: ["90度", "45度", "180度"],
    answer: "90度",
  },
];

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

export function prepareRound(): Question[] {
  return shuffle(questions).map((question) => ({
    ...question,
    choices: shuffle(question.choices) as [string, string, string],
  }));
}
