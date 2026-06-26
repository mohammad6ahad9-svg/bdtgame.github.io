/* LOGIN CHECK */

const currentUser =
localStorage.getItem("currentUser");

if(!currentUser){

window.location.href =
"login.html";

}

/* ELEMENTS */

const canvas =
document.getElementById("canvas");

const gameArea =
document.querySelector(".game-area");

const plane =
document.getElementById("plane");

const multiplierText =
document.getElementById("multiplier");

const statusText =
document.getElementById("status");

const balanceText =
document.getElementById("balance");

const historyText =
document.getElementById("history");

const betInput =
document.getElementById("betInput");

const actionBtn =
document.getElementById("actionBtn");

/* CANVAS */

const ctx =
canvas.getContext("2d");

canvas.width =
gameArea.offsetWidth;

canvas.height =
gameArea.offsetHeight;

/* USERS */

let users =
JSON.parse(
localStorage.getItem("users")
) || [];

let user =
users.find(
u => u.username === currentUser
);

/* CREATE USER */

if(!user){

user = {

username: currentUser,

balance: 50,

totalBet: 0,

totalWinAmount: 0,

gamesPlayed: 0,

uid:
"AV" +
Math.floor(
100000 + Math.random() * 900000
)

};

users.push(user);

localStorage.setItem(
"users",
JSON.stringify(users)
);

}

/* STATE */

let running = false;

let bettingOpen = true;

let joinedRound = false;

let cashed = false;

let multiplier = 1;

let currentBet = 0;

let balance =
parseFloat(user.balance || 50);

/* HISTORY */

let historyList = [
1.32,
2.18,
4.13,
2.15
];

/* UPDATE UI */

function updateBalance(){

balanceText.innerHTML =
`৳${balance.toFixed(0)}`;

}

function updateHistory(){

historyText.innerHTML =

historyList.map(x=>{

let color = "#ffffff";

if(x < 2){

color = "#ff4d4d";

}else if(x < 10){

color = "#00ff99";

}else{

color = "#b388ff";

}

return `
<span style="
color:${color};
font-weight:700;
margin-right:14px;
">
${x.toFixed(2)}x
</span>
`;

}).join("");

}

updateBalance();

updateHistory();

/* SAVE USER */

function saveUser(){

let allUsers =
JSON.parse(
localStorage.getItem("users")
) || [];

let index =
allUsers.findIndex(
u => u.username === currentUser
);

if(index !== -1){

allUsers[index].balance =
balance;

allUsers[index].totalBet =
user.totalBet || 0;

allUsers[index].gamesPlayed =
user.gamesPlayed || 0;

allUsers[index].totalWinAmount =
user.totalWinAmount || 0;

allUsers[index].uid =
user.uid;

localStorage.setItem(
"users",
JSON.stringify(allUsers)
);

}

}

/* QUICK BET */

function setBet(amount){

if(!bettingOpen){
return;
}

betInput.value = amount;

}

/* RESET ROCKET */

function resetRocket(){

plane.style.display =
"block";

plane.classList.remove(
"blast"
);

plane.style.transition =
"none";

plane.style.left =
"70px";

plane.style.top =
(gameArea.offsetHeight - 170)
+ "px";

/* ROCKET HEAD RIGHT */

plane.style.transform =
"rotate(25deg) scale(1)";

plane.offsetHeight;

plane.style.transition =
"all .07s linear";

}

/* BUTTON UI */

function updateButton(){

actionBtn.classList.remove(
"bet-state",
"cancel-state",
"cash-state"
);

/* BET */

if(!joinedRound){

actionBtn.innerHTML =
"BET";

actionBtn.classList.add(
"bet-state"
);

}

/* CANCEL */

else if(
joinedRound &&
bettingOpen
){

actionBtn.innerHTML =
"CANCEL";

actionBtn.classList.add(
"cancel-state"
);

}

/* CASH OUT */

else if(
joinedRound &&
running
){

actionBtn.innerHTML =
"CASH OUT";

actionBtn.classList.add(
"cash-state"
);

}

}

/* ACTION BUTTON */

function handleAction(){

if(!joinedRound){

placeBet();

}

else if(
joinedRound &&
bettingOpen
){

cancelBet();

}

else if(
joinedRound &&
running
){

cashOut();

}

}

/* PLACE BET */

function placeBet(){

if(!bettingOpen){

statusText.innerHTML =
"Betting Closed";

return;

}

let bet =
parseFloat(
betInput.value
);

if(isNaN(bet)){

alert("Enter amount");
return;

}

if(bet < 2){

alert("Minimum bet is 2");
return;

}

if(bet > 10000){

alert("Maximum bet is 10000");
return;

}

if(bet > balance){

alert("Not enough balance");
return;

}

/* SAVE */

currentBet = bet;

balance -= bet;

user.totalBet =
(user.totalBet || 0)
+ bet;

user.gamesPlayed =
(user.gamesPlayed || 0)
+ 1;

joinedRound = true;

cashed = false;

updateBalance();

saveUser();

statusText.innerHTML =
"BET ACCEPTED";

updateButton();

}

/* CANCEL BET */

function cancelBet(){

balance += currentBet;

currentBet = 0;

joinedRound = false;

updateBalance();

saveUser();

statusText.innerHTML =
"BET CANCELLED";

updateButton();

}

/* CASH OUT */

function cashOut(){

if(!running) return;

if(cashed) return;

cashed = true;

let win =
currentBet * multiplier;

balance += win;

user.totalWinAmount =
(user.totalWinAmount || 0)
+ win;

updateBalance();

saveUser();

joinedRound = false;

statusText.innerHTML =
`CASHOUT ৳${win.toFixed(0)}`;

updateButton();

}

/* PARTICLES */

function drawExplosion(x,y){

for(let i=0;i<28;i++){

const particle =
document.createElement("div");

particle.style.position =
"absolute";

particle.style.width =
"10px";

particle.style.height =
"10px";

particle.style.borderRadius =
"50%";

particle.style.left =
x + "px";

particle.style.top =
y + "px";

particle.style.pointerEvents =
"none";

particle.style.zIndex =
"999";

particle.style.background =
`hsl(${Math.random()*60},100%,55%)`;

gameArea.appendChild(
particle
);

const angle =
Math.random() * Math.PI * 2;

const distance =
Math.random() * 180;

const moveX =
Math.cos(angle) * distance;

const moveY =
Math.sin(angle) * distance;

particle.animate([

{
transform:
"translate(0,0) scale(1)",
opacity:1
},

{
transform:
`translate(${moveX}px,${moveY}px) scale(0)`,
opacity:0
}

],{

duration:900,
easing:"ease-out"

});

setTimeout(()=>{

particle.remove();

},900);

}

}

/* GAME LOOP */

function gameLoop(){

clearInterval(
window.roundLoop
);

running = true;

bettingOpen = false;

multiplier = 1;

resetRocket();

updateButton();

let x = 70;

let y =
gameArea.offsetHeight - 170;

let speed = 0.010;

/* ADMIN CONTROLLED CRASH */

let minCrash =
parseFloat(
localStorage.getItem("minCrash")
);

let maxCrash =
parseFloat(
localStorage.getItem("maxCrash")
);

let crashPoint;

/* ADMIN RANGE */

if(
!isNaN(minCrash) &&
!isNaN(maxCrash)
){

crashPoint =
Math.random() *
(maxCrash - minCrash)
+ minCrash;

}else{

/* DEFAULT RANDOM */

crashPoint =
Math.random() * 8 + 1.5;

}

crashPoint =
parseFloat(
crashPoint.toFixed(2)
);

/* LOOP */

window.roundLoop =
setInterval(()=>{

multiplier += speed;

multiplierText.innerHTML =
multiplier.toFixed(2)
+ "x";

/* MOVE */

x += 3;

if(y > 70){

y -= (
1 +
(multiplier * 0.22)
);

}

plane.style.left =
x + "px";

plane.style.top =
y + "px";

/* ROCKET ANGLE */

plane.style.transform =
"rotate(25deg)";

speed += 0.00022;

/* CRASH */

if(multiplier >= crashPoint){

clearInterval(
window.roundLoop
);

running = false;

/* BLAST EFFECT */

plane.classList.add(
"blast"
);

drawExplosion(x,y);

/* HIDE ROCKET */

setTimeout(()=>{

plane.style.display =
"none";

},300);

multiplierText.innerHTML =
`CRASH ${crashPoint.toFixed(2)}x`;

multiplierText.classList.add(
"crash"
);

statusText.innerHTML =
"ROUND ENDED";

/* HISTORY */

historyList.unshift(
crashPoint
);

if(historyList.length > 15){

historyList.pop();

}

updateHistory();

joinedRound = false;

updateButton();

/* NEXT ROUND */

setTimeout(()=>{

multiplierText.classList.remove(
"crash"
);

startBettingTimer();

},2200);

}

},50);

}

/* TIMER */

function startBettingTimer(){

bettingOpen = true;

multiplierText.innerHTML =
"NEXT ROUND";

let time = 5;

statusText.innerHTML =
`Betting Open (${time})`;

clearInterval(
window.betTimer
);

window.betTimer =
setInterval(()=>{

time--;

statusText.innerHTML =
`Betting Open (${time})`;

if(time <= 0){

clearInterval(
window.betTimer
);

bettingOpen = false;

gameLoop();

}

},1000);

}

/* RESIZE FIX */

window.addEventListener(
"resize",
()=>{

canvas.width =
gameArea.offsetWidth;

canvas.height =
gameArea.offsetHeight;

}
);

/* SET RANGE */

function setCrashRange(){

const min =
parseFloat(
document.getElementById(
"minCrash"
).value
);

const max =
parseFloat(
document.getElementById(
"maxCrash"
).value
);

if(
isNaN(min) ||
isNaN(max)
){

alert("Enter valid range");
return;

}

if(min >= max){

alert(
"Minimum must be smaller"
);

return;

}

localStorage.setItem(
"minCrash",
min
);

localStorage.setItem(
"maxCrash",
max
);

alert(
`Crash Range Saved:
${min}x - ${max}x`
);

}

/* RANDOM MODE */

function randomMode(){

localStorage.removeItem(
"minCrash"
);

localStorage.removeItem(
"maxCrash"
);

alert(
"Random Mode Enabled"
);

}


/* START */

resetRocket();

updateButton();

startBettingTimer();