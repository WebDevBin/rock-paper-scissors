function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    let rnd = getRandomInt(3);

    if (rnd == 0) {
        return "rock";
    } else if (rnd == 1) {
        return "paper";
    } else if (rnd == 2) {
        return "scissors";
    }
}

// console.log(getComputerChoice());


function getHumanChoice() {
    let choice = prompt("What's your choice?");
    return choice;
}

// console.log(getHumanChoice());


let humanScore = 0;
let computerScore = 0;


function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice == computerChoice) {
        return `Score remains even. Both picked ${humanChoice}`;
    }

    if (humanChoice == "scissors" && computerChoice == "paper") {
        humanScore++;
        return "You win! Scissors beats Paper";
    } else if (humanChoice == "paper" && computerChoice == "scissors") {
        computerScore++;
        return "You lose! Scissors beats Paper";
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        humanScore++;
        return "You win! Paper beats Rock";
    } else if (humanChoice == "rock" && computerChoice == "paper") {
        computerScore++;
        return "You lose! Paper beats Rock";
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
        humanScore++;
        return "You win! Rock beats Scissors";
    } else if (humanChoice == "scissors" && computerChoice == "rock") {
        computerScore++;
        return "You lose! Rock beats Scissors";
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log("Computer selection:", computerSelection);
console.log("Human selection:", humanSelection);

console.log(playRound(humanSelection, computerSelection));

console.log("Computer Score:", computerScore);
console.log("Human Score:", humanScore);