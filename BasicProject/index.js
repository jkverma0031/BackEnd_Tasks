const http = require("http") //for creating and listening server
const fs = require("fs") // for working with files(html and log file)
const url = require("url") // url for fetching the url where server is
const path = require("path") // path to correctly use paths 


// creating the server object - it needs a callback method for requests and responses
const server_obj = http.createServer((req, res)=>{

})

// .listen makes the server object live and binds it to the network address.
//    local host is a network address that points to the local machine
server_obj.listen(4001, "localhost");