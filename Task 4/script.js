// Define the quiz questions and their correct answers.
const questions = [
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Mode", "Document Order Model"],
    correctAnswer: 0,
  },
  {
    question: "Which method adds an event listener to an element?",
    options: ["addEventListener()", "attachListener()", "bindEvent()"],
    correctAnswer: 0,
  },
  {
    question: "Which keyword declares a block-scoped variable?",
    options: ["let", "var", "const"],
    correctAnswer: 0,
  },
  {
    question: "What does querySelector() return?",
    options: ["The first matching element", "A list of all elements", "A text node"],
    correctAnswer: 0,
  },
  {
    question: "Which value is used to represent an empty string?",
    options: ["''", "0", "null"],
    correctAnswer: 0,
  },
];

// Select the main quiz elements from the page.
const quizContainer = document.getElementById("quizContainer");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const resultDisplay = document.getElementById("resultDisplay");

let quizSubmitted = false;

// Render the quiz questions dynamically on the page.
function loadQuestions() {
  quizContainer.innerHTML = "";
  quizSubmitted = false;
  resultDisplay.textContent = "";

  questions.forEach((questionItem, questionIndex) => {
    const questionCard = document.createElement("div");
    questionCard.className = "question-card";
    questionCard.dataset.questionIndex = questionIndex;

    const questionTitle = document.createElement("h3");
    questionTitle.textContent = `${questionIndex + 1}. ${questionItem.question}`;
    questionCard.appendChild(questionTitle);

    const optionsWrapper = document.createElement("div");
    optionsWrapper.className = "options";

    questionItem.options.forEach((optionText, optionIndex) => {
      const optionBtn = document.createElement("button");
      optionBtn.type = "button";
      optionBtn.className = "option";
      optionBtn.dataset.optionIndex = optionIndex;
      optionBtn.textContent = optionText;
      optionsWrapper.appendChild(optionBtn);
    });

    questionCard.appendChild(optionsWrapper);
    quizContainer.appendChild(questionCard);
  });
}

// Highlight the selected answer for a specific question.
function selectAnswer(questionIndex, optionIndex) {
  const questionCard = quizContainer.querySelector(
    `.question-card[data-question-index="${questionIndex}"]`
  );

  if (!questionCard) return;

  const options = questionCard.querySelectorAll(".option");
  options.forEach((option) => option.classList.remove("selected"));

  const selectedOption = questionCard.querySelector(
    `.option[data-option-index="${optionIndex}"]`
  );

  if (selectedOption) {
    selectedOption.classList.add("selected");
  }
}

// Grade the quiz and show the results.
function submitQuiz() {
  if (quizSubmitted) return;

  let score = 0;
  let unansweredCount = 0;
  const questionCards = quizContainer.querySelectorAll(".question-card");

  questionCards.forEach((questionCard, questionIndex) => {
    const selectedOption = questionCard.querySelector(".option.selected");
    const correctIndex = questions[questionIndex].correctAnswer;

    questionCard.querySelectorAll(".option").forEach((option) => {
      option.disabled = true;
    });

    if (!selectedOption) {
      unansweredCount += 1;
      questionCard.classList.add("unanswered");
      return;
    }

    const selectedIndex = Number(selectedOption.dataset.optionIndex);

    if (selectedIndex === correctIndex) {
      score += 1;
      questionCard.classList.add("correct");
    } else {
      questionCard.classList.add("incorrect");
      const correctOption = questionCard.querySelector(
        `.option[data-option-index="${correctIndex}"]`
      );
      if (correctOption) {
        correctOption.classList.add("correct-answer");
      }
    }
  });

  quizSubmitted = true;
  resultDisplay.textContent = `You scored ${score} out of ${questions.length}!`;

  if (unansweredCount > 0) {
    resultDisplay.textContent += ` ${unansweredCount} question(s) were not answered.`;
  }
}

// Reset the quiz so the user can try again.
function resetQuiz() {
  loadQuestions();
}

// Handle clicks on answer options using event delegation.
quizContainer.addEventListener("click", (event) => {
  const clickedOption = event.target.closest(".option");

  if (!clickedOption || quizSubmitted) return;

  const questionCard = clickedOption.closest(".question-card");
  if (!questionCard) return;

  const questionIndex = Number(questionCard.dataset.questionIndex);
  const optionIndex = Number(clickedOption.dataset.optionIndex);

  selectAnswer(questionIndex, optionIndex);
});

submitBtn.addEventListener("click", submitQuiz);
resetBtn.addEventListener("click", resetQuiz);

// Load the quiz when the page first opens.
loadQuestions();
