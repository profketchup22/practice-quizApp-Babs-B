
const questions = [


    {
        question:"Tree rings can tell quiet stories about the past. What do they reveal?",
        answers: [
            "The trees dreams",
            "Weather conditions over time",
            "Animal footprints",
            "Leaf colors"
        ],
        correctIndex: 1

    },

    {
        question: "What do trees produce that helps humans breathe?",
        answers: [
            "Oxygen",
            "Carbon dioxide",
            "Nitrogen",
            "Steam"
        ],
        correctIndex: 0
    },

    {
        question: "Which part of the tree absorbs water from the soil?",
        answers: [
            "Leaves",
            "Branches",
            "Roots",
            "Bark"
        ],
        correctIndex: 2
    },

    {
        question: "Why do forests often feel cooler and calmer than open areas?",
        answers: [
            "Trees block wind and sunlight",
            "The ground is darker",
            "Trees absorb sound and heat",
            "Forests move slower"
        ],
        correctIndex: 2
    }
];

const questionEl = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answer-button");
const feedbackEl = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");

let currentQuestionIndex = 0

function loadQuestion() {
    const q = questions[currentQuestionIndex];
    questionEl.textContent = q.question;
    feedbackEl.textContent = "";

    answerButtons.forEach((button, index) => {
        button.textContent = q.answers[index];
        button.disabled = false;

    });
}

answerButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    if (index === questions[currentQuestionIndex].correctIndex) {
      feedbackEl.textContent = "Correct";
    } else {
      feedbackEl.textContent = "Not quite";
    }

    answerButtons.forEach(button => button.disabled = true);
  });
});

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        questionEl.textContent = "Quiz complete";
        feedbackEl.textContent = "";
        nextButton.disabled = true;
    }
});

loadQuestion();