const user = {
    profile: {
      name: "Priyanshu"
    },
    greet:()=>{
        return "Hello"
    }
  };

console.log(user.profile?.name);  // "Priyanshu"
console.log(user.profile?.age);   // undefined
console.log(user.address?.city);  // undefined (No error)
console.log(user.greet?.());