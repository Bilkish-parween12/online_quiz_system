const home = document.getElementById("home");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const username = document.getElementById("username");
const welcome = document.getElementById("welcome");

const question = document.getElementById("question");
const questionNumber = document.getElementById("questionNumber");
const options = document.getElementById("options");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const progressBar = document.getElementById("progressBar");

const time = document.getElementById("time");
const finalName = document.getElementById("finalName");
const scoreText = document.getElementById("scoreText");
const restartBtn = document.getElementById("restartBtn");

let currentQuestion = 0;
let score = 0;
let answers = [];
let timer;
let seconds = 30;

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
prevBtn.addEventListener("click", previousQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {

    const name = username.value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    home.classList.add("hidden");
    quiz.classList.remove("hidden");

    welcome.innerText = "Welcome, " + name;

    currentQuestion = 0;
    answers = [];

    loadQuestion();
}

function loadQuestion() {

    clearInterval(timer);

    seconds = 30;
    time.innerText = seconds;

    const q = questions[currentQuestion];

    questionNumber.innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    question.innerText = q.question;

    options.innerHTML = "";

    q.options.forEach((option, index) => {

        const div = document.createElement("div");

        div.classList.add("option");
        div.innerText = option;

        if (answers[currentQuestion] === index) {
            div.classList.add("selected");
        }

        div.addEventListener("click", function () {

            document.querySelectorAll(".option").forEach(function (item) {
                item.classList.remove("selected");
            });

            div.classList.add("selected");

            answers[currentQuestion] = index;

        });

        options.appendChild(div);

    });

    updateProgress();
    startTimer();

}

function updateProgress() {

    let percent = ((currentQuestion + 1) / questions.length) * 100;

    progressBar.style.width = percent + "%";

}

function startTimer() {

    timer = setInterval(function () {

        seconds--;

        time.innerText = seconds;

        if (seconds <= 0) {

            clearInterval(timer);

            if (currentQuestion < questions.length - 1) {

                currentQuestion++;
                loadQuestion();

            } else {

                showResult();

            }

        }

    }, 1000);

}

function nextQuestion() {

    if (answers[currentQuestion] === undefined) {

        alert("Please select an option.");
        return;

    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        loadQuestion();

    } else {

        showResult();

    }

}

function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;
        loadQuestion();

    }

}

function showResult() {

    clearInterval(timer);

    score = 0;

    for (let i = 0; i < questions.length; i++) {

        if (answers[i] === questions[i].answer) {

            score++;

        }

    }

    quiz.classList.add("hidden");
    result.classList.remove("hidden");

    finalName.innerText = "Congratulations, " + username.value + " 🎉";

    scoreText.innerHTML =
        "Total Questions : " + questions.length +
        "<br><br>Correct Answers : " + score +
        "<br><br>Wrong Answers : " + (questions.length - score) +
        "<br><br>Score : " + Math.round((score / questions.length) * 100) + "%";

}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;
    answers = [];

    clearInterval(timer);

    username.value = "";

    result.classList.add("hidden");
    home.classList.remove("hidden");

}