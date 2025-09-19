const btn = document.getElementById("btn");
const userId = document.getElementById("userId");
const id = document.getElementById("id");
const title = document.getElementById("title");
const body = document.getElementById("body");
btn.addEventListener("click", fetchApi);



async function fetchApi(){
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();

}