// =====================================
// SHADOW REELS 1024X - FINAL SLOT JS
// =====================================

const CARD_TYPES = [
    { v:'A',  c:'#ff4d4d', percent:10,  weight:10 },
    { v:'K',  c:'#ff7b00', percent:13,  weight:15 },
    { v:'Q',  c:'#ffffff', percent:20,  weight:20 },
    { v:'J',  c:'#4fc3f7', percent:5,   weight:2 },
    { v:'10', c:'#ffd700', percent:50, weight:1  },
    { v:'9',  c:'#ff79c6', percent:5,   weight:30 },
    { v:'8',  c:'#50fa7b', percent:15,  weight:35 },
    { v:'7',  c:'#8be9fd', percent:10,   weight:40 },
    { v:'X',  c:'#ff1744', percent:5,   weight:45 },
    { v:'Y',  c:'#bd93f9', percent:15,  weight:10 },
    { v:'L',  c:'#00e5ff', percent:6,   weight:2  },
    { v:'W',  c:'#38e446', percent:5,   weight:20  },
    { v:'G',  c:'#4400ff', percent:7,   weight:20  },
    { v:'W',  c:'#38e446', percent:41,   weight:20  },
    { v:'R',  c:'#83b300', percent:5,   weight:20  },
    { v:'N',  c:'#6475c2', percent:31,   weight:20  },
    { v:'P',  c:'#ff95fa', percent:19,   weight:20  }
];

/* =========================
USER SYSTEM
========================= */

const currentUser =
localStorage.getItem("currentUser");

let users =
JSON.parse(
localStorage.getItem("users")
) || [];

let user =
users.find(
u => u.username === currentUser
);

if(!user){

user = {
username:"Guest",
balance:1000,
gamesPlayed:0,
totalBet:0,
totalWinAmount:0
};

users.push(user);

localStorage.setItem(
"users",
JSON.stringify(users)
);

}

let balance =
parseFloat(user.balance || 0);

let currentBet = 2;
let multiplier = 1;

let isBusy = false;

let currentGrid =
Array(25).fill(null);

/* =========================
DOM
========================= */

const gridEl =
document.getElementById("slotGrid");

const spinBtn =
document.getElementById("spinBtn");

const minusBtn =
document.getElementById("minusBtn");

const plusBtn =
document.getElementById("plusBtn");

/* =========================
AUDIO
========================= */

const audioCtx =
new (
window.AudioContext ||
window.webkitAudioContext
)();

function playSound(type){

const osc =
audioCtx.createOscillator();

const gain =
audioCtx.createGain();

osc.connect(gain);

gain.connect(
audioCtx.destination
);

if(type === "spin"){

osc.frequency.value = 180;

gain.gain.value = .06;

osc.start();

osc.stop(
audioCtx.currentTime + .25
);

}

if(type === "win"){

osc.frequency.value = 600;

gain.gain.value = .08;

osc.start();

osc.stop(
audioCtx.currentTime + .2
);

}

}

/* =========================
SAVE USER
========================= */

function saveUser(){

user.balance = balance;

const idx =
users.findIndex(
u => u.username === user.username
);

if(idx !== -1){

users[idx] = user;

}

localStorage.setItem(
"users",
JSON.stringify(users)
);

}

/* =========================
WEIGHTED SYMBOL
========================= */

function getWeightedSymbol(col){

const adminWinChance =
parseInt(
localStorage.getItem("slotWinChance")
) || 30;

let pool = [];

CARD_TYPES.forEach(sym=>{

let weight = sym.weight;

if(
sym.v === "10" ||
sym.v === "L"
){

weight =
Math.floor(
weight *
(adminWinChance / 100)
);

}

if(
col < 3 &&
sym.v === "10"
){

weight = 0;

}

for(
let i = 0;
i < weight + 5;
i++
){

pool.push(sym);

}

});

if(pool.length === 0){

return CARD_TYPES[
Math.floor(
Math.random() *
CARD_TYPES.length
)
];

}

return pool[
Math.floor(
Math.random() *
pool.length
)
];

}

/* =========================
GENERATE GRID
========================= */

function generateGrid(){

gridEl.innerHTML = "";

for(
let row = 0;
row < 5;
row++
){

for(
let col = 0;
col < 5;
col++
){

const index =
(row * 5) + col;

const symbol =
getWeightedSymbol(col);

currentGrid[index] =
symbol.v;

const div =
document.createElement("div");

div.className = "card";

div.id = `card-${index}`;

div.innerText =
symbol.v;

div.style.color =
symbol.c;

gridEl.appendChild(div);

}

}

}

/* =========================
WIN SYSTEM
========================= */

function findWinningSymbols(){

let winIndexes = [];

let totalPercent = 0;

CARD_TYPES.forEach(symbol=>{

let cols =
[[],[],[],[],[]];

for(
let col = 0;
col < 5;
col++
){

for(
let row = 0;
row < 5;
row++
){

let idx =
(row * 5) + col;

if(
currentGrid[idx] === symbol.v
){

cols[col].push(idx);

}

}

}

/* LEFT TO RIGHT
FIRST 3 COLUMNS */

if(
cols[0].length > 0 &&
cols[1].length > 0 &&
cols[2].length > 0
){

let matched = [

...cols[0],
...cols[1],
...cols[2]

];

if(cols[3].length > 0){

matched.push(...cols[3]);

}

if(cols[4].length > 0){

matched.push(...cols[4]);

}

winIndexes.push(...matched);

/* PERCENT */

totalPercent +=
symbol.percent *
matched.length;

}

});

return {

indexes:[
...new Set(winIndexes)
],

percent:totalPercent

};

}

/* =========================
REFILL GRID
========================= */

function refillGrid(){

for(
let i = 0;
i < 25;
i++
){

if(currentGrid[i] === null){

let col = i % 5;

const symbol =
getWeightedSymbol(col);

currentGrid[i] =
symbol.v;

const card =
document.getElementById(
`card-${i}`
);

card.innerText =
symbol.v;

card.style.color =
symbol.c;

card.classList.remove(
"win-effect"
);

card.style.animation =
"none";

setTimeout(()=>{

card.style.animation =
"dropIn .25s ease";

},10);

}

}

}

/* =========================
POPUP
========================= */

function showPopup(text){

const div =
document.createElement("div");

div.className =
"win-popup";

div.innerText = text;

document.body.appendChild(div);

setTimeout(()=>{

div.remove();

},1000);

}

/* =========================
CASCADE
========================= */

async function startCascade(){

const result =
findWinningSymbols();

if(
result.indexes.length === 0
){

multiplier = 1;

updateUI();

stopGame();

return;

}

/* SOUND */

playSound("win");

/* EFFECT */

result.indexes.forEach(i=>{

const card =
document.getElementById(
`card-${i}`
);

if(card){

card.classList.add(
"win-effect"
);

}

});

/* WAIT */

await new Promise(
r => setTimeout(r,600)
);

/* REMOVE */

result.indexes.forEach(i=>{

currentGrid[i] = null;

});

/* REFILL */

refillGrid();

/* WIN */

let finalWin =

(
currentBet *
(result.percent / 100)
) * multiplier;

/* BALANCE */

balance += finalWin;

/* SAVE STATS */

user.totalWinAmount =
parseFloat(
user.totalWinAmount || 0
) + finalWin;

saveUser();

/* SHOW */

const currentWin =
parseFloat(
document.getElementById(
"winAmt"
).innerText
);

document.getElementById(
"winAmt"
).innerText =

(currentWin + finalWin)
.toFixed(2);

/* POPUP */

showPopup(
`+৳${finalWin.toFixed(2)}`
);

/* MULTIPLIER */

if(multiplier < 1024){

multiplier *= 2;

if(multiplier > 1024){

multiplier = 1024;

}

}

/* UPDATE */

updateUI();

/* NEXT */

setTimeout(()=>{

startCascade();

},700);

}

/* =========================
UI
========================= */

function updateUI(){

document.getElementById(
"balance"
).innerText =
balance.toFixed(2);

document.getElementById(
"betDisplay"
).innerText =
currentBet;

document.querySelectorAll(
".m-box"
).forEach(el=>{

el.classList.remove(
"active"
);

});

const active =
document.getElementById(
`m${multiplier}`
);

if(active){

active.classList.add(
"active"
);

}

}

/* =========================
STOP
========================= */

function stopGame(){

isBusy = false;

spinBtn.disabled = false;

minusBtn.disabled = false;

plusBtn.disabled = false;

}

/* =========================
BET BUTTONS
========================= */

minusBtn.onclick = ()=>{

if(
!isBusy &&
currentBet > 2
){

currentBet -= 2;

updateUI();

}

};

plusBtn.onclick = ()=>{

if(
!isBusy &&
currentBet < 50
){

currentBet += 2;

updateUI();

}

};

/* =========================
SPIN
========================= */

spinBtn.onclick = ()=>{

if(
isBusy ||
balance < currentBet
){

return;

}

if(
audioCtx.state === "suspended"
){

audioCtx.resume();

}

playSound("spin");

isBusy = true;

spinBtn.disabled = true;

minusBtn.disabled = true;

plusBtn.disabled = true;

/* BET */

balance -= currentBet;

/* STATS */

user.gamesPlayed =
parseInt(
user.gamesPlayed || 0
) + 1;

user.totalBet =
parseFloat(
user.totalBet || 0
) + currentBet;

/* SAVE */

saveUser();

/* RESET */

multiplier = 1;

document.getElementById(
"winAmt"
).innerText = "0.00";

/* GRID */

generateGrid();

updateUI();

/* START */

setTimeout(()=>{

startCascade();

},700);

};

/* =========================
START
========================= */

generateGrid();

updateUI();