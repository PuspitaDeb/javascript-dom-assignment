const quotes = [

    "Success is the sum of small efforts repeated daily.",

    "Believe in yourself and all that you are.",

    "Dream big and dare to fail.",

    "Do something today your future self will thank you for.",

    "The harder you work, the luckier you get."

];

function generateQuote(){

    const randomIndex =
        Math.floor(
            Math.random() * quotes.length
        );

    document.getElementById("quote").textContent =
        quotes[randomIndex];
}