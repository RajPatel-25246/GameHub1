let randomNumber;
let attempts;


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
        game: "Number Guessing Game",
        score: result
    })
    .then(()=>console.log("Number Game Email Sent ✅"))
    .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


function startGame(){
    randomNumber = Math.floor(Math.random()*100)+1;
    attempts = 0;
    document.getElementById("attempts").textContent = 0;
    document.getElementById("message").textContent = "";
    document.getElementById("guessInput").value = "";
}

function checkGuess(){
    let userGuess = Number(document.getElementById("guessInput").value);

    if(!userGuess){
        alert("Enter a number!");
        return;
    }

    attempts++;
    document.getElementById("attempts").textContent = attempts;

    if(userGuess === randomNumber){
        document.getElementById("message").textContent = "🎉 Correct! You Won!";

        let resultText = 
            "Won | Number: " + randomNumber +
            " | Attempts: " + attempts;

        // 📩 EMAIL SENT HERE
        sendGameResult(resultText);
    }
    else if(userGuess > randomNumber){
        document.getElementById("message").textContent = "📉 Too High!";
    }
    else{
        document.getElementById("message").textContent = "📈 Too Low!";
    }
}

function resetGame(){
    startGame();
}

startGame();