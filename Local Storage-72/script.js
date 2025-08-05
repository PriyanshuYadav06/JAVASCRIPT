const nameEle=document.querySelector(".name");
const nameInput = document.querySelector(".input");
const ageEle=document.querySelector(".age");
const ageInput=document.querySelector(".input-age");

// changin name dynaically using local storage;
// Method1=>not recommended
// nameEle.innerText=localStorage.MyName;
// nameInput.addEventListener("input", (e) => {
//    localStorage.MyName=e.target.value;
//    nameEle.innerText=localStorage.MyName;
// });

// Method-2
// nameEle.innerText=localStorage.getItem("MyName");

// nameEle.innerText=localStorage.getItem("Myname");
// nameInput.addEventListener("input", (e) => {
//     localStorage.setItem("Myname",e.target.value);
//     nameEle.innerText=localStorage.getItem("Myname");
    
//  });
//  ageEle.innerText=localStorage.getItem("age");
//  ageInput.addEventListener("input",(e)=>{
//     localStorage.setItem("age",e.target.value);
//     ageEle.innerText=localStorage.getItem("age");
//  })

 // for storing objects;)
 const myData={
    name:"",
    age:""
 }
const savedData=JSON.parse(localStorage.getItem("myData")) || {}
if(savedData.name){
    nameEle.innerText=savedData.name;
}
if(savedData.age){
    ageEle.innerText=savedData.age;
}
// nameEle.innerText=savedData.name;
// ageEle.innerText=savedData.age;
nameInput.addEventListener("input",(e)=>{
    myData.name=e.target.value;
    localStorage.setItem("myData",JSON.stringify(myData));
    nameEle.innerText=e.target.value;
 })
ageInput.addEventListener("input",(e)=>{
    myData.age=e.target.value;
    localStorage.setItem("myData",JSON.stringify(myData));
    ageEle.innerText=e.target.value;
 })


 //Note:- localstoarge.clear()->delte all data in once;
 // localStorage.removeItem("myData") -> delete only one data at a time;