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

console.log(getComputerChoice());


function getHumanChoice() {
    let choice = prompt("What's your choice?");
    return choice;
}

console.log(getHumanChoice());


let humanScore = 0;
let computerScore = 0;