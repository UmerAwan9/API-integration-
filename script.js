const quote = document.getElementById("quote");
const author = document.getElementById("author");
const button = document.getElementById("btn");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const islamicQuotes = [
  {
    quote: "Do not lose hope, nor be sad.",
    author: "Quran 3:139"
  },
  {
    quote: "Indeed, with hardship comes ease.",
    author: "Quran 94:6"
  },
  {
    quote: "The best among you are those who have the best manners.",
    author: "Prophet Muhammad ﷺ"
  },
  {
    quote: "Speak good or remain silent.",
    author: "Prophet Muhammad ﷺ"
  },
  {
    quote: "Allah does not burden a soul beyond that it can bear.",
    author: "Quran 2:286"
  },
  {
    quote: "Patience is beautiful.",
    author: "Quran 12:18"
  },
  {
    quote: "Take account of yourselves before you are taken to account.",
    author: "Umar ibn Al-Khattab"
  },
  {
    quote: "Knowledge enlivens the soul.",
    author: "Ali ibn Abi Talib"
  }
];

function getQuote() {

  loading.innerText = "Loading...";
  error.innerText = "";

  setTimeout(() => {

    const random =
      islamicQuotes[Math.floor(Math.random() * islamicQuotes.length)];

    quote.innerText = `"${random.quote}"`;
    author.innerText = `— ${random.author}`;

    loading.innerText = "";

  }, 500);

}

button.addEventListener("click", getQuote);

getQuote();