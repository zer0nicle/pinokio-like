import "./style.css";
import { mountCharacter, noseLengthCm } from "./character";
import { prepareRound, type Question } from "./questions";

type Screen = "start" | "quiz" | "result";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) {
  throw new Error("アプリの表示先が見つかりません。");
}

app.innerHTML = `
  <main class="app">
    <header class="hero">
      <p class="eyebrow">ピノキオ風クイズ</p>
      <h1>鼻伸びクイズ</h1>
      <p class="lead">正解と違う答えを選ぶと鼻が伸びます。本当の嘘を見抜く道具ではありません。</p>
    </header>
    <section class="stage">
      <div class="character-card">
        <div id="character" class="character"></div>
        <div class="meter">
          <span>いまの鼻</span>
          <strong id="nose-meter">3cm</strong>
        </div>
      </div>
      <div id="panel" class="panel"></div>
    </section>
  </main>
`;

const panelElement = document.querySelector<HTMLElement>("#panel");
const meterElement = document.querySelector<HTMLElement>("#nose-meter");
const characterHost = document.querySelector<HTMLElement>("#character");
if (!panelElement || !meterElement || !characterHost) {
  throw new Error("画面の部品が見つかりません。");
}

const panel = panelElement;
const meter = meterElement;
const character = mountCharacter(characterHost);

let screen: Screen = "start";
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

function updateMeter(): void {
  meter.textContent = `${noseLengthCm(lies)}cm`;
}

function renderStart(): void {
  screen = "start";
  character.setState(0, "idle");
  updateMeter();
  panel.innerHTML = `
    <p class="progress">全10問</p>
    <h2>本当のことを答えると、鼻はそのままです。</h2>
    <p class="note">各問は3つの答えから選びます。事実と違う答えを選ぶたびに、鼻が一段伸びます。正解しても鼻は縮みません。</p>
    <div class="actions">
      <button class="primary" type="button" data-action="start">はじめる</button>
    </div>
  `;
}

function renderQuiz(): void {
  screen = "quiz";
  const question = currentQuestion();
  const feedback =
    answered && selected
      ? selected === question.answer
        ? `<p class="feedback good" role="status">本当ですね。鼻はそのままです。</p>`
        : `<p class="feedback bad" role="status">それは違います。鼻が伸びました。</p>`
      : "";

  const choices = question.choices
    .map((choice) => {
      const classes = ["choice"];
      if (answered && choice === question.answer) classes.push("is-correct");
      if (answered && choice === selected && choice !== question.answer) classes.push("is-wrong");
      return `<button class="${classes.join(" ")}" type="button" data-choice="${escapeHtml(choice)}" ${answered || busy ? "disabled" : ""}>${escapeHtml(choice)}</button>`;
    })
    .join("");

  const nextLabel = index === round.length - 1 ? "結果を見る" : "次の問題";

  panel.innerHTML = `
    <p class="progress">${index + 1} / ${round.length}</p>
    <h2>${escapeHtml(question.prompt)}</h2>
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
  character.setState(lies, lies > 0 ? "lie" : "happy");
  updateMeter();
  panel.innerHTML = `
    <p class="progress">10問おわりました</p>
    <h2>${lies === 0 ? "全部本当でした。鼻はそのままです。" : "違う答えのぶんだけ、鼻が伸びました。"}</h2>
    <div class="stats">
      <div class="stat"><span>嘘の回数</span><strong>${lies}回</strong></div>
      <div class="stat"><span>鼻の長さ</span><strong>${noseLengthCm(lies)}cm</strong></div>
    </div>
    <div class="actions">
      <button class="primary" type="button" data-action="again">もう一度遊ぶ</button>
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

function startRound(): void {
  round = prepareRound();
  index = 0;
  lies = 0;
  answered = false;
  selected = null;
  busy = false;
  character.setState(0, "idle");
  updateMeter();
  renderQuiz();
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
    return;
  }

  const previous = lies;
  lies += 1;
  await character.animateNose(previous, lies);
  updateMeter();
  busy = false;
  renderQuiz();
}

function goNext(): void {
  if (screen !== "quiz" || !answered || busy) return;
  if (index >= round.length - 1) {
    renderResult();
    return;
  }
  index += 1;
  answered = false;
  selected = null;
  character.setState(lies, "idle");
  renderQuiz();
}

panel.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const action = target.closest<HTMLElement>("[data-action]")?.dataset.action;
  if (action === "start" || action === "again") {
    startRound();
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
