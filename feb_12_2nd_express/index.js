// importing the express module
const express = require("express");
// requireing the path module to store the path of the public folder
const path = require("path");


// creating an object of express class, (loading express on app variable)
const app = express();

const public = path.join(__dirname, "./public");
console.log(public);
app.use(express.static(public));

app.listen(8888, ()=>{
    console.log("Server listening at http://localhost:8888")
});

// app.get("/", (req, res) => {
//     res.get("This is the root");
// })











