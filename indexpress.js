const express = require('express');
const app = express();
// Route 
app.get('/', (req,res) =>{
    res.send("Sexyyyyyyyyyy");
})
app.get('/:username',(req,res)=>{
    res.send(`Hello from ${req.params.username}`)
})
app.listen(42042)