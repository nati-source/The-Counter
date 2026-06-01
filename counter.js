let holdI=document.getElementById("incriment");
let HoldD=document.getElementById("decriment");
let holdR=document.getElementById("reset");
let holdC=document.getElementById("counter");
let holdS=document.getElementById("save");
let holdT = document.getElementById("theHold");
let count=0;
function incrimentIt(){
    count++;
    holdC.innerText=count;
}
function decrimentIt() {
    count--;
    holdC.innerText = count;
}

function resetIt() {
    count = 0;
    holdC.innerText = count;
}

function saveIt() {
    holdT.innerText += count + " - ";
}