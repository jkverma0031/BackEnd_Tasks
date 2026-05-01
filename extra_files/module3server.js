const http = require("http")
const fs = require("fs")
const url = require("url")


const address = "https://www.dummyhost.com/search?name=dummy";

const Http = http.createServer((req, res)=>{
    res.end("Welcome to Module3server");
    const dat = new Date();
    fs.appendFile("module3serverlog.txt", `At [${date}]: ${url.path}\n`);
    switch(url.pathname)
    {
        case '/':
            res.end("welcome to home page.");
            break;
        case '/about':
            res.end("Welcome to about page.");
            break;
        case '/contactus':
            res.end("Welcome to contact us page");
            break;
        default:
            res.end("Error occured");
            break
    }
    
});

Http.listen(3000, "module3server", ()=>{console.log("Server created at http://localhost:8000")});




// require url, http, fs
//  create server and listen
//  after server initialization, generate logfile using fs.append
//  track user (date-time, requested path, message, 


// http request methods(get,cost, put, patch, delete) and error code 200-500, 100-500








// rou




