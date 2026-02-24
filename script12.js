const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let groundLevel = canvas.height - 100;

let player;
let obstacles = [];
let coins = [];
let score = 0;
let highScore = 0;
let speed = 6;
let gravity = 1;
let gameRunning = true;


// ================= EMAIL FUNCTION =================
function sendGameResult(result){

  let currentUser = localStorage.getItem("loggedInUser");
  if(!currentUser) return;

  let savedUser = localStorage.getItem("user_" + currentUser);
  if(!savedUser) return;

  let userData = JSON.parse(savedUser);

  emailjs.send("service_rs143", "template_86l6atl", {
      username: userData.username,
      email: userData.email,
      phone: userData.phone,
      action: "Game Finished",
      game: "Runner Game",
      score: result
  })
  .then(()=>console.log("Runner Game Email Sent ✅"))
  .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


// 🔹 INIT
function initGame() {

  groundLevel = canvas.height - 100;

  player = {
    x: 100,
    y: groundLevel - 50,
    width: 50,
    height: 50,
    dy: 0,
    jumpPower: -18,
    grounded: true
  };

  obstacles = [];
  coins = [];
  score = 0;
  speed = 6;
  gameRunning = true;

  highScore = localStorage.getItem("highScore");
  if (!highScore) highScore = 0;

  document.getElementById("highScore").innerText =
    "High Score: " + highScore;

  document.getElementById("gameOver").style.display = "none";
}

initGame();


// 🔹 JUMP
window.addEventListener("click", jump);
window.addEventListener("touchstart", jump);

function jump() {
  if (player.grounded && gameRunning) {
    player.dy = player.jumpPower;
    player.grounded = false;
  }
}


// 🔹 OBSTACLES
setInterval(() => {
  if (gameRunning) {
    obstacles.push({
      x: canvas.width,
      y: groundLevel - 40,
      width: 40,
      height: 40
    });
  }
}, 1500);


// 🔹 COINS
setInterval(() => {
  if (gameRunning) {
    coins.push({
      x: canvas.width,
      y: groundLevel - 120,
      size: 15
    });
  }
}, 2000);


// 🔹 GAME LOOP
function update() {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!gameRunning) return;

  ctx.fillStyle = "green";
  ctx.fillRect(0, groundLevel, canvas.width, 100);

  player.dy += gravity;
  player.y += player.dy;

  if (player.y >= groundLevel - player.height) {
    player.y = groundLevel - player.height;
    player.dy = 0;
    player.grounded = true;
  }

  ctx.fillStyle = "blue";
  ctx.fillRect(player.x, player.y, player.width, player.height);

  ctx.fillStyle = "red";
  obstacles.forEach((obs, index) => {

    obs.x -= speed;
    ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

    if (
      player.x < obs.x + obs.width &&
      player.x + player.width > obs.x &&
      player.y + player.height > obs.y &&
      player.y < obs.y + obs.height
    ) {
      gameOver();
    }

    if (obs.x + obs.width < 0) {
      obstacles.splice(index, 1);
      score++;
    }
  });

  ctx.fillStyle = "gold";
  coins.forEach((coin, index) => {

    coin.x -= speed;

    ctx.beginPath();
    ctx.arc(coin.x, coin.y, coin.size, 0, Math.PI * 2);
    ctx.fill();

    if (
      player.x < coin.x + coin.size &&
      player.x + player.width > coin.x - coin.size &&
      player.y < coin.y + coin.size &&
      player.y + player.height > coin.y - coin.size
    ) {
      coins.splice(index, 1);
      score += 5;
    }

    if (coin.x < -20) {
      coins.splice(index, 1);
    }
  });

  speed += 0.002;

  document.getElementById("score").innerText =
    "Score: " + score;

  requestAnimationFrame(update);
}

update();


// 🔹 GAME OVER
function gameOver() {

  if(!gameRunning) return;

  gameRunning = false;

  if (score > highScore) {
    localStorage.setItem("highScore", score);
    highScore = score;
  }

  let resultText =
    "Final Score: " + score +
    " | High Score: " + highScore;

  // 📩 SEND EMAIL
  sendGameResult(resultText);

  document.getElementById("gameOver").style.display = "block";
}


// 🔹 RESTART
function restartGame() {
  initGame();
  update();
}