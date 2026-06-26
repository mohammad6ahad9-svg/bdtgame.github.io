const currentUser =
localStorage.getItem("currentUser");

let withdraws =
JSON.parse(
localStorage.getItem("withdraws")
) || [];

const container =
document.getElementById("historyContainer");

/* USER DATA */

let myWithdraws =
withdraws.filter(
item => item.username === currentUser
);

/* LATEST TOP */

myWithdraws.sort(
(a,b) => b.createdAt - a.createdAt
);

/* SHOW */

if(myWithdraws.length === 0){

container.innerHTML =
"<h2>No Withdraw History</h2>";

}else{

myWithdraws.forEach(item=>{

const card =
document.createElement("div");

card.className =
"history-card";

card.innerHTML = `

<h3>${item.id}</h3>

<p>Amount: ৳${item.amount}</p>

<p>Method: ${item.method}</p>

<p>Number: ${item.number}</p>

<p>Status: ${item.status}</p>

<p>${item.time}</p>

`;

container.appendChild(card);

});

}