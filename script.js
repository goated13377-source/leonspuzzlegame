const gameBoard = document.getElementById('game-board');
const moveCountElement = document.getElementById('move-count');
const restartBtn = document.getElementById('restart-btn');
const nextLevelBtn = document.getElementById('next-level-btn');
const levelDisplay = document.getElementById('level-display');

// 1. Expanded Emoji Library (25+ unique icons)
const allEmojis = [
    '🍕', '🚀', '🐱', '🌵', '🎸', '🍦', '💎', '🎈',
    '🦄', '🍔', '🌟', '🚲', '👻', '👑', '🌈', '⏰',
    '⚽', '🍒', '🤖', '🎲', '🧩', '🎨', '🧢', '🌴',
    '🍎', '🚗'
];

// Level Configuration (1-10)
const levelConfig = [
    { pairs: 2, cols: 2 },  // Level 1: 4 cards (2x2)
    { pairs: 3, cols: 3 },  // Level 2: 6 cards (3x2)
    { pairs: 4, cols: 4 },  // Level 3: 8 cards (4x2)
    { pairs: 6, cols: 4 },  // Level 4: 12 cards (4x3)
    { pairs: 8, cols: 4 },  // Level 5: 16 cards (4x4)
    { pairs: 10, cols: 5 }, // Level 6: 20 cards (5x4)
    { pairs: 12, cols: 6 }, // Level 7: 24 cards (6x4)
    { pairs: 15, cols: 6 }, // Level 8: 30 cards (6x5)
    { pairs: 18, cols: 6 }, // Level 9: 36 cards (6x6)
    { pairs: 21, cols: 7 }, // Level 10: 42 cards (7x6)
];

// State Variables
let currentLevel = 1;
let flippedCards = [];
let lockBoard = false;
let moveCount = 0;
let matchedPairs = 0;
let currentConfig = levelConfig[0];

// 2. Shuffle function
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// 3. Start Game
function startGame() {
    // Get config for current level (array index is level - 1)
    currentConfig = levelConfig[currentLevel - 1];

    // Update UI
    levelDisplay.innerText = currentLevel;
    nextLevelBtn.style.display = 'none'; // Hide next button until win
    restartBtn.style.display = 'inline-block';

    // Reset state variables
    gameBoard.innerHTML = '';
    flippedCards = [];
    matchedPairs = 0;
    moveCount = 0;
    moveCountElement.innerText = moveCount;
    lockBoard = false;

    // Set Grid Columns
    gameBoard.style.gridTemplateColumns = `repeat(${currentConfig.cols}, 1fr)`;

    // Create Deck
    const shuffledMaster = shuffle([...allEmojis]);
    const selectedEmojis = shuffledMaster.slice(0, currentConfig.pairs);
    const deck = shuffle([...selectedEmojis, ...selectedEmojis]);

    // Create Cards
    deck.forEach(emoji => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.emoji = emoji;
        card.innerText = emoji;
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });

    console.log(`Level ${currentLevel} started with ${currentConfig.pairs} pairs.`);
}

// Handle Card Flip
function flipCard() {
    if (lockBoard) return;
    if (this.classList.contains('flipped')) return;

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkForMatch();
    }
}

// Check for Match
function checkForMatch() {
    moveCount++;
    moveCountElement.innerText = moveCount;

    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.emoji === card2.dataset.emoji;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

// Disable Cards
function disableCards() {
    flippedCards[0].classList.add('matched');
    flippedCards[1].classList.add('matched');

    flippedCards[0].removeEventListener('click', flipCard);
    flippedCards[1].removeEventListener('click', flipCard);

    matchedPairs++;

    // Win Condition
    if (matchedPairs === currentConfig.pairs) {
        handleWin();
    }

    resetBoard();
}

// Win Handler
function handleWin() {
    // If last level
    if (currentLevel === levelConfig.length) {
        setTimeout(() => {
            alert(`🎉 CONGRATULATIONS! You beat all ${levelConfig.length} levels! 🎉`);
            currentLevel = 1; // Reset to 1? Or stay? Let's reset for now or just let them wait.
            nextLevelBtn.innerText = "Play Again";
            nextLevelBtn.style.display = 'inline-block';
            restartBtn.style.display = 'none';
        }, 500);
    } else {
        setTimeout(() => {
            // Show "Next Level" button
            nextLevelBtn.style.display = 'inline-block';
            restartBtn.style.display = 'none'; // Hide restart so they focus on next
            // Optional: Auto-alert
            // alert(`Level ${currentLevel} Complete! Click Next Level.`); 
        }, 500);
    }
}

// Unflip Cards
function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        flippedCards[0].classList.remove('flipped');
        flippedCards[1].classList.remove('flipped');
        resetBoard();
    }, 1000);
}

// Reset Board State
function resetBoard() {
    flippedCards = [];
    lockBoard = false;
}

// Event Listeners
restartBtn.addEventListener('click', startGame);

nextLevelBtn.addEventListener('click', () => {
    if (currentLevel < levelConfig.length) {
        currentLevel++;
        startGame();
    } else {
        // Game Over / Play Again
        currentLevel = 1;
        startGame();
        nextLevelBtn.innerText = "Next Level ➡"; // Reset text
    }
});

// Initialize Game
startGame();
