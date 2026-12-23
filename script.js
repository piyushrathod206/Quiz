const QUIZ_DATA = [
  {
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

const QUIZ_DURATION_SECONDS = 300; // 5 minutes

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

// DOM elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const navStudentPill = document.getElementById("nav-student-pill");
const exitQuizBtn = document.getElementById("exit-quiz-btn");

const startForm = document.getElementById("start-form");
const studentNameInput = document.getElementById("student-name");
const rollNoInput = document.getElementById("roll-no");
const formError = document.getElementById("form-error");

const timerDisplay = document.getElementById("timer-display");
const timerText = document.getElementById("timer-text");
const questionCounter = document.getElementById("question-counter");
const markReviewBtn = document.getElementById("mark-review-btn");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const feedbackBanner = document.getElementById("feedback-banner");

const prevBtn = document.getElementById("prev-btn");
const skipBtn = document.getElementById("skip-btn");
const nextBtn = document.getElementById("next-btn");

const navigatorGrid = document.getElementById("navigator-grid");
const answeredCountText = document.getElementById("answered-count-text");
const progressFill = document.getElementById("progress-fill");
const finishQuizBtn = document.getElementById("finish-quiz-btn");

const scoreRing = document.getElementById("score-ring");
const resultPercentage = document.getElementById("result-percentage");
const resultStudentLine = document.getElementById("result-student-line");
const statTotal = document.getElementById("stat-total");
const statCorrect = document.getElementById("stat-correct");
const statWrong = document.getElementById("stat-wrong");
const statSkipped = document.getElementById("stat-skipped");
const statMarks = document.getElementById("stat-marks");
const reviewList = document.getElementById("review-list");

const retryBtn = document.getElementById("retry-btn");
const newStudentBtn = document.getElementById("new-student-btn");

function showScreen(screen) {
  welcomeScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  screen.classList.remove("hidden");
}

function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs} remaining`;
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
  timerDisplay.classList.remove("timer-low");
  timerText.textContent = formatTime(state.remainingSeconds);

  state.timerId = setInterval(() => {
    state.remainingSeconds -= 1;
    if (state.remainingSeconds <= 60) {
      timerDisplay.classList.add("timer-low");
    }
    if (state.remainingSeconds <= 0) {
      timerText.textContent = "00:00 remaining";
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

  navStudentPill.textContent = `${state.name} (${state.rollNo})`;
  navStudentPill.classList.remove("hidden");
  exitQuizBtn.classList.remove("hidden");

  showScreen(quizScreen);
  startTimer();
  renderCurrentQuestion();
}

function renderNavigator() {
  navigatorGrid.innerHTML = "";
  let answeredCount = 0;

  state.questions.forEach((qState, idx) => {
    if (qState.finalized && !qState.skipped) {
      answeredCount += 1;
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-num-btn";
    btn.textContent = String(idx + 1);
    btn.setAttribute("aria-label", `Go to question ${idx + 1}`);

    if (idx === state.currentIndex) {
      btn.classList.add("current");
    } else if (qState.finalized && !qState.skipped) {
      btn.classList.add("answered");
    } else if (qState.skipped) {
      btn.classList.add("skipped");
    }

    if (qState.markedForReview) {
      btn.classList.add("review");
    }

    btn.addEventListener("click", () => {
      state.currentIndex = idx;
      renderCurrentQuestion();
    });

    navigatorGrid.appendChild(btn);
  });

  answeredCountText.textContent = `${answeredCount} of ${QUIZ_DATA.length} answered`;
  progressFill.style.width = `${(answeredCount / QUIZ_DATA.length) * 100}%`;
}

function renderCurrentQuestion() {
  const idx = state.currentIndex;
  const item = QUIZ_DATA[idx];
  const qState = state.questions[idx];
  const total = QUIZ_DATA.length;

  const numStr = String(idx + 1).padStart(2, "0");
  questionCounter.textContent = `QUESTION ${numStr} / ${total}`;
  questionText.textContent = item.question;

  markReviewBtn.classList.toggle("marked", qState.markedForReview);
  markReviewBtn.setAttribute("aria-pressed", String(qState.markedForReview));

  // Options 2x2 grid
  optionsList.innerHTML = "";
  item.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-card";
    btn.dataset.key = opt.key;

    const radio = document.createElement("span");
    radio.className = "option-radio";

    const label = document.createElement("span");
    const prefix = document.createElement("span");
    prefix.className = "option-prefix";
    prefix.textContent = `${opt.key}.`;
    label.appendChild(prefix);
    label.appendChild(document.createTextNode(` ${opt.text}`));

    btn.appendChild(radio);
    btn.appendChild(label);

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

  // Feedback banner state
  if (qState.finalized) {
    if (qState.skipped) {
      feedbackBanner.className = "feedback-banner wrong";
      feedbackBanner.textContent = "Question skipped. You can review the correct answer at the end.";
    } else if (qState.isCorrectFirstTry) {
      feedbackBanner.className = "feedback-banner correct";
      feedbackBanner.textContent = "Correct answer!";
    } else if (qState.retriedCorrect) {
      feedbackBanner.className = "feedback-banner correct";
      feedbackBanner.textContent =
        "Correct on retry! (Only first-attempt answers earn marks)";
    } else {
      feedbackBanner.className = "feedback-banner wrong";
      feedbackBanner.textContent = `Wrong answer! Correct answer: ${item.correct}`;
    }
  } else if (qState.attempts === 1) {
    feedbackBanner.className = "feedback-banner wrong";
    feedbackBanner.textContent = "Wrong answer! Please try again.";
  } else {
    feedbackBanner.className = "feedback-banner hidden";
    feedbackBanner.textContent = "";
  }

  prevBtn.disabled = idx === 0;
  skipBtn.classList.toggle("hidden", qState.finalized);
  nextBtn.textContent = idx === total - 1 ? "Finish quiz" : "Next question";

  renderNavigator();
}

function handleAnswer(selectedKey) {
  const idx = state.currentIndex;
  const qState = state.questions[idx];
  const item = QUIZ_DATA[idx];

  if (qState.finalized || qState.wrongChoices.includes(selectedKey)) return;

  qState.attempts += 1;
  qState.skipped = false;
  const isCorrect = selectedKey === item.correct;

  // First wrong attempt: let user retry without revealing the correct answer
  if (!isCorrect && qState.attempts === 1) {
    qState.wrongChoices.push(selectedKey);
    renderCurrentQuestion();
    return;
  }

  // Finalize on correct answer (1st or 2nd try) or 2nd wrong attempt
  qState.finalized = true;
  qState.selected = selectedKey;
  if (isCorrect) {
    qState.isCorrectFirstTry = qState.attempts === 1;
    qState.retriedCorrect = qState.attempts > 1;
  } else {
    qState.wrongChoices.push(selectedKey);
  }

  renderCurrentQuestion();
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
    renderCurrentQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  stopTimer();

  const total = QUIZ_DATA.length;
  let score = 0;
  let skippedCount = 0;
  let wrongCount = 0;

  state.questions.forEach((qState) => {
    if (qState.isCorrectFirstTry) {
      score += 1;
    } else if (qState.skipped || !qState.finalized) {
      skippedCount += 1;
    } else if (!qState.retriedCorrect) {
      wrongCount += 1;
    }
  });

  const percentage = Math.round((score / total) * 100);
  resultPercentage.textContent = `${percentage}%`;
  scoreRing.style.background = `conic-gradient(var(--primary) ${
    percentage * 3.6
  }deg, #e5e7eb 0deg)`;

  resultStudentLine.textContent = `Student: ${state.name} • Registration No: ${state.rollNo}`;
  statTotal.textContent = String(total);
  statCorrect.textContent = String(score);
  statWrong.textContent = String(wrongCount);
  statSkipped.textContent = String(skippedCount);
  statMarks.textContent = `${score}/${total}`;

  reviewList.innerHTML = "";
  QUIZ_DATA.forEach((item, idx) => {
    const qState = state.questions[idx];
    const li = document.createElement("li");
    li.className = "review-item";

    const qDiv = document.createElement("div");
    qDiv.className = "review-q";
    qDiv.textContent = `${idx + 1}. ${item.question}`;

    const metaDiv = document.createElement("div");
    metaDiv.className = "review-meta";

    const statusSpan = document.createElement("span");
    const isUnanswered = qState.skipped || !qState.finalized;

    if (isUnanswered) {
      statusSpan.className = "review-badge-skip";
      statusSpan.textContent = "Skipped";
    } else if (qState.isCorrectFirstTry) {
      statusSpan.className = "review-badge-ok";
      statusSpan.textContent = "Correct";
    } else if (qState.retriedCorrect) {
      statusSpan.className = "review-badge-ok";
      statusSpan.textContent = "Correct (Retry)";
    } else {
      statusSpan.className = "review-badge-bad";
      statusSpan.textContent = "Wrong";
    }

    const yourSpan = document.createElement("span");
    yourSpan.textContent = isUnanswered
      ? "No answer selected"
      : `Your answer: ${qState.selected}`;

    const correctSpan = document.createElement("span");
    correctSpan.textContent = `Correct answer: ${item.correct}`;

    metaDiv.appendChild(statusSpan);
    metaDiv.appendChild(yourSpan);
    if (!qState.isCorrectFirstTry) {
      metaDiv.appendChild(correctSpan);
    }

    li.appendChild(qDiv);
    li.appendChild(metaDiv);
    reviewList.appendChild(li);
  });

  exitQuizBtn.classList.add("hidden");
  showScreen(resultScreen);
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
  renderCurrentQuestion();
});

prevBtn.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderCurrentQuestion();
  }
});

skipBtn.addEventListener("click", skipQuestion);

nextBtn.addEventListener("click", () => {
  if (state.currentIndex < QUIZ_DATA.length - 1) {
    state.currentIndex += 1;
    renderCurrentQuestion();
  } else {
    finishQuiz();
  }
});

finishQuizBtn.addEventListener("click", finishQuiz);

exitQuizBtn.addEventListener("click", () => {
  stopTimer();
  exitQuizBtn.classList.add("hidden");
  navStudentPill.classList.add("hidden");
  showScreen(welcomeScreen);
});

retryBtn.addEventListener("click", () => {
  startQuiz();
});

newStudentBtn.addEventListener("click", () => {
  stopTimer();
  exitQuizBtn.classList.add("hidden");
  navStudentPill.classList.add("hidden");
  studentNameInput.value = "";
  rollNoInput.value = "";
  showScreen(welcomeScreen);
  studentNameInput.focus();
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
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  }
});
