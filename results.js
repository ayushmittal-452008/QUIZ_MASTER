// Very Short Results Script (js/results.js)

// 1. Get Saved Data from localStorage
var userName = localStorage.getItem("userName");
var score = Number(localStorage.getItem("quizScore"));
var total = Number(localStorage.getItem("quizTotal"));
var category = localStorage.getItem("quizCategory");

if (userName === null) {
  userName = "Guest";
}
if (category === null) {
  category = "General";
}

// 2. Calculate Percentage
var percent = 0;
if (total > 0) {
  percent = Math.round((score / total) * 100);
}

// 3. Display Results
document.getElementById("resultUser").textContent = userName;
document.getElementById("scoreDisplay").textContent = score + " / " + total;
document.getElementById("percentDisplay").textContent = percent + "%";

var badge = document.getElementById("badgeDisplay");
if (percent >= 80) {
  badge.textContent = "Quiz Master!";
} else if (percent >= 50) {
  badge.textContent = "Good Effort!";
} else {
  badge.textContent = "Keep Practicing!";
}

// 4. Simple Summary in Review Box
document.getElementById("reviewContainer").innerHTML =
  "<p>You scored <strong>" + score + " out of " + total + "</strong> in <strong>" + category + "</strong>.</p>";

// 5. Simple Leaderboard Table
document.getElementById("leaderboardBody").innerHTML =
  "<tr class='current-user-row'><td>1</td><td>" + userName + " (You)</td><td>" + category + "</td><td>" + percent + "%</td></tr>" +
  "<tr><td>2</td><td>Aarav</td><td>html-css</td><td>100%</td></tr>" +
  "<tr><td>3</td><td>Priya</td><td>javascript</td><td>50%</td></tr>";
