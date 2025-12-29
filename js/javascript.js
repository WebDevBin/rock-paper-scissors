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


function playGame() {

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


    function getRoundResult(humanSelection, computerSelection) {
        console.log('Human: "' + humanSelection + '" vs Computer: "' + computerSelection + '"');
        console.log(playRound(humanSelection, computerSelection));
        console.log(`Current Score - Human: ${humanScore}, Computer: ${computerScore}`);
    }


    // Round 1
    const humanSelection1 = getHumanChoice();
    const computerSelection1 = getComputerChoice();
    console.log("Round 1 Selection:");
    getRoundResult(humanSelection1, computerSelection1);
    console.log("------------------------------");

    // Round 2
    const humanSelection2 = getHumanChoice();
    const computerSelection2 = getComputerChoice();
    console.log("Round 2 Selection:");
    getRoundResult(humanSelection2, computerSelection2);
    console.log("------------------------------");

    // Round 3
    const humanSelection3 = getHumanChoice();
    const computerSelection3 = getComputerChoice();
    console.log("Round 3 Selection:");
    getRoundResult(humanSelection3, computerSelection3);
    console.log("------------------------------");

    // Round 4
    const humanSelection4 = getHumanChoice();
    const computerSelection4 = getComputerChoice();
    console.log("Round 4 Selection:");
    getRoundResult(humanSelection4, computerSelection4);
    console.log("------------------------------");

    // Round 5
    const humanSelection5 = getHumanChoice();
    const computerSelection5 = getComputerChoice();
    console.log("Round 5 Selection:");
    getRoundResult(humanSelection5, computerSelection5);
    // console.log("------------------------------");

    // Final winner announcement
    console.log("******************************");
    if (humanScore > computerScore) {
        console.log("Game Over: You are the overall winner!");
    } else if (computerScore > humanScore) {
        console.log("Game Over: The computer won the game.");
    } else {
        console.log("Game Over: It's a draw. You're evenly matched!");
    }
    console.log("******************************");
}


playGame();