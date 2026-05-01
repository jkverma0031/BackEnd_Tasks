// home route work on /
// another route for about us
// another route for contact us
// another route for services
// create seperate html page for each route, whichever route the user hit, the route leads to html page
// if user give route which doesn't exist then route to a page 404, give button to move to home route
// if succesfull route or 404 manage a log file properly.
// 


const http = require("http");
const fs = require("fs");
const path = require("path");

http.createServer((req, res) => {
  let filePath;

  switch (req.url) {
    case "/":
      filePath = "home.html";
      break;
    case "/about":
      filePath = "about.html";
      break;
    case "/contact":
      filePath = "contact.html";
      break;
    default:
      res.writeHead(404, { "Content-Type": "text/html" });
      return res.end("<h1>404 Page Not Found</h1>");
  }

  fs.readFile(path.join(__dirname, filePath), (err, data) => {
    if (err) {
      res.writeHead(500);
      return res.end("Server Error");
    }
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);
  });

}).listen(3000);


