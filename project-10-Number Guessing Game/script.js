const randomNumber =
    Math.floor(Math.random() * 100) + 1;

function checkGuess() {

    const guess =
        Number(
            document.getElementById("guess").value
        );

    const result =
        document.getElementById("result");

    if (guess > randomNumber) {

        result.textContent = "Too High";

    } else if (guess < randomNumber) {

        result.textContent = "Too Low";

    } else {

        result.textContent = "Correct Answer 🎉";
    }
}