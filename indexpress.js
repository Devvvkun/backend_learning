const express = require('express');
const app = express();
app.set("view engine" , "ejs")

app.get("/", (req,res)=>{
    res.render("index", {name : "Himanshu"})
})
// Route 
// app.get('/', (req,res) =>{
//     res.send("Sexyyyyyyyyyy");
// })
// app.get('/:username',(req,res)=>{
//     res.send(`Hello from ${req.params.username}`)
// })
app.listen(42042)