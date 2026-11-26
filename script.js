// 1 & 2. Array of at least five question objects
const questions = [
  {
    category: "Science",
    question: "What is the chemical symbol for water?",
    choices: ["H2O", "O2", "CO2"],
    answer: "H2O",
  },
  {
    category: "Geography",
    question: "What is the capital of France?",
    choices: ["Paris", "London", "Berlin"],
    answer: "Paris",
  },
  {
    category: "Math",
    question: "What is 7 x 8?",
    choices: ["54", "56", "64"],
    answer: "56",
  },
  {
    category: "History",
    question: "In which year did World War II end?",
    choices: ["1943", "1945", "1950"],
    answer: "1945",
  },
  {
    category: "Technology",
    question: "Which language runs in a web browser?",
    choices: ["JavaScript", "C++", "Python"],
    answer: "JavaScript",
  },
];

// 8. Pick a random question object
function getRandomQuestion(questionsArray) {
  const randomIndex = Math.floor(Math.random() * questionsArray.length);
  return questionsArray[randomIndex];
}

// 9. Pick a random choice from the choices array
function getRandomComputerChoice(choicesArray) {
  const randomIndex = Math.floor(Math.random() * choicesArray.length);
  return choicesArray[randomIndex];
}

// 10, 11, 12, 13, 14. Compare using strict equality (===)
function getResults(question, computerChoice) {
  if (question.answer === computerChoice) {
    return "The computer's choice is correct!";
  }
  return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
}