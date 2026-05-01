// home route work on /
// another route for about us
// another route for contact us
// another route for services
// create seperate html page for each route, whichever route the user hit, the route leads to html page
// if user give route which doesn't exist then route to a page 404, give button to move to home route
// if succesfull route or 404 manage a log file properly.
// 


// a server does not lie on the browser it stays on a physical system(url(uniform resource locator) 
//  tells where the server is either on the local machine or on cloud). 


const http = require("http");  // to create the server 
const fs = require("fs");   // accesing files by using filesystem for html files and log file
const url = require("url");
const path = require("path");  // to use and get correct file paths

const server_url = "http://localhost:4000"

// here we create a server object Http_server and we can make it live using .listen() method defined by http.
//  it needs a callback functon(a function is passed in another function) so it can be called when needed.
//    we just define what the callback function will do, but http module will decide how and when it will use.
const Http_server = http.createServer((req, res)=>{
    // a request is what is sent to the server by client(browser) and response is what the server replies to the client.
    //   we send the request to the server through the url, 
    switch(req.url)
    {
        case "home/":
            path.resolve('component','home.html')
            fs.appendFile("log.txt", `At [${date}]: ${url.path} is recorded\n`);
            break;
        case "services/":
            path.resolve('component','services.html')
            fs.appendFile("log.txt", `At [${date}]: ${url.path} is recorded\n`);
            break;
        case "aboutus/":
            path.resolve('component','aboutus.html')
            fs.appendFile("log.txt", `At [${date}]: ${url.path} is recorded\n`);
            break;
        case "contactus/":
            path.resolve('component','contactus.html')
            fs.appendFile("log.txt", `At [${date}]: ${url.path} is recorded\n`);
            break;
            
    }
})

// .listen makes the server live on a specific port number(4000)
Http_server.listen(4000, "localhost", ()=>{console.log("Server created at http://localhost:4000")})




