const result = document.querySelector('.result')
const humanScore = document.querySelector('#human-score')
const machineScore = document.querySelector('#machine-score')

let humanScoreNumber = 0
let machineScoreNumber = 0



const playHuman = (humanchoise) => {
    Playthegame(humanchoise, playmachine())
}

const playmachine = () => {
    const choices = ['rock', 'paper', 'scisser']
    const randomNumber = Math.floor( Math.random() * 3)
    return choices[randomNumber]
}

const Playthegame = (human, machine) => {
    console.log('Humano:' + human + 'Maquina:' + machine)

    if (human === machine) {
        result.innerHTML = 'Empatou!'
    } else if (
        (human === 'paper' && machine === 'rock') ||
        (human === 'rock' && machine === 'scissers') ||
        (human === 'scissers' && machine === 'paper')) {
        humanScoreNumber++
        humanScore.innerHTML = humanScoreNumber
        result.innerHTML = 'Arthur Ganhou!'
    } else {
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        result.innerHTML = 'Rose Ganhou!'
    }
}
const resetGame = () => {
    humanScoreNumber = 0
    machineScoreNumber = 0

    humanScore.innerHTML = 0
    machineScore.innerHTML = 0
    result.innerHTML = 'Começando o Jogo!'
}


