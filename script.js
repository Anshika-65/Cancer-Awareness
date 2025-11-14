async function loadQuote() {
try {
const res = await fetch("https://api.quotable.io/random");
const data = await res.json();
document.getElementById("quote").innerText = data.content;
} catch (e) {
document.getElementById("quote").innerText = "Failed to load quote.";
}
}
loadQuote();