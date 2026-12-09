const url = "https://catfact.ninja/fact";
const btn = document.getElementById("btn");
const jokeElement = document.getElementById("joke");
const getfct = async ()=>{
let response = await fetch(url);
console.log(response);
let data = await response.json();
jokeElement.textContent = data.fact;
}
btn.addEventListener("click", getfct);