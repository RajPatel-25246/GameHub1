let score = 0;
let correctAnswer;

const questionEl = document.getElementById("question");
const answerInput = document.getElementById("answer");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");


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
        game: "Math Quiz Game",
        score: result
    })
    .then(()=>console.log("Math Quiz Email Sent ✅"))
    .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


function generateQuestion(){
    const a = Math.floor(Math.random()*20)+1;
    const b = Math.floor(Math.random()*20)+1;
    const op = ["+","-","*","/"][Math.floor(Math.random()*4)];

    if(op=="/"){
        correctAnswer = +(Math.floor(a/b));
        questionEl.textContent = `${a*correctAnswer} ÷ ${correctAnswer} = ?`;
    } else {
        correctAnswer = eval(`${a}${op}${b}`);
        questionEl.textContent = `${a} ${op} ${b} = ?`;
    }

    answerInput.value="";
    answerInput.focus();
}

function checkAnswer(){
    const userAnswer = Number(answerInput.value);

    if(userAnswer===correctAnswer){
        feedbackEl.textContent = "✅ Correct!";
        score++;
    } else{
        feedbackEl.textContent = `❌ Wrong! Answer: ${correctAnswer}`;
        score = score>0?score-1:0;
    }

    scoreEl.textContent = score;
    generateQuestion();
}

function resetQuiz(){

    // 📩 SEND FINAL SCORE BEFORE RESET
    sendGameResult("Final Score: " + score);

    score = 0;
    scoreEl.textContent = 0;
    feedbackEl.textContent = "";
    generateQuestion();
}


// Start first question
generateQuestion();