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
    return choice.toLowerCase();
}

// console.log(getHumanChoice());


let humanScore = 0;
let computerScore = 0;


function playRound(humanChoice, computerChoice) {
    
    if (humanChoice == computerChoice) {
        return `Score remains even. Both picked ${humanChoice}`;
    }

    /*
    The scissors cut the paper.
    The paper covers the stone.
    The stone breaks the scissors.
    */
    if (
        (humanChoice == "scissors" && computerChoice == "paper") ||
        (humanChoice == "paper" && computerChoice == "rock") ||
        (humanChoice == "rock" && computerChoice == "scissors")
    ) {
        humanScore++;
        return `You win! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        return `You lose! ${computerChoice} beats ${humanChoice}`;
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log("Computer selection:", computerSelection);
console.log("Human selection:", humanSelection);

console.log(playRound(humanSelection, computerSelection));

console.log("Computer Score:", computerScore);
console.log("Human Score:", humanScore);