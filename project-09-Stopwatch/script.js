let seconds = 0;

let timer = null;

function startWatch() {

    if (timer !== null) {
        return;
    }

    timer = setInterval(() => {

        seconds++;

        document.getElementById("time")
            .textContent = seconds;

    }, 1000);
}

function stopWatch() {

    clearInterval(timer);

    timer = null;
}

function resetWatch() {

    clearInterval(timer);

    timer = null;

    seconds = 0;

    document.getElementById("time")
        .textContent = seconds;
}