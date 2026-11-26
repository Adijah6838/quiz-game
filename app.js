// --- State Management ---
let currentQuestion = null;
let userScore = 0;
let cpuScore = 0;

// --- DOM Elements ---
const categoryEl = document.getElementById("category");
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const userScoreEl = document.getElementById("user-score");
const cpuScoreEl = document.getElementById("cpu-score");

// --- Game Logic ---
function loadQuestion() {
  // 1. Reset UI
  feedbackEl.innerHTML = "";
  nextBtn.style.display = "none";
  choicesEl.innerHTML = "";

  // 2. Get a new question from script.js
  currentQuestion = getRandomQuestion(questions);
  
  // 3. Update DOM
  categoryEl.textContent = currentQuestion.category;
  questionEl.textContent = currentQuestion.question;

  // 4. Render buttons for choices
  currentQuestion.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.classList.add("choice-btn");
    btn.textContent = choice;
    btn.onclick = () => handleUserChoice(choice, btn);
    choicesEl.appendChild(btn);
  });
}

function handleUserChoice(userChoice, clickedBtn) {
  // Disable all buttons to prevent multiple clicks
  const allBtns = document.querySelectorAll(".choice-btn");
  allBtns.forEach(btn => btn.disabled = true);

  // 1. Get Computer's choice using your FCC function
  const computerChoice = getRandomComputerChoice(currentQuestion.choices);

  // 2. Evaluate User's choice
  const isUserCorrect = currentQuestion.answer === userChoice;
  if (isUserCorrect) {
    userScore++;
    userScoreEl.textContent = userScore;
    clickedBtn.classList.add("correct");
  } else {
    clickedBtn.classList.add("wrong");
    // Highlight the correct answer
    allBtns.forEach(btn => {
      if (btn.textContent === currentQuestion.answer) {
        btn.classList.add("correct");
      }
    });
  }

  // 3. Evaluate Computer's choice using your FCC function
  const cpuResultMessage = getResults(currentQuestion, computerChoice);

  // 4. Show Feedback
  feedbackEl.innerHTML = `
    <p class="user">You chose: <strong>${userChoice}</strong> (${isUserCorrect ? "Correct!" : "Wrong"})</p>
    <p class="comp">CPU chose: <strong>${computerChoice}</strong></p>
    <p style="margin-top: 0.8rem; color: #94a3b8; font-size: 0.9em;">${cpuResultMessage}</p>
  `;

  // Update CPU Score
  if (computerChoice === currentQuestion.answer) {
    cpuScore++;
    cpuScoreEl.textContent = cpuScore;
  }

  // 5. Show Next Button
  nextBtn.style.display = "block";
}

// --- Event Listeners ---
nextBtn.addEventListener("click", loadQuestion);

// --- Start Game ---
loadQuestion();