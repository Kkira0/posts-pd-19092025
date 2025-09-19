const btn = document.getElementById("btn");



async function fetchApi(){
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();

}