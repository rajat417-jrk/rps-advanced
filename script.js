let userScore = localStorage.getItem("user") || 0;
let compScore = localStorage.getItem("comp") || 0;

document.getElementById("userScore").innerText = userScore;
document.getElementById("compScore").innerText = compScore;

const choices = ["rock", "paper", "scissors"];

function getComputerChoice(userChoice) {
  if (Math.random() < 0.3) {
    if (userChoice === "rock") return "paper";
    if (userChoice === "paper") return "scissors";
    return "rock";
  }
  return choices[Math.floor(Math.random() * 3)];
}

function play(userChoice) {
  const compChoice = getComputerChoice(userChoice);
  let result = "";

  if (userChoice === compChoice) {
    result = "Draw 😐";
  } else if (
    (userChoice === "rock" && compChoice === "scissors") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissors" && compChoice === "paper")
  ) {
    result = "You Win 🎉";
    userScore++;
  } else {
    result = "You Lose 😢";
    compScore++;
  }

  document.getElementById("result").innerText =
    `You: ${userChoice} | CPU: ${compChoice} → ${result}`;

  document.getElementById("userScore").innerText = userScore;
  document.getElementById("compScore").innerText = compScore;

  localStorage.setItem("user", userScore);
  localStorage.setItem("comp", compScore);
}

function resetGame() {
  userScore = 0;
  compScore = 0;
  localStorage.clear();
  document.getElementById("userScore").innerText = 0;
  document.getElementById("compScore").innerText = 0;
  document.getElementById("result").innerText = "Game Reset!";
}

function toggleDark() {
  document.body.classList.toggle("dark");
}
