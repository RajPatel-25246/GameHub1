const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;
let board = ["","","","","","","","",""];

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// ================= EMAIL FUNCTION =================
function sendResult(result){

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
        game: "Tic Tac Toe",
        score: result
    })
    .then(()=>console.log("Result Email Sent ✅"))
    .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================

cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});

function handleClick(){
    const index = this.getAttribute("data-index");

    if(board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    this.textContent = currentPlayer;
    this.classList.add(currentPlayer);

    checkWinner();

    if(gameActive){
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = `Player ${currentPlayer}'s Turn`;
    }
}

function checkWinner(){
    for(let pattern of winPatterns){
        let [a,b,c] = pattern;

        if(board[a] && board[a] === board[b] && board[a] === board[c]){

            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            statusText.textContent = `🎉 Player ${board[a]} Wins!`;
            gameActive = false;

            sendResult("Player " + board[a] + " Won");  // 🔥 EMAIL HERE
            return;
        }
    }

    if(!board.includes("")){
        statusText.textContent = "😮 It's a Draw!";
        gameActive = false;

        sendResult("Draw");  // 🔥 EMAIL HERE
    }
}

function restartGame(){
    board = ["","","","","","","","",""];
    gameActive = true;
    currentPlayer = "X";
    statusText.textContent = "Player X's Turn";

    cells.forEach(cell=>{
        cell.textContent="";
        cell.classList.remove("X","O","winner");
    });
}