function makeRequest(method,url,callback){
    const xhr=new XMLHttpRequest();
    xhr.responseType="json";
    xhr.addEventListener("load",()=>{
        callback(xhr.response);
    })
    xhr.open(method,url,true);
    xhr.send();
}
// CALL-BACK-HELL
// makeRequest("GET","https://dummyjson.com/users",(DATA)=>{
//     console.log(DATA.users[0].id);
//     makeRequest("GET",`https://dummyjson.com/posts/user/${DATA.users[0].id}`,(DATA)=>{
//         console.log(DATA.posts[0].id);
//          makeRequest("GET",`https://dummyjson.com/comments/post/${DATA.posts[0].id}`,(DATA)=>{
//             console.log(DATA.comments[0].user.id);
//               makeRequest("GET",`https://dummyjson.com/users/${DATA.comments[0].user.id}`,(DATA)=>{
//                 console.log(DATA);
//               })
//          })
//     }); 
// });