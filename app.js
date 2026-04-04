const colors = ['#FF0000', '#0000FF', '#00FF00', '#FFFF00'];

let currentColorIndex = null;
let score = 0;
let question = 0;

const colorBox = document.getElementById('colorBox');
const scoreDisplay = document.getElementById('score');
const correctIcon = document.getElementById('correct');
const wrongIcon = document.getElementById('wrong');
const buttons = document.querySelectorAll('.answer-btn');

function getRandomColor() {
    return Math.floor(Math.random() * colors.length);
}

function showColor() {
    currentColorIndex = getRandomColor();
    colorBox.style.backgroundColor = colors[currentColorIndex];
}

function showFeedback(isCorrect) {
    const el = isCorrect ? correctIcon : wrongIcon;
    wrongIcon.style.display = 'none'
    correctIcon.style.display = 'none'
    el.style.display = 'block';
    setTimeout(() => {
        el.style.display = 'none';
    }, 800);
}

function updateScore() {
    scoreDisplay.textContent = `Score: ${score} / 10`;
}

function resetGame() {
    score = 0;
    question = 0;
    updateScore();
    showColor();
}

function showFinalMessage() {
    let message;

    if (score < 5) {
        message = `You scored ${score}/10. You might want to check your vision 😅`;
    } else if (score < 8) {
        message = `You scored ${score}/10. Not bad, keep practicing!`;
    } else if (score === 10) {
        message = `You scored ${score}/10. Perfect! 🎉`;
    } else {
        message = `You scored ${score}/10. Great job!`;
    }

    alert(message);
}

// Handle button clicks
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const selected = Number(button.dataset.value);
        const isCorrect = selected === currentColorIndex;

        if (isCorrect) score++;

        showFeedback(isCorrect);
        updateScore();

        question++;

        if (question == 10) {
            showFinalMessage();
            resetGame();
            return;
        }

        showColor();
    });
});

// Initialize first color
showColor();