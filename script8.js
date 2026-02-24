const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 500;

let bubbles = [];
let score = 0;
let missed = 0;
let best = localStorage.getItem("bubbleBest") || 0;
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
      game: "Bubble Pop Game",
      score: result
  })
  .then(()=>console.log("Bubble Game Email Sent ✅"))
  .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


// Player pop
canvas.addEventListener("click", popBubble);
canvas.addEventListener("touchstart", popBubble);

function popBubble(e){
  const rect = canvas.getBoundingClientRect();
  const x = (e.clientX || e.touches[0].clientX) - rect.left;
  const y = (e.clientY || e.touches[0].clientY) - rect.top;

  for(let i=bubbles.length-1;i>=0;i--){
    const b = bubbles[i];
    const dx = x - b.x;
    const dy = y - b.y;
    if(Math.sqrt(dx*dx + dy*dy) < b.r){
      bubbles.splice(i,1);
      score++;
      return;
    }
  }
}

// Spawn bubbles
function spawnBubble(){
  if(!gameRunning) return;
  const r = 15 + Math.random()*20;
  bubbles.push({
    x: Math.random()*(canvas.width-r*2)+r,
    y: canvas.height+r,
    r: r,
    speed: 1 + Math.random()*2
  });
}
setInterval(spawnBubble, 800);


// Game loop
function update(){
  if(!gameRunning) return;

  ctx.clearRect(0,0,canvas.width,canvas.height);

  for(let i=bubbles.length-1;i>=0;i--){
    const b = bubbles[i];
    b.y -= b.speed;

    ctx.beginPath();
    ctx.arc(b.x,b.y,b.r,0,Math.PI*2);
    ctx.fillStyle="rgba(0,255,255,0.6)";
    ctx.fill();
    ctx.strokeStyle="cyan";
    ctx.stroke();

    if(b.y + b.r < 0){
      bubbles.splice(i,1);
      missed++;
      if(missed >= 5) gameOver();
    }
  }

  document.getElementById("scoreBoard").innerText =
    "Score: "+score+" | Best: "+best+" | Missed: "+missed;

  requestAnimationFrame(update);
}

update();


// Game over
function gameOver(){
  gameRunning=false;

  if(score > best){
    best = score;
    localStorage.setItem("bubbleBest", best);
  }

  let resultText =
    "Score: " + score +
    " | Best: " + best +
    " | Missed: " + missed;

  // 📩 EMAIL SENT HERE
  sendGameResult(resultText);

  alert("Game Over! Score: "+score);
}


// Restart
function restartGame(){
  bubbles=[];
  score=0;
  missed=0;
  gameRunning=true;
  update();
}