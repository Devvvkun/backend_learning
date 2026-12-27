const http = require('http');
const server = http.createServer((req,res) =>{
    // res.writeHead(200,{'Content-type' : 'text/plain'})
    // res.end("Helooo from raw text")
    res.writeHead(200 , {'Content-type' : 'text/html'})
    res.end('<h2> This is a test line </h2>')
});
server.listen(3000, ()=>{
    console.log('Server is running ok.......')
})