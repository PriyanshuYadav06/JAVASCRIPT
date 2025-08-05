let userData = "";
const img = document.querySelector(".img");
const btn = document.querySelector(".btn");
btn.addEventListener("click", () => {
  fetch("https://dog.ceo/api/breeds/image/random")
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      console.log(data);
      img.src = data.message;
    });
});
XMLHttpRequest();
btn.addEventListener("click", () => {
  let xhr = new XMLHttpRequest();
  console.log(xhr);
  xhr.responseType = "json";
  xhr.addEventListener("load", () => {
    console.log(xhr.response);
    img.src = xhr.response.message;
  });
  xhr.open("GET", "https://dog.ceo/api/breeds/image/random");
  xhr.send();
});
