// Blocking js engine main thread


// const startTime=Date.now();
// let currentTime=startTime;
// while(startTime+5000 > currentTime){
//     currentTime=Date.now();
// }


// if false ->we call the  function synchronously and thats why main thread is getting blocked for fraction of sec.
const img=document.querySelector(".img");
let xhr=new XMLHttpRequest();
console.log(xhr.response);
xhr.open("GET","https://dog.ceo/api/breeds/image/random",false);
xhr.addEventListener("load",()=>{
    console.log(JSON.parse(xhr.response).message);
    img.src=JSON.parse(xhr.response).message;
})
xhr.send();
