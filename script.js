// ChatGPT assisted with the text-size toggle
// and DOM event listener.

const button = document.querySelector("#textButton");
const page = document.querySelector("html");

function changeTextSize() {
const enlarged = page.classList.toggle("large-text");

button.textContent = enlarged
? "Normal Text"
: "Increase Text Size";
}

button.addEventListener("click", changeTextSize);
