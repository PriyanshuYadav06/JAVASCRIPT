//1. Array Destructuring
const numbers = [10,20,30,40,50];
// Without destructuring
let a = numbers[0];
let b = numbers[1];
console.log(a);
console.log(b);
// With destructuring
const [num1,num2,num3]=numbers;
console.log(num1,num2,num3)
// You can skip elements using commas
const [,,third,fourth]=numbers;
console.log(third,fourth)

//2. Object Destructuring
const person = { 
    name: "Priyanshu",
    age: 22,
    isStudent:true,
    city:"Kolkata",
    address:{
        state:"West Bengal",
        pin:712410
    }
 };
const {name,age,isStudent,city}=person;
console.log(name,age,city)
const {address}=person
console.log(address)
// You can assign properties to variables with different names:
const student = { fullName: "Rahul",marks: 95 };

const { fullName: name2, marks: score } = student;

console.log(name2); // Rahul
console.log(score); // 95

//Function Destructuring
function intro(UserObj){
    const {name,age,city}=UserObj;
    console.log(name,age,city)
}
intro(person)