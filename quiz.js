// Very Short Quiz Script (js/quiz.js)

// 1. Questions List
var allQuestions = [
  { category: "html-css", question: "Which HTML tag creates a link?", options: ["link", "a", "p", "div"], answer: 1 },
  { category: "html-css", question: "Which CSS property changes text color?", options: ["bg", "font", "color", "border"], answer: 2 },
  { category: "javascript", question: "Which keyword declares a variable?", options: ["var", "int", "char", "float"], answer: 0 },
  { category: "javascript", question: "Which method finds an element by ID?", options: ["getElementById", "getId", "findId", "byId"], answer: 0 },
  { category: "computer-science", question: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Core Unit", "Control Unit"], answer: 1 },
  { category: "computer-science", question: "Which structure uses LIFO order?", options: ["Queue", "Array", "Stack", "Tree"], answer: 2 },
  { category: "general-knowledge", question: "Which planet is the Red Planet?", options: ["Earth", "Venus", "Mars", "Saturn"], answer: 2 },
  { category: "general-knowledge", question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: 2 }
];

// 2. Get HTML Elements
var startBox = document.getElementById("quizStartBox");
var quizBox = document.getElementById("quizBox");
var categorySelect = document.getElementById("categorySelect");
var startBtn = document.getElementById("startQuizBtn");
var counterText = document.getElementById("questionCounter");
var progressBar = document.getElementById("progressBar");
var timerDisplay = document.getElementById("timerDisplay");
var questionText = document.getElementById("questionText");
var buttons = document.getElementById("optionsContainer").getElementsByClassName("option-btn");
var feedback = document.getElementById("quizFeedback");
var nextBtn = document.getElementById("nextBtn");
var submitBtn = document.getElementById("submitBtn");

var quizList = [];
var index = 0;
var score = 0;
var timeLeft = 60;
var timer;

quizBox.classList.add("hidden");

// 3. Start Quiz
startBtn.onclick = function () {
  quizList = [];
  for (var i = 0; i < allQuestions.length; i++) {
    if (allQuestions[i].category === categorySelect.value) {
      quizList.push(allQuestions[i]);
    }
  }

  index = 0;
  score = 0;
  timeLeft = 60;
  startBox.classList.add("hidden");
  quizBox.classList.remove("hidden");

  showQuestion();

  timer = setInterval(function () {
    timeLeft = timeLeft - 1;
    timerDisplay.textContent = "00:" + timeLeft;
    if (timeLeft <= 0) {
      finishQuiz();
    }
  }, 1000);
};

// 4. Show Current Question
function showQuestion() {
  var q = quizList[index];
  counterText.textContent = "Question " + (index + 1) + " of " + quizList.length;
  progressBar.style.width = ((index + 1) / quizList.length) * 100 + "%";
  questionText.textContent = q.question;
  feedback.textContent = "";
  feedback.className = "quiz-feedback";

  for (var i = 0; i < 4; i++) {
    buttons[i].textContent = q.options[i];
    buttons[i].className = "option-btn";
    buttons[i].disabled = false;
  }

  if (index === quizList.length - 1) {
    nextBtn.classList.add("hidden");
    submitBtn.classList.remove("hidden");
  } else {
    nextBtn.classList.remove("hidden");
    submitBtn.classList.add("hidden");
  }
}

// 5. Option Clicks
buttons[0].onclick = function () { checkAnswer(0); };
buttons[1].onclick = function () { checkAnswer(1); };
buttons[2].onclick = function () { checkAnswer(2); };
buttons[3].onclick = function () { checkAnswer(3); };

function checkAnswer(choice) {
  var q = quizList[index];
  for (var i = 0; i < 4; i++) {
    buttons[i].disabled = true;
  }

  if (choice === q.answer) {
    score = score + 1;
    buttons[choice].classList.add("correct");
    feedback.textContent = "Correct!";
    feedback.className = "quiz-feedback success-msg";
  } else {
    buttons[choice].classList.add("wrong");
    buttons[q.answer].classList.add("correct");
    feedback.textContent = "Wrong!";
    feedback.className = "quiz-feedback error-msg";
  }
}

// 6. Next & Submit
nextBtn.onclick = function () {
  index = index + 1;
  showQuestion();
};

submitBtn.onclick = finishQuiz;

function finishQuiz() {
  clearInterval(timer);
  localStorage.setItem("quizScore", score);
  localStorage.setItem("quizTotal", quizList.length);
  localStorage.setItem("quizCategory", categorySelect.value);
  window.location.href = "results.html";
}
