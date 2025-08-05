const btn = document.querySelector(".btn");
const btnn = document.querySelector(".btnn");
const x = new Promise((resolve, reject) => {
  btn.addEventListener("click", () => {
    resolve(200);
  });
  btnn.addEventListener("click", () => {
    reject(400);
  });
});
// x.then((data) => {
//   console.log("Sucess:",data);
// });
// x.catch((err) => {
//   console.log("Error:",err);
// });
// x.finally(()=>{
//     console.log("Finally");
// })


//.then itself return promise
x.then((data)=>{
    console.log("Sucess",data);
    return 10;
}).then((data)=>{
    console.log("Sucess2",data);
})