function generateQuote(){

let quotes = [
"Believe in yourself",
"Never give up",
"Success comes with hard work",
"Dream big and work hard"
];

let random = Math.floor(Math.random() * quotes.length);

document.getElementById("quote").innerText = quotes[random];

}