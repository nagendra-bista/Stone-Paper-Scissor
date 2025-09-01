let userScore = 0;
let computerScore = 0;

let choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#computer-score");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];

  let randIdx = [Math.floor(Math.random() * 3)]; // We need numbers from range 0 to 2, if we would need from 0 to 9, we would have used *10;
  return options[randIdx];
};

const drawGame = (userChoice, compChoice) => {
  msg.innerText = `Draw!! ${userChoice}=${compChoice}`;
  msg.style.backgroundColor = "#1123";
};
let count = 0;
const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerHTML = userScore;
    msg.innerText = `You win! your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    computerScore++;
    compScorePara.innerText = computerScore;
    msg.innerText = `You loose! your ${userChoice} is beated by ${compChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playgame = (userChoice) => {
  console.log(`User choice= ${userChoice}`);
  //generate computer choice--> using different fucntions to perform small tasks as well--> known as modular way of programming
  const compChoice = genCompChoice();
  console.log(`Computer Choice= ${compChoice}`);

  if (userChoice == compChoice) {
    drawGame(userChoice, compChoice);
  } else {
    userWin = true;
    if (userChoice == "rock") {
      //scissors, paper
      userWin = compChoice == "paper" ? false : true;
    } else if (userChoice == "paper") {
      //rock, scissors
      userWin = compChoice == "scissors" ? false : true;
    } else {
      //comp--> rock, paper

      userWin = compChoice == "rock" ? false : true;
    }

    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    console.log("choice was clicked", userChoice);

    playgame(userChoice);
  });
});
