// Random Quote Generator Function
function generateQuote() {
    const quotes = [
        {
            quote: '“All you have to decide is what to do with the time that is given to you.”',
            author: "Gandalf",
            portrait: "images/gandalf.jpg"
        },
        {
            quote: '"Not all those who wander are lost."',
            author: "Bilbo Baggins",
            portrait: "images/bilbo_baggins.jpg"
        },
        {
            quote: '"Deeds will not be less valiant because they are unpraised."',
            author: "Aragorn",
            portrait: "images/aragorn.jpg"
        },
        {
            quote: '“It is useless to meet revenge with revenge. It will heal nothing.”',
            author: "Frodo Baggins",
            portrait: "images/frodo_baggins.png"
        },
        {
            quote: '“Even the smallest person can change the course of the future.”',
            author: "Galadriel",
            portrait: "images/galadriel.png"
        },
        {
            quote: '“If more of us valued food and cheer and song above hoarded gold, it would be a merrier world.”',
            author: "Thorin Oakenshield",
            portrait: "images/thorin_oakenshield.jpeg"
        }
    ];

    let arrayIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("quotation").innerHTML = quotes[arrayIndex].quote;
    document.getElementById("author").innerHTML = quotes[arrayIndex].author;
    document.getElementById("portrait").src = quotes[arrayIndex].portrait;
}

window.onload = function () {
    generateQuote();
    document.getElementById("generate").addEventListener('click', generateQuote);
}