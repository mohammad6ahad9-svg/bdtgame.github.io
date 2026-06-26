/* LOGIN CHECK */

const currentUser =
localStorage.getItem("currentUser");

if(!currentUser){

window.location.href =
"login.html";

}

/* SUBMIT WITHDRAW */

function submitWithdraw(){

const amount =
parseFloat(
document.getElementById("amount").value
);

const number =
document.getElementById("number").value;

const method =
document.getElementById("method").value;

/* VALIDATION */

if(
isNaN(amount) ||
amount <= 0
){

alert("Enter valid amount");
return;

}

if(number === ""){

alert("Enter account number");
return;

}

/* UNIQUE ID */

const withdrawId =
"#W" + Date.now();

/* DATE TIME */

const now =
new Date();

const dateTime =
now.toLocaleString();

/* NEW REQUEST */

const newWithdraw = {

id: withdrawId,

username: currentUser,

amount: amount,

number: number,

method: method,

status: "Pending",

time: dateTime,

createdAt: Date.now()

};

/* GET ALL */

let withdraws =
JSON.parse(
localStorage.getItem("withdraws")
) || [];

/* LATEST TOP */

withdraws.unshift(newWithdraw);

/* SAVE */

localStorage.setItem(
"withdraws",
JSON.stringify(withdraws)
);

alert("Withdraw Request Submitted");

/* RESET */

document.getElementById("amount").value = "";
document.getElementById("number").value = "";

}