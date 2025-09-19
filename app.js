const btn = document.getElementById("btn");
const userId = document.getElementById("userId");
const id = document.getElementById("id");
const title = document.getElementById("title");
const body = document.getElementById("body");
btn.addEventListener("click", fetchApi);



async function fetchApi(){
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    console.log(data);
    userId.innerHTML = data.userId;
    console.log(data);
    id.innerHTML = data.id;
    console.log(data);
    title.innerHTML = data.title;
    console.log(data);
    body.innerHTML = data.body;
    console.log(data);

}