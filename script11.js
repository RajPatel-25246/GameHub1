const player = document.getElementById("player");
const gameArea = document.getElementById("gameArea");
const scoreEl = document.getElementById("score");

let playerPos = 50; // %
let bullets = [];
let targets = [];
let score = 0;
let targetInterval;
let gameRunning = false;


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
        game: "Shooting Game",
        score: result
    })
    .then(()=>console.log("Shooting Game Email Sent ✅"))
    .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


function startGame(){

    bullets.forEach(b=>b.remove());
    targets.forEach(t=>t.remove());

    bullets=[];
    targets=[];
    playerPos=50;
    player.style.left=playerPos+"%";
    score=0;
    scoreEl.textContent=score;
    gameRunning=true;

    clearInterval(targetInterval);
    targetInterval = setInterval(createTarget,1500);

    requestAnimationFrame(updateGame);
}

function createTarget(){
    if(!gameRunning) return;

    const target = document.createElement("div");
    target.classList.add("target");
    target.style.left = Math.floor(Math.random()*90)+"%";
    target.style.top="-40px";
    gameArea.appendChild(target);
    targets.push(target);
}

function shoot(){
    if(!gameRunning) return;

    const bullet = document.createElement("div");
    bullet.classList.add("bullet");
    bullet.style.left = (playerPos + 0.5)+"%";
    bullet.style.top = (gameArea.offsetHeight - 50)+"px";
    gameArea.appendChild(bullet);
    bullets.push(bullet);
}


// Controls
document.addEventListener("keydown",e=>{
    if(!gameRunning) return;

    if(e.key==="ArrowLeft") playerPos-=5;
    if(e.key==="ArrowRight") playerPos+=5;
    if(e.key===" ") shoot();

    if(playerPos<0) playerPos=0;
    if(playerPos>100) playerPos=100;

    player.style.left=playerPos+"%";
});


function updateGame(){
    if(!gameRunning) return;

    bullets.forEach((b,indexB)=>{
        let top = parseInt(b.style.top);
        top-=10;
        b.style.top = top+"px";

        if(top<0){
            b.remove();
            bullets.splice(indexB,1);
        }
    });

    targets.forEach((t,indexT)=>{
        let top = parseInt(t.style.top);
        top+=3;
        t.style.top = top+"px";

        // If target reaches bottom → Game Over
        if(top>gameArea.offsetHeight){
            gameOver();
        }
    });

    bullets.forEach((b,indexB)=>{
        targets.forEach((t,indexT)=>{
            const bRect = b.getBoundingClientRect();
            const tRect = t.getBoundingClientRect();

            if(bRect.left < tRect.right &&
               bRect.right > tRect.left &&
               bRect.top < tRect.bottom &&
               bRect.bottom > tRect.top){

                score++;
                scoreEl.textContent=score;

                b.remove();
                bullets.splice(indexB,1);

                t.remove();
                targets.splice(indexT,1);
            }
        });
    });

    requestAnimationFrame(updateGame);
}


// ================= GAME OVER =================
function gameOver(){

    if(!gameRunning) return;

    gameRunning=false;
    clearInterval(targetInterval);

    let resultText = "Final Score: " + score;

    // 📩 SEND EMAIL
    sendGameResult(resultText);

    alert("Game Over! Your Score: " + score);
}