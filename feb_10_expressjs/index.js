const express = require("express");
// const json = require("json")

// creating a new object of express class using its constructor
const app = express();

// get method needs 2 parameters. first url(the route it wants to do routing on), second parameter is callback. 
// for slash we can go to root path and we can also make it empty " " bydefault it is considered as "/".
//  callback needs two object request and response
app.get("/", (req, res) => {
    res.send("this is the server");
})
app.get("/home", (req, res) => {
    res.send("this is the home");
})
app.get("/about", (req, res) => {
    res.send("this is the about");
})
app.get("/contactus", (req, res) => {
    res.send("<h1>this is the contact</h1>");
})
app.get("/search", (req, res) => {
    console.log(req.query);
    res.send(`Result Display = ${req.query.name} <a href="/about">Go to About</a>`);
});
// This is the default page which are not available
// app.get("/*", (req, res) => {
//     res.send("404 Not found!!");
// });


// we need to give the port number using listen, and it only needs one parameter
app.listen(3000, () => {
    console.log("Server is listening at http://localhost:3000/")
});
 


 
 












