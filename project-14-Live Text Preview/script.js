const liveInput = document.getElementById("liveInput");
const preview = document.getElementById("preview");

liveInput.addEventListener("input", () => {
  preview.textContent = liveInput.value.trim() === "" ? "Type Something..." : liveInput.value;
});