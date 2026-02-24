let userScore = 0;
let compScore = 0;
let round = 0;
const maxRounds = 5;


// ================= EMAIL FUNCTION =================
function sendMatchResult(result){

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
        game: "Rock Paper Scissors",
        score: result
    })
    .then(()=>console.log("Match Email Sent ✅"))
    .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


function play(userChoice){

    if(round >= maxRounds) return;

    round++;

    const choices = ["rock","paper","scissors"];
    const compChoice = choices[Math.floor(Math.random()*3)];

    const status = document.getElementById("status");
    status.className="status";

    setTimeout(()=>{

        if(userChoice === compChoice){
            status.innerText = "Draw 🤝 ("+userChoice+" vs "+compChoice+")";
            status.classList.add("draw");
        }
        else if(
            (userChoice === "rock" && compChoice === "scissors") ||
            (userChoice === "paper" && compChoice === "rock") ||
            (userChoice === "scissors" && compChoice === "paper")
        ){
            userScore++;
            status.innerText = "You Win 🎉 ("+userChoice+" beats "+compChoice+")";
            status.classList.add("win");
        }
        else{
            compScore++;
            status.innerText = "Computer Wins 🤖 ("+compChoice+" beats "+userChoice+")";
            status.classList.add("lose");
        }

        document.getElementById("userScore").innerText = userScore;
        document.getElementById("compScore").innerText = compScore;

        // 🔥 MATCH FINISH
        if(round === maxRounds){

            let finalResult = "";

            if(userScore > compScore){
                status.innerText = "🏆 You Won the Match!";
                finalResult = "User Won ("+userScore+" - "+compScore+")";
            }
            else if(compScore > userScore){
                status.innerText = "💀 Computer Won the Match!";
                finalResult = "Computer Won ("+compScore+" - "+userScore+")";
            }
            else{
                status.innerText = "Match Draw!";
                finalResult = "Match Draw ("+userScore+" - "+compScore+")";
            }

            // 📩 EMAIL SENT HERE
            sendMatchResult(finalResult);
        }

    },300);
}

function resetGame(){
    userScore = 0;
    compScore = 0;
    round = 0;

    document.getElementById("userScore").innerText = 0;
    document.getElementById("compScore").innerText = 0;
    document.getElementById("status").innerText = "Choose your move";
    document.getElementById("status").className="status";
}