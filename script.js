// DOM ELEMENT
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar= document.getElementById("progress");

const quizQuestions = [
    {
        question: "What is the capital of France",
        answer: [
            {text: "London", correct: false},
            {text: "Berlin", correct: false},
            {text: "Paris", correct: true},
            {text: "Madrid", correct: false},
        ],
    },

    {
            question: "what is the largest ocean on Earth",
        answer: [
            {text: "Atlantic Ocean", correct: false},
            {text: "India Ocean", correct: false},
            {text: "Arctic Ocean", correct: false},
            {text: "Pacific ocean", correct: true},
        ], 
    },
        {
            question: "Which of these is NOT a Programming Language",
        answer: [
            {text: "Java", correct: false},
            {text: "Python", correct: false},
            {text: "Banana", correct: true},
            {text: "JavaScirpt", correct: false},
        ], 
    },
        {
            question: "What is the capital of Oyo State",
        answer: [
            {text: "Lagos", correct: false},
            {text: "Calabar", correct: false},
            {text: "Ibadan", correct: true},
            {text: "Yola", correct: false},
        ], 
    },
         {
            question: "What is the chemical symbol for gold",
        answer: [
            {text: "Go", correct: false},
            {text: "Gd", correct: false},
            {text: "Au", correct: true},
            {text: "Ag", correct: false},
        ], 
    },
          {
            question: "What is the capital of Canada",
        answer: [
            {text: "Toronto", correct: false},
            {text: "Ottawa", correct: true},
            {text: "Vancouver", correct: true},
            {text: "montreal", correct: false},
        ], 
    },
          {
            question: "What does HTML stands for",
        answer: [
            {text: "Hyperlinks and Text Markup Language", correct: false},
            {text: "Home Tools Marup Language", correct: false},
            {text: "Hyper Text Markup Language", correct: true},
            {text: "Hyper Text Manage Language", correct: false},
        ], 
    },
  {
    question: "Which language is used for styling web pages?",
    answer: [
      { text: "HTML", correct: false },
      { text: "JQuery", correct: false },
      { text: "CSS", correct: true },
      { text: "XML", correct: false }
    ]
  },
  {
    question: "What does CSS stand for?",
    answer: [
      { text: "Colorful Style Sheets", correct: false },
      { text: "Creative Style Sheets", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Style Sheets", correct: false }
    ]
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answer: [
      { text: "//", correct: true },
      { text: "<!--", correct: false },
      { text: "/* */", correct: false },
      { text: "#", correct: false }
    ]
  },
  {
    question: "What is the correct way to write a JavaScript array?",
    answer: [
      { text: "var colors = (1:'red', 2:'green')", correct: false },
      { text: "var colors = ['red', 'green']", correct: true },
      { text: "var colors = 'red', 'green'", correct: false },
      { text: "var colors = 1 = ('red'), 2 = ('green')", correct: false }
    ]
  },
  {
    question: "Which event occurs when the user clicks on an HTML element?",
    answer: [
      { text: "onmouseclick", correct: false },
      { text: "onmouseover", correct: false },
      { text: "onchange", correct: false },
      { text: "onclick", correct: true }
    ]
  },
  {
    question: "Which company developed JavaScript?",
    answer: [
      { text: "Mozilla", correct: false },
      { text: "Netscape", correct: true },
      { text: "Sun Microsystems", correct: false },
      { text: "Oracle", correct: false }
    ]
  },
  {
    question: "How do you create a function in JavaScript?",
    answer: [
      { text: "function = myFunction()", correct: false },
      { text: "function:myFunction()", correct: false },
      { text: "function myFunction()", correct: true },
      { text: "create myFunction()", correct: false }
    ]
  },
  {
    question: "Which operator is used to assign a value to a variable?",
    answer: [
      { text: "*", correct: false },
      { text: "-", correct: false },
      { text: "=", correct: true },
      { text: "+", correct: false }
    ]
  }
];

// QUIZ STATE VARS
let selectedQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);


function startQuiz(){
    // reset vars
    
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;
    // randomly select 5 questions
    selectedQuestions = quizQuestions
    .sort(() => Math.random() - 0.5)
    .slice(0,5);

    totalQuestionsSpan.textContent = selectedQuestions.length;
    maxScoreSpan.textContent = selectedQuestions.length;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

   showQuestion()
}

function showQuestion(){
    // reset state
    answersDisabled = false

    const currentQuestion = selectedQuestions[currentQuestionIndex]

    currentQuestionSpan.textContent = currentQuestionIndex + 1

    const progressPercent = (currentQuestionIndex / 
        selectedQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%"

    questionText.textContent = currentQuestion.question

    // todo :explain this in a second
    answersContainer.innerHTML = "";

    currentQuestion.answer.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");


        // what is dataset? it's a property of the
        //  button that allows you to store customs data
        button.dataset.correct = answer.correct;

        button.addEventListener("click",selectAnswer);
        answersContainer.appendChild(button);
    });
}
function selectAnswer(event){
    // optimization check
    if(answersDisabled) return

    answersDisabled = true

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true"

// Here Array.from() is used to convert the nodeList returned by answersContainer.
// children into an Array, this is because the NodeList is not an array and we need to use the forEach method
    Array.from(answersContainer.children).forEach(button =>{
    if(button.dataset.correct ==="true"){
        button.classList.add("correct");
    } else if (button === selectedButton){
        button.classList.add("incorrect");
    }
});

if(isCorrect){
    score++;
    scoreSpan.textContent = score
}
setTimeout(() => {
    currentQuestionIndex++;

    // check if there are other questions or if the quiz is over
    if(currentQuestionIndex < selectedQuestions.length){
        showQuestion()
    } else {
        showResults()
    }
},1000)
}
function showResults() {
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")

    finalScoreSpan.textContent = score;
    const percentage = (score/quizQuestions.length) * 100

    if(percentage === 100) {
        resultMessage.textContent = "perfect! You're a genius!";
    }else if (percentage >= 80) {
        resultMessage.textContent = "Great job! You know your stuff!";
    } else if(percentage === 60) {
        resultMessage.textContent = "food effort! Keep learning!";
    } else if (percentage >= 40) {
        resultMessage.textContent = "not bad! Try again to improve!"
    } else{
        resultMessage.textContent = "Keep studying! You'll get better!";
    }

}
function restartQuiz(){
    resultScreen.classList.remove("active");

    startQuiz();
}
