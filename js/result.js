// Read values from URL
let params = new URLSearchParams(window.location.search);

let username = params.get("user");
let score = params.get("score");

// Show score
document.getElementById("result").innerHTML =
username + ", you scored " + score + " out of 5.";

// Performance message
if (score == 5) {
    document.getElementById("message").innerHTML =
    "Excellent! Perfect score! 🎉";
}
else if (score >= 3) {
    document.getElementById("message").innerHTML =
    "Good job! Keep practicing.";
}
else {
    document.getElementById("message").innerHTML =
    "Keep learning. You'll improve!";
}