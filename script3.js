const board = document.getElementById("board");
const timerEl = document.getElementById("timer");
const movesEl = document.getElementById("moves");
const scoreEl = document.getElementById("score");

const emojis = ["🍎","🍌","🍇","🍉","🍒","🥝","🍍","🥭"];

let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let score = 0;
let time = 0;
let timerInterval;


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
        game: "Memory Card Game",
        score: result
    })
    .then(()=>console.log("Memory Game Email Sent ✅"))
    .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


function startTimer(){
    timerInterval = setInterval(()=>{
        time++;
        timerEl.innerText = time;
    },1000);
}

function createBoard(){
    board.innerHTML = "";
    cards = [...emojis, ...emojis]
        .sort(()=>0.5 - Math.random());

    cards.forEach(emoji=>{
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">?</div>
                <div class="card-back">${emoji}</div>
            </div>
        `;

        card.addEventListener("click", ()=>flipCard(card, emoji));
        board.appendChild(card);
    });
}

function flipCard(card, emoji){
    if(lockBoard || card.classList.contains("flip")) return;

    card.classList.add("flip");

    if(!firstCard){
        firstCard = {card, emoji};
        if(moves === 0) startTimer();
        return;
    }

    secondCard = {card, emoji};
    moves++;
    movesEl.innerText = moves;

    checkMatch();
}

function checkMatch(){
    if(firstCard.emoji === secondCard.emoji){
        score += 10;
        scoreEl.innerText = score;
        resetTurn();
        checkWin();
    } else {
        lockBoard = true;
        setTimeout(()=>{
            firstCard.card.classList.remove("flip");
            secondCard.card.classList.remove("flip");
            resetTurn();
        },800);
    }
}

function resetTurn(){
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function checkWin(){
    const flipped = document.querySelectorAll(".flip");
    if(flipped.length === cards.length){
        clearInterval(timerInterval);

        let resultText = 
            "Won | Score: " + score +
            " | Moves: " + moves +
            " | Time: " + time + "s";

        // 📩 EMAIL SENT HERE
        sendGameResult(resultText);

        setTimeout(()=>{
            alert("🎉 You Won!\nTime: "+time+"s\nMoves: "+moves+"\nScore: "+score);
        },300);
    }
}

function resetGame(){
    clearInterval(timerInterval);
    firstCard = null;
    secondCard = null;
    lockBoard = false;
    moves = 0;
    score = 0;
    time = 0;

    timerEl.innerText = 0;
    movesEl.innerText = 0;
    scoreEl.innerText = 0;

    createBoard();
}

createBoard();