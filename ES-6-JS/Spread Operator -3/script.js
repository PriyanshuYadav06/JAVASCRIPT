const num1=[1,2,3,4,5];
const num2=[6,7,8,9,10];
const Myname="Priyanshu Yadav";
const newArr=[...num1,...num2,...Myname];

console.log(newArr);
const user={
    name:"Priyanshu Yadav",
    age:22
}
const updatedUser={
    ...user,
    isStudent:true,
    Gender:"male",
    city:"Kolkata"
}


function add(){
    let sum =0;
    for(let i=0;i<arguments.length;i++){
        sum+=arguments[i];
    }
    return sum;
}
let arr=[1,2,3,4,5,6,7,8,9,10];
add(...arr);