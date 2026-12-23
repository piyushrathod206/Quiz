const QUIZ_DATA = [
  {
    topic: "syntax",
    question: "Which language is used for this project?",
    options: [
      { key: "A", text: "Python" },
      { key: "B", text: "C++" },
      { key: "C", text: "Java" },
      { key: "D", text: "HTML" },
    ],
    correct: "B",
  },
  {
    topic: "syntax",
    question: "Which symbol ends a C++ statement?",
    options: [
      { key: "A", text: "." },
      { key: "B", text: "," },
      { key: "C", text: ";" },
      { key: "D", text: ":" },
    ],
    correct: "C",
  },
  {
    topic: "syntax",
    question: "Which function is the starting point of C++?",
    options: [
      { key: "A", text: "start()" },
      { key: "B", text: "main()" },
      { key: "C", text: "run()" },
      { key: "D", text: "begin()" },
    ],
    correct: "B",
  },
  {
    topic: "types",
    question: "Which header file is used for input and output?",
    options: [
      { key: "A", text: "iostream" },
      { key: "B", text: "math" },
      { key: "C", text: "string" },
      { key: "D", text: "stdio" },
    ],
    correct: "A",
  },
  {
    topic: "types",
    question: "Which data type stores whole numbers?",
    options: [
      { key: "A", text: "float" },
      { key: "B", text: "char" },
      { key: "C", text: "int" },
      { key: "D", text: "string" },
    ],
    correct: "C",
  },
  {
    topic: "types",
    question: "Which operator is used for addition?",
    options: [
      { key: "A", text: "+" },
      { key: "B", text: "-" },
      { key: "C", text: "*" },
      { key: "D", text: "/" },
    ],
    correct: "A",
  },
  {
    topic: "loops",
    question: "Which loop executes at least once?",
    options: [
      { key: "A", text: "for" },
      { key: "B", text: "while" },
      { key: "C", text: "do-while" },
      { key: "D", text: "if" },
    ],
    correct: "C",
  },
  {
    topic: "oop",
    question: "Which keyword is used to create a class?",
    options: [
      { key: "A", text: "function" },
      { key: "B", text: "class" },
      { key: "C", text: "object" },
      { key: "D", text: "define" },
    ],
    correct: "B",
  },
  {
    topic: "loops",
    question: "Which statement is used for decision making?",
    options: [
      { key: "A", text: "if" },
      { key: "B", text: "cout" },
      { key: "C", text: "return" },
      { key: "D", text: "include" },
    ],
    correct: "A",
  },
  {
    topic: "oop",
    question: "Which object is used to display output?",
    options: [
      { key: "A", text: "cin" },
      { key: "B", text: "cout" },
      { key: "C", text: "int" },
      { key: "D", text: "main" },
    ],
    correct: "B",
  },
];

const QUIZ_DURATION_SECONDS = 300;

function createInitialQuestionsState() {
  return QUIZ_DATA.map(() => ({
    attempts: 0,
    wrongChoices: [],
    selected: null,
    finalized: false,
    isCorrectFirstTry: false,
    retriedCorrect: false,
    skipped: false,
    markedForReview: false,
  }));
}

const state = {
  name: "",
  rollNo: "",
  currentIndex: 0,
  remainingSeconds: QUIZ_DURATION_SECONDS,
  timerId: null,
  questions: createInitialQuestionsState(),
};

// Elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startForm = document.getElementById("start-form");
const studentNameInput = document.getElementById("student-name");
const rollNoInput = document.getElementById("roll-no");
const formError = document.getElementById("form-error");

const studentChip = document.getElementById("student-chip");
const timerPill = document.getElementById("timer-pill");
const timerText = document.getElementById("timer-text");
const exitQuizBtn = document.getElementById("exit-quiz-btn");

const topProgressRing = document.getElementById("top-progress-ring");
const topProgressPct = document.getElementById("top-progress-pct");
const progressFraction = document.getElementById("progress-fraction");
const progressSubtext = document.getElementById("progress-subtext");
const topProgressBar = document.getElementById("top-progress-bar");
const pointsBadge = document.getElementById("points-badge");

const orbitContainer = document.getElementById("orbit-container");
const orbitNodes = document.getElementById("orbit-nodes");
const radarShape = document.getElementById("radar-shape");
const hubProgressPct = document.getElementById("hub-progress-pct");

const questionBadge = document.getElementById("question-badge");
const markReviewBtn = document.getElementById("mark-review-btn");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const feedbackBanner = document.getElementById("feedback-banner");

const prevBtn = document.getElementById("prev-btn");
const skipBtn = document.getElementById("skip-btn");
const nextBtn = document.getElementById("next-btn");
const finishQuizBtn = document.getElementById("finish-quiz-btn");

const achStart = document.getElementById("ach-start");
const achStreak = document.getElementById("ach-streak");
const achHalf = document.getElementById("ach-half");
const achMaster = document.getElementById("ach-master");

// Summary Elements
const homeBtn = document.getElementById("home-btn");
const summaryHeading = document.getElementById("summary-heading");
const summaryPoints = document.getElementById("summary-points");
const summaryStudent = document.getElementById("summary-student");
const summaryRing = document.getElementById("summary-ring");
const summaryPct = document.getElementById("summary-pct");
const summaryBar = document.getElementById("summary-bar");
const summaryPtsPill = document.getElementById("summary-pts-pill");
const summaryRadarShape = document.getElementById("summary-radar-shape");
const summaryHubPct = document.getElementById("summary-hub-pct");
const statTotal = document.getElementById("stat-total");
const statCorrect = document.getElementById("stat-correct");
const statWrong = document.getElementById("stat-wrong");
const statSkipped = document.getElementById("stat-skipped");

const tabButtons = document.querySelectorAll(".cosmic-tab-btn[data-tab]");
const playAgainTab = document.getElementById("play-again-tab");
const tabStandings = document.getElementById("tab-standings");
const tabReview = document.getElementById("tab-review");
const standingsList = document.getElementById("standings-list");
const reviewList = document.getElementById("review-list");

function showScreen(screen) {
  welcomeScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  screen.classList.remove("hidden");
}

function formatTime(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function stopTimer() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function startTimer() {
  stopTimer();
  state.remainingSeconds = QUIZ_DURATION_SECONDS;
  timerPill.classList.remove("timer-low");
  timerText.textContent = formatTime(state.remainingSeconds);

  state.timerId = setInterval(() => {
    state.remainingSeconds -= 1;
    if (state.remainingSeconds <= 60) {
      timerPill.classList.add("timer-low");
    }
    if (state.remainingSeconds <= 0) {
      timerText.textContent = "00:00";
      stopTimer();
      finishQuiz();
      return;
    }
    timerText.textContent = formatTime(state.remainingSeconds);
  }, 1000);
}

function startQuiz() {
  state.currentIndex = 0;
  state.questions = createInitialQuestionsState();
  studentChip.textContent = `${state.name} • ${state.rollNo}`;
  showScreen(quizScreen);
  startTimer();
  renderAll();
}

function getTopicProgress(topic) {
  let total = 0;
  let done = 0;
  QUIZ_DATA.forEach((item, idx) => {
    if (item.topic === topic) {
      total += 1;
      const q = state.questions[idx];
      if (q.finalized && !q.skipped) {
        done += 1;
      }
    }
  });
  return total === 0 ? 0 : done / total;
}

function updateStatsAndAchievements() {
  let completed = 0;
  let score = 0;
  let streak = 0;
  let maxStreak = 0;

  state.questions.forEach((q) => {
    if (q.finalized) {
      completed += 1;
    }
    if (q.isCorrectFirstTry) {
      score += 1;
      streak += 1;
      if (streak > maxStreak) maxStreak = streak;
    } else if (q.finalized) {
      streak = 0;
    }
  });

  const pct = Math.round((completed / QUIZ_DATA.length) * 100);
  topProgressPct.textContent = `${pct}%`;
  hubProgressPct.textContent = `${pct}%`;
  topProgressRing.style.background = `conic-gradient(#a855f7 ${pct * 3.6}deg, rgba(255,255,255,0.12) 0deg)`;
  topProgressBar.style.width = `${pct}%`;
  progressFraction.textContent = `${completed} / ${QUIZ_DATA.length} Questions`;
  pointsBadge.textContent = `+${score * 10} pts`;

  if (completed === 0) {
    progressSubtext.textContent = "Pick a question to start!";
  } else if (completed < 5) {
    progressSubtext.textContent = "You're doing great! 💪";
  } else if (completed < 10) {
    progressSubtext.textContent = "More than halfway there! 🚀";
  } else {
    progressSubtext.textContent = "All questions completed! 🏆";
  }

  // Radar polygon (top: syntax, right: loops, bottom: oop, left: types)
  const rMin = 14;
  const rMax = 58;
  const sTop = rMin + getTopicProgress("syntax") * (rMax - rMin);
  const sRight = rMin + getTopicProgress("loops") * (rMax - rMin);
  const sBottom = rMin + getTopicProgress("oop") * (rMax - rMin);
  const sLeft = rMin + getTopicProgress("types") * (rMax - rMin);
  radarShape.setAttribute(
    "points",
    `80,${80 - sTop} ${80 + sRight},80 80,${80 + sBottom} ${80 - sLeft},80`
  );

  achStart.classList.toggle("unlocked", completed >= 1);
  achStreak.classList.toggle("unlocked", maxStreak >= 3);
  achHalf.classList.toggle("unlocked", completed >= 5);
  achMaster.classList.toggle("unlocked", completed === QUIZ_DATA.length);
}

function renderOrbitNodes() {
  orbitNodes.innerHTML = "";
  const size = orbitContainer.clientWidth || 340;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 26;

  QUIZ_DATA.forEach((_, idx) => {
    const qState = state.questions[idx];
    // Start at bottom-left-ish and go clockwise like the reference ring
    const angle = ((idx / QUIZ_DATA.length) * Math.PI * 2) - Math.PI * 0.85;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "orbit-node";
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
    btn.setAttribute("aria-label", `Question ${idx + 1}`);

    if (idx === state.currentIndex) {
      btn.classList.add("current");
    } else if (qState.finalized) {
      if (qState.skipped) {
        btn.classList.add("skipped");
      } else if (qState.isCorrectFirstTry || qState.retriedCorrect) {
        btn.classList.add("answered-ok");
      } else {
        btn.classList.add("answered-bad");
      }
    }

    if (qState.markedForReview) {
      btn.classList.add("review-marked");
    }

    const numSpan = document.createElement("span");
    numSpan.textContent = String(idx + 1);
    btn.appendChild(numSpan);

    if (qState.isCorrectFirstTry) {
      const stars = document.createElement("span");
      stars.className = "node-stars";
      stars.textContent = "⭐⭐";
      btn.appendChild(stars);
    } else if (qState.retriedCorrect) {
      const stars = document.createElement("span");
      stars.className = "node-stars";
      stars.textContent = "⭐";
      btn.appendChild(stars);
    }

    btn.addEventListener("click", () => {
      state.currentIndex = idx;
      renderAll();
    });

    orbitNodes.appendChild(btn);
  });
}

function renderActiveQuestion() {
  const idx = state.currentIndex;
  const item = QUIZ_DATA[idx];
  const qState = state.questions[idx];

  questionBadge.textContent = `Question ${idx + 1}`;
  questionText.textContent = item.question;

  markReviewBtn.classList.toggle("marked", qState.markedForReview);
  markReviewBtn.setAttribute("aria-pressed", String(qState.markedForReview));

  optionsList.innerHTML = "";
  item.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cosmic-opt-btn";
    btn.dataset.key = opt.key;

    const keyPill = document.createElement("span");
    keyPill.className = "opt-key-pill";
    keyPill.textContent = opt.key;

    const textSpan = document.createElement("span");
    textSpan.textContent = opt.text;

    btn.appendChild(keyPill);
    btn.appendChild(textSpan);

    if (qState.finalized) {
      btn.disabled = true;
      if (opt.key === item.correct && !qState.skipped) {
        btn.classList.add("correct");
      } else if (
        qState.wrongChoices.includes(opt.key) ||
        (qState.selected === opt.key && opt.key !== item.correct)
      ) {
        btn.classList.add("wrong");
      }
    } else if (qState.wrongChoices.includes(opt.key)) {
      btn.disabled = true;
      btn.classList.add("wrong");
    }

    btn.addEventListener("click", () => handleAnswer(opt.key));
    optionsList.appendChild(btn);
  });

  if (qState.finalized) {
    if (qState.skipped) {
      feedbackBanner.className = "cosmic-feedback wrong";
      feedbackBanner.textContent = "Question skipped. Check Summary at the end for the answer.";
    } else if (qState.isCorrectFirstTry) {
      feedbackBanner.className = "cosmic-feedback correct";
      feedbackBanner.textContent = "Correct answer! (+10 points)";
    } else if (qState.retriedCorrect) {
      feedbackBanner.className = "cosmic-feedback correct";
      feedbackBanner.textContent = "Correct on retry! (Only first-attempt answers earn points)";
    } else {
      feedbackBanner.className = "cosmic-feedback wrong";
      feedbackBanner.textContent = `Wrong answer! Correct answer: ${item.correct}`;
    }
  } else if (qState.attempts === 1) {
    feedbackBanner.className = "cosmic-feedback wrong";
    feedbackBanner.textContent = "Wrong answer! Please try again.";
  } else {
    feedbackBanner.className = "cosmic-feedback hidden";
    feedbackBanner.textContent = "";
  }

  prevBtn.disabled = idx === 0;
  skipBtn.classList.toggle("hidden", qState.finalized);
  nextBtn.innerHTML =
    idx === QUIZ_DATA.length - 1
      ? `Finish <span>&rsaquo;</span>`
      : `Continue <span>&rsaquo;</span>`;
}

function renderAll() {
  updateStatsAndAchievements();
  renderOrbitNodes();
  renderActiveQuestion();
}

function handleAnswer(selectedKey) {
  const idx = state.currentIndex;
  const qState = state.questions[idx];
  const item = QUIZ_DATA[idx];

  if (qState.finalized || qState.wrongChoices.includes(selectedKey)) return;

  qState.attempts += 1;
  qState.skipped = false;
  const isCorrect = selectedKey === item.correct;

  if (!isCorrect && qState.attempts === 1) {
    qState.wrongChoices.push(selectedKey);
    renderAll();
    return;
  }

  qState.finalized = true;
  qState.selected = selectedKey;
  if (isCorrect) {
    qState.isCorrectFirstTry = qState.attempts === 1;
    qState.retriedCorrect = qState.attempts > 1;
  } else {
    qState.wrongChoices.push(selectedKey);
  }

  renderAll();
}

function skipQuestion() {
  const idx = state.currentIndex;
  const qState = state.questions[idx];
  if (qState.finalized) return;

  qState.finalized = true;
  qState.skipped = true;
  qState.selected = "Skipped";

  if (idx < QUIZ_DATA.length - 1) {
    state.currentIndex += 1;
    renderAll();
  } else {
    finishQuiz();
  }
}

function ordinal(n) {
  if (n === 1) return "1st";
  if (n === 2) return "2nd";
  if (n === 3) return "3rd";
  return `${n}th`;
}

function finishQuiz() {
  stopTimer();

  const total = QUIZ_DATA.length;
  let score = 0;
  let wrongCount = 0;
  let skippedCount = 0;

  state.questions.forEach((qState) => {
    if (qState.isCorrectFirstTry) {
      score += 1;
    } else if (qState.skipped || !qState.finalized) {
      skippedCount += 1;
    } else if (!qState.retriedCorrect) {
      wrongCount += 1;
    }
  });

  const points = score * 10;
  const percentage = Math.round((score / total) * 100);

  summaryHeading.textContent =
    percentage >= 70 ? "Congratulations!" : percentage >= 40 ? "Good Effort!" : "Keep Practicing!";
  summaryPoints.textContent = `You've scored +${points} points (${score}/${total} first-try correct)`;
  summaryStudent.textContent = `${state.name} • ${state.rollNo}`;

  summaryPct.textContent = `${percentage}%`;
  summaryHubPct.textContent = `${percentage}%`;
  summaryRing.style.background = `conic-gradient(#a855f7 ${percentage * 3.6}deg, rgba(255,255,255,0.12) 0deg)`;
  summaryBar.style.width = `${percentage}%`;
  summaryPtsPill.textContent = `+${points} pts`;

  const rMin = 14;
  const rMax = 58;
  const sTop = rMin + getTopicProgress("syntax") * (rMax - rMin);
  const sRight = rMin + getTopicProgress("loops") * (rMax - rMin);
  const sBottom = rMin + getTopicProgress("oop") * (rMax - rMin);
  const sLeft = rMin + getTopicProgress("types") * (rMax - rMin);
  summaryRadarShape.setAttribute(
    "points",
    `80,${80 - sTop} ${80 + sRight},80 80,${80 + sBottom} ${80 - sLeft},80`
  );

  statTotal.textContent = String(total).padStart(2, "0");
  statCorrect.textContent = String(score).padStart(2, "0");
  statWrong.textContent = String(wrongCount).padStart(2, "0");
  statSkipped.textContent = String(skippedCount).padStart(2, "0");

  // Standings Leaderboard
  const peers = [
    { name: "Emili Williamson", pct: 80, bg: "#ddd6fe" },
    { name: "Kelin Harward", pct: 70, bg: "#fed7aa" },
    { name: "James Haydon", pct: 70, bg: "#bbf7d0" },
    { name: "Jessica Taylor", pct: 60, bg: "#bfdbfe" },
    { name: `${state.name} (You)`, pct: percentage, bg: "#fbcfe8", isUser: true },
  ].sort((a, b) => b.pct - a.pct);

  standingsList.innerHTML = "";
  peers.forEach((p, idx) => {
    const li = document.createElement("li");
    li.className = "standing-row";
    if (idx === 0) li.classList.add("is-top");
    if (p.isUser) li.classList.add("is-user");

    const rankSpan = document.createElement("span");
    rankSpan.className = "rank-num";
    rankSpan.textContent = ordinal(idx + 1);

    const playerDiv = document.createElement("div");
    playerDiv.className = "player-cell";

    const avatar = document.createElement("div");
    avatar.className = "avatar-badge";
    avatar.style.background = p.bg;
    avatar.textContent = p.name.charAt(0).toUpperCase();
    if (idx === 0) {
      const crown = document.createElement("span");
      crown.className = "avatar-crown";
      crown.textContent = "👑";
      avatar.appendChild(crown);
    }

    const info = document.createElement("div");
    const nameDiv = document.createElement("div");
    nameDiv.className = "player-name";
    nameDiv.textContent = p.name;
    info.appendChild(nameDiv);

    if (idx === 0) {
      const subDiv = document.createElement("div");
      subDiv.className = "player-sub";
      subDiv.textContent = `Won 🪙 ${Math.max(50, p.pct)}`;
      info.appendChild(subDiv);
    }

    playerDiv.appendChild(avatar);
    playerDiv.appendChild(info);

    const pctSpan = document.createElement("span");
    pctSpan.className = "pct-cell";
    pctSpan.textContent = `${p.pct}%`;

    li.appendChild(rankSpan);
    li.appendChild(playerDiv);
    li.appendChild(pctSpan);
    standingsList.appendChild(li);
  });

  // Review Tab
  reviewList.innerHTML = "";
  QUIZ_DATA.forEach((item, idx) => {
    const qState = state.questions[idx];
    const isUnanswered = qState.skipped || !qState.finalized;

    const li = document.createElement("li");
    li.className = "review-card-item";

    const title = document.createElement("div");
    title.className = "review-q-title";
    title.textContent = `${idx + 1}. ${item.question}`;

    const meta = document.createElement("div");
    meta.className = "review-q-meta";

    const status = document.createElement("span");
    if (isUnanswered) {
      status.className = "badge-skip";
      status.textContent = "Skipped";
    } else if (qState.isCorrectFirstTry) {
      status.className = "badge-ok";
      status.textContent = "Correct";
    } else if (qState.retriedCorrect) {
      status.className = "badge-ok";
      status.textContent = "Correct (Retry)";
    } else {
      status.className = "badge-bad";
      status.textContent = "Wrong";
    }

    const yours = document.createElement("span");
    yours.textContent = isUnanswered ? "No answer selected" : `Your answer: ${qState.selected}`;

    meta.appendChild(status);
    meta.appendChild(yours);

    if (!qState.isCorrectFirstTry) {
      const right = document.createElement("span");
      right.textContent = `Correct answer: ${item.correct}`;
      meta.appendChild(right);
    }

    li.appendChild(title);
    li.appendChild(meta);
    reviewList.appendChild(li);
  });

  // Default to Standings tab
  switchSummaryTab("standings");
  showScreen(resultScreen);
}

function switchSummaryTab(tabName) {
  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.tab === tabName;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
  tabStandings.classList.toggle("hidden", tabName !== "standings");
  tabReview.classList.toggle("hidden", tabName !== "review");
}

// Event Listeners
startForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = studentNameInput.value.trim();
  const rollNo = rollNoInput.value.trim();

  if (!name || !rollNo) {
    formError.textContent = "Please enter both your Student Name and Registration Number.";
    formError.classList.remove("hidden");
    return;
  }

  formError.classList.add("hidden");
  state.name = name;
  state.rollNo = rollNo;
  startQuiz();
});

markReviewBtn.addEventListener("click", () => {
  const qState = state.questions[state.currentIndex];
  qState.markedForReview = !qState.markedForReview;
  renderAll();
});

prevBtn.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderAll();
  }
});

skipBtn.addEventListener("click", skipQuestion);

nextBtn.addEventListener("click", () => {
  if (state.currentIndex < QUIZ_DATA.length - 1) {
    state.currentIndex += 1;
    renderAll();
  } else {
    finishQuiz();
  }
});

finishQuizBtn.addEventListener("click", finishQuiz);

exitQuizBtn.addEventListener("click", () => {
  stopTimer();
  showScreen(welcomeScreen);
});

homeBtn.addEventListener("click", () => {
  stopTimer();
  showScreen(welcomeScreen);
});

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchSummaryTab(btn.dataset.tab));
});

playAgainTab.addEventListener("click", () => {
  startQuiz();
});

window.addEventListener("resize", () => {
  if (!quizScreen.classList.contains("hidden")) {
    renderOrbitNodes();
  }
});

document.addEventListener("keydown", (e) => {
  if (quizScreen.classList.contains("hidden")) return;

  const key = e.key.toUpperCase();
  const qState = state.questions[state.currentIndex];
  if (!qState.finalized && ["A", "B", "C", "D"].includes(key)) {
    handleAnswer(key);
  } else if (e.key === "Enter" && qState.finalized) {
    e.preventDefault();
    if (state.currentIndex < QUIZ_DATA.length - 1) {
      state.currentIndex += 1;
      renderAll();
    } else {
      finishQuiz();
    }
  }
});
