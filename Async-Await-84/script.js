async function myFunction(){
   let response = await fetch("https://dummyjson.com/users");
   let data = await response.json();
   return data;
}
myFunction().then((data)=>{
    console.log(data);
})