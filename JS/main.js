
var allQuotes = [
    {
        theQuote:  " “A room without books is like a body without a soul.” ",
        theAuthor: "― Marcus Tullius Cicero",
    },
    {
        theQuote : "“Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.”" ,
        theAuthor : "― Bernard M. Baruch",
    },
    {
        theQuote: "“Be the change that you wish to see in the world.”",
        theAuthor:"― Mahatma Gandhi",
    },
    {
        theQuote: "“A friend is someone who knows all about you and still loves you.”",
        theAuthor:"― Elbert Hubbard",
    },
    {
        theQuote: "“Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that.”",
        theAuthor:"― Martin Luther King ",
    },
    {
        theQuote: "“I am so clever that sometimes I don't understand a single word of what I am saying.”",
        theAuthor:"― Oscar Wilde,",
    },
    {
        theQuote: "“It does not do to dwell on dreams and forget to live.”",
        theAuthor:"― J.K. Rowling",
    },
    {
        theQuote: "“We are all in the gutter, but some of us are looking at the stars.”",
        theAuthor:"― Oscar Wilde",
    },
    {
        theQuote: "“The fool doth think he is wise, but the wise man knows himself to be a fool.”",
        theAuthor:"― William Shakespeare",
    },
    {
        theQuote: "“Yesterday is history, tomorrow is a mystery, today is a gift of God, which is why we call it the present.”",
        theAuthor:"― Bill Keane",
    },
    {
        theQuote: "“It is never too late to be what you might have been.”",
        theAuthor:"― George Eliot",
    },

];

function show(){
    var num = Math.floor( Math.random() * allQuotes.length );
    var quote = allQuotes[num].theQuote;
    var author = allQuotes[num].theAuthor;

    document.getElementById("quote").innerHTML = quote;
    document.getElementById("author").innerHTML = author;
}