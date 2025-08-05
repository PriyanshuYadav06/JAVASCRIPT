//Function Declaration
function greet() {
    console.log("Hello, world!");
  }
greet(); // ✅ Can be called before declaration
//Function Expression
const greet=function(){
    console.log("hello"); // ✅ Works after definition
}
greet();
//Arrow Function Expression
const greet=()=>{
    console.log("hello"); // ✅ Works after definition
}
greet();