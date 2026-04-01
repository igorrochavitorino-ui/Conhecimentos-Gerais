const questions = [
  { question: "Qual é o maior planeta do sistema solar?", options: ["Terra", "Marte", "Júpiter", "Saturno"], answer: 2 },
  { question: "Quem descobriu o Brasil?", options: ["Colombo", "Cabral", "Vasco", "Dom Pedro"], answer: 1 },
  { question: "Capital da França?", options: ["Madrid", "Paris", "Roma", "Londres"], answer: 1 },
  { question: "2 + 2 = ?", options: ["3", "4", "5", "6"], answer: 1 },
  { question: "Símbolo O?", options: ["Ouro", "Oxigênio", "Prata", "Hélio"], answer: 1 },
  { question: "Copa 2002?", options: ["Brasil", "Alemanha", "França", "Argentina"], answer: 0 },
  { question: "Oceano mais profundo?", options: ["Atlântico", "Índico", "Pacífico", "Ártico"], answer: 2 },
  { question: "Quem pintou Mona Lisa?", options: ["Van Gogh", "Da Vinci", "Picasso", "Michelangelo"], answer: 1 },
  { question: "Linguagem da web?", options: ["Python", "Java", "JS", "C++"], answer: 2 },
  { question: "Maior animal terrestre?", options: ["Elefante", "Girafa", "Hipopótamo", "Rinoceronte"], answer: 0 }
];

const prizes = [1000, 2000, 5000, 10000, 20000, 50000, 100000, 250000, 500000, 1000000];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const prizeEl = document.getElementById("prize");
const progressEl = document.getElementById("progress");

function updateProgress() {
  const percent = (currentQuestion / questions.length) * 100;
  progressEl.style.width = percent + "%";
}

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  nextBtn.classList.add("hidden");
  updateProgress();

  q.options.forEach((opt, index) => {
    const btn = document.createElement("div");
    btn.textContent = opt;
    btn.classList.add("option");
    btn.onclick = () => selectAnswer(index, btn);
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(index, element) {
  const correct = questions[currentQuestion].answer;
  const allOptions = document.querySelectorAll(".option");

  allOptions.forEach(opt => opt.onclick = null);

  if (index === correct) {
    element.classList.add("correct");
    score++;
    prizeEl.textContent = `Prêmio: R$ ${prizes[currentQuestion].toLocaleString()}`;
  } else {
    element.classList.add("wrong");
    allOptions[correct].classList.add("correct");
    setTimeout(endGame, 1200);
    return;
  }

  nextBtn.classList.remove("hidden");
}

nextBtn.onclick = () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    winGame();
  }
};

function endGame() {
  questionEl.textContent = " Você perdeu tudo!";
  optionsEl.innerHTML = "";
  nextBtn.classList.add("hidden");
  restartBtn.classList.remove("hidden");
}

function winGame() {
  updateProgress();
  questionEl.textContent = "🎉 PARABÉNS! Você ganhou 1 MILHÃO!!!";
  optionsEl.innerHTML = "";
  nextBtn.classList.add("hidden");
  restartBtn.classList.remove("hidden");
}

restartBtn.onclick = () => {
  currentQuestion = 0;
  score = 0;
  prizeEl.textContent = "Prêmio: R$ 0";
  restartBtn.classList.add("hidden");
  loadQuestion();
};

loadQuestion();