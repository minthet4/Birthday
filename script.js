document.addEventListener("DOMContentLoaded", () => {
    const intro = document.getElementById("intro");
    const gift = document.getElementById("gift");
    const game = document.getElementById("game");
    const cakeSection = document.getElementById("cakeSection"); 
    const toSlideshowBtn = document.getElementById("toSlideshowBtn"); 
    const slideshowSection = document.getElementById("slideshowSection");
    
    const giftBox = document.getElementById("giftBox");
    const puzzle = document.getElementById("puzzle");
    const resetBtn = document.getElementById("resetBtn");
    const bgMusic = document.getElementById("bgMusic");
    const fireworkPageBtn = document.getElementById("fireworkPageBtn");

    const SIZE = 3;
    const IMAGE = "assets/photos/puzzle.jpg";
    let board = [1, 2, 3, 4, 5, 6, 7, 8, 0];

    // ၁။ ၅ စက္ကန့်ပြည့်ရင် intro ပျောက်ပြီး လက်ဆောင်ပုံး ပေါ်လာမည်
    setTimeout(() => {
        if (intro) intro.classList.add("hide");
        if (gift) gift.classList.remove("hide");
    }, 5000);

    // ၂။ လက်ဆောင်ပုံးကို နှိပ်ရင် ပဟေဠိဂိမ်း စတင်မည်
    if (giftBox) {
        giftBox.addEventListener("click", () => {
            if (gift) gift.classList.add("hide");
            if (game) game.classList.remove("hide");
            startGame();
        });
    }

    // ၃။ ပဟေဠိဂိမ်း စတင်ခြင်း
    function startGame() {
        if (cakeSection) cakeSection.classList.add("hide");
        if (slideshowSection) slideshowSection.classList.add("hide");
        if (game) game.classList.remove("hide");
        shuffleBoard();
        renderBoard();
    }

    function shuffleBoard() {
        for (let i = 0; i < 100; i++) {
            const emptyIndex = board.indexOf(0);
            const validMoves = getValidMoves(emptyIndex);
            const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
            [board[randomMove], board[emptyIndex]] = [board[emptyIndex], board[randomMove]];
        }
    }

    function renderBoard() {
        if (!puzzle) return;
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
        if (!getValidMoves(emptyIndex).includes(index)) return;

        [board[index], board[emptyIndex]] = [board[emptyIndex], board[index]];
        renderBoard();
        checkWin();
    }

    // ၄။ ဂိမ်းအောင်သွားပါက ကိတ်မုန့်အပိုင်းကို ပြသခြင်း
    function checkWin() {
        const winningState = [1, 2, 3, 4, 5, 6, 7, 8, 0];
        const isWon = board.every((val, i) => val === winningState[i]);

        if (isWon) {
            try {
                confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
            } catch (e) {
                console.log("Confetti error: ", e);
            }

            setTimeout(() => {
                if (game) game.classList.add("hide");
                if (cakeSection) cakeSection.classList.remove("hide");
            }, 1000); 
        }
    }

    if (resetBtn) {
        resetBtn.addEventListener("click", () => startGame());
    }

    // ၅။ ကိတ်မုန့်ပေါ်ရှိ ခလုတ်ကို နှိပ်မှ Slideshow နှင့် သီချင်းစတင်ရန်
    if (toSlideshowBtn) {
        toSlideshowBtn.addEventListener("click", () => {
            if (cakeSection) cakeSection.classList.add("hide");
            if (slideshowSection) slideshowSection.classList.remove("hide");

            if (bgMusic) {
                bgMusic.play().catch(error => console.log("Audio play error:", error));
            }

            // Slideshow စတင်ရန် ပထမပုံကို ပြမည်
            showSlide(currentSlide);
        });
    }

    // ၆။ Slideshow ပုံများနှင့် စာသားများ ထိန်းချုပ်ရန် (Next Photo ခလုတ်ဖြင့် ပြောင်းမည်)
    const slides = document.querySelectorAll(".slide-item");
    const nextSlideBtn = document.getElementById("nextSlideBtn");
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.remove("hide");
            } else {
                slide.classList.add("hide");
            }
        });
    }

    if (nextSlideBtn) {
        nextSlideBtn.addEventListener("click", () => {
            currentSlide++;
            if (currentSlide < slides.length) {
                showSlide(currentSlide);
            } else {
                // ပုံတွေကုန်သွားရင် Next Photo ခလုတ်ကို ဖျောက်ပြီး မီးပန်းသွားမယ့် ခလုတ်ကို ပြမည်
                nextSlideBtn.classList.add("hide");
                if (fireworkPageBtn) fireworkPageBtn.classList.remove("hide");
            }
        });
    }

    // ၇။ မီးပန်းခလုတ် နှိပ်လိုက်သောအခါ firework.html ဆီသို့ သွားရန်
    if (fireworkPageBtn) {
        fireworkPageBtn.addEventListener("click", () => {
            window.location.href = "firework.html";
        });
    }

    // ၈။ Counter အလုပ်လုပ်မည့် အပိုင်း
    const birthDate = new Date("2003-08-21T00:00:00");
    function updateCounter() {
        const now = new Date();
        const diff = now - birthDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        const daysEl = document.getElementById("days");
        const hoursEl = document.getElementById("hours");
        const minutesEl = document.getElementById("minutes");
        const secondsEl = document.getElementById("seconds");

        if (daysEl) daysEl.textContent = days;
        if (hoursEl) hoursEl.textContent = hours;
        if (minutesEl) minutesEl.textContent = minutes;
        if (secondsEl) secondsEl.textContent = seconds;
    }

    setInterval(updateCounter, 1000);
    updateCounter();
});