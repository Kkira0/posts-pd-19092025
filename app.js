const btn = document.getElementById("btn");
const userId = document.getElementById("userId");
const id = document.getElementById("id");
const title = document.getElementById("title");
const body = document.getElementById("body");
const ievade = document.getElementById("ievade");
const status = document.getElementById("status");
btn.addEventListener("click", fetchApi);





async function fetchApi(){
    status.textContent = "";
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    const post = data[1];

    userId.innerHTML = post.userId;
    id.innerHTML = post.id;
    title.innerHTML = post.title;
    body.innerHTML = post.body;
    status.textContent = "Gatavs";
   
}

