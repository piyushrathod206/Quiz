const STORAGE_QUIZZES_KEY = "quizmaster_quizzes_v1";
const STORAGE_USERS_KEY = "quizmaster_users_v1";
const ADMIN_PASSCODE = "admin123";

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
      { topic: "syntax", question: "Which language is used for this project?", options: [{ key: "A", text: "Python" }, { key: "B", text: "C++" }, { key: "C", text: "Java" }, { key: "D", text: "HTML" }], correct: "B" },
      { topic: "syntax", question: "Which symbol ends a C++ statement?", options: [{ key: "A", text: "." }, { key: "B", text: "," }, { key: "C", text: ";" }, { key: "D", text: ":" }], correct: "C" },
      { topic: "syntax", question: "Which function is the starting point of C++?", options: [{ key: "A", text: "start()" }, { key: "B", text: "main()" }, { key: "C", text: "run()" }, { key: "D", text: "begin()" }], correct: "B" },
      { topic: "io", question: "Which header file is used for input and output?", options: [{ key: "A", text: "iostream" }, { key: "B", text: "math" }, { key: "C", text: "string" }, { key: "D", text: "stdio" }], correct: "A" },
      { topic: "types", question: "Which data type stores whole numbers?", options: [{ key: "A", text: "float" }, { key: "B", text: "char" }, { key: "C", text: "int" }, { key: "D", text: "string" }], correct: "C" },
      { topic: "ops", question: "Which operator is used for addition?", options: [{ key: "A", text: "+" }, { key: "B", text: "-" }, { key: "C", text: "*" }, { key: "D", text: "/" }], correct: "A" },
      { topic: "io", question: "Which object is used to display output?", options: [{ key: "A", text: "cin" }, { key: "B", text: "cout" }, { key: "C", text: "int" }, { key: "D", text: "main" }], correct: "B" },
      { topic: "io", question: "Which object is used to read input from the keyboard?", options: [{ key: "A", text: "cout" }, { key: "B", text: "cerr" }, { key: "C", text: "cin" }, { key: "D", text: "clog" }], correct: "C" },
      { topic: "types", question: "Which data type stores a single character like 'A'?", options: [{ key: "A", text: "char" }, { key: "B", text: "int" }, { key: "C", text: "double" }, { key: "D", text: "bool" }], correct: "A" },
      { topic: "ops", question: "Which symbol is used for single-line comments in C++?", options: [{ key: "A", text: "#" }, { key: "B", text: "//" }, { key: "C", text: "<!--" }, { key: "D", text: "**" }], correct: "B" },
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
      { topic: "if", question: "Which statement is used for decision making in C++?", options: [{ key: "A", text: "if" }, { key: "B", text: "cout" }, { key: "C", text: "return" }, { key: "D", text: "include" }], correct: "A" },
      { topic: "rel", question: "Which operator checks if two values are equal?", options: [{ key: "A", text: "=" }, { key: "B", text: "==" }, { key: "C", text: "!=" }, { key: "D", text: "<>" }], correct: "B" },
      { topic: "logic", question: "Which logical operator represents AND in C++?", options: [{ key: "A", text: "||" }, { key: "B", text: "!" }, { key: "C", text: "&&" }, { key: "D", text: "&" }], correct: "C" },
      { topic: "logic", question: "Which logical operator represents OR in C++?", options: [{ key: "A", text: "||" }, { key: "B", text: "&&" }, { key: "C", text: "!!" }, { key: "D", text: "//" }], correct: "A" },
      { topic: "switch", question: "Which statement exits a switch case block?", options: [{ key: "A", text: "exit" }, { key: "B", text: "stop" }, { key: "C", text: "break" }, { key: "D", text: "continue" }], correct: "C" },
      { topic: "switch", question: "Which label runs in a switch when no case matches?", options: [{ key: "A", text: "else" }, { key: "B", text: "default" }, { key: "C", text: "fallback" }, { key: "D", text: "other" }], correct: "B" },
      { topic: "if", question: "Which operator is the ternary conditional operator in C++?", options: [{ key: "A", text: "? :" }, { key: "B", text: "::" }, { key: "C", text: "->" }, { key: "D", text: "??" }], correct: "A" },
      { topic: "rel", question: "Which operator checks 'not equal to' in C++?", options: [{ key: "A", text: "<>" }, { key: "B", text: "~=" }, { key: "C", text: "!=" }, { key: "D", text: "==" }], correct: "C" },
      { topic: "if", question: "What data type stores true or false values in C++?", options: [{ key: "A", text: "bit" }, { key: "B", text: "bool" }, { key: "C", text: "flag" }, { key: "D", text: "char" }], correct: "B" },
      { topic: "logic", question: "What does !(true) evaluate to in C++?", options: [{ key: "A", text: "true" }, { key: "B", text: "1" }, { key: "C", text: "false" }, { key: "D", text: "error" }], correct: "C" },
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
      { topic: "dowhile", question: "Which loop executes at least once?", options: [{ key: "A", text: "for" }, { key: "B", text: "while" }, { key: "C", text: "do-while" }, { key: "D", text: "if" }], correct: "C" },
      { topic: "arrays", question: "What is the index of the first element in a C++ array?", options: [{ key: "A", text: "0" }, { key: "B", text: "1" }, { key: "C", text: "-1" }, { key: "D", text: "Depends on type" }], correct: "A" },
      { topic: "for", question: "How many parts are in a standard for(...) header?", options: [{ key: "A", text: "2" }, { key: "B", text: "3" }, { key: "C", text: "4" }, { key: "D", text: "1" }], correct: "B" },
      { topic: "ctrl", question: "Which keyword skips the current iteration and jumps to the next?", options: [{ key: "A", text: "break" }, { key: "B", text: "skip" }, { key: "C", text: "continue" }, { key: "D", text: "return" }], correct: "C" },
      { topic: "arrays", question: "How do you declare an integer array of size 5 in C++?", options: [{ key: "A", text: "int arr(5);" }, { key: "B", text: "int arr[5];" }, { key: "C", text: "array<int> arr(5);" }, { key: "D", text: "int[5] arr;" }], correct: "B" },
      { topic: "arrays", question: "What is the last valid index of int a[10]?", options: [{ key: "A", text: "10" }, { key: "B", text: "8" }, { key: "C", text: "9" }, { key: "D", text: "11" }], correct: "C" },
      { topic: "for", question: "Which loop checks the condition BEFORE the first iteration?", options: [{ key: "A", text: "do-while" }, { key: "B", text: "while" }, { key: "C", text: "repeat-until" }, { key: "D", text: "switch" }], correct: "B" },
      { topic: "ctrl", question: "Which keyword terminates a loop completely?", options: [{ key: "A", text: "continue" }, { key: "B", text: "stop" }, { key: "C", text: "break" }, { key: "D", text: "goto" }], correct: "C" },
      { topic: "arrays", question: "How do you access row 1, column 2 in a 2D array matrix?", options: [{ key: "A", text: "matrix[1,2]" }, { key: "B", text: "matrix[1][2]" }, { key: "C", text: "matrix(1)(2)" }, { key: "D", text: "matrix{1}{2}" }], correct: "B" },
      { topic: "for", question: "Which loop is best when the exact number of iterations is known?", options: [{ key: "A", text: "for" }, { key: "B", text: "do-while" }, { key: "C", text: "if" }, { key: "D", text: "switch" }], correct: "A" },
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
      { topic: "header", question: "Which header file provides the std::string class in C++?", options: [{ key: "A", text: "<iostream>" }, { key: "B", text: "<string>" }, { key: "C", text: "<text>" }, { key: "D", text: "<str>" }], correct: "B" },
      { topic: "io", question: "Which function reads a full line of text including spaces?", options: [{ key: "A", text: "cin >>" }, { key: "B", text: "getline(cin, str)" }, { key: "C", text: "readLine()" }, { key: "D", text: "scanf()" }], correct: "B" },
      { topic: "methods", question: "Which method returns the number of characters in a std::string?", options: [{ key: "A", text: "count()" }, { key: "B", text: "length()" }, { key: "C", text: "strlen()" }, { key: "D", text: "chars()" }], correct: "B" },
      { topic: "methods", question: "Which operator joins (concatenates) two std::string objects?", options: [{ key: "A", text: "&" }, { key: "B", text: "." }, { key: "C", text: "+" }, { key: "D", text: "*" }], correct: "C" },
      { topic: "cstr", question: "Which character marks the end of a C-style string?", options: [{ key: "A", text: "'\\n'" }, { key: "B", text: "'\\0'" }, { key: "C", text: "'\\t'" }, { key: "D", text: "'EOF'" }], correct: "B" },
      { topic: "methods", question: "How do you access the first character of string s = \"Code\"?", options: [{ key: "A", text: "s[0]" }, { key: "B", text: "s[1]" }, { key: "C", text: "s.first()" }, { key: "D", text: "s(0)" }], correct: "A" },
      { topic: "methods", question: "Which method checks if a std::string has zero characters?", options: [{ key: "A", text: "isNull()" }, { key: "B", text: "empty()" }, { key: "C", text: "blank()" }, { key: "D", text: "zero()" }], correct: "B" },
      { topic: "methods", question: "Which method extracts part of a std::string?", options: [{ key: "A", text: "slice()" }, { key: "B", text: "substr()" }, { key: "C", text: "part()" }, { key: "D", text: "cut()" }], correct: "B" },
      { topic: "cstr", question: "Which header provides toupper() for converting characters?", options: [{ key: "A", text: "<cctype>" }, { key: "B", text: "<cmath>" }, { key: "C", text: "<ctime>" }, { key: "D", text: "<cstdlib>" }], correct: "A" },
      { topic: "methods", question: "Which method searches for a substring inside a std::string?", options: [{ key: "A", text: "search()" }, { key: "B", text: "find()" }, { key: "C", text: "locate()" }, { key: "D", text: "indexOf()" }], correct: "B" },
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
      { topic: "ret", question: "Which return type means a function does not return a value?", options: [{ key: "A", text: "null" }, { key: "B", text: "empty" }, { key: "C", text: "void" }, { key: "D", text: "none" }], correct: "C" },
      { topic: "ret", question: "Which keyword sends a value back from a function?", options: [{ key: "A", text: "send" }, { key: "B", text: "return" }, { key: "C", text: "output" }, { key: "D", text: "yield" }], correct: "B" },
      { topic: "params", question: "Which symbol is used in a parameter to pass by reference?", options: [{ key: "A", text: "*" }, { key: "B", text: "&" }, { key: "C", text: "@" }, { key: "D", text: "#" }], correct: "B" },
      { topic: "decl", question: "What is a function declaration without a body called?", options: [{ key: "A", text: "Function prototype" }, { key: "B", text: "Function loop" }, { key: "C", text: "Function object" }, { key: "D", text: "Function macro" }], correct: "A" },
      { topic: "adv", question: "What is having multiple functions with the same name but different parameters?", options: [{ key: "A", text: "Overriding" }, { key: "B", text: "Overloading" }, { key: "C", text: "Recursion" }, { key: "D", text: "Encapsulation" }], correct: "B" },
      { topic: "adv", question: "What is a function that calls itself called?", options: [{ key: "A", text: "Inline function" }, { key: "B", text: "Recursive function" }, { key: "C", text: "Friend function" }, { key: "D", text: "Virtual function" }], correct: "B" },
      { topic: "params", question: "By default, how are arguments passed to functions in C++?", options: [{ key: "A", text: "Pass by reference" }, { key: "B", text: "Pass by value" }, { key: "C", text: "Pass by pointer" }, { key: "D", text: "Pass by name" }], correct: "B" },
      { topic: "decl", question: "Which keyword suggests the compiler insert a function's code at call sites?", options: [{ key: "A", text: "inline" }, { key: "B", text: "fast" }, { key: "C", text: "direct" }, { key: "D", text: "auto" }], correct: "A" },
      { topic: "params", question: "Where can default argument values be specified in a function?", options: [{ key: "A", text: "Leftmost parameters only" }, { key: "B", text: "Rightmost parameters" }, { key: "C", text: "Inside the return statement" }, { key: "D", text: "Only in main()" }], correct: "B" },
      { topic: "ret", question: "What does return 0; in main() typically indicate?", options: [{ key: "A", text: "Runtime error" }, { key: "B", text: "Successful execution" }, { key: "C", text: "Infinite loop" }, { key: "D", text: "Memory leak" }], correct: "B" },
    ],
  },
];

function loadQuizzes() {
  try {
    const raw = localStorage.getItem(STORAGE_QUIZZES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore corrupted storage
  }
  const clone = JSON.parse(JSON.stringify(DEFAULT_QUIZ_TYPES));
  localStorage.setItem(STORAGE_QUIZZES_KEY, JSON.stringify(clone));
  return clone;
}

function saveQuizzes(quizzes) {
  localStorage.setItem(STORAGE_QUIZZES_KEY, JSON.stringify(quizzes));
}

function loadUsers() {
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

function generateUniqueUserId() {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `QM-${randomPart}`;
}

const adminState = {
  quizzes: loadQuizzes(),
  users: loadUsers(),
  selectedQuizIndex: 0,
  editingQuestionIndex: null,
};

// Elements
const adminLoginScreen = document.getElementById("admin-login-screen");
const adminDashboard = document.getElementById("admin-dashboard");
const adminLoginForm = document.getElementById("admin-login-form");
const adminPasscodeInput = document.getElementById("admin-passcode");
const togglePasscodeBtn = document.getElementById("toggle-passcode-btn");
const eyeIconOpen = document.getElementById("eye-icon-open");
const eyeIconClosed = document.getElementById("eye-icon-closed");
const adminLoginError = document.getElementById("admin-login-error");
const adminLogoutBtn = document.getElementById("admin-logout-btn");

const admStatCats = document.getElementById("adm-stat-cats");
const admStatQs = document.getElementById("adm-stat-qs");
const admStatPending = document.getElementById("adm-stat-pending");
const admStatApproved = document.getElementById("adm-stat-approved");

const admTabButtons = document.querySelectorAll(".cosmic-tab-btn[data-adm-tab]");
const admTabQuestions = document.getElementById("adm-tab-questions");
const admTabUsers = document.getElementById("adm-tab-users");

const admCategorySelect = document.getElementById("adm-category-select");
const admAddQBtn = document.getElementById("adm-add-q-btn");
const admResetQBtn = document.getElementById("adm-reset-q-btn");
const admQForm = document.getElementById("adm-q-form");
const admEditorTitle = document.getElementById("adm-editor-title");
const admCancelEditBtn = document.getElementById("adm-cancel-edit-btn");
const admQText = document.getElementById("adm-q-text");
const admOptA = document.getElementById("adm-opt-a");
const admOptB = document.getElementById("adm-opt-b");
const admOptC = document.getElementById("adm-opt-c");
const admOptD = document.getElementById("adm-opt-d");
const admQCorrect = document.getElementById("adm-q-correct");
const admQTopic = document.getElementById("adm-q-topic");
const admQuestionsList = document.getElementById("adm-questions-list");

const admGenUserForm = document.getElementById("adm-gen-user-form");
const admUserName = document.getElementById("adm-user-name");
const admUserRoll = document.getElementById("adm-user-roll");
const admGenToast = document.getElementById("adm-gen-toast");
const admPendingList = document.getElementById("adm-pending-list");
const admApprovedList = document.getElementById("adm-approved-list");

function updateAdminStats() {
  const totalQs = adminState.quizzes.reduce((sum, q) => sum + q.questions.length, 0);
  const pendingCount = adminState.users.filter((u) => u.status === "pending").length;
  const approvedCount = adminState.users.filter((u) => u.status === "approved").length;

  admStatCats.textContent = String(adminState.quizzes.length);
  admStatQs.textContent = String(totalQs);
  admStatPending.textContent = String(pendingCount);
  admStatApproved.textContent = String(approvedCount);
}

function renderCategoryOptions() {
  admCategorySelect.innerHTML = "";
  adminState.quizzes.forEach((quiz, idx) => {
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = `${quiz.title} (${quiz.questions.length} Qs)`;
    if (idx === adminState.selectedQuizIndex) opt.selected = true;
    admCategorySelect.appendChild(opt);
  });
}

function populateTopicSelect(quiz) {
  admQTopic.innerHTML = "";
  Object.values(quiz.topics).forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t.key;
    opt.textContent = t.label;
    admQTopic.appendChild(opt);
  });
}

function openQuestionEditor(editIndex = null) {
  const quiz = adminState.quizzes[adminState.selectedQuizIndex];
  adminState.editingQuestionIndex = editIndex;
  populateTopicSelect(quiz);

  if (editIndex === null) {
    admEditorTitle.textContent = "Add New Question";
    admQText.value = "";
    admOptA.value = "";
    admOptB.value = "";
    admOptC.value = "";
    admOptD.value = "";
    admQCorrect.value = "A";
  } else {
    const q = quiz.questions[editIndex];
    admEditorTitle.textContent = `Edit Question #${editIndex + 1}`;
    admQText.value = q.question;
    admOptA.value = q.options[0]?.text || "";
    admOptB.value = q.options[1]?.text || "";
    admOptC.value = q.options[2]?.text || "";
    admOptD.value = q.options[3]?.text || "";
    admQCorrect.value = q.correct;
    admQTopic.value = q.topic;
  }

  admQForm.classList.remove("hidden");
  admQText.focus();
}

function renderQuestionsList() {
  const quiz = adminState.quizzes[adminState.selectedQuizIndex];
  admQuestionsList.innerHTML = "";

  quiz.questions.forEach((q, idx) => {
    const li = document.createElement("li");
    li.className = "adm-q-item";

    const infoDiv = document.createElement("div");
    infoDiv.className = "adm-q-info";

    const title = document.createElement("div");
    title.className = "adm-q-title";
    title.textContent = `Q${idx + 1}. ${q.question}`;

    const opts = document.createElement("div");
    opts.className = "adm-q-opts";
    opts.textContent = q.options
      .map((o) => `${o.key}: ${o.text}${o.key === q.correct ? " ✓" : ""}`)
      .join("  •  ");

    infoDiv.appendChild(title);
    infoDiv.appendChild(opts);

    const actions = document.createElement("div");
    actions.className = "adm-q-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-glass btn-sm";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => openQuestionEditor(idx));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-danger-sm";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      if (quiz.questions.length <= 1) return;
      quiz.questions.splice(idx, 1);
      saveQuizzes(adminState.quizzes);
      renderCategoryOptions();
      renderQuestionsList();
      updateAdminStats();
    });

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(infoDiv);
    li.appendChild(actions);
    admQuestionsList.appendChild(li);
  });
}

function renderUsersLists() {
  adminState.users = loadUsers();
  const pending = adminState.users.filter((u) => u.status === "pending");
  const approved = adminState.users.filter((u) => u.status === "approved");

  admPendingList.innerHTML = "";
  if (pending.length === 0) {
    admPendingList.innerHTML = `<li class="adm-empty">No pending access requests.</li>`;
  } else {
    pending.forEach((user) => {
      const li = document.createElement("li");
      li.className = "adm-user-item";

      const info = document.createElement("div");
      info.innerHTML = `<strong>${user.name}</strong><div class="cosmic-muted">Reg No: ${user.rollNo}</div>`;

      const btns = document.createElement("div");
      btns.className = "adm-q-actions";

      const approveBtn = document.createElement("button");
      approveBtn.type = "button";
      approveBtn.className = "btn-glow btn-sm";
      approveBtn.textContent = "Approve";
      approveBtn.addEventListener("click", () => {
        user.status = "approved";
        if (!user.userId) user.userId = generateUniqueUserId();
        saveUsers(adminState.users);
        renderUsersLists();
        updateAdminStats();
      });

      const rejectBtn = document.createElement("button");
      rejectBtn.type = "button";
      rejectBtn.className = "btn-danger-sm";
      rejectBtn.textContent = "Reject";
      rejectBtn.addEventListener("click", () => {
        adminState.users = adminState.users.filter((u) => u.id !== user.id);
        saveUsers(adminState.users);
        renderUsersLists();
        updateAdminStats();
      });

      btns.appendChild(approveBtn);
      btns.appendChild(rejectBtn);
      li.appendChild(info);
      li.appendChild(btns);
      admPendingList.appendChild(li);
    });
  }

  admApprovedList.innerHTML = "";
  if (approved.length === 0) {
    admApprovedList.innerHTML = `<li class="adm-empty">No approved users yet. Generate one above!</li>`;
  } else {
    approved.forEach((user) => {
      const li = document.createElement("li");
      li.className = "adm-user-item";

      const info = document.createElement("div");
      info.innerHTML = `<strong>${user.name}</strong> <span class="pill-tag">${user.userId}</span><div class="cosmic-muted">Reg No: ${user.rollNo}</div>`;

      const btns = document.createElement("div");
      btns.className = "adm-q-actions";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn-glass btn-sm";
      copyBtn.textContent = "Copy ID";
      copyBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(user.userId);
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = "Copy ID";
        }, 1200);
      });

      const revokeBtn = document.createElement("button");
      revokeBtn.type = "button";
      revokeBtn.className = "btn-danger-sm";
      revokeBtn.textContent = "Revoke";
      revokeBtn.addEventListener("click", () => {
        adminState.users = adminState.users.filter((u) => u.id !== user.id);
        saveUsers(adminState.users);
        renderUsersLists();
        updateAdminStats();
      });

      btns.appendChild(copyBtn);
      btns.appendChild(revokeBtn);
      li.appendChild(info);
      li.appendChild(btns);
      admApprovedList.appendChild(li);
    });
  }
}

function renderAdminDashboard() {
  updateAdminStats();
  renderCategoryOptions();
  renderQuestionsList();
  renderUsersLists();
}

// Event Listeners
togglePasscodeBtn.addEventListener("click", () => {
  const isHidden = adminPasscodeInput.type === "password";
  adminPasscodeInput.type = isHidden ? "text" : "password";
  eyeIconOpen.classList.toggle("hidden", isHidden);
  eyeIconClosed.classList.toggle("hidden", !isHidden);
  togglePasscodeBtn.setAttribute("aria-pressed", String(isHidden));
  togglePasscodeBtn.setAttribute("aria-label", isHidden ? "Hide passcode" : "Show passcode");
});

adminLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (adminPasscodeInput.value.trim() !== ADMIN_PASSCODE) {
    adminLoginError.textContent = "Incorrect passcode. Hint: admin123";
    adminLoginError.classList.remove("hidden");
    return;
  }
  adminLoginError.classList.add("hidden");
  adminLoginScreen.classList.add("hidden");
  adminDashboard.classList.remove("hidden");
  renderAdminDashboard();
});

adminLogoutBtn.addEventListener("click", () => {
  adminPasscodeInput.value = "";
  adminDashboard.classList.add("hidden");
  adminLoginScreen.classList.remove("hidden");
});

admTabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.admTab;
    admTabButtons.forEach((b) => {
      const active = b.dataset.admTab === target;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    admTabQuestions.classList.toggle("hidden", target !== "questions");
    admTabUsers.classList.toggle("hidden", target !== "users");
    if (target === "users") renderUsersLists();
  });
});

admCategorySelect.addEventListener("change", (e) => {
  adminState.selectedQuizIndex = Number(e.target.value);
  admQForm.classList.add("hidden");
  renderQuestionsList();
});

admAddQBtn.addEventListener("click", () => openQuestionEditor(null));

admCancelEditBtn.addEventListener("click", () => {
  admQForm.classList.add("hidden");
});

admResetQBtn.addEventListener("click", () => {
  adminState.quizzes = JSON.parse(JSON.stringify(DEFAULT_QUIZ_TYPES));
  saveQuizzes(adminState.quizzes);
  admQForm.classList.add("hidden");
  renderAdminDashboard();
});

admQForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const quiz = adminState.quizzes[adminState.selectedQuizIndex];
  const newQ = {
    topic: admQTopic.value,
    question: admQText.value.trim(),
    options: [
      { key: "A", text: admOptA.value.trim() },
      { key: "B", text: admOptB.value.trim() },
      { key: "C", text: admOptC.value.trim() },
      { key: "D", text: admOptD.value.trim() },
    ],
    correct: admQCorrect.value,
  };

  if (adminState.editingQuestionIndex === null) {
    quiz.questions.push(newQ);
  } else {
    quiz.questions[adminState.editingQuestionIndex] = newQ;
  }

  saveQuizzes(adminState.quizzes);
  admQForm.classList.add("hidden");
  renderCategoryOptions();
  renderQuestionsList();
  updateAdminStats();
});

admGenUserForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = admUserName.value.trim();
  const rollInput = admUserRoll.value.trim();
  if (!name) return;

  const userId = generateUniqueUserId();
  const rollNo = rollInput || userId;
  const newUser = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    name,
    rollNo,
    userId,
    status: "approved",
    createdAt: new Date().toISOString(),
  };

  adminState.users.unshift(newUser);
  saveUsers(adminState.users);
  admUserName.value = "";
  admUserRoll.value = "";

  admGenToast.textContent = `Generated & Approved User ID for ${name}: ${userId}`;
  admGenToast.classList.remove("hidden");
  renderUsersLists();
  updateAdminStats();
});
