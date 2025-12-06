// function getUserEmail(email){
//     return new Promise((resolve,reject)=>{
//         console.log("User email is ",email);
//         resolve({name:"sarayu"})
//     })

// const { reject } = require("async")


    
// };
// function getUserName(name){
//     return new Promise((resolve,reject)=>{
//      console.log("User Name is ",name);
//       resolve({status:"success"})
//     })
// }
// function showLoginStatus(status){
//     return new Promise((resolve,reject)=>{
//        console.log("Login Status is",status);
//        resolve({status:"success"});
//     })
// }

// getUserEmail("allampallisarayu64@gmail.com").then((result)=>{
//     return getUserName(result.name)
// }).then((result)=>{
//     return showLoginStatus(result.status)
// }).then((result)=>console.log(result)).catch((error)=>{
//     console.log(error);
// });

// const promise = new Promise((resolve, reject) => {
//     if(true){
//         resolve("success");
//     }
//     else{
//         reject("failure");
//     }
// })
// promise.then((result) => {
//     console.log("success");
// })
// .catch((error) => {
//     console.log("failure");
// });

function getUserroll(rollid){
    return new Promise((resolve,reject)=>{
        console.log("rollNumber:",rollid)
        resolve({Name:"Madhuri"})
    })
}
function getUserName(Name){
    return new Promise((resolve,reject)=>{
        console.log("Name:",Name)
         resolve({CGPA:8.6})
        
    })
}
function getClgName(CGPA){
    return new Promise((resolve,reject)=>{
        console.log("COLLEGE:",CGPA)
        if(CGPA>9){
            console.log("Eligible")
        }
        else{
            console.log("Not eligible")
        }
    })
}
getUserroll("23A91A0510").then((result)=>{
    return getUserName(result.Name)
})
.then((result)=>{
    return getClgName(result.CGPA)
})
.then((result)=>{
    console.log(result)
})
.catch((error)=>{
    console.log("Error")
})
const promise = new Promise((resolve, reject) => {
    if(false){
        resolve("success");
    }
    else{
        reject("failure");
    }
})
promise.then((result) => {
    console.log("success");
})
.catch((error) => {
    console.log("failure");
});