const puzzle = document.getElementById("puzzle");

const SIZE = 3;
const IMAGE = "assets/photos/puzzle.jpg";

let board = [
    1, 2, 3,
    4, 5, 6,
    7, 8, 0
];

function startGame() {
    shuffleBoard();
    renderBoard();
}

// ကျပန်း ရောမွှေခြင်း (i = 0 သို့ ပြင်ဆင်ထားသည်)
function shuffleBoard() {
    for (let i = 0; i < 100; i++) {
        const emptyIndex = board.indexOf(0);
        const validMoves = getValidMoves(emptyIndex);
        const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
        
        [board[randomMove], board[emptyIndex]] = [board[emptyIndex], board[randomMove]];
    }
}

function renderBoard() {
    puzzle.innerHTML = "";

    board.forEach((value, index) => {
        const tile = document.createElement("div");
        tile.classList.add("tile");

        if (value === 0) {
            tile.classList.add("empty");
        } else {
            const row = Math.floor((value - 1) / SIZE);
            const col = (value - 1) % SIZE;

            tile.style.backgroundImage = `url(${IMAGE})`;
            tile.style.backgroundSize = "360px 360px";
            tile.style.backgroundPosition = `${-col * 120}px ${-row * 120}px`;
        }

        // ကလစ်နှိပ်တဲ့အခါ array index ကို တိုက်ရိုက် ပို့ပေးခြင်း
        tile.addEventListener("click", () => moveTile(index));
        puzzle.appendChild(tile);
    });
}

function getValidMoves(emptyIndex) {
    const moves = [];
    const row = Math.floor(emptyIndex / SIZE);
    const col = emptyIndex % SIZE;

    if (row > 0) moves.push(emptyIndex - SIZE);
    if (row < SIZE - 1) moves.push(emptyIndex + SIZE);
    if (col > 0) moves.push(emptyIndex - 1);
    if (col < SIZE - 1) moves.push(emptyIndex + 1);

    return moves;
}

function moveTile(index) {
    const emptyIndex = board.indexOf(0);

    // နှိပ်လိုက်တဲ့ကွက်ဟာ အလွတ်ကွက်နဲ့ ကပ်လျက်ဟုတ်မှ ရွှေ့မယ်
    if (!getValidMoves(emptyIndex).includes(index)) {
        return;
    }

    // နေရာလဲခြင်း
    [board[index], board[emptyIndex]] = [board[emptyIndex], board[index]];

    renderBoard();
    checkWin();
}

function checkWin() {
    const winningState = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    const isWon = board.every((val, i) => val === winningState[i]);

    if (isWon) {
        setTimeout(() => {
            // ပဟေဠိဂိမ်း section ကို ဖျောက်မည်
            document.getElementById("game").classList.add("hide");
            
            // အောင်မြင်ကြောင်း ဆုတောင်းစာ section ကို ဖော်ပြမည်
            document.getElementById("success").classList.remove("hide");
        }, 300);
    }
}

// Reset ခလုတ်အတွက် Event Listener ထည့်ခြင်း
const resetBtn = document.getElementById("resetBtn");
if (resetBtn) {
    resetBtn.addEventListener("click", () => {
        startGame(); // ဂိမ်းကို အစကနေ ပြန်စပြီး ရောမွှေမယ်
    });
}