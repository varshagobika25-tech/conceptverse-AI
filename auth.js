// LOGIN VALIDATION

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        const savedUser = JSON.parse(
            localStorage.getItem("conceptVerseUser")
        );

        if (!email || !password) {
            message.textContent = "Please fill all fields!";
            return;
        }

        if (!savedUser) {
            message.textContent = "Please create an account first!";
            return;
        }

        if (
            email === savedUser.email &&
            password === savedUser.password
        ) {
            localStorage.setItem("loggedIn", "true");

            message.textContent = "Login successful!";

            window.location.href = "dashboard.html";
        } else {
            message.textContent = "Invalid email or password!";
        }
    });
}


// SIGNUP VALIDATION

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("signupEmail").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("signupMessage");

        if (!email || !password || !confirmPassword) {
            message.textContent = "Please fill all fields!";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            return;
        }

        const user = {
            email: email,
            password: password
        };

        localStorage.setItem(
            "conceptVerseUser",
            JSON.stringify(user)
        );

        message.textContent = "Signup successful! Please login.";

        setTimeout(function() {
            window.location.href = "login.html";
            window.location.href = "interest.html";
            window.location.href = "education.html";
        }, 1000);
    });
}


// FORGOT PASSWORD

const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {
    forgotPassword.addEventListener("click", function(event) {
        event.preventDefault();
        alert("Please contact support to reset your password.");
    });
}