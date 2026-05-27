var winningCombos = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
]

var cellc = document.querySelectorAll('.cell')
var restartButton = document.getElementById('restart')

var board 
var currentPlayer
var gameOwer

function init() {
    board = ['','','','','','','','','',];
    currentPlayer = "X"
    gameOwer = false

    for (var i = 0; i < cellc.length; i++) {
        cellc[i].innerText = ""
    }
}

function clickCell() {
    var idx = this.getAttribute('data-index')

    if (board[idx] === '' && !gameOwer) {
        board[idx] = currentPlayer
        this.innerText = currentPlayer

        if (checkWin()) {
            alert("Игрок " + currentPlayer + " победил.")
            gameOwer = true
            return
        }

        if (board.indexOf("") === -1) {
            alert("Ничья!")
            gameOwer = true
            return
        }

        if (currentPlayer === "X") {
            currentPlayer = "O"
        } else {
            currentPlayer = "X"
        }
    }
}

function checkWin() {
    for (var i = 0; i < winningCombos.length; i++) {
        var combo = winningCombos[i]
        var a = combo[0]
        var b = combo[1]
        var c = combo[2]

        if (board[a] === currentPlayer && board[b] === currentPlayer && board[c] === currentPlayer) {
            return true
        }
    }

    return false
}

for (var i = 0; i < cellc.length; i++) {
    cellc[i].addEventListener('click', clickCell);
}

restartButton.addEventListener('click', init);

init()