const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const gameStatus = document.getElementById('gameStatus');
const restartButton = document.getElementById('restartButton');

const gridSize = 20;
const tileCount = canvas.width / gridSize;
let snake = [];
let food = {};
let dx = gridSize;
let dy = 0;
let score = 0;
let changingDirection = false;
let gameInterval;
let gameOver = false;

function initGame() {
    snake = [
        { x: 10 * gridSize, y: 10 * gridSize },
        { x: 9 * gridSize, y: 10 * gridSize }
    ];
    dx = gridSize;
    dy = 0;
    score = 0;
    gameOver = false;
    gameStatus.textContent = '';
    restartButton.style.display = 'none';
    createFood();
    gameInterval = setInterval(main, 100);
}

function createFood() {
    food = {
        x: Math.floor(Math.random() * tileCount) * gridSize,
        y: Math.floor(Math.random() * tileCount) * gridSize
    };
}

function draw() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    snake.forEach(segment => {
        ctx.fillStyle = 'lightgreen';
        ctx.strokeStyle = 'darkgreen';
        ctx.fillRect(segment.x, segment.y, gridSize, gridSize);
        ctx.strokeRect(segment.x, segment.y, gridSize, gridSize);
    });

    ctx.fillStyle = 'red';
    ctx.strokeStyle = 'darkred';
    ctx.fillRect(food.x, food.y, gridSize, gridSize);
    ctx.strokeRect(food.x, food.y, gridSize, gridSize);

    ctx.fillStyle = '#eee';
    ctx.font = '20px Arial';
    ctx.fillText(`Skor: ${score}`, 10, 30);
}

function update() {
    if (gameOver) return;

    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);
    changingDirection = false;

    if (head.x === food.x && head.y === food.y) {
        score += 10;
        createFood();
    } else {
        snake.pop();
    }
}

function checkCollision() {
    const head = snake[0];

    // Cek tabrakan dengan dinding
    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
        endGame();
        return true;
    }

    // Cek tabrakan dengan badan
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            endGame();
            return true;
        }
    }

    return false;
}

function endGame() {
    clearInterval(gameInterval);
    gameOver = true;
    gameStatus.textContent = 'Game Over! Skor Anda: ' + score;
    restartButton.style.display = 'block';
}

function main() {
    if (checkCollision()) {
        return;
    }

    update();
    draw();
}

function changeDirection(event) {
    if (changingDirection) return;
    changingDirection = true;

    const key = event.keyCode;
    const LEFT = 37, UP = 38, RIGHT = 39, DOWN = 40;
    const goingUp = dy === -gridSize;
    const goingDown = dy === gridSize;
    const goingRight = dx === gridSize;
    const goingLeft = dx === -gridSize;

    if (key === LEFT && !goingRight) {
        dx = -gridSize;
        dy = 0;
    } else if (key === UP && !goingDown) {
        dx = 0;
        dy = -gridSize;
    } else if (key === RIGHT && !goingLeft) {
        dx = gridSize;
        dy = 0;
    } else if (key === DOWN && !goingUp) {
        dx = 0;
        dy = gridSize;
    }
}

document.addEventListener('keydown', changeDirection);
restartButton.addEventListener('click', initGame);

initGame();