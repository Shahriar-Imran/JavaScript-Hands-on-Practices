const startGameBtn = document.getElementById("start-game-btn");

const ROCK = "ROCK";
const PAPER = "PAPER";
const SCISSORS = "SCISSORS";
const DEFAULT_USER_CHOICE = ROCK;
const RESULT_DRAW = "Game tied";
const RESULT_PLAYER_WIN = "Player won";
const RESULT_COMPUTER_WIN = "Computer won";
let isGameRunning = false;

const getPlayerChoice = function () {
    const selection = prompt(
        `${ROCK}, ${PAPER} or ${SCISSORS}?`,
        "",
    ).toUpperCase();

    if (selection !== ROCK && selection !== PAPER && selection !== SCISSORS) {
        alert(`Invalid Choice! We choose ${DEFAULT_USER_CHOICE} for you. `);
        return DEFAULT_USER_CHOICE;
    }
    return selection;
};

const getComputerChoice = function () {
    const randomValue = Math.random();
    if (randomValue < 0.34) return ROCK;
    else if (randomValue < 0.67) return PAPER;
    else return SCISSORS;
};

const getWinner = function (cChoice, pChoice) {
    if (cChoice === pChoice) {
        return RESULT_DRAW;
    } else if (
        (cChoice === ROCK && pChoice === PAPER) ||
        (cChoice === PAPER && pChoice === SCISSORS) ||
        (cChoice === SCISSORS && pChoice === ROCK)
    ) {
        return RESULT_PLAYER_WIN;
    } else return RESULT_COMPUTER_WIN;
};

startGameBtn.addEventListener("click", function () {
    if (isGameRunning) {
        return;
    }
    isGameRunning = true;
    console.log("Game is starting...");
    const playerSelection = getPlayerChoice();
    const computerSelection = getComputerChoice();
    const winner = getWinner(computerSelection, playerSelection);
    console.log(playerSelection);
    console.log(computerSelection);
    console.log(winner);
});
