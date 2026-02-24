const board = document.getElementById("board");
const scoreEl = document.getElementById("score");
const messageEl = document.getElementById("message");

let grid = [];
let score = 0;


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
        game: "2048 Game",
        score: result
    })
    .then(()=>console.log("2048 Email Sent ✅"))
    .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


function initBoard(){
    board.innerHTML = "";
    grid = Array(4).fill().map(()=>Array(4).fill(0));
    addRandom();
    addRandom();
    drawBoard();
    score=0;
    scoreEl.textContent=score;
    messageEl.textContent="";
}

function drawBoard(){
    board.innerHTML="";
    for(let i=0;i<4;i++){
        for(let j=0;j<4;j++){
            const cell = document.createElement("div");
            cell.classList.add("cell");
            if(grid[i][j]!=0){
                cell.textContent=grid[i][j];
                cell.style.background=getColor(grid[i][j]);
            }
            board.appendChild(cell);
        }
    }
}

function getColor(num){
    const colors={
        2:"#eee4da",
        4:"#ede0c8",
        8:"#f2b179",
        16:"#f59563",
        32:"#f67c5f",
        64:"#f65e3b",
        128:"#edcf72",
        256:"#edcc61",
        512:"#edc850",
        1024:"#edc53f",
        2048:"#edc22e"
    }
    return colors[num] || "#3c3a32";
}

function addRandom(){
    let empty=[];
    for(let i=0;i<4;i++){
        for(let j=0;j<4;j++){
            if(grid[i][j]===0) empty.push([i,j]);
        }
    }
    if(empty.length===0) return;
    let [i,j] = empty[Math.floor(Math.random()*empty.length)];
    grid[i][j] = Math.random()<0.9?2:4;
}

function move(dir){
    let moved=false;

    function slide(row){
        let arr=row.filter(v=>v!==0);
        for(let i=0;i<arr.length-1;i++){
            if(arr[i]===arr[i+1]){
                arr[i]*=2;
                score+=arr[i];
                arr[i+1]=0;
            }
        }
        arr=arr.filter(v=>v!==0);
        while(arr.length<4) arr.push(0);
        return arr;
    }

    if(dir==="left"){
        for(let i=0;i<4;i++){
            let newRow=slide(grid[i]);
            if(grid[i].join()!==newRow.join()){
                grid[i]=newRow;
                moved=true;
            }
        }
    }
    else if(dir==="right"){
        for(let i=0;i<4;i++){
            let newRow=slide([...grid[i]].reverse()).reverse();
            if(grid[i].join()!==newRow.join()){
                grid[i]=newRow;
                moved=true;
            }
        }
    }
    else if(dir==="up"){
        for(let j=0;j<4;j++){
            let col=[grid[0][j],grid[1][j],grid[2][j],grid[3][j]];
            let newCol=slide(col);
            for(let i=0;i<4;i++){
                if(grid[i][j]!==newCol[i]) moved=true;
                grid[i][j]=newCol[i];
            }
        }
    }
    else if(dir==="down"){
        for(let j=0;j<4;j++){
            let col=[grid[0][j],grid[1][j],grid[2][j],grid[3][j]];
            let newCol=slide(col.reverse()).reverse();
            for(let i=0;i<4;i++){
                if(grid[i][j]!==newCol[i]) moved=true;
                grid[i][j]=newCol[i];
            }
        }
    }

    if(moved){
        addRandom();
        drawBoard();
        scoreEl.textContent=score;
        checkGame();
    }
}

function checkGame(){
    for(let i=0;i<4;i++){
        for(let j=0;j<4;j++){
            if(grid[i][j]===2048){
                messageEl.textContent="🎉 You Win!";

                sendGameResult("Won | Score: " + score);
                return;
            }
        }
    }

    if(!canMove()){
        messageEl.textContent="💀 Game Over!";

        sendGameResult("Game Over | Final Score: " + score);
    }
}

function canMove(){
    for(let i=0;i<4;i++){
        for(let j=0;j<4;j++){
            if(grid[i][j]===0) return true;
            if(j<3 && grid[i][j]===grid[i][j+1]) return true;
            if(i<3 && grid[i][j]===grid[i+1][j]) return true;
        }
    }
    return false;
}

document.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft") move("left");
    else if(e.key==="ArrowRight") move("right");
    else if(e.key==="ArrowUp") move("up");
    else if(e.key==="ArrowDown") move("down");
});

function resetGame(){
    initBoard();
}

initBoard();