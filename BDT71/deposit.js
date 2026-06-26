/* LOGIN CHECK */

const currentUser =
localStorage.getItem("currentUser");

if(!currentUser){

window.location.href =
"login.html";

}

/* SUBMIT DEPOSIT */

function submitDeposit(){

const amount =
parseFloat(
document.getElementById("amount").value
);

const senderNumber =
document.getElementById("number").value;

const trxid =
document.getElementById("trxid").value;

/* VALIDATION */

if(
isNaN(amount) ||
amount <= 0
){

alert("Enter valid amount");
return;

}

if(senderNumber === ""){

alert("Enter sender number");
return;

}

if(trxid === ""){

alert("Enter transaction id");
return;

}

/* UNIQUE ID */

const depositId =
"#D" + Date.now();

/* DATE TIME */

const now =
new Date();

const dateTime =
now.toLocaleString();

/* NEW REQUEST */

const newDeposit = {

id: depositId,

username: currentUser,

amount: amount,

number: senderNumber,

trxid: trxid,

status: "Pending",

time: dateTime,

createdAt: Date.now()

};

/* GET ALL */

let deposits =
JSON.parse(
localStorage.getItem("deposits")
) || [];

/* LATEST TOP */

deposits.unshift(newDeposit);

/* SAVE */

localStorage.setItem(
"deposits",
JSON.stringify(deposits)
);

alert("Deposit Request Submitted");

/* RESET */

document.getElementById("amount").value = "";
document.getElementById("number").value = "";
document.getElementById("trxid").value = "";

}