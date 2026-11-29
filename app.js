let timer=document.getElementById("timer");
let startbtn= document.getElementById("startbtn")
let stopbtn = document.getElementById("stopbtn")
let resetbtn=document.getElementById("resetbtn")
let  interval= "null";
let seconds= 0;
stopbtn.disabled=true
resetbtn.disabled=true
function start() {
    startbtn.disabled= true
    startbtn.innerText="⏸Start"
    stopbtn.disabled=false
    stopbtn.innerText="⏸ Stop"
    resetbtn.disabled=false
    interval=setInterval(function () {
        ++seconds
        updateplay();
    },1000)
};
function updateplay() {
    let hours = String(Math.floor(seconds/36000)).padStart(2,"0");
    let mins = String(Math.floor(seconds%36000/60)).padStart(2,"0");
    let sec = String(Math.floor(seconds%60)).padStart(2,"0");
    timer.innerText=`${hours}:${mins}:${sec}`;
};
function stopfun() {
    stopbtn.disabled=true
    stopbtn.innerText="▶Stop"
    startbtn.disabled=false
    startbtn.innerText="⏸Start"
    resetbtn.disabled=false
    clearInterval(interval)
    interval="null"   
};

function reset() {
    startbtn.disabled=false
     startbtn.innerText="▶Start"
    stopbtn.disabled=true
    stopbtn.innerText="⏸ Stop"
    resetbtn.disabled=true
    clearInterval(interval)
    interval="null"
    seconds=0
    updateplay();
}