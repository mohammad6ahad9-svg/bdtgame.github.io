/* =========================
   ADMIN AUTH
========================= */

function checkAdminAuth() {

    const isAdminLoggedIn =
    sessionStorage.getItem("adminAuth");

    if (!isAdminLoggedIn) {

        const pass =
        prompt("Enter Admin Password:");

        if (pass === "admin123") {

            sessionStorage.setItem(
                "adminAuth",
                "true"
            );

        } else {

            alert("Wrong Password");

            document.body.innerHTML =
            "<h1 style='color:red;text-align:center;margin-top:100px;'>ACCESS DENIED</h1>";
        }
    }
}

checkAdminAuth();

/* =========================
   TAB SYSTEM
========================= */

function showTab(tabId){

    document
    .querySelectorAll(".tab")
    .forEach(tab => {

        tab.classList.remove("active");

    });

    document
    .getElementById(tabId)
    .classList.add("active");
}

/* =========================
   LOG SYSTEM
========================= */

function addLog(text){

    const logBox =
    document.getElementById("logBox");

    if(!logBox) return;

    const div =
    document.createElement("div");

    div.innerHTML =
    "✔ " + text;

    logBox.prepend(div);
}

/* =========================
   CRASH CONTROL
========================= */

function setCrashRange(){

    const min =
    parseFloat(
        document.getElementById("minCrash").value
    );

    const max =
    parseFloat(
        document.getElementById("maxCrash").value
    );

    if(
        isNaN(min) ||
        isNaN(max) ||
        min >= max
    ){

        alert("Invalid Range");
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

    document.getElementById(
        "crashStatus"
    ).innerHTML =
    `Crash Range:
    ${min.toFixed(2)}x -
    ${max.toFixed(2)}x`;

    addLog(
        `Crash Range ${min}x-${max}x`
    );
}

function randomMode(){

    localStorage.removeItem("minCrash");
    localStorage.removeItem("maxCrash");

    document.getElementById(
        "crashStatus"
    ).innerHTML =
    "Full Random Enabled";

    addLog("Random Mode Enabled");
}

/* =========================
   SLOT CONTROL
========================= */

function setSlotControl(){

    const chance =
    parseInt(
        document.getElementById("winChance").value
    );

    if(
        isNaN(chance) ||
        chance < 1 ||
        chance > 100
    ){

        alert("Enter 1-100");
        return;
    }

    localStorage.setItem(
        "slotWinChance",
        chance
    );

    document.getElementById(
        "slotStatus"
    ).innerHTML =
    `Current Win Chance: ${chance}%`;

    addLog(
        `Slot Chance ${chance}%`
    );
}

function resetSlotControl(){

    localStorage.setItem(
        "slotWinChance",
        30
    );

    document.getElementById(
        "slotStatus"
    ).innerHTML =
    "Current Win Chance: 30%";

    addLog(
        "Slot Reset"
    );
}

/* =========================
   USER LOAD
========================= */

function loadUsers(){

    const users =
    JSON.parse(
        localStorage.getItem("users")
    ) || [];

    const userList =
    document.getElementById("userList");

    userList.innerHTML = "";

    let totalBalance = 0;
    let totalBet = 0;

    users.forEach(user => {

        totalBalance +=
        parseFloat(user.balance || 0);

        totalBet +=
        parseFloat(user.totalBet || 0);

        userList.innerHTML += `

        <div class="user-card">

        <h3>${user.username}</h3>

        <p>
        Balance:
        ৳${parseFloat(user.balance || 0).toFixed(0)}
        </p>

        <p>
        Total Bet:
        ৳${parseFloat(user.totalBet || 0).toFixed(0)}
        </p>

        <p>
        Status:
        ${user.status || "active"}
        </p>

        <button
        class="action-btn red"
        onclick="banUser('${user.username}')">

        Ban

        </button>

        <button
        class="action-btn orange"
        onclick="suspendUser('${user.username}')">

        Suspend

        </button>

        </div>

        `;
    });

    document.getElementById(
        "totalUsers"
    ).innerHTML =
    users.length;

    document.getElementById(
        "totalBalance"
    ).innerHTML =
    `৳${totalBalance.toFixed(0)}`;

    document.getElementById(
        "totalBet"
    ).innerHTML =
    `৳${totalBet.toFixed(0)}`;
}

/* =========================
   BAN
========================= */

function banUser(username){

    let users =
    JSON.parse(
        localStorage.getItem("users")
    ) || [];

    let user =
    users.find(
        u => u.username === username
    );

    if(user){

        user.status = "banned";

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        loadUsers();

        addLog(
            `${username} banned`
        );
    }
}

/* =========================
   SUSPEND
========================= */

function suspendUser(username){

    let users =
    JSON.parse(
        localStorage.getItem("users")
    ) || [];

    let user =
    users.find(
        u => u.username === username
    );

    if(user){

        user.status = "suspended";

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        loadUsers();

        addLog(
            `${username} suspended`
        );
    }
}

/* =========================
   DEPOSIT REQUESTS
========================= */

function loadDepositRequests(){

    const requests =
    JSON.parse(
        localStorage.getItem("depositRequests")
    ) || [];

    const box =
    document.getElementById(
        "depositRequests"
    );

    box.innerHTML = "";

    requests.reverse().forEach((req,index)=>{

        box.innerHTML += `

        <div class="user-card">

        <h3>${req.username}</h3>

        <p>ID: ${req.id}</p>

        <p>
        Amount:
        ৳${parseFloat(req.amount).toFixed(0)}
        </p>

        <p>TRX: ${req.trxid}</p>

        <p>Date: ${req.time}</p>

        <p>Status: ${req.status}</p>

        </div>

        `;
    });
}

/* =========================
   WITHDRAW REQUESTS
========================= */

function loadWithdrawRequests(){

    const requests =
    JSON.parse(
        localStorage.getItem("withdrawRequests")
    ) || [];

    const box =
    document.getElementById(
        "withdrawRequests"
    );

    box.innerHTML = "";

    requests.reverse().forEach((req,index)=>{

        box.innerHTML += `

        <div class="user-card">

        <h3>${req.username}</h3>

        <p>ID: ${req.id}</p>

        <p>
        Amount:
        ৳${parseFloat(req.amount).toFixed(0)}
        </p>

        <p>Number: ${req.number}</p>

        <p>Date: ${req.time}</p>

        <p>Status: ${req.status}</p>

        </div>

        `;
    });
}

/* =========================
   START
========================= */

window.onload = () => {

    loadUsers();

    loadDepositRequests();

    loadWithdrawRequests();

};