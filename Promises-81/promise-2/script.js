function makeRequest(method,url){
    const xhr=new XMLHttpRequest();
    xhr.responseType="json";
    const promise=new Promise((resolve,reject)=>{
        xhr.addEventListener("load",()=>{
            resolve(xhr.response);
        })
        xhr.addEventListener("error",()=>{
            reject("Reject");
        })
    })
    xhr.open(method,url,true);
    xhr.send();
    return promise;
}

makeRequest("GET","https://dummyjson.com/users")
        .then((data)=>{
            return makeRequest("GET",`https://dummyjson.com/posts/user/${data.users[0].id}`);
        }).then((data)=>{
            return   makeRequest("GET",`https://dummyjson.com/comments/post/${data.posts[0].id}`);
        }).then((data)=>{
           return  makeRequest("GET",`https://dummyjson.com/users/${data.comments[0].user.id}`);
        }).then((data)=>{
            console.log(data);
        }).catch((data)=>{
            console.log(data);
        })
