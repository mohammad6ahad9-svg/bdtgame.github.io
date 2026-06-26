const historyBox = document.getElementById("historyBox");
const currentUser = localStorage.getItem("currentUser");

// মেইন স্টোরেজ থেকে সব রিকোয়েস্ট আনা হলো
let allRequests = JSON.parse(localStorage.getItem("depositRequests")) || [];
let isUpdated = false;

// আইডি মিসিং অথবা ফিক্সড নম্বর থাকলে অটো-জেনারেট করবে
allRequests.forEach(req => {
    if (!req.id || req.id === "000000" || req.id === "N/A") {
        const randomDigits = Math.floor(100000 + Math.random() * 900000);
        req.id = "DP-" + randomDigits;
        isUpdated = true;
    }
});

// লোকালস্টোরেজ আপডেট
if (isUpdated) {
    localStorage.setItem("depositRequests", JSON.stringify(allRequests));
}

// শুধুমাত্র বর্তমান ইউজারের ডাটা ফিল্টার
let requests = allRequests.filter(r => r.username === currentUser);

if(requests.length === 0){
    historyBox.innerHTML = "<p>No Deposit History</p>";
} else {
    // নতুন রিকোয়েস্টগুলো আগে দেখানোর জন্য সর্ট করা হলো
    requests.sort((a, b) => new Date(b.time) - new Date(a.time));

    requests.forEach(req => {
        let color = "#ffcc00";

        if(req.status === "approved"){
            color = "#00ff99";
        }

        if(req.status === "rejected"){
            color = "#ff3b3b";
        }

        historyBox.innerHTML += `
        <div class="history-card">
            <h3>#${req.id}</h3>
            <p>
            Amount:
            ৳${parseFloat(req.amount).toFixed(0)}
            </p>
            <p>
            TRX ID:
            ${req.trxid}
            </p>
            <p>
            Time:
            ${req.time || "N/A"}
            </p>
            <p style="color:${color};font-weight:700;">
            ${req.status}
            </p>
        </div>
        `;
    });
}