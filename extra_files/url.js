const { hostname } = require("os");
const path = require("path");
const url = require("url");

const address = "https://www.dummyhost.com/search?name=dummy";

// const myURL = url.parse(address, true);

const myURL = new URL(address)

console.log(myURL);


// require url, http, fs
//  create server and listen
//  after server initialization, generate logfile using fs.append
//  track user (date-time, requested path, message, 








