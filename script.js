const diceImages = [
    "Dice_Image/Dice_1.png",
    "Dice_Image/Dice_2.png",
    "Dice_Image/Dice_3.png",
    "Dice_Image/Dice_4.png",
    "Dice_Image/Dice_5.png",
    "Dice_Image/Dice_6.png",
];

const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");
const game = document.getElementById("game");
const rollBtn = document.getElementById("rollBtn");
const resetBtn = document.getElementById("resetBtn");

const p1NameInput = document.getElementById("player1Name");
const p2NameInput = document.getElementById("player2Name");
const p1Name = document.getElementById("p1Name");
const p2Name = document.getElementById("p2Name");
const p1WinsDisplay = document.getElementById("p1Wins");
const p2WinsDisplay = document.getElementById("p2Wins");
const p1Dice = document.getElementById("p1Dice");
const p2Dice = document.getElementById("p2Dice");
const result = document.getElementById("result");
const finalWinner = document.getElementById("finalWinner");

let p1Wins = 0;
let p2Wins = 0;
let gameOver = false;

function setDefaultDice() {
    p1Dice.src = diceImages[0];
    p2Dice.src = diceImages[0];
}

startBtn.addEventListener("click", () => {
    const name1 = p1NameInput.value.trim() || "Player 1";
    const name2 = p2NameInput.value.trim() || "Player 2";

    p1Name.textContent = name1;
    p2Name.textContent = name2;

    startScreen.classList.add("hide");
    game.classList.add("show");

    setDefaultDice();
});

rollBtn.addEventListener("click", () => {
    if (gameOver) return;

    const p1Roll = Math.floor(Math.random() * 6) + 1;
    const p2Roll = Math.floor(Math.random() * 6) + 1;

    p1Dice.src = diceImages[p1Roll - 1];
    p2Dice.src = diceImages[p2Roll - 1];

    if (p1Roll > p2Roll) {
        p1Wins++;
        result.textContent = `${p1Name.textContent} wins this round! 🥳`;
    } else if (p2Roll > p1Roll) {
        p2Wins++;
        result.textContent = `${p2Name.textContent} wins this round! 🎉`;
    } else {
        result.textContent = "It's a draw! 😄";
    }

    p1WinsDisplay.textContent = p1Wins;
    p2WinsDisplay.textContent = p2Wins;

    if (p1Wins >= 5 || p2Wins >= 5) {
        gameOver = true;
        rollBtn.disabled = true;
        rollBtn.style.opacity = "0.5";
        rollBtn.style.cursor = "not-allowed";

        finalWinner.textContent =
            p1Wins > p2Wins
                ? `${p1Name.textContent} is the Champion! 🏆`
                : `${p2Name.textContent} is the Champion! 🏆`;
    }
});

resetBtn.addEventListener("click", () => {
    gameOver = false;
    p1Wins = 0;
    p2Wins = 0;
    p1WinsDisplay.textContent = 0;
    p2WinsDisplay.textContent = 0;
    result.textContent = "";
    finalWinner.textContent = "";
    p1NameInput.value = "";
    p2NameInput.value = "";
    rollBtn.disabled = false;
    rollBtn.style.opacity = "1";
    rollBtn.style.cursor = "pointer";
    startScreen.classList.remove("hide");
    game.classList.remove("show");
});
