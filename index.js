console.log("Hello World")
function getComputerChoice() {
    choices =  Math.random();
    if (choices < 0.33 ){
        return "ROCK"
    } else if (choices > 0.33 && choices < 0.66) {
        return "PAPER"
    } else {
        return "SCISSOR"
    }
}

function getHumanChoice() {
    let user_inp = prompt('Welcome to Rock Paper Scissor! Enter your choice:')
    return user_inp
}

let humanScore = 0
let computerScore = 0

function playRound(humanChoice, computerChoice) {
    humanChoice = getHumanChoice().toLowerCase()
    console.log(humanChoice)
    computerChoice = getComputerChoice()
    console.log(computerChoice)
    
    
    if (humanChoice === "rock" && computerChoice === "SCISSOR") {
        humanScore++ 
    } else if (humanChoice === "rock" && computerChoice === "PAPER") {
        computerScore++
    } else if (humanChoice === "paper" && computerChoice === "ROCK") {
        humanScore++
    } else if (humanChoice === "paper" && computerChoice === "SCISSOR") {
        computerScore++
    } else if (humanChoice === "scissor" && computerChoice === "ROCK") {
        computerScore++
    } else if (humanChoice === "scissor" && computerChoice === "PAPER") {
        humanScore++
    }
}

function playGame() {
    for (i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    console.log(`Score => You: ${humanScore}, Computer: ${computerScore}`);
    if (humanScore > computerScore) {
        return "you win"
    } else {
        return "You loose"
    }
}
games = playGame()
console.log(games)
// user_inpp = getHumanChoice();
// comp_ans = getComputerChoice();
// console.log(user_inpp)
// console.log("Computer:",comp_ans)