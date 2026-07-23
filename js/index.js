function startQuiz() {

    // Get the user's name
    let username = document.getElementById("username").value.trim();

    // Check if the name field is empty
    if (username === "") {
        alert("Please enter your name.");
        return;
    }

    // Go to the quiz page and pass the user's name
    window.location.href = "quiz.html?user=" + encodeURIComponent(username);

}