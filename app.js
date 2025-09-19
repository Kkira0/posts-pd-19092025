const btn = document.getElementById("btn");
const userId = document.getElementById("userId");
const id = document.getElementById("id");
const title = document.getElementById("title");
const body = document.getElementById("body");
btn.addEventListener("click", fetchApi);



async function fetchApi(){
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    const post = data[0];
    console.log(data);
    userId.innerHTML = post.userId;
    console.log(data);
    id.innerHTML = post.id;
    console.log(data);
    title.innerHTML = post.title;
    console.log(data);
    body.innerHTML = post.body;
    console.log(data);

}

