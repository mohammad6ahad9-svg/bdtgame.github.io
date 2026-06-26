const currentUser =
localStorage.getItem(
"currentUser"
);

/* LOGIN CHECK */

if(!currentUser){

window.location.href =
"login.html";

}

/* LOAD PROFILE */

function loadProfile(){

let users =
JSON.parse(
localStorage.getItem("users")
) || [];

/* FIND USER */

let user =
users.find(
u => u.username === currentUser
);

if(!user) return;

/* USERNAME */

document.getElementById(
"profileName"
).innerHTML =
user.username || "Player";

/* UID */

document.getElementById(
"uid"
).innerHTML =
user.uid || "10000";

/* BALANCE */

document.getElementById(
"profileBalance"
).innerHTML =
`৳${parseFloat(
user.balance || 0
).toFixed(0)}`;

/* TOTAL GAMES */

document.getElementById(
"profileGames"
).innerHTML =
parseInt(
user.gamesPlayed || 0
);

/* TOTAL WIN AMOUNT */
/* AUTO SUPPORT BOTH totalWins & totalWinAmount */

let totalWin =
parseFloat(
user.totalWins ||
user.totalWinAmount ||
0
);

document.getElementById(
"profileWins"
).innerHTML =
`৳${totalWin.toFixed(0)}`;

}

/* FIRST LOAD */

loadProfile();

/* LIVE UPDATE */

setInterval(()=>{

loadProfile();

},1000);

/* STORAGE UPDATE */

window.addEventListener(
"storage",
function(){

loadProfile();

}
);

/* GO HOME */

function goGame(){

window.location.href =
"dashboard.html";

}

/* DEPOSIT */

function openDeposit(){

window.location.href =
"deposit.html";

}

/* WITHDRAW */

function openWithdraw(){

window.location.href =
"withdraw.html";

}

/* DEPOSIT HISTORY */

function openDepositHistory(){

window.location.href =
"deposit-history.html";

}

/* WITHDRAW HISTORY */

function openWithdrawHistory(){

window.location.href =
"withdraw-history.html";

}

/* LOGOUT */

function logout(){

localStorage.removeItem(
"isLoggedIn"
);

localStorage.removeItem(
"currentUser"
);

window.location.href =
"login.html";

}