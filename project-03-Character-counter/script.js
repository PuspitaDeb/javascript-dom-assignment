const text = document.getElementById("text");

text.addEventListener("input", () => {

    const value = text.value;

    document.getElementById("charCount").textContent =
        value.length;

    document.getElementById("wordCount").textContent =
        value.trim() === ""
            ? 0
            : value.trim().split(/\s+/).length;
});