const quote=document.getElementById("quote");
const author=document.getElementById("author");
const button=document.getElementById("button");
button.addEventListener("click",function(){

    fetch("https://www.drivebird.com/api/quotes/random")
.then(response => response.json() )
.then(data =>{
    quote.style.opacity="0";
     author.style.opacity="0";

    setTimeout(()=>{
    quote.textContent=data.data[0].quote;
    author.textContent=data.data[0].author;
    quote.style.opacity="1";
    author.style.opacity="1";}, 300);
})});

