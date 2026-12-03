// Very Short Login & Register Script (js/auth.js)

// 1. Register Form
var registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.onsubmit = function (e) {
    e.preventDefault();

    var name = document.getElementById("regName").value;
    var email = document.getElementById("regEmail").value;
    var pass = document.getElementById("regPassword").value;
    var confirmPass = document.getElementById("regConfirmPassword").value;
    var msg = document.getElementById("registerMessage");

    if (name === "" || email === "" || pass.length < 6) {
      msg.textContent = "Fill all fields (password min 6 chars).";
      msg.className = "error-msg";
    } else if (pass !== confirmPass) {
      msg.textContent = "Passwords do not match.";
      msg.className = "error-msg";
    } else {
      localStorage.setItem("userName", name);
      window.location.href = "login.html";
    }
  };
}

// 2. Login Form
var loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.onsubmit = function (e) {
    e.preventDefault();

    var email = document.getElementById("loginEmail").value;
    var pass = document.getElementById("loginPassword").value;
    var msg = document.getElementById("loginMessage");

    if (email === "" || pass.length < 6) {
      msg.textContent = "Enter valid email and 6+ char password.";
      msg.className = "error-msg";
    } else {
      window.location.href = "quiz.html";
    }
  };
}
