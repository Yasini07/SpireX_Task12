let secretNumber = Math.floor(Math.random() * 20) + 1;

let attempts = 5;
let score = 0;

let guessInput = document.getElementById("guessInput");
let checkButton = document.getElementById("checkButton");
let message = document.getElementById("message");
let attemptsDisplay = document.getElementById("attempts");
let scoreDisplay = document.getElementById("score");
let playAgainButton = document.getElementById("playAgainButton");

checkButton.addEventListener("click", function() {

    let guess = Number(guessInput.value);

    if (guessInput.value === "" || guess < 1 || guess > 20) {
        message.innerText = "Please enter a number between 1 and 20!";
        return;
    }

    if (attempts <= 0) {
        return;
    }

    attempts--;

    if (guess === secretNumber) {

        message.innerText = "Correct! You Won! 🎉";
        score += 10;
        scoreDisplay.innerText = "Score: " + score;

        endGame();

    } else if (guess > secretNumber) {

        message.innerText = "Too High! Try again.";

    } else {

        message.innerText = "Too Low! Try again.";

    }

    attemptsDisplay.innerText =
        "Attempts Remaining: " + attempts;

    if (attempts === 0 && guess !== secretNumber) {
        message.innerText =
            "Game Over! The number was " + secretNumber;
        endGame();
    }

    guessInput.value = "";
});

function endGame() {
    checkButton.disabled = true;
    guessInput.disabled = true;
    playAgainButton.style.display = "inline-block";
}

playAgainButton.addEventListener("click", function() {

    secretNumber = Math.floor(Math.random() * 20) + 1;

    attempts = 5;

    guessInput.value = "";
    guessInput.disabled = false;

    checkButton.disabled = false;

    message.innerText = "New game! Good luck!";

    attemptsDisplay.innerText = "Attempts Remaining: 5";

    playAgainButton.style.display = "none";
});