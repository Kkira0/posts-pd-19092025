const btn = document.getElementById("btn");
const userId = document.getElementById("userId");
const id = document.getElementById("id");
const title = document.getElementById("title");
const body = document.getElementById("body");
const ievade = document.getElementById("ievade");
const status = document.getElementById("status");
const limit = document.getElementById("limit");
btn.addEventListener("click", fetchApi);





async function fetchApi(limit = 5){
    status.textContent = "Loading ..";
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=$(limit)");
    const data = await res.json();
    const post = data[1];

    userId.innerHTML = post.userId;
    id.innerHTML = post.id;
    title.innerHTML = post.title;
    body.innerHTML = post.body;
    status.textContent = "Gatavs";
   
}

