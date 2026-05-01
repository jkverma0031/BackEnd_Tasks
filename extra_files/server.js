// const http = require('http')
// const serv = http.createServer((req, res) => {
//     console.log(req);
//     res.end("welcome to server node js");

// });

// serv.listen(8000, "localhost", ()=>{
//     console.log("Server is listening on http://localhost:8000");
// })
// serv.listen(8000, "localhost", (err)=>{
//     if(err)console.log(err)
//     console.log("Server is listening on http://localhost:8000");
// })

// ---------------------------------------------------------------------------------------
// const http = require('http');
// const fs = require('fs');


// http.createServer((req, res) => {
    
    //     res.setHeader("Access-Control_allow_Origin", "*");
    //     res.setHeader("Name", "New_custom_local_server");
    //     res.setHeader("section", "FC2");
//     res.setHeader("class", "backend");
//     res.write("Server Started successfully");
//     res.end();

// }).listen(8000, "localhost", ()=>{
//     console.log("Server is listening on http://localhost:8000");
// });

// ---------------------------------------------------------------------------------------
const http = require('http');
const fs = require('fs');


http.createServer((req, res) => {
    if(req.url === '/favicon.ico'){
        res.writeHead(204);
        res.end();
        return;
    }
    const date = new Date();
    fs.appendFile("log.txt", `${date}: New Request recorded\n`,(err)=>{
        if(err)console.log("There is an error to generate log file");
    });
}).listen(8000, "localhost", ()=>{
    console.log("Server is listening on http://localhost:8000");
});


// favicon icon creates another request so the log file is appended two times




