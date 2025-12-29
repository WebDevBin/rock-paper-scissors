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

function getHumanChoice() {
    let choice = prompt("What's your choice?");
    return choice.toLowerCase();
}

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


// Round 1
const humanSelection1 = getHumanChoice();
const computerSelection1 = getComputerChoice();

console.log('Round 1 Selection - Human: "' + humanSelection1 + '" vs Computer: "' + computerSelection1 + '"');
console.log(playRound(humanSelection1, computerSelection1));
console.log(`Current Score - Human: ${humanScore}, Computer: ${computerScore}`);
console.log("------------------------------");

// Round 2
const humanSelection2 = getHumanChoice();
const computerSelection2 = getComputerChoice();

console.log('Round 2 Selection - Human: "' + humanSelection2 + '" vs Computer: "' + computerSelection2 + '"');
console.log(playRound(humanSelection2, computerSelection2));
console.log(`Current Score - Human: ${humanScore}, Computer: ${computerScore}`);
console.log("------------------------------");