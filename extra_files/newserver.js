const http = require("http");

// create server requires callback, needs request and response
http.createServer((req, res) => {
    res.end("New Server Nodejs");
}).listen(4000, "localhost", () => {
    console.log("Server is listening on http://localhost:4000");
});
