const gameArea = document.getElementById("gameArea");
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("highScore");
const livesEl = document.getElementById("lives");
const restartBtn = document.getElementById("restartBtn");

const popSound = document.getElementById("popSound");
const bombSound = document.getElementById("bombSound");

let balloons = [];
let score = 0;
let lives = 3;
let highScore = localStorage.getItem("balloonHigh") || 0;
let spawnInterval;
let gameRunning = false;

highScoreEl.textContent = highScore;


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
        game: "Balloon Pop Game",
        score: result
    })
    .then(()=>console.log("Balloon Game Email Sent ✅"))
    .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


// Start / Restart Game
restartBtn.addEventListener("click", startGame);

function startGame() {

    balloons.forEach(b => b.remove());
    balloons = [];
    score = 0;
    lives = 3;
    gameRunning = true;

    scoreEl.textContent = score;
    livesEl.textContent = lives;

    clearInterval(spawnInterval);
    spawnInterval = setInterval(spawnBalloon, 1000);

    requestAnimationFrame(updateBalloons);
}


// Spawn Balloon
function spawnBalloon() {
    if(!gameRunning) return;

    const balloon = document.createElement("div");
    balloon.classList.add("balloon");

    const isBomb = Math.random() < 0.2;
    balloon.classList.add(isBomb ? "bomb" : "normal");

    const x = Math.random() * (gameArea.offsetWidth - 50);
    balloon.style.left = x + "px";
    balloon.style.bottom = "-70px";
    balloon.dataset.isBomb = isBomb;

    gameArea.appendChild(balloon);
    balloons.push(balloon);

    balloon.addEventListener("click", () => {
        if(!gameRunning) return;

        if(isBomb) {
            bombSound.currentTime = 0;
            bombSound.play();
            lives--;
        } else {
            popSound.currentTime = 0;
            popSound.play();
            score++;
        }

        balloon.remove();
        balloons = balloons.filter(b => b !== balloon);

        scoreEl.textContent = score;
        livesEl.textContent = lives;

        checkGameOver();
    });
}


// Update Balloons
function updateBalloons() {
    if(!gameRunning) return;

    balloons.forEach((b, i) => {
        const currentBottom = parseFloat(b.style.bottom);
        b.style.bottom = currentBottom + 2 + (score*0.05) + "px";

        if(currentBottom > gameArea.offsetHeight) {

            if(b.dataset.isBomb === "false") {
                lives--;
            }

            b.remove();
            balloons.splice(i,1);
            livesEl.textContent = lives;

            checkGameOver();
        }
    });

    requestAnimationFrame(updateBalloons);
}


// Check Game Over
function checkGameOver() {

    if(lives <= 0) {

        gameRunning = false;

        if(score > highScore) {
            highScore = score;
            localStorage.setItem("balloonHigh", highScore);
            highScoreEl.textContent = highScore;
        }

        let resultText =
            "Final Score: " + score +
            " | High Score: " + highScore;

        // 📩 SEND EMAIL
        sendGameResult(resultText);

        alert("Game Over! Score: " + score);

        balloons.forEach(b => b.remove());
        balloons = [];
    }
}