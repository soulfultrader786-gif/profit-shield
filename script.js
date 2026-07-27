
// Elements
const toast = document.getElementById("toast");
const pinTitle = document.getElementById("pinTitle");
const confirmPin = document.getElementById("confirmPin");

const balanceInput = document.getElementById("balance");
const targetText = document.getElementById("target");
const riskText = document.getElementById("risk");

const targetBtn = document.getElementById("targetBtn");
const lossBtn = document.getElementById("lossBtn");
const undoBtn = document.getElementById("undoBtn");

let previousBalance = 0;

// Load Saved Balance

window.onload = () => {

    const saved = localStorage.getItem("balance");

    if(saved){
        balanceInput.value = saved;
    }
    function animateBalance(start, end) {

    let duration = 600;
    let startTime = null;

    function animation(currentTime) {

        if (!startTime) startTime = currentTime;

        let progress = Math.min((currentTime - startTime) / duration, 1);

        let value = start + (end - start) * progress;

        balanceInput.value = value.toFixed(2);

        calculate();

        if (progress < 1) {

            requestAnimationFrame(animation);

        }

    }

    requestAnimationFrame(animation);

}

function showToast(message){

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}

    calculate();

    if(localStorage.getItem("appPin")){

        pinTitle.innerText = "Enter Security PIN";

        confirmPin.style.display = "none";

        unlockBtn.innerText = "UNLOCK";

    }

}


// Calculate Target & Risk

function calculate() {

    let balance = parseFloat(balanceInput.value);

    if (isNaN(balance) || balance < 0) {
        balance = 0;
    }

    // Settings se percentages lo
    let targetPercentValue = parseFloat(localStorage.getItem("targetPercent")) || 10;
    let riskPercentValue = parseFloat(localStorage.getItem("riskPercent")) || 7;

    // Input boxes bhi update karo
    targetPercent.value = targetPercentValue;
    riskPercent.value = riskPercentValue;

    let target = balance * targetPercentValue / 100;
    let risk = balance * riskPercentValue / 100;

    targetText.innerText = target.toFixed(2);
    riskText.innerText = risk.toFixed(2);

    localStorage.setItem("balance", balance);
}

// Balance Change

balanceInput.addEventListener("input", calculate);

// Target Hit

targetBtn.addEventListener("click", ()=>{

    previousBalance = parseFloat(balanceInput.value);

let percent = parseFloat(localStorage.getItem("targetPercent")) || 10;
let target = previousBalance * percent / 100;
    

    let newBalance = previousBalance + target;

    animateBalance(previousBalance, newBalance);

});

// Stop Loss Hit

lossBtn.addEventListener("click", ()=>{

    previousBalance = parseFloat(balanceInput.value);

let percent = parseFloat(localStorage.getItem("riskPercent")) || 7;
let risk = previousBalance * percent / 100;

    let newBalance = previousBalance - risk;

    if(newBalance < 0){

        newBalance = 0;

    }

    animateBalance(previousBalance, newBalance);

});

// Undo

undoBtn.addEventListener("click", ()=>{

    if(previousBalance > 0){

        animateBalance(
    parseFloat(balanceInput.value),
    previousBalance
);

    }

});
const settingsBtn=document.getElementById("settingsBtn");
const modal=document.getElementById("settingsModal");
const saveSettings=document.getElementById("saveSettings");

const targetPercent=document.getElementById("targetPercent");
const riskPercent=document.getElementById("riskPercent");

settingsBtn.onclick=()=>{

modal.style.display="flex";

}

saveSettings.onclick=()=>{

localStorage.setItem("targetPercent",targetPercent.value);

localStorage.setItem("riskPercent",riskPercent.value);

modal.style.display="none";

calculate();

}

window.onclick=(e)=>{

if(e.target==modal){

modal.style.display="none";

}

}
unlockBtn.onclick = () => {

    const savedPin = localStorage.getItem("appPin");

    // First Time Setup
    if(!savedPin){

        if(!/^\d{4}$/.test(pinInput.value)){
            alert("Enter exactly 4 digits.");
            return;
        }

        if(pinInput.value !== confirmPin.value){
            alert("PIN does not match.");
            return;
        }

        localStorage.setItem("appPin", pinInput.value);

        pinTitle.innerText = "Enter Security PIN";

        confirmPin.style.display = "none";

        unlockBtn.innerText = "UNLOCK";

        pinInput.value = "";

        alert("PIN Created Successfully!");

        return;
    }

    // Unlock

    if(pinInput.value === savedPin){

        lockScreen.style.display = "none";

        pinInput.value = "";

    }else{

        alert("Incorrect PIN");

    }

}
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("service-worker.js")
            .then(() => console.log("Service Worker Registered"))
            .catch(err => console.log(err));
    });
}