// 画面の部品を取得

const prevBtn = document.getElementById("prevBtn");
const qTitle = document.getElementById("qTitle");
const imageBox = document.getElementById("imageBox");
const answerEl = document.getElementById("answer");
const checkBtn = document.getElementById("checkBtn");
const nextBtn = document.getElementById("nextBtn");
const resetBtn = document.getElementById("resetBtn");
const msg = document.getElementById("msg");
const scoreEl = document.getElementById("score");
const totalEl = document.getElementById("total");
const logEl = document.getElementById("log");

// 問題データ（静岡 → 愛知 → 奈良）
const questions = [
  {
    title: "Q1. この都道府県は？",
    image: "https://illustimage.com/photo/dl/1630_1.png?20161013",
    // 「県」なしOK。ひらがなでもOKにしたいなら増やせる
    answers: ["静岡", "静岡県", "しずおか", "しずおかけん"],
  },
  {
    title: "Q2. この都道府県は？",
    image: "https://illustimage.com/photo/dl/546_1.png?20160706",
    answers: ["愛知", "愛知県", "あいち", "あいちけん"],
  },
  {
    title: "Q3. この都道府県は？",
    image: "https://illustimage.com/photo/dl/1622_1.png?20161013",
    answers: ["奈良", "奈良県", "なら", "ならけん"],
  },
];

let idx = 0;
let score = 0;
// 1問につき「正解したか」を記録（スコア二重加点防止）
const solved = Array(questions.length).fill(false);

totalEl.textContent = String(questions.length);
scoreEl.textContent = "0"; 

// 入力を比較しやすくする（表記ゆれ対策）
function normalize(s) {
  return s.trim().toLowerCase().replace(/\s+/g, "");
}

function render() {
  const q = questions[idx];
  qTitle.textContent = q.title;

  // 画像表示
  imageBox.innerHTML = `<img src="${q.image}" alt="都道府県シルエット">`;
  

  // 入力とメッセージを初期化
  answerEl.value = "";
  hideMsg();
  answerEl.focus();
}

function showEndScreen() {
  qTitle.textContent = "🎉 全問終了！";
  imageBox.innerHTML = "";
  msg.className = "msg ok";
  msg.textContent =
    `スコア：${score} / ${questions.length}\nお疲れさまでした！`;

  answerEl.disabled = true;
  checkBtn.disabled = true;
  nextBtn.disabled = true;
}
function showMsg(text, ok) {
  msg.textContent = text;
  msg.className = ok ? "msg ok" : "msg ng";
}

function hideMsg() {
  msg.textContent = "";
  msg.className = "msg";
}

function addLog(userText, ok) {
  const li = document.createElement("li");
  li.textContent =
    `Q${idx + 1}「${userText || "(未入力)"}」→ ${ok ? "正解" : "不正解"}`;
  logEl.prepend(li);
}

// 判定
checkBtn.addEventListener("click", () => {
  const q = questions[idx];
  const userRaw = answerEl.value;
  const user = normalize(userRaw);
  const ok = q.answers.map(normalize).includes(user);

  if (ok) {
    if (!solved[idx]) {
      solved[idx] = true;
      score += 1;
      scoreEl.textContent = String(score);
    }
    showMsg("✅ 正解！\n次へで次の問題に進めるよ。", true);
  } else {
    showMsg("❌ 不正解！\nもう一回考えてみて。", false);
  }

  addLog(userRaw, ok);
});

// 次へ
nextBtn.addEventListener("click", () => {
  idx++;

  if (idx >= questions.length) {
    showEndScreen();
  } else {
    render();
  }
});

// 戻る
prevBtn.addEventListener("click", () => {
  if (idx > 0) {
    idx--;
    render();
  }
});

// リセット（スコア・ログ・正解状態も消す）
resetBtn.addEventListener("click", () => {
  idx = 0;
  score = 0;
  scoreEl.textContent = "0";
  logEl.innerHTML = "";
  for (let i = 0; i < solved.length; i++) solved[i] = false;
  answerEl.disabled = false;
  checkBtn.disabled = false;
  nextBtn.disabled = false;

  render();
 
});

// Enterで判定
answerEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkBtn.click();
});

// 初期表示
render();