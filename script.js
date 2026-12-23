const STORAGE_QUIZZES_KEY = "quizmaster_quizzes_v1";
const STORAGE_USERS_KEY = "quizmaster_users_v1";
const STORAGE_ATTEMPTS_KEY = "quizmaster_attempts_v1";

const DEFAULT_QUIZ_TYPES = [
  {
    id: "cpp-basics",
    title: "1. Basics of C++",
    icon: "⚙️",
    description: "C++ program structure, headers, I/O streams, data types, and operators.",
    topics: {
      top: { key: "syntax", label: "📘 Syntax" },
      left: { key: "io", label: "⌨️ I/O" },
      right: { key: "types", label: "📦 Types" },
      bottom: { key: "ops", label: "➕ Ops" },
    },
    questions: [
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
        topic: "io",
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
        topic: "ops",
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
        topic: "io",
        question: "Which object is used to display output?",
        options: [
          { key: "A", text: "cin" },
          { key: "B", text: "cout" },
          { key: "C", text: "int" },
          { key: "D", text: "main" },
        ],
        correct: "B",
      },
      {
        topic: "io",
        question: "Which object is used to read input from the keyboard?",
        options: [
          { key: "A", text: "cout" },
          { key: "B", text: "cerr" },
          { key: "C", text: "cin" },
          { key: "D", text: "clog" },
        ],
        correct: "C",
      },
      {
        topic: "types",
        question: "Which data type stores a single character like 'A'?",
        options: [
          { key: "A", text: "char" },
          { key: "B", text: "int" },
          { key: "C", text: "double" },
          { key: "D", text: "bool" },
        ],
        correct: "A",
      },
      {
        topic: "ops",
        question: "Which symbol is used for single-line comments in C++?",
        options: [
          { key: "A", text: "#" },
          { key: "B", text: "//" },
          { key: "C", text: "<!--" },
          { key: "D", text: "**" },
        ],
        correct: "B",
      },
    ],
  },
  {
    id: "cpp-conditionals",
    title: "2. Conditional Statements & Fundamentals of C++",
    icon: "🔀",
    description: "if, else-if, switch-case, relational & logical operators, and boolean fundamentals.",
    topics: {
      top: { key: "if", label: "🔀 if/else" },
      left: { key: "rel", label: "⚖️ Compare" },
      right: { key: "logic", label: "🧠 Logic" },
      bottom: { key: "switch", label: "🎛️ switch" },
    },
    questions: [
      {
        topic: "if",
        question: "Which statement is used for decision making in C++?",
        options: [
          { key: "A", text: "if" },
          { key: "B", text: "cout" },
          { key: "C", text: "return" },
          { key: "D", text: "include" },
        ],
        correct: "A",
      },
      {
        topic: "rel",
        question: "Which operator checks if two values are equal?",
        options: [
          { key: "A", text: "=" },
          { key: "B", text: "==" },
          { key: "C", text: "!=" },
          { key: "D", text: "<>" },
        ],
        correct: "B",
      },
      {
        topic: "logic",
        question: "Which logical operator represents AND in C++?",
        options: [
          { key: "A", text: "||" },
          { key: "B", text: "!" },
          { key: "C", text: "&&" },
          { key: "D", text: "&" },
        ],
        correct: "C",
      },
      {
        topic: "logic",
        question: "Which logical operator represents OR in C++?",
        options: [
          { key: "A", text: "||" },
          { key: "B", text: "&&" },
          { key: "C", text: "!!" },
          { key: "D", text: "//" },
        ],
        correct: "A",
      },
      {
        topic: "switch",
        question: "Which statement exits a switch case block?",
        options: [
          { key: "A", text: "exit" },
          { key: "B", text: "stop" },
          { key: "C", text: "break" },
          { key: "D", text: "continue" },
        ],
        correct: "C",
      },
      {
        topic: "switch",
        question: "Which label runs in a switch when no case matches?",
        options: [
          { key: "A", text: "else" },
          { key: "B", text: "default" },
          { key: "C", text: "fallback" },
          { key: "D", text: "other" },
        ],
        correct: "B",
      },
      {
        topic: "if",
        question: "Which operator is the ternary conditional operator in C++?",
        options: [
          { key: "A", text: "? :" },
          { key: "B", text: "::" },
          { key: "C", text: "->" },
          { key: "D", text: "??" },
        ],
        correct: "A",
      },
      {
        topic: "rel",
        question: "Which operator checks 'not equal to' in C++?",
        options: [
          { key: "A", text: "<>" },
          { key: "B", text: "~=" },
          { key: "C", text: "!=" },
          { key: "D", text: "==" },
        ],
        correct: "C",
      },
      {
        topic: "if",
        question: "What data type stores true or false values in C++?",
        options: [
          { key: "A", text: "bit" },
          { key: "B", text: "bool" },
          { key: "C", text: "flag" },
          { key: "D", text: "char" },
        ],
        correct: "B",
      },
      {
        topic: "logic",
        question: "What does !(true) evaluate to in C++?",
        options: [
          { key: "A", text: "true" },
          { key: "B", text: "1" },
          { key: "C", text: "false" },
          { key: "D", text: "error" },
        ],
        correct: "C",
      },
    ],
  },
  {
    id: "cpp-loops-arrays",
    title: "3. Looping Statements & Use of Array",
    icon: "🔁",
    description: "for, while, do-while loops, loop control, and 1D/2D array indexing.",
    topics: {
      top: { key: "for", label: "🔁 for/while" },
      left: { key: "dowhile", label: "🔂 do-while" },
      right: { key: "arrays", label: "📊 Arrays" },
      bottom: { key: "ctrl", label: "⏭️ Control" },
    },
    questions: [
      {
        topic: "dowhile",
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
        topic: "arrays",
        question: "What is the index of the first element in a C++ array?",
        options: [
          { key: "A", text: "0" },
          { key: "B", text: "1" },
          { key: "C", text: "-1" },
          { key: "D", text: "Depends on type" },
        ],
        correct: "A",
      },
      {
        topic: "for",
        question: "How many parts are in a standard for(...) header?",
        options: [
          { key: "A", text: "2" },
          { key: "B", text: "3" },
          { key: "C", text: "4" },
          { key: "D", text: "1" },
        ],
        correct: "B",
      },
      {
        topic: "ctrl",
        question: "Which keyword skips the current iteration and jumps to the next?",
        options: [
          { key: "A", text: "break" },
          { key: "B", text: "skip" },
          { key: "C", text: "continue" },
          { key: "D", text: "return" },
        ],
        correct: "C",
      },
      {
        topic: "arrays",
        question: "How do you declare an integer array of size 5 in C++?",
        options: [
          { key: "A", text: "int arr(5);" },
          { key: "B", text: "int arr[5];" },
          { key: "C", text: "array<int> arr(5);" },
          { key: "D", text: "int[5] arr;" },
        ],
        correct: "B",
      },
      {
        topic: "arrays",
        question: "What is the last valid index of int a[10]?",
        options: [
          { key: "A", text: "10" },
          { key: "B", text: "8" },
          { key: "C", text: "9" },
          { key: "D", text: "11" },
        ],
        correct: "C",
      },
      {
        topic: "for",
        question: "Which loop checks the condition BEFORE the first iteration?",
        options: [
          { key: "A", text: "do-while" },
          { key: "B", text: "while" },
          { key: "C", text: "repeat-until" },
          { key: "D", text: "switch" },
        ],
        correct: "B",
      },
      {
        topic: "ctrl",
        question: "Which keyword terminates a loop completely?",
        options: [
          { key: "A", text: "continue" },
          { key: "B", text: "stop" },
          { key: "C", text: "break" },
          { key: "D", text: "goto" },
        ],
        correct: "C",
      },
      {
        topic: "arrays",
        question: "How do you access row 1, column 2 in a 2D array matrix?",
        options: [
          { key: "A", text: "matrix[1,2]" },
          { key: "B", text: "matrix[1][2]" },
          { key: "C", text: "matrix(1)(2)" },
          { key: "D", text: "matrix{1}{2}" },
        ],
        correct: "B",
      },
      {
        topic: "for",
        question: "Which loop is best when the exact number of iterations is known?",
        options: [
          { key: "A", text: "for" },
          { key: "B", text: "do-while" },
          { key: "C", text: "if" },
          { key: "D", text: "switch" },
        ],
        correct: "A",
      },
    ],
  },
  {
    id: "cpp-strings",
    title: "4. String",
    icon: "🔤",
    description: "std::string, C-style char arrays, length(), concatenation, and getline().",
    topics: {
      top: { key: "header", label: "📄 Header" },
      left: { key: "methods", label: "🛠️ Methods" },
      right: { key: "io", label: "⌨️ Input" },
      bottom: { key: "cstr", label: "🔡 C-String" },
    },
    questions: [
      {
        topic: "header",
        question: "Which header file provides the std::string class in C++?",
        options: [
          { key: "A", text: "<iostream>" },
          { key: "B", text: "<string>" },
          { key: "C", text: "<text>" },
          { key: "D", text: "<str>" },
        ],
        correct: "B",
      },
      {
        topic: "io",
        question: "Which function reads a full line of text including spaces?",
        options: [
          { key: "A", text: "cin >>" },
          { key: "B", text: "getline(cin, str)" },
          { key: "C", text: "readLine()" },
          { key: "D", text: "scanf()" },
        ],
        correct: "B",
      },
      {
        topic: "methods",
        question: "Which method returns the number of characters in a std::string?",
        options: [
          { key: "A", text: "count()" },
          { key: "B", text: "length()" },
          { key: "C", text: "strlen()" },
          { key: "D", text: "chars()" },
        ],
        correct: "B",
      },
      {
        topic: "methods",
        question: "Which operator joins (concatenates) two std::string objects?",
        options: [
          { key: "A", text: "&" },
          { key: "B", text: "." },
          { key: "C", text: "+" },
          { key: "D", text: "*" },
        ],
        correct: "C",
      },
      {
        topic: "cstr",
        question: "Which character marks the end of a C-style string?",
        options: [
          { key: "A", text: "'\\n'" },
          { key: "B", text: "'\\0'" },
          { key: "C", text: "'\\t'" },
          { key: "D", text: "'EOF'" },
        ],
        correct: "B",
      },
      {
        topic: "methods",
        question: "How do you access the first character of string s = \"Code\"?",
        options: [
          { key: "A", text: "s[0]" },
          { key: "B", text: "s[1]" },
          { key: "C", text: "s.first()" },
          { key: "D", text: "s(0)" },
        ],
        correct: "A",
      },
      {
        topic: "methods",
        question: "Which method checks if a std::string has zero characters?",
        options: [
          { key: "A", text: "isNull()" },
          { key: "B", text: "empty()" },
          { key: "C", text: "blank()" },
          { key: "D", text: "zero()" },
        ],
        correct: "B",
      },
      {
        topic: "methods",
        question: "Which method extracts part of a std::string?",
        options: [
          { key: "A", text: "slice()" },
          { key: "B", text: "substr()" },
          { key: "C", text: "part()" },
          { key: "D", text: "cut()" },
        ],
        correct: "B",
      },
      {
        topic: "cstr",
        question: "Which header provides toupper() for converting characters?",
        options: [
          { key: "A", text: "<cctype>" },
          { key: "B", text: "<cmath>" },
          { key: "C", text: "<ctime>" },
          { key: "D", text: "<cstdlib>" },
        ],
        correct: "A",
      },
      {
        topic: "methods",
        question: "Which method searches for a substring inside a std::string?",
        options: [
          { key: "A", text: "search()" },
          { key: "B", text: "find()" },
          { key: "C", text: "locate()" },
          { key: "D", text: "indexOf()" },
        ],
        correct: "B",
      },
    ],
  },
  {
    id: "cpp-functions",
    title: "5. Functions",
    icon: "🧩",
    description: "Function declarations, return types, pass-by-value/reference, and overloading.",
    topics: {
      top: { key: "decl", label: "📝 Syntax" },
      left: { key: "params", label: "📥 Params" },
      right: { key: "ret", label: "📤 Return" },
      bottom: { key: "adv", label: "⚡ Advanced" },
    },
    questions: [
      {
        topic: "ret",
        question: "Which return type means a function does not return a value?",
        options: [
          { key: "A", text: "null" },
          { key: "B", text: "empty" },
          { key: "C", text: "void" },
          { key: "D", text: "none" },
        ],
        correct: "C",
      },
      {
        topic: "ret",
        question: "Which keyword sends a value back from a function?",
        options: [
          { key: "A", text: "send" },
          { key: "B", text: "return" },
          { key: "C", text: "output" },
          { key: "D", text: "yield" },
        ],
        correct: "B",
      },
      {
        topic: "params",
        question: "Which symbol is used in a parameter to pass by reference?",
        options: [
          { key: "A", text: "*" },
          { key: "B", text: "&" },
          { key: "C", text: "@" },
          { key: "D", text: "#" },
        ],
        correct: "B",
      },
      {
        topic: "decl",
        question: "What is a function declaration without a body called?",
        options: [
          { key: "A", text: "Function prototype" },
          { key: "B", text: "Function loop" },
          { key: "C", text: "Function object" },
          { key: "D", text: "Function macro" },
        ],
        correct: "A",
      },
      {
        topic: "adv",
        question: "What is having multiple functions with the same name but different parameters?",
        options: [
          { key: "A", text: "Overriding" },
          { key: "B", text: "Overloading" },
          { key: "C", text: "Recursion" },
          { key: "D", text: "Encapsulation" },
        ],
        correct: "B",
      },
      {
        topic: "adv",
        question: "What is a function that calls itself called?",
        options: [
          { key: "A", text: "Inline function" },
          { key: "B", text: "Recursive function" },
          { key: "C", text: "Friend function" },
          { key: "D", text: "Virtual function" },
        ],
        correct: "B",
      },
      {
        topic: "params",
        question: "By default, how are arguments passed to functions in C++?",
        options: [
          { key: "A", text: "Pass by reference" },
          { key: "B", text: "Pass by value" },
          { key: "C", text: "Pass by pointer" },
          { key: "D", text: "Pass by name" },
        ],
        correct: "B",
      },
      {
        topic: "decl",
        question: "Which keyword suggests the compiler insert a function's code at call sites?",
        options: [
          { key: "A", text: "inline" },
          { key: "B", text: "fast" },
          { key: "C", text: "direct" },
          { key: "D", text: "auto" },
        ],
        correct: "A",
      },
      {
        topic: "params",
        question: "Where can default argument values be specified in a function?",
        options: [
          { key: "A", text: "Leftmost parameters only" },
          { key: "B", text: "Rightmost parameters" },
          { key: "C", text: "Inside the return statement" },
          { key: "D", text: "Only in main()" },
        ],
        correct: "B",
      },
      {
        topic: "ret",
        question: "What does return 0; in main() typically indicate?",
        options: [
          { key: "A", text: "Runtime error" },
          { key: "B", text: "Successful execution" },
          { key: "C", text: "Infinite loop" },
          { key: "D", text: "Memory leak" },
        ],
        correct: "B",
      },
    ],
  },
];

const QUIZ_DURATION_SECONDS = 300;

function getQuizTypes() {
  try {
    const raw = localStorage.getItem(STORAGE_QUIZZES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  return DEFAULT_QUIZ_TYPES;
}

function getUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
}

function getAttempts() {
  try {
    const raw = localStorage.getItem(STORAGE_ATTEMPTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

function saveAttempt(attempt) {
  try {
    const attempts = getAttempts();
    attempts.unshift(attempt);
    localStorage.setItem(STORAGE_ATTEMPTS_KEY, JSON.stringify(attempts));
    return attempts;
  } catch {
    return [attempt];
  }
}

const initialQuizzes = getQuizTypes();

function createInitialQuestionsState(questions) {
  return questions.map(() => ({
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
  selectedQuiz: initialQuizzes[0],
  currentIndex: 0,
  remainingSeconds: QUIZ_DURATION_SECONDS,
  timerId: null,
  questions: createInitialQuestionsState(initialQuizzes[0].questions),
};

// Screens
const welcomeScreen = document.getElementById("welcome-screen");
const categoryScreen = document.getElementById("category-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

// Welcome & Category Elements
const startForm = document.getElementById("start-form");
const studentNameInput = document.getElementById("student-name");
const rollNoInput = document.getElementById("roll-no");
const formError = document.getElementById("form-error");
const requestStatus = document.getElementById("request-status");
const requestAccessBtn = document.getElementById("request-access-btn");
const catStudentTag = document.getElementById("cat-student-tag");
const quizTypeGrid = document.getElementById("quiz-type-grid");
const backToLoginBtn = document.getElementById("back-to-login-btn");

// Arena Elements
const arenaQuizTitle = document.getElementById("arena-quiz-title");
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

const arenaLblTop = document.getElementById("arena-lbl-top");
const arenaLblLeft = document.getElementById("arena-lbl-left");
const arenaLblRight = document.getElementById("arena-lbl-right");
const arenaLblBottom = document.getElementById("arena-lbl-bottom");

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
const summaryLblTop = document.getElementById("summary-lbl-top");
const summaryLblLeft = document.getElementById("summary-lbl-left");
const summaryLblRight = document.getElementById("summary-lbl-right");
const summaryLblBottom = document.getElementById("summary-lbl-bottom");
const statTotal = document.getElementById("stat-total");
const statCorrect = document.getElementById("stat-correct");
const statWrong = document.getElementById("stat-wrong");
const statSkipped = document.getElementById("stat-skipped");

const tabButtons = document.querySelectorAll(".cosmic-tab-btn[data-tab]");
const changeQuizBtn = document.getElementById("change-quiz-btn");
const playAgainTab = document.getElementById("play-again-tab");
const tabStandings = document.getElementById("tab-standings");
const tabReview = document.getElementById("tab-review");
const standingsList = document.getElementById("standings-list");
const reviewList = document.getElementById("review-list");

function showScreen(screen) {
  welcomeScreen.classList.add("hidden");
  categoryScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  screen.classList.remove("hidden");
}

function renderQuizTypeSelector() {
  const quizzes = getQuizTypes();
  catStudentTag.textContent = `Welcome, ${state.name} (${state.rollNo})`;
  quizTypeGrid.innerHTML = "";

  quizzes.forEach((quiz) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "quiz-type-card";
    card.innerHTML = `
      <div class="qt-top">
        <span class="qt-icon">${quiz.icon}</span>
        <span class="qt-meta">${quiz.questions.length} Questions • 5 min</span>
      </div>
      <div class="qt-title">${quiz.title}</div>
      <div class="qt-desc">${quiz.description}</div>
      <div class="qt-cta">Start Quiz &rsaquo;</div>
    `;
    card.addEventListener("click", () => {
      state.selectedQuiz = quiz;
      startQuiz();
    });
    quizTypeGrid.appendChild(card);
  });

  showScreen(categoryScreen);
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

function applyRadarLabels(topics) {
  arenaLblTop.textContent = topics.top.label;
  arenaLblLeft.textContent = topics.left.label;
  arenaLblRight.textContent = topics.right.label;
  arenaLblBottom.textContent = topics.bottom.label;

  summaryLblTop.textContent = topics.top.label;
  summaryLblLeft.textContent = topics.left.label;
  summaryLblRight.textContent = topics.right.label;
  summaryLblBottom.textContent = topics.bottom.label;
}

function startQuiz() {
  const quiz = state.selectedQuiz;
  state.currentIndex = 0;
  state.questions = createInitialQuestionsState(quiz.questions);

  arenaQuizTitle.textContent = quiz.title;
  studentChip.textContent = `${state.name} • ${state.rollNo}`;
  applyRadarLabels(quiz.topics);

  showScreen(quizScreen);
  startTimer();
  renderAll();
}

function getTopicProgress(topicKey) {
  const questions = state.selectedQuiz.questions;
  let total = 0;
  let done = 0;
  questions.forEach((item, idx) => {
    if (item.topic === topicKey) {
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
  const questions = state.selectedQuiz.questions;
  const topics = state.selectedQuiz.topics;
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

  const pct = Math.round((completed / questions.length) * 100);
  topProgressPct.textContent = `${pct}%`;
  hubProgressPct.textContent = `${pct}%`;
  topProgressRing.style.background = `conic-gradient(#a855f7 ${pct * 3.6}deg, rgba(255,255,255,0.12) 0deg)`;
  topProgressBar.style.width = `${pct}%`;
  progressFraction.textContent = `${completed} / ${questions.length} Questions`;
  pointsBadge.textContent = `+${score * 10} pts`;

  if (completed === 0) {
    progressSubtext.textContent = "Pick a question to start!";
  } else if (completed < 5) {
    progressSubtext.textContent = "You're doing great! 💪";
  } else if (completed < questions.length) {
    progressSubtext.textContent = "More than halfway there! 🚀";
  } else {
    progressSubtext.textContent = "All questions completed! 🏆";
  }

  const rMin = 14;
  const rMax = 58;
  const sTop = rMin + getTopicProgress(topics.top.key) * (rMax - rMin);
  const sRight = rMin + getTopicProgress(topics.right.key) * (rMax - rMin);
  const sBottom = rMin + getTopicProgress(topics.bottom.key) * (rMax - rMin);
  const sLeft = rMin + getTopicProgress(topics.left.key) * (rMax - rMin);
  radarShape.setAttribute(
    "points",
    `80,${80 - sTop} ${80 + sRight},80 80,${80 + sBottom} ${80 - sLeft},80`
  );

  achStart.classList.toggle("unlocked", completed >= 1);
  achStreak.classList.toggle("unlocked", maxStreak >= 3);
  achHalf.classList.toggle("unlocked", completed >= 5);
  achMaster.classList.toggle("unlocked", completed === questions.length);
}

function renderOrbitNodes() {
  const questions = state.selectedQuiz.questions;
  orbitNodes.innerHTML = "";
  const size = orbitContainer.clientWidth || 340;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 26;

  questions.forEach((_, idx) => {
    const qState = state.questions[idx];
    const angle = (idx / questions.length) * Math.PI * 2 - Math.PI * 0.85;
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
    } else if (qState.wrongChoices.length > 0) {
      btn.classList.add("answered-bad");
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
  const questions = state.selectedQuiz.questions;
  const idx = state.currentIndex;
  const item = questions[idx];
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
    idx === questions.length - 1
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
  const item = state.selectedQuiz.questions[idx];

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
  const questions = state.selectedQuiz.questions;
  const idx = state.currentIndex;
  const qState = state.questions[idx];
  if (qState.finalized) return;

  qState.finalized = true;
  qState.skipped = true;
  qState.selected = "Skipped";

  if (idx < questions.length - 1) {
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

  const questions = state.selectedQuiz.questions;
  const topics = state.selectedQuiz.topics;
  const total = questions.length;
  let firstTryCount = 0;
  let retriedCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;

  state.questions.forEach((qState) => {
    if (qState.isCorrectFirstTry) {
      firstTryCount += 1;
    } else if (qState.retriedCorrect) {
      retriedCount += 1;
    } else if (qState.wrongChoices.length > 0 && !qState.skipped) {
      wrongCount += 1;
    } else {
      skippedCount += 1;
    }
  });

  const correctCount = firstTryCount + retriedCount;
  const points = firstTryCount * 10 + retriedCount * 5;
  const percentage = total === 0 ? 0 : Math.round((correctCount / total) * 100);

  summaryHeading.textContent =
    percentage >= 70 ? "Congratulations!" : percentage >= 40 ? "Good Effort!" : "Keep Practicing!";
  summaryPoints.textContent = `You've scored +${points} points (${correctCount}/${total} correct)`;
  summaryStudent.textContent = `${state.name} • ${state.selectedQuiz.title}`;

  summaryPct.textContent = `${percentage}%`;
  summaryHubPct.textContent = `${percentage}%`;
  summaryRing.style.background = `conic-gradient(#a855f7 ${percentage * 3.6}deg, rgba(255,255,255,0.12) 0deg)`;
  summaryBar.style.width = `${percentage}%`;
  summaryPtsPill.textContent = `+${points} pts`;

  const rMin = 14;
  const rMax = 58;
  const sTop = rMin + getTopicProgress(topics.top.key) * (rMax - rMin);
  const sRight = rMin + getTopicProgress(topics.right.key) * (rMax - rMin);
  const sBottom = rMin + getTopicProgress(topics.bottom.key) * (rMax - rMin);
  const sLeft = rMin + getTopicProgress(topics.left.key) * (rMax - rMin);
  summaryRadarShape.setAttribute(
    "points",
    `80,${80 - sTop} ${80 + sRight},80 80,${80 + sBottom} ${80 - sLeft},80`
  );

  statTotal.textContent = String(total).padStart(2, "0");
  statCorrect.textContent = String(correctCount).padStart(2, "0");
  statWrong.textContent = String(wrongCount).padStart(2, "0");
  statSkipped.textContent = String(skippedCount).padStart(2, "0");

  const currentAttemptId = `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
  const allAttempts = saveAttempt({
    id: currentAttemptId,
    name: state.name,
    rollNo: state.rollNo,
    quizId: state.selectedQuiz.id,
    quizTitle: state.selectedQuiz.title,
    pct: percentage,
    points,
  });

  const avatarColors = ["#ddd6fe", "#fed7aa", "#bbf7d0", "#bfdbfe", "#fbcfe8"];
  const quizAttempts = allAttempts
    .filter((a) => a.quizId === state.selectedQuiz.id)
    .sort((a, b) => b.pct - a.pct);

  standingsList.innerHTML = "";
  quizAttempts.forEach((p, idx) => {
    const isCurrent = p.id === currentAttemptId;
    const li = document.createElement("li");
    li.className = "standing-row";
    if (idx === 0) li.classList.add("is-top");
    if (isCurrent) li.classList.add("is-user");

    const rankSpan = document.createElement("span");
    rankSpan.className = "rank-num";
    rankSpan.textContent = ordinal(idx + 1);

    const playerDiv = document.createElement("div");
    playerDiv.className = "player-cell";

    const avatar = document.createElement("div");
    avatar.className = "avatar-badge";
    avatar.style.background = avatarColors[idx % avatarColors.length];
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
    nameDiv.textContent = isCurrent ? `${p.name} (You)` : p.name;
    info.appendChild(nameDiv);

    const subDiv = document.createElement("div");
    subDiv.className = "player-sub";
    subDiv.textContent = `${p.rollNo} • +${p.points} pts`;
    info.appendChild(subDiv);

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

  reviewList.innerHTML = "";
  questions.forEach((item, idx) => {
    const qState = state.questions[idx];
    const isCorrect = qState.isCorrectFirstTry || qState.retriedCorrect;
    const hasWrongAttempt = qState.wrongChoices.length > 0 && !qState.skipped && !isCorrect;
    const isSkipped = !isCorrect && !hasWrongAttempt;

    const li = document.createElement("li");
    li.className = "review-card-item";

    const title = document.createElement("div");
    title.className = "review-q-title";
    title.textContent = `${idx + 1}. ${item.question}`;

    const meta = document.createElement("div");
    meta.className = "review-q-meta";

    const status = document.createElement("span");
    if (isSkipped) {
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

    const lastAttempt = qState.selected || qState.wrongChoices[qState.wrongChoices.length - 1];
    const yours = document.createElement("span");
    yours.textContent = isSkipped ? "No answer selected" : `Your answer: ${lastAttempt}`;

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

  requestStatus.classList.add("hidden");
  if (!name || !rollNo) {
    formError.textContent = "Please enter both your Student Name and User ID / Registration Number.";
    formError.classList.remove("hidden");
    return;
  }

  const users = getUsers();
  const matchedPending = users.find(
    (u) =>
      u.status === "pending" &&
      (u.rollNo.toLowerCase() === rollNo.toLowerCase() ||
        u.name.toLowerCase() === name.toLowerCase())
  );
  if (matchedPending) {
    formError.textContent =
      "Your access request is still pending admin approval. Approve it in the Admin Portal first.";
    formError.classList.remove("hidden");
    return;
  }

  const approvedUsers = users.filter((u) => u.status === "approved");
  if (approvedUsers.length > 0) {
    const matchedApproved = approvedUsers.find(
      (u) =>
        u.userId.toLowerCase() === rollNo.toLowerCase() ||
        u.rollNo.toLowerCase() === rollNo.toLowerCase()
    );
    if (!matchedApproved) {
      formError.textContent =
        "User ID / Registration Number not approved yet. Click 'Request Access' or ask an admin to generate your ID.";
      formError.classList.remove("hidden");
      return;
    }
    state.name = matchedApproved.name;
    state.rollNo = matchedApproved.userId;
  } else {
    state.name = name;
    state.rollNo = rollNo;
  }

  formError.classList.add("hidden");
  renderQuizTypeSelector();
});

requestAccessBtn.addEventListener("click", () => {
  const name = studentNameInput.value.trim();
  const rollNo = rollNoInput.value.trim();

  formError.classList.add("hidden");
  if (!name || !rollNo) {
    formError.textContent = "Enter your Name and Registration Number first to request access.";
    formError.classList.remove("hidden");
    return;
  }

  const users = getUsers();
  const existing = users.find(
    (u) =>
      u.rollNo.toLowerCase() === rollNo.toLowerCase() ||
      (u.userId && u.userId.toLowerCase() === rollNo.toLowerCase())
  );

  if (existing) {
    if (existing.status === "approved") {
      requestStatus.textContent = `You are already approved! Your User ID is ${existing.userId}. Click Continue.`;
      requestStatus.classList.remove("hidden");
    } else {
      requestStatus.textContent = "Your request is already pending in the Admin Portal.";
      requestStatus.classList.remove("hidden");
    }
    return;
  }

  users.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    name,
    rollNo,
    userId: null,
    status: "pending",
    createdAt: new Date().toISOString(),
  });
  saveUsers(users);
  requestStatus.textContent =
    "Access request submitted! Approve it in the Admin Portal, then click Continue.";
  requestStatus.classList.remove("hidden");
});

backToLoginBtn.addEventListener("click", () => {
  showScreen(welcomeScreen);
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
  if (state.currentIndex < state.selectedQuiz.questions.length - 1) {
    state.currentIndex += 1;
    renderAll();
  } else {
    finishQuiz();
  }
});

finishQuizBtn.addEventListener("click", finishQuiz);

exitQuizBtn.addEventListener("click", () => {
  stopTimer();
  renderQuizTypeSelector();
});

homeBtn.addEventListener("click", () => {
  stopTimer();
  renderQuizTypeSelector();
});

changeQuizBtn.addEventListener("click", () => {
  stopTimer();
  renderQuizTypeSelector();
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
    if (state.currentIndex < state.selectedQuiz.questions.length - 1) {
      state.currentIndex += 1;
      renderAll();
    } else {
      finishQuiz();
    }
  }
});
