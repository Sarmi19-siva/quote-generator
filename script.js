function generateQuote(){

let quotes = [

"Success is not final, failure is not fatal.",
"Believe you can and you're halfway there.",
"Do something today that your future self will thank you for.",
"Dream big and dare to fail.",
"Small progress is still progress."

];

let random = Math.floor(Math.random()*quotes.length);

document.getElementById("quote").innerText = quotes[random];

}