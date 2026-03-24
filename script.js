const BOARD_SIZE = 15;
let currentPlayer = 'black'; // 'black' or 'white'
let gameActive = true;
let boardState = []; // 2D array: null, 'black', 'white'

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');

function initGame() {
    boardState = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null));
    currentPlayer = 'black';
    gameActive = true;
    updateStatus('目前輪到：<span class="black-turn">黑子</span>');
    boardElement.setAttribute('data-turn', currentPlayer);
    createBoard();
}

function createBoard() {
    boardElement.innerHTML = '';
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = row;
            cell.dataset.col = col;

            // This div will display the piece
            const piece = document.createElement('div');
            piece.classList.add('piece');
            cell.appendChild(piece);

            cell.addEventListener('click', () => handleCellClick(row, col));
            boardElement.appendChild(cell);
        }
    }
}

function handleCellClick(row, col) {
    if (!gameActive || boardState[row][col] !== null) {
        return;
    }

    // Place piece
    boardState[row][col] = currentPlayer;
    const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
    cell.classList.add(currentPlayer);

    if (checkWin(row, col)) {
        gameActive = false;
        const winnerText = currentPlayer === 'black' ? '黑子' : '白子';
        const colorClass = currentPlayer === 'black' ? 'win-text-black' : 'win-text-white';
        updateStatus(`🎉 遊戲結束！<span class="${colorClass}">${winnerText}</span> 獲勝！`);
        boardElement.removeAttribute('data-turn'); // disable hover hint
        return;
    }

    // Check draw (board full)
    if (boardState.every(r => r.every(cell => cell !== null))) {
        gameActive = false;
        updateStatus('遊戲結束！平手！');
        boardElement.removeAttribute('data-turn');
        return;
    }

    // Switch turn
    currentPlayer = currentPlayer === 'black' ? 'white' : 'black';
    const turnText = currentPlayer === 'black' ? '黑子' : '白子';
    const colorClass = currentPlayer === 'black' ? 'black-turn' : 'white-turn';
    updateStatus(`目前輪到：<span class="${colorClass}">${turnText}</span>`);
    boardElement.setAttribute('data-turn', currentPlayer);
}

function updateStatus(htmlMessage) {
    statusElement.innerHTML = htmlMessage;
}

function checkWin(row, col) {
    const directions = [
        [0, 1],  // Horizontal
        [1, 0],  // Vertical
        [1, 1],  // Diagonal \
        [1, -1]  // Diagonal /
    ];

    const player = boardState[row][col];

    for (const [dx, dy] of directions) {
        let count = 1;

        // Check positive direction
        let r = row + dx;
        let c = col + dy;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && boardState[r][c] === player) {
            count++;
            r += dx;
            c += dy;
        }

        // Check negative direction
        r = row - dx;
        c = col - dy;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && boardState[r][c] === player) {
            count++;
            r -= dx;
            c -= dy;
        }

        if (count >= 5) {
            return true;
        }
    }

    return false;
}

restartBtn.addEventListener('click', initGame);

// Start the game on load
initGame();
