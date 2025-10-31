const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const gameOverElement = document.getElementById('gameover');

const gridSize = 20;
const gridWidth = canvas.width / gridSize;
const gridHeight = canvas.height / gridSize;

let snake = [{ x: Math.floor(gridWidth / 2), y: Math.floor(gridHeight / 2) }];
let food = { x: 5, y: 5 };
let direction = 'RIGHT';
let nextDirection = 'RIGHT';
let score = 0;
let gameRunning = false;
let gameInterval = null;

// Suara
const eatSound = new Audio('/lagu/myinstants.mp3');
const crashSound = new Audio('/lagu/2.mp3');
const backgroundMusic = new Audio('/lagu/4.mp3');
backgroundMusic.loop = true;

function gameLoop() {
    update();
    draw();
}

function update() {
    if (!gameRunning) return;

    // Update arah berdasarkan input terbaru
    direction = nextDirection;

    // Hitung posisi kepala baru
    const head = { ...snake[0] };
    if (direction === 'UP') head.y--;
    else if (direction === 'DOWN') head.y++;
    else if (direction === 'LEFT') head.x--;
    else if (direction === 'RIGHT') head.x++;

    // Cek tumbukan dengan dinding atau dengan badan sendiri
    if (
        head.x < 0 || head.x >= gridWidth ||
        head.y < 0 || head.y >= gridHeight ||
        snake.some(segment => segment.x === head.x && segment.y === head.y)
    ) {
        crashSound.play();
        gameOver();
        return;
    }

    // Tambahkan kepala baru ke ular
    snake.unshift(head);

    // Jika makanan dimakan
    if (head.x === food.x && head.y === food.y) {
        eatSound.play();
        score++;
        scoreElement.innerText = 'Score: ' + score;
        placeFood();
    } else {
        // Hapus ekor ular
        snake.pop();
    }
}

function draw() {
    // Gambar latar belakang
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Gambar ular
    ctx.fillStyle = 'lime';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });

    // Gambar makanan
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

function placeFood() {
    let newFood;
    do {
        newFood = {
            x: Math.floor(Math.random() * gridWidth),
            y: Math.floor(Math.random() * gridHeight)
        };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    food = newFood;
}

function gameOver() {
    gameRunning = false;
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    clearInterval(gameInterval);
    gameOverElement.style.display = 'block';
}

function startGame() {
    snake = [{ x: Math.floor(gridWidth / 2), y: Math.floor(gridHeight / 2) }];
    direction = 'RIGHT';
    nextDirection = 'RIGHT';
    score = 0;
    scoreElement.innerText = 'Score: ' + score;
    gameOverElement.style.display = 'none';
    gameRunning = true;
    backgroundMusic.play();
    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, 100);
}

// Event listener untuk menangani input keyboard
document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowUp' && direction !== 'DOWN') {
        nextDirection = 'UP';
    } else if (e.key === 'ArrowDown' && direction !== 'UP') {
        nextDirection = 'DOWN';
    } else if (e.key === 'ArrowLeft' && direction !== 'RIGHT') {
        nextDirection = 'LEFT';
    } else if (e.key === 'ArrowRight' && direction !== 'LEFT') {
        nextDirection = 'RIGHT';
    }
});
