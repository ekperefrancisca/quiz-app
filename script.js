const quizBox = document.getElementById("quiz-box");
const questionEl = document.getElementById("question");
const nextBtn = document.getElementById("next-btn");
const progressEl = document.getElementById("progress");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;
let questions = [];

//  Fetch api questions from Open Trivia DB API
async function fetchQuestions() {
  const res = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
  const data = await res.json();
  questions = data.results.map((q) => {
    const options = [...q.incorrect_answers];
    options.splice(Math.floor(Math.random() * (options.length + 1)), 0, q.correct_answer);
    return {
      question: q.question,
      options: options,
      answer: q.correct_answer,
    };
  });
  displayQuestion();
  updateProgress();
}
// Display the current question and options
function displayQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionEl.innerHTML = currentQuestion.question;
  const optionsHtml = currentQuestion.options
    .map((option, index) => `<button class="option-btn" data-answer="${option}">${option}</button>`)
    .join("");
  document.getElementById("options").innerHTML = optionsHtml;
  document.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", selectOption);
  });
  nextBtn.disabled = true;
}
// Handle option selection
function selectOption(e) {
  const selectedAnswer = e.target.getAttribute("data-answer");  
  const currentQuestion = questions[currentQuestionIndex];
  if (selectedAnswer === currentQuestion.answer) {
    score++;  
    e.target.classList.add("correct");
  } else {
    e.target.classList.add("incorrect");
    document.querySelector(`button[data-answer="${currentQuestion.answer}"]`).classList.add("correct");
  }
  document.querySelectorAll(".option-btn").forEach((btn) => {
    btn.disabled = true;
  });
  nextBtn.disabled = false;
}
// Update progress display
function updateProgress() {
  progressEl.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
}
// Handle next button click
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    displayQuestion();
    updateProgress();
  } else {
    showResult();
  } 
});
// Show final result
function showResult() {
  quizBox.style.display = "none";
  resultEl.style.display = "block";
  scoreEl.textContent = `You scored ${score} out of ${questions.length}`;
}
// Restart the quiz
restartBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  resultEl.style.display = "none";
  quizBox.style.display = "block";
  fetchQuestions();
});
// Initialize the quiz
fetchQuestions();
