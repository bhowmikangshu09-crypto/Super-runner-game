
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const startBtn = document.getElementById("startBtn");

let player = {
  x: 80,
  y: 220,
  width: 40,
  height: 50,
  velocity: 0,
  jumping: false
};

let obstacles = [];
let score = 0;
let speed = 5;
let running = false;
let gameOver = false;
let animationId;

const ground = 270;
const gravity = 0.7;

function drawPlayer() {
  ctx.fillStyle = "#ff5722";
  ctx.fillRect(player.x, player.y, player.width, player.height);

  ctx.fillStyle = "white";
  ctx.fillRect(player.x + 25, player.y + 10, 8, 8);

  ctx.fillStyle = "black";
  ctx.fillRect(player.x + 29, player.y + 12, 4, 4);
}

function drawGround() {
  ctx.fillStyle = "#3e9b43";
  ctx.fillRect(0, ground, canvas.width, 30);
}

function createObstacle() {
  if (
    obstacles.length === 0 ||
    obstacles[obstacles.length - 1].x < 500
  ) {
    obstacles.push({
      x: canvas.width,
      y: ground - 35,
      width: 25,
      height: 35
    });
  }
}

function drawObstacles() {
  ctx.fillStyle = "#795548";

  obstacles.forEach(obstacle => {
    ctx.fillRect(
      obstacle.x,
      obstacle.y,
      obstacle.width,
      obstacle.height
    );
  });
}

function jump() {
  if (!running || gameOver) return;

  if (!player.jumping) {
    player.velocity = -13;
    player.jumping = true;
  }
}

function update() {
  if (!running) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawGround();

  player.y += player.velocity;
  player.velocity += gravity;

  if (player.y + player.height >= ground) {
    player.y = ground - player.height;
    player.velocity = 0;
    player.jumping = false;
  }

  createObstacle();

  obstacles.forEach(obstacle => {
    obstacle.x -= speed;
  });

  obstacles = obstacles.filter(obstacle => obstacle.x > -40);

  for (let obstacle of obstacles) {
    if (
      player.x + player.width - 7 > obstacle.x &&
      player.x + 7 < obstacle.x + obstacle.width &&
      player.y + player.height > obstacle.y
    ) {
      endGame();
      return;
    }
  }

  score++;
  speed = 5 + Math.floor(score / 500);

  scoreText.textContent = Math.floor(score / 10);

  drawPlayer();
  drawObstacles();

  animationId = requestAnimationFrame(update);
}

function startGame() {
  cancelAnimationFrame(animationId);

  player.y = ground - player.height;
  player.velocity = 0;
  player.jumping = false;

  obstacles = [];
  score = 0;
  speed = 5;
  running = true;
  gameOver = false;

  scoreText.textContent = "0";
  startBtn.textContent = "RESTART GAME";

  update();
}

function endGame() {
  running = false;
  gameOver = true;

  ctx.fillStyle = "#222";
  ctx.font = "bold 38px Arial";
  ctx.textAlign = "center";
  ctx.fillText("GAME OVER!", 400, 120);

  ctx.font = "22px Arial";
  ctx.fillText("Your Score: " + Math.floor(score / 10), 400, 160);

  startBtn.textContent = "PLAY AGAIN";
}

startBtn.addEventListener("click", startGame);

canvas.addEventListener("click", jump);

document.addEventListener("keydown", event => {
  if (event.code === "Space") {
    event.preventDefault();
    jump();
  }
});

drawGround();
drawPlayer();
  
