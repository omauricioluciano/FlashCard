const cards = [
  {
    pergunta: "O que é React?",
    resposta: "O React é uma biblioteca front-end JavaScript de código aberto com foco em criar interfaces de usuário em páginas web."
  },
  {
    pergunta: "O que são funções de callback em JavaScript?",
    resposta: "São funções passadas como argumento para outra função, que serão executadas após um determinado evento ou operação."
  },
  {
    pergunta: "O que é o this em JavaScript?",
    resposta: "this se refere ao contexto de execução atual. Seu valor varia dependendo de como a função é chamada."
  },
  {
    pergunta: "O que é hoisting em JavaScript?",
    resposta: 'Hoisting é o comportamento em que declarações de variáveis e funções são "movidas" para o topo do escopo durante a fase de compilação.'
  },
  {
    pergunta: "O que são tipos primitivos em JavaScript?",
    resposta: "Os tipos primitivos em JavaScript são: String, Number, Boolean, Null, Undefined, BigInt e Symbol."
  }
];

let currentIndex = 0;
let showingAnswer = false;

const flashcard = document.getElementById("flashcard");
const progress = document.getElementById("progress");
const instruction = document.getElementById("instruction");

function updateCard() {
  const card = cards[currentIndex];
  flashcard.textContent = card.pergunta;
  flashcard.classList.remove("card-answer");

  showingAnswer = false;
  progress.textContent = `Card ${currentIndex + 1} de ${cards.length}`;
  instruction.textContent = "Clique no card para ver a resposta";
}

function flipCard() {
  const card = cards[currentIndex];
  showingAnswer = !showingAnswer;

  if (showingAnswer) {
    flashcard.classList.add("card-answer");
    flashcard.textContent = showingAnswer ? card.resposta : card.pergunta;
    instruction.textContent = showingAnswer ? "Clique no card para ver a pergunta" : "Clique no card para ver a resposta";
  } else {
    flashcard.classList.remove("card-answer");

    flashcard.textContent = showingAnswer ? card.resposta : card.pergunta;
    instruction.textContent = showingAnswer ? "Clique no card para ver a pergunta" : "Clique no card para ver a resposta";
  }
}

function nextCard() {
  currentIndex = (currentIndex + 1) % cards.length;
  updateCard();
}

updateCard();