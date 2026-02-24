let p1Score = 0;
let p2Score = 0;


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
        action: "Game Played",
        game: "Dice Game",
        score: result
    })
    .then(()=>console.log("Dice Game Email Sent ✅"))
    .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


function rollDice(){

    let roll1 = Math.floor(Math.random()*6)+1;
    let roll2 = Math.floor(Math.random()*6)+1;

    document.getElementById("dice1").textContent = roll1;
    document.getElementById("dice2").textContent = roll2;

    let resultText = "";

    if(roll1 > roll2){
        p1Score++;
        document.getElementById("status").textContent = "Player 1 Wins 🎉";
        resultText = "Player 1 Won | Dice: "+roll1+"-"+roll2;
    }
    else if(roll2 > roll1){
        p2Score++;
        document.getElementById("status").textContent = "Player 2 Wins 🎉";
        resultText = "Player 2 Won | Dice: "+roll2+"-"+roll1;
    }
    else{
        document.getElementById("status").textContent = "Draw 🤝";
        resultText = "Draw | Dice: "+roll1+"-"+roll2;
    }

    document.getElementById("p1Score").textContent = p1Score;
    document.getElementById("p2Score").textContent = p2Score;

    // 📩 EMAIL SENT HERE
    sendGameResult(resultText + 
        " | Total Score: P1="+p1Score+" P2="+p2Score);
}


function resetGame(){
    p1Score = 0;
    p2Score = 0;

    document.getElementById("p1Score").textContent = 0;
    document.getElementById("p2Score").textContent = 0;
    document.getElementById("dice1").textContent = "🎲";
    document.getElementById("dice2").textContent = "🎲";
    document.getElementById("status").textContent = "Click Roll to Start";
}