export type Level = "kinder" | "elementary";

export type TextPart = string | { kanji: string; yomi: string };

export type Question = {
  prompt: TextPart[];
  say: string;
  choices: TextPart[][];
  answer: string;
};
