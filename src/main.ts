import "./style.css";
import { mountCharacter, noseLengthCm } from "./character";
import {
  levelCopy,
  plainText,
  prepareRound,
  questionBankSize,
  ROUND_SIZE,
  type Level,
  type Question,
  type TextPart,
} from "./questions";

type Screen = "start" | "quiz" | "result";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) {
  throw new Error("アプリの表示先が見つかりません。");
}

app.innerHTML = `
  <main class="app">
    <header class="hero">
      <p class="eyebrow" id="eyebrow">こどもクイズ</p>
      <h1 id="title">はなのびクイズ</h1>
      <p class="lead" id="lead">ちがう こたえを えらぶと、はなが のびるよ。</p>
    </header>
    <section class="stage">
      <div class="character-card">
        <div id="character" class="character"></div>
        <div class="meter">
          <span id="meter-label">いまの はな</span>
          <strong id="nose-meter">3cm</strong>
        </div>
      </div>
      <div id="panel" class="panel"></div>
    </section>
  </main>
`;

const panelElement = document.querySelector<HTMLElement>("#panel");
const meterElement = document.querySelector<HTMLElement>("#nose-meter");
const meterLabel = document.querySelector<HTMLElement>("#meter-label");
const characterHost = document.querySelector<HTMLElement>("#character");
const eyebrow = document.querySelector<HTMLElement>("#eyebrow");
const title = document.querySelector<HTMLElement>("#title");
const lead = document.querySelector<HTMLElement>("#lead");
if (!panelElement || !meterElement || !meterLabel || !characterHost || !eyebrow || !title || !lead) {
  throw new Error("画面の部品が見つかりません。");
}

const panel = panelElement;
const meter = meterElement;
const meterText = meterLabel;
const eyebrowText = eyebrow;
const titleText = title;
const leadText = lead;
const character = mountCharacter(characterHost);

let screen: Screen = "start";
let level: Level | null = null;
let round: Question[] = [];
let index = 0;
let lies = 0;
let answered = false;
let selected: string | null = null;
let busy = false;

function currentQuestion(): Question {
  const question = round[index];
  if (!question) {
    throw new Error("問題が見つかりません。");
  }
  return question;
}

function copy() {
  return levelCopy[level ?? "kinder"];
}

function updateMeter(): void {
  meter.textContent = `${noseLengthCm(lies)}cm`;
}

function updateChrome(): void {
  const kinder = level !== "elementary";
  document.body.classList.toggle("level-kinder", kinder);
  document.body.classList.toggle("level-elementary", level === "elementary");
  eyebrowText.textContent = kinder ? "こどもクイズ" : "子どもクイズ";
  titleText.textContent = "はなのびクイズ";
  leadText.textContent = level ? copy().lead : "ようちえんか、しょうがくせいを えらんでね。";
  meterText.textContent = kinder ? "いまの はな" : "いまの鼻";
}

function renderParts(parts: TextPart[]): string {
  return parts
    .map((part) => {
      if (typeof part === "string") return escapeHtml(part);
      return `<span class="word">${escapeHtml(part.kanji)}<span class="yomi">（${escapeHtml(part.yomi)}）</span></span>`;
    })
    .join("");
}

function renderStart(): void {
  screen = "start";
  level = null;
  lies = 0;
  character.setState(0, "idle");
  updateMeter();
  updateChrome();
  panel.innerHTML = `
    <p class="progress">${questionBankSize("kinder")}もんから ${ROUND_SIZE}もん</p>
    <h2>どの レベルで あそぶ？</h2>
    <p class="note">ちがう こたえを えらぶたびに、はなが のびます。せいかいしても はなは ちぢみません。</p>
    <div class="levels">
      <button class="level" type="button" data-level="kinder">
        <strong>ようちえん</strong>
        <span>${questionBankSize("kinder")}もんから、ひらがなで ${ROUND_SIZE}もん</span>
      </button>
      <button class="level" type="button" data-level="elementary">
        <strong>しょうがくせい</strong>
        <span>${questionBankSize("elementary")}もんから、よみかたつきで ${ROUND_SIZE}もん</span>
      </button>
    </div>
  `;
}

function renderQuiz(): void {
  screen = "quiz";
  const question = currentQuestion();
  const text = copy();
  const feedback =
    answered && selected
      ? selected === question.answer
        ? `<p class="feedback good" role="status">${escapeHtml(text.correct)}</p>`
        : `<p class="feedback bad" role="status">${escapeHtml(text.wrong)}</p>`
      : "";

  const choices = question.choices
    .map((choice) => {
      const value = plainText(choice);
      const classes = ["choice"];
      if (answered && value === question.answer) classes.push("is-correct");
      if (answered && value === selected && value !== question.answer) classes.push("is-wrong");
      return `<button class="${classes.join(" ")}" type="button" data-choice="${escapeHtml(value)}" ${answered || busy ? "disabled" : ""}>${renderParts(choice)}</button>`;
    })
    .join("");

  const nextLabel =
    index === round.length - 1
      ? level === "elementary"
        ? "けっかを見る"
        : "けっかを みる"
      : level === "elementary"
        ? "つぎの問題"
        : "つぎの もんだい";

  panel.innerHTML = `
    <p class="progress">${index + 1} / ${round.length}</p>
    <div class="prompt-row">
      <h2>${renderParts(question.prompt)}</h2>
      <button class="speak" type="button" data-action="speak">よむ</button>
    </div>
    <div class="choices">${choices}</div>
    ${feedback}
    ${
      answered && !busy
        ? `<div class="actions"><button class="primary" type="button" data-action="next">${nextLabel}</button></div>`
        : ""
    }
  `;

  const nextButton = panel.querySelector<HTMLElement>("[data-action='next']");
  nextButton?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function renderResult(): void {
  screen = "result";
  const text = copy();
  character.setState(lies, lies > 0 ? "lie" : "happy");
  updateMeter();
  const kinder = level !== "elementary";
  panel.innerHTML = `
    <p class="progress">${kinder ? "10もん おわり" : "10問おわり"}</p>
    <h2>${escapeHtml(lies === 0 ? text.resultAllCorrect : text.resultGrew)}</h2>
    <div class="stats">
      <div class="stat"><span>${kinder ? "ちがった かいすう" : "ちがった回数"}</span><strong>${lies}${kinder ? "かい" : "回"}</strong></div>
      <div class="stat"><span>${kinder ? "はなの ながさ" : "鼻の長さ"}</span><strong>${noseLengthCm(lies)}cm</strong></div>
    </div>
    <div class="actions">
      <button class="primary" type="button" data-action="again">${kinder ? "もういちど" : "もう一度"}</button>
      <button class="secondary" type="button" data-action="levels">${kinder ? "レベルを かえる" : "レベルをかえる"}</button>
    </div>
  `;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function speak(text: string): void {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}

function startRound(nextLevel: Level): void {
  level = nextLevel;
  round = prepareRound(nextLevel);
  index = 0;
  lies = 0;
  answered = false;
  selected = null;
  busy = false;
  character.setState(0, "idle");
  updateMeter();
  updateChrome();
  renderQuiz();
  speak(currentQuestion().say);
}

async function answer(choice: string): Promise<void> {
  if (screen !== "quiz" || answered || busy) return;
  const question = currentQuestion();
  answered = true;
  selected = choice;
  busy = true;
  renderQuiz();

  if (choice === question.answer) {
    character.setState(lies, "happy");
    busy = false;
    renderQuiz();
    speak(copy().correct);
    return;
  }

  const previous = lies;
  lies += 1;
  await character.animateNose(previous, lies);
  updateMeter();
  busy = false;
  renderQuiz();
  speak(copy().wrong);
}

function goNext(): void {
  if (screen !== "quiz" || !answered || busy) return;
  if (index >= round.length - 1) {
    renderResult();
    speak(lies === 0 ? copy().resultAllCorrect : copy().resultGrew);
    return;
  }
  index += 1;
  answered = false;
  selected = null;
  character.setState(lies, "idle");
  renderQuiz();
  speak(currentQuestion().say);
}

panel.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const chosenLevel = target.closest<HTMLElement>("[data-level]")?.dataset.level;
  if (chosenLevel === "kinder" || chosenLevel === "elementary") {
    startRound(chosenLevel);
    return;
  }

  const action = target.closest<HTMLElement>("[data-action]")?.dataset.action;
  if (action === "again" && level) {
    startRound(level);
    return;
  }
  if (action === "levels") {
    renderStart();
    return;
  }
  if (action === "speak" && screen === "quiz") {
    speak(currentQuestion().say);
    return;
  }
  if (action === "next") {
    goNext();
    return;
  }

  const choice = target.closest<HTMLElement>("[data-choice]")?.dataset.choice;
  if (choice) {
    void answer(choice);
  }
});

renderStart();
