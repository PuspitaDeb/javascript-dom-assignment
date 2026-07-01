function randomColor() {

    return "#" +
        Math.floor(
            Math.random() * 16777215
        ).toString(16);
}

function generateGradient() {

    const color1 = randomColor();
    const color2 = randomColor();

    const gradient =
        `linear-gradient(to right, ${color1}, ${color2})`;

    document.body.style.background = gradient;

    document.getElementById("cssCode").textContent =
        `background: ${gradient};`;
}