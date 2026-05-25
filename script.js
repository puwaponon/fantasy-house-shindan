const resultNames = {
  1: "森の木ハウス",
  2: "ローズガーデンのティーハウス",
  3: "空色のガラスハウス",
  4: "古書と秘密の隠れ家",
  5: "星降る展望ハウス",
  6: "魔法のステンドグラス館",
  7: "からくり時計塔",
  8: "雲の上のおうち"
};

const questions = [
  {
    text: "カフェで座りたい場所は？",
    answers: [
      ["A", "窓際", 3],
      ["B", "甘いものの近く", 2],
      ["C", "静かな奥", 4],
      ["D", "外が見える席", 5]
    ]
  },
  {
    text: "つい集めてしまうものは？",
    answers: [
      ["A", "木や自然っぽい雑貨", 1],
      ["B", "可愛いカップやお皿", 2],
      ["C", "透明な小物", 6],
      ["D", "本やノート", 4]
    ]
  },
  {
    text: "疲れた日に欲しいものは？",
    answers: [
      ["A", "森みたいな静けさ", 1],
      ["B", "甘いお菓子", 2],
      ["C", "開放感", 8],
      ["D", "一人の時間", 7]
    ]
  },
  {
    text: "好きな天気は？",
    answers: [
      ["A", "木漏れ日の晴れ", 1],
      ["B", "春のぽかぽか", 2],
      ["C", "雨上がり", 3],
      ["D", "夜空が綺麗な日", 5]
    ]
  },
  {
    text: "部屋に置きたいものは？",
    answers: [
      ["A", "観葉植物", 1],
      ["B", "ティーセット", 2],
      ["C", "ガラスのランプ", 6],
      ["D", "本棚", 4]
    ]
  },
  {
    text: "つい見てしまうものは？",
    answers: [
      ["A", "星空", 5],
      ["B", "キラキラした光", 6],
      ["C", "時計や機械", 7],
      ["D", "雲", 8]
    ]
  },
  {
    text: "休日の理想は？",
    answers: [
      ["A", "のんびり散歩", 1],
      ["B", "カフェ巡り", 2],
      ["C", "新しい景色を見る", 3],
      ["D", "家で好きなことに没頭", 4]
    ]
  },
  {
    text: "「落ち着く」と聞いて思い浮かぶのは？",
    answers: [
      ["A", "木の香り", 1],
      ["B", "紅茶の香り", 2],
      ["C", "空の広さ", 8],
      ["D", "静かな部屋", 4]
    ]
  },
  {
    text: "好きな小物は？",
    answers: [
      ["A", "小さな鉢植え", 1],
      ["B", "お菓子の缶", 2],
      ["C", "きれいなガラス瓶", 6],
      ["D", "古い腕時計", 7]
    ]
  },
  {
    text: "気分転換にしたいことは？",
    answers: [
      ["A", "公園を歩く", 1],
      ["B", "甘いものを食べる", 2],
      ["C", "空を見上げる", 8],
      ["D", "星を見る", 5]
    ]
  },
  {
    text: "好きな色の雰囲気は？",
    answers: [
      ["A", "やさしい緑", 1],
      ["B", "淡いピンク", 2],
      ["C", "透明な水色", 3],
      ["D", "深い紺色", 5]
    ]
  },
  {
    text: "ひとつだけ部屋を増やせるなら？",
    answers: [
      ["A", "植物の部屋", 1],
      ["B", "お茶とお菓子の部屋", 2],
      ["C", "光が入る部屋", 6],
      ["D", "作業に集中できる部屋", 7]
    ]
  }
];

const screens = {
  start: document.getElementById("start-screen"),
  question: document.getElementById("question-screen"),
  result: document.getElementById("result-screen")
};

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const shareButton = document.getElementById("share-button");
const questionTitle = document.getElementById("question-title");
const answerList = document.getElementById("answer-list");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const resultImage = document.getElementById("result-image");
const shareStatus = document.getElementById("share-status");

let currentQuestion = 0;
let lastChosenType = null;
let finalType = null;
let resultLoadToken = 0;
let scores = {};

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("is-active"));
  screens[name].classList.add("is-active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetQuiz() {
  currentQuestion = 0;
  lastChosenType = null;
  finalType = null;
  resultLoadToken += 1;
  resultImage.removeAttribute("src");
  resultImage.alt = "";
  scores = Object.fromEntries(Object.keys(resultNames).map((key) => [key, 0]));
  shareStatus.textContent = "";
}

function startQuiz() {
  resetQuiz();
  showScreen("question");
  renderQuestion();
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const currentNumber = currentQuestion + 1;
  progressText.textContent = `${currentNumber} / ${questions.length}`;
  progressFill.style.width = `${(currentNumber / questions.length) * 100}%`;
  questionTitle.textContent = question.text;
  answerList.innerHTML = "";

  question.answers.forEach(([label, text, type]) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.innerHTML = `<span class="answer-label">${label}</span>${text}`;
    button.addEventListener("click", () => chooseAnswer(type));
    answerList.appendChild(button);
  });
}

function chooseAnswer(type) {
  scores[type] += 1;
  lastChosenType = type;
  currentQuestion += 1;

  if (currentQuestion < questions.length) {
    renderQuestion();
    return;
  }

  showResult();
}

function chooseResult() {
  const highestScore = Math.max(...Object.values(scores));
  const topTypes = Object.entries(scores)
    .filter(([, score]) => score === highestScore)
    .map(([type]) => Number(type));

  if (topTypes.length === 1) {
    return topTypes[0];
  }

  if (topTypes.includes(lastChosenType)) {
    return lastChosenType;
  }

  return topTypes[Math.floor(Math.random() * topTypes.length)];
}

function showResult() {
  finalType = chooseResult();
  const confirmedType = finalType;
  const nextSrc = `assets/result${confirmedType}.png`;
  const token = resultLoadToken + 1;
  resultLoadToken = token;

  resultImage.removeAttribute("src");
  resultImage.alt = "";

  const preloadImage = new Image();
  preloadImage.onload = () => {
    if (token !== resultLoadToken || confirmedType !== finalType) return;

    resultImage.src = nextSrc;
    resultImage.alt = `診断結果 ${resultNames[confirmedType]}`;
    showScreen("result");
  };
  preloadImage.src = nextSrc;
}

async function shareResult() {
  if (!finalType) return;

  const text = `幻想おうち診断をやってみました。\n私の結果は『${resultNames[finalType]}』でした。\n今日はどの家に帰る？`;
  const shareData = {
    title: "幻想おうち診断",
    text,
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      shareStatus.textContent = "";
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(text);
    shareStatus.textContent = "シェア文をコピーしました。";
  } catch {
    shareStatus.textContent = text;
  }
}

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", startQuiz);
shareButton.addEventListener("click", shareResult);
