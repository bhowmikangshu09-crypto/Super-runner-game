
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
let coins = [];
let score = 0;
let coinCount = 0;
let speed = 5;
let running = false;
let animationId;
let frame = 0;

const ground = 270;
const gravity = 0.7;

function drawPlayer() {
  // Body
  ctx.fillStyle = "#ff5722";
  ctx.fillRect(player.x, player.y + 15, 38, 35);

  // Head
  ctx.fillStyle = "#ffcc80";
  ctx.beginPath();
  ctx.arc(player.x + 20, player.y + 10, 15, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = "black";
  ctx.fillRect(player.x + 25, player.y + 7, 5, 5);

  // Legs
  ctx.strokeStyle = "#263238";
  ctx.lineWidth = 5;

  ctx.beginPath();
  ctx.moveTo(player.x + 10, player.y + 45);
  ctx.lineTo(player.x + 5, player.y + 53 + (frame % 2) * 5);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(player.x + 28, player.y + 45);
  ctx.lineTo(player.x + 35, player.y + 53 - (frame % 2) * 5);
  ctx.stroke();
}

function drawGround() {
  // Sky
  ctx.fillStyle = "#87CEEB";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Sun
  ctx.fillStyle = "#FFD700";
  ctx.beginPath();
  ctx.arc(700, 55, 30, 0, Math.PI * 2);
  ctx.fill();

  // Mountains
  ctx.fillStyle = "#82B366";
  ctx.beginPath();
  ctx.moveTo(0, 230);
  ctx.lineTo(150, 100);
  ctx.lineTo(300, 230);
  ctx.lineTo(450, 110);
  ctx.lineTo(620, 230);
  ctx.lineTo(800, 120);
  ctx.lineTo(800, 270);
  ctx.lineTo(0, 270);
  ctx.fill();

  // Ground
  ctx.fillStyle = "#3e9b43";
  ctx.fillRect(0, ground, canvas.width, 30);

  // Grass
  ctx.fillStyle = "#76d275";
  ctx.fillRect(0, ground, canvas.width, 5);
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

function createCoin() {
  if (
    coins.length === 0 ||
    coins[coins.length - 1].x < 300
  ) {
    coins.push({
      x: canvas.width + Math.random() * 150,
      y: 180 + Math.random() * 55,
      radius: 11
    });
  }
}

function drawCoins() {
  coins.forEach(coin => {
    ctx.fillStyle = "#FFD700";
    ctx.beginPath();
    ctx.arc(coin.x, coin.y, coin.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#FF9800";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#fff176";
    ctx.fillRect(coin.x - 2, coin.y - 6, 4, 12);
  });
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
  if (!running) return;

  if (!player.jumping) {
    player.velocity = -13;
    player.jumping = true;
  }
}

function update() {
  if (!running) return;

  frame++;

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
  createCoin();

  obstacles.forEach(o => o.x -= speed);
  coins.forEach(c => c.x -= speed);

  obstacles = obstacles.filter(o => o.x > -40);

  for (let o of obstacles) {
    if (
      player.x + player.width - 7 > o.x &&
      player.x + 7 < o.x + o.width &&
      player.y + player.height > o.y
    ) {
      endGame();
      return;
    }
  }

  coins = coins.filter(coin => {
    const dx = player.x + 20 - coin.x;
    const dy = player.y + 25 - coin.y;

    if (Math.sqrt(dx * dx + dy * dy) < 28) {
      coinCount++;
      return false;
    }

    return coin.x > -20;
  });

  score++;
  speed = 5 + Math.floor(score / 500);

  scoreText.textContent =
    Math.floor(score / 10) + " | Coins: " + coinCount;

  drawCoins();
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
  coins = [];
  score = 0;
  coinCount = 0;
  speed = 5;
  frame = 0;
  running = true;

  scoreText.textContent = "0 | Coins: 0";
  startBtn.textContent = "RESTART GAME";

  update();
}

function endGame() {
  running = false;

  ctx.fillStyle = "#222";
  ctx.font = "bold 38px Arial";
  ctx.textAlign = "center";
  ctx.fillText("GAME OVER!", 400, 120);

  ctx.font = "22px Arial";
  ctx.fillText("Score: " + Math.floor(score / 10), 400, 160);
  ctx.fillText("Coins: " + coinCount, 400, 195);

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
    
        
