
// API helper: sends requests to Flask
async function api(method, url, body) {
    const options = {
        method,
        headers: {}
    };

    if (body !== undefined) {
        options.headers["Content-Type"] = "application/json";
        options.body = JSON.stringify(body);
    }

    try {
        const response = await fetch(url, options);
        const data = await response.json().catch(() => null);

        return {
            ok: response.ok,
            status: response.status,
            data
        };

    } catch (error) {
        return {
            ok: false,
            status: 0,
            data: {
                error: "Cannot reach the server. Please check your connection."
            }
        };
    }
}


// Get a readable error message
function errorText(data) {
    if (data && typeof data.error === "string") {
        return data.error;
    }

    if (data && data.errors) {
        return Object.values(data.errors).join(" ");
    }

    return "Something went wrong. Please try again.";
}


// HTML elements
const nextButton = document.getElementById("next");
const copyButton = document.getElementById("copy");

const message = document.getElementById("message");
const historyList = document.getElementById("history");

const quoteBox = document.getElementById("quote");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");

const emptyQuote = document.getElementById("empty-quote");
const historyEmpty = document.getElementById("history-empty");
const historyCount = document.getElementById("history-count");


// Current quote
let currentQuote = null;


// Display a quote
function showQuote(quote) {
    if (
        !quote ||
        typeof quote.text !== "string" ||
        typeof quote.author !== "string"
    ) {
        return;
    }

    currentQuote = quote;

    quoteText.textContent = quote.text;
    quoteAuthor.textContent = quote.author;

    quoteBox.hidden = false;
    emptyQuote.hidden = true;

    copyButton.disabled = false;
}


// Display quote history
function showHistory(quotes) {
    historyList.replaceChildren();

    const validQuotes = Array.isArray(quotes) ? quotes.slice(0, 10) : [];

    validQuotes.forEach((quote, index) => {

        const li = document.createElement("li");

        const number = document.createElement("span");
        number.className = "history-number";
        number.textContent = `QUOTE ${String(index + 1).padStart(2, "0")}`;

        const text = document.createElement("span");
        text.className = "history-text";
        text.textContent = quote.text || "";

        const author = document.createElement("small");
        author.textContent = "— " + (quote.author || "Unknown");

        li.append(number, text, author);

        historyList.appendChild(li);
    });

    historyCount.textContent = validQuotes.length;

    historyEmpty.hidden = validQuotes.length !== 0;
}


// Display message
function showMessage(text, isError = false) {
    message.textContent = text;
    message.className = isError ? "message error" : "message";
}


// Fetch a new quote
async function getQuote() {

    nextButton.disabled = true;

    const buttonText = nextButton.querySelector(".button-text");
    buttonText.textContent = "Finding inspiration...";

    showMessage("");

    const result = await api("GET", "/api/quote");

    if (result.ok && result.data && result.data.quote) {

        showQuote(result.data.quote);

        showHistory(result.data.history);

        showMessage("A little inspiration, just for you. ✨");

    } else {

        showMessage(errorText(result.data), true);

        // Keep displaying history even when the API fails
        if (result.data && Array.isArray(result.data.history)) {
            showHistory(result.data.history);
        }
    }

    nextButton.disabled = false;
    buttonText.textContent = "Discover a quote";
}


// Load saved history when the page opens
async function loadHistory() {

    const result = await api("GET", "/api/history");

    if (result.ok && Array.isArray(result.data)) {

        showHistory(result.data);

    } else {

        showMessage(errorText(result.data), true);
    }
}


// Copy the current quote
async function copyQuote() {

    if (!currentQuote) {
        return;
    }

    const textToCopy =
        `"${currentQuote.text}"\n— ${currentQuote.author}`;

    try {

        await navigator.clipboard.writeText(textToCopy);

        copyButton.innerHTML = "✓ Copied!";

        setTimeout(() => {
            copyButton.innerHTML = "<span>▢</span> Copy quote";
        }, 1800);

    } catch (error) {

        showMessage("Unable to copy. Please select the quote manually.", true);
    }
}


// Button events
nextButton.addEventListener("click", getQuote);

copyButton.addEventListener("click", copyQuote);


// Load history automatically
loadHistory();
