import { elementaryQuestions, kinderQuestions } from "./question-bank";
import type { Level, Question, TextPart } from "./quiz-types";

export type { Level, Question, TextPart };

export const ROUND_SIZE = 10;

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

export function questionBankSize(level: Level): number {
  return level === "kinder" ? kinderQuestions.length : elementaryQuestions.length;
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
  if (source.length < ROUND_SIZE) {
    throw new Error("問題が足りません。");
  }
  return shuffle(source)
    .slice(0, ROUND_SIZE)
    .map((question) => ({
      ...question,
      choices: shuffle(question.choices),
    }));
}
