// import http from 'http';
// const server=http.createServer((req,res)=>{
//     console.log(req.method);
//     if(req.url==="/users"){
//         res.writeHead(200,{"Context-Type":"application/json"});
//         res.end(JSON.stringify({name:"thub"}))
//     }else{
//         res.writeHead(200,{"Context-Type":"text/plain"});
//         res.end("Hello this is from backend")
//     }
// })
// server.listen(7007,()=>{
//     console.log(`server running at port ${7007}`)
// });


import express from 'express';
const app=express();
app.get('/users',(req,res)=>{
    res.send("Hello")
})
app.get('/get',(req,res)=>{
    res.send({Name:"MAdhu"})
})
app.listen(9000,()=>{
    console.log("Server 9000")
})
// npm i -g nodemon