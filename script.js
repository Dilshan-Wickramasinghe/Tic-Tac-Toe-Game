const cells = document.querySelectorAll('.cell');
const titleHeader = document.querySelector('#titleHeader');
const xPlayerDisplay = document.querySelector('#xPlayerDisplay');
const oPlayerDisplay = document.querySelector('#oPlayerDisplay');
const restartBtn = document.querySelector('#restartBtn');

let player = 'X';
let isPauseGame = false;
let isGameStarted = false;

const inputCell = ['', '', '',
    '', '', '',
    '', '', '']

const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
]

cells.forEach((cell, index) => {
    cell.addEventListener('click', () => tapcell(cell, index));
});

function tapcell(cell, index) {
    if (cell.textContent === '' && !isPauseGame) {
        isGameStarted = true
        updateCell(cell, index)

        if (!checkWinner())
            changePlayer()
        randomPick()
    }
}

function updateCell(cell, index) {
    cell.textContent = player
    inputCell[index] = player
    cell.style.color = player === 'X' ? '#1281d0' : '#8e2dd8'

}

function changePlayer() {
    player = player === 'X' ? 'O' : 'X'

}

function randomPick() {
    if (inputCell.every(cell => cell !== '')) {
        return;
    }

    isPauseGame = true
    setTimeout(() => {
        let randomIndex
        do {
            randomIndex = Math.floor(Math.random() * inputCell.length)
        } while (inputCell[randomIndex] !== '')

        updateCell(cells[randomIndex], randomIndex)
        if (!checkWinner()) {
            changePlayer()
            isPauseGame = false
            return
        }
        player = player === 'X' ? 'O' : 'X'
    }, 1000)
}

function checkWinner() {
    for (const [a, b, c] of winConditions) {
        if (inputCell[a] == player &&
            inputCell[b] == player &&
            inputCell[c] == player) {
            declareWinner([a, b, c])
            return true
        }
    }

    if (inputCell.every(cell => cell !== '')) {
        declareDraw()
        return true
    }
}

function declareWinner(winningIndices) {
    titleHeader.textContent = `${player} Wins!`
    isPauseGame = true

    winningIndices.forEach(index =>
        cells[index].style.backgroundColor = 'darkgreen'
    )
    restartBtn.style.visibility = 'visible'
}

function declareDraw() {
    titleHeader.textContent = `It's a Draw!`
    isPauseGame = true
    restartBtn.style.visibility = 'visible'

}

function choosePlayer(selectedPlayer) {
    if (!isGameStarted) {
        player = selectedPlayer
        if (player === 'X') {
            xPlayerDisplay.classList.add('player-active')
            oPlayerDisplay.classList.remove('player-active')
        } else {
            oPlayerDisplay.classList.add('player-active')
            xPlayerDisplay.classList.remove('player-active')

        }
    }
}

restartBtn.addEventListener('click', () => {
    restartBtn.style.visibility = 'hidden'
    inputCell.fill('')
    cells.forEach(cell => {
        cell.textContent = ''
        cell.style.backgroundColor = ''
    })

    isPauseGame = false
    isGameStarted = false
    titleHeader.textContent = `Choose`
})

