// ওটিপি ভেরিফিকেশনের জন্য গ্লোবাল ভেরিয়েবল
let generatedOTP = "";
let matchedUserEmail = ""; 

/* ==========================================
   ১. রেজিস্ট্রেশন ফাংশন (REGISTER)
   ========================================== */
function register() {
    const username = document.getElementById("regUser").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPass").value;

    // খালি ঘর চেক
    if (username === "" || email === "" || password === "") {
        alert("❌ Fill all fields");
        return;
    }

    // ইমেইল ফরম্যাট ভ্যালিডেশন
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("❌ Please enter a valid email address");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // ইউজারনেম বা ইমেইল অলরেডি ডাটাবেজে আছে কিনা চেক
    let exists = users.find(u => u.username.toLowerCase() === username.toLowerCase() || (u.email && u.email.toLowerCase() === email.toLowerCase()));

    if (exists) {
        alert("❌ User or Email already exists");
        return;
    }

    // নতুন ইউজার ডাটা পুশ
    users.push({
        username: username,
        email: email,
        password: password,
        balance: 13
    });

    localStorage.setItem("users", JSON.stringify(users));
    alert("✅ Account Created");
    window.location = "login.html";
}

/* ==========================================
   ২. লগইন ফাংশন (LOGIN)
   ========================================== */
function login() {
    const username = document.getElementById("loginUser").value.trim();
    const password = document.getElementById("loginPass").value;

    if (username === "" || password === "") {
        alert("❌ Fill all fields");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // ইউজারনেম এবং পাসওয়ার্ড ম্যাচিং
    let user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        alert("❌ Invalid login");
        return;
    }

    /* সেশন সেভ */
    localStorage.setItem("currentUser", username);
    alert("✅ Login success");
    window.location.href = "dashboard.html";
}

/* ==========================================
   ৩. লগআউট ফাংশন (LOGOUT)
   ========================================== */
function logout() {
    localStorage.removeItem("currentUser");
    window.location = "login.html";
}

/* ==========================================
   ৪. ওটিপি পাঠানোর ফাংশন (SEND OTP)
   ========================================== */
function sendOTP() {
    const emailInput = document.getElementById("email").value.trim();

    if (emailInput === "") {
        alert("❌ Enter email first");
        return;
    }

    // সঠিক 'users' কী থেকে ডেটা লোড করা হলো
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.length === 0) {
        alert("❌ No accounts registered yet");
        return;
    }

    // ইনপুট দেওয়া ইমেইলটি ইউজার লিস্টে আছে কিনা চেক
    const matchedUser = users.find(u => u.email && u.email.toLowerCase() === emailInput.toLowerCase());

    if (!matchedUser) {
        alert("❌ Email not matched / No account found");
        return;
    }

    // গ্লোবাল ভ্যারিয়েবলে ইমেইল সেভ রাখা হচ্ছে রিসেটের জন্য
    matchedUserEmail = matchedUser.email;

    // ৬ ডিজিটের ওটিপি জেনারেট
    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();

    // EmailJS দিয়ে ইমেইল পাঠানো
    emailjs.send(
        "service_wttin9y",
        "template_xoxil49",
        {
            to_email: emailInput,
            otp: generatedOTP
        }
    )
    .then(() => {
        alert("✅ OTP sent to Gmail");
        showSection("otpSection"); // forgot.html এর ওটিপি সেকশন ওপেন হবে
    })
    .catch((err) => {
        console.error(err);
        alert("❌ Email failed");
    });
}

/* ==========================================
   ৫. ওটিপি ভেরিফাই ফাংশন (VERIFY OTP)
   ========================================== */
function verifyOTP() {
    const otp = document.getElementById("otpInput").value.trim();

    if (otp === "") {
        alert("❌ Enter OTP");
        return;
    }

    if (otp === generatedOTP) {
        alert("✅ OTP Verified");
        showSection("resetSection"); // forgot.html এর নিউ পাসওয়ার্ড সেকশন ওপেন হবে
    } else {
        alert("❌ Wrong OTP");
    }
}

/* ==========================================
   ৬. পাসওয়ার্ড রিসেট ফাংশন (RESET PASSWORD)
   ========================================== */
function resetPassword() {
    const newPass = document.getElementById("newPass").value;

    if (newPass === "") {
        alert("❌ Enter new password");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    
    // নির্দিষ্ট ইমেইলের ইউজারের ইনডেক্স খুঁজে বের করা
    let userIndex = users.findIndex(u => u.email && u.email.toLowerCase() === matchedUserEmail.toLowerCase());

    if (userIndex !== -1) {
        // পাসওয়ার্ড আপডেট
        users[userIndex].password = newPass;

        // লোকালস্টোরেজে নতুন ডেটা পুশ
        localStorage.setItem("users", JSON.stringify(users));

        alert("✅ Password Reset Successful");
        window.location.href = "login.html";
    } else {
        alert("❌ Something went wrong. Please try again.");
        window.location.reload();
    }
}