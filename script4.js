const board = document.getElementById("board");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");

let score = 0;
let currentHole;
let timer;
let gameTime = 30;
let gameInterval;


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
        game: "Whack A Mole",
        score: result
    })
    .then(()=>console.log("Mole Game Email Sent ✅"))
    .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


// Create 9 holes
for(let i=0;i<9;i++){
    const hole = document.createElement("div");
    hole.classList.add("hole");
    hole.addEventListener("click", hitMole);
    board.appendChild(hole);
}

function randomHole(){
    const holes = document.querySelectorAll(".hole");
    holes.forEach(h => {
        h.textContent="";
        h.classList.remove("mole");
    });

    const randomIndex = Math.floor(Math.random()*holes.length);
    currentHole = holes[randomIndex];
    currentHole.textContent="🐹";
    currentHole.classList.add("mole");
}

function hitMole(){
    if(this === currentHole){
        score++;
        scoreDisplay.textContent = score;
        this.textContent="";
        this.classList.remove("mole");
        currentHole=null;
    }
}

function startGame(){
    score=0;
    gameTime=30;
    scoreDisplay.textContent=0;
    timeDisplay.textContent=30;

    clearInterval(gameInterval);
    clearInterval(timer);

    gameInterval = setInterval(randomHole,700);

    timer = setInterval(()=>{
        gameTime--;
        timeDisplay.textContent=gameTime;

        if(gameTime<=0){
            clearInterval(gameInterval);
            clearInterval(timer);

            let resultText = "Score: " + score + " | Time: 30s";

            // 📩 EMAIL SENT HERE
            sendGameResult(resultText);

            alert("Game Over! Your Score: "+score);
        }
    },1000);
}