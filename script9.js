let startTime, endTime, timeout;
const info = document.getElementById("info");
const startBtn = document.getElementById("startBtn");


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
        game: "Reaction Time Game",
        score: result
    })
    .then(()=>console.log("Reaction Game Email Sent ✅"))
    .catch((err)=>console.log("Email Error ❌", err));
}
// ==================================================


function startTest(){
    startBtn.disabled = true;
    info.textContent = "Get Ready...";

    const delay = Math.floor(Math.random()*3000)+1000; // 1-4 sec

    timeout = setTimeout(()=>{
        startTime = new Date().getTime();
        info.textContent = "Click Now!";
        document.body.addEventListener("click", recordTime);
    },delay);
}

function recordTime(){
    endTime = new Date().getTime();
    const reaction = ((endTime-startTime)/1000).toFixed(3);

    info.textContent = `⏱ Your Reaction Time: ${reaction} s`;

    document.body.removeEventListener("click", recordTime);
    startBtn.disabled = false;

    // 📩 EMAIL SENT HERE
    sendGameResult("Reaction Time: " + reaction + " seconds");
}

function resetTest(){
    clearTimeout(timeout);
    startBtn.disabled = false;
    info.textContent = "Click Start to begin";
}