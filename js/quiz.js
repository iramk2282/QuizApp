// Read the user's name from the URL
let params = new URLSearchParams(window.location.search);
let username = params.get("user");

// Display welcome message
document.getElementById("welcome").innerHTML = "Welcome, " + username + "!";

// Submit Quiz
function submitQuiz() {

    let score = 0;

    // Correct answers
    let answers = {
        q1: "a",
        q2: "a",
        q3: "b",
        q4: "a",
        q5: "b"
    };

    // Check all questions
    for (let question in answers) {

        let selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected && selected.value === answers[question]) {
            score++;
        }
    }

    // Go to result page
    window.location.href =
        "result.html?user=" +
        encodeURIComponent(username) +
        "&score=" +
        score;
}