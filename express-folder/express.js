const express=require('express');
const app=express();

app.get('/',(req,res)=>{
    res.status(200).send("hello express app");
})

app.listen(3000,(req,res)=>{
    console.log("server is listening on the port 3000");
})