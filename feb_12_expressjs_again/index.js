const express = require("express");

const app = express();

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
    const data = req.query.name;
    if(data){
        res.send(`Result Display with search = ${req.query.name} <a href="/about">Go to About</a>`);
    }
    else{
        res.send(`Search without query <a href="/about">Go to About</a>`);
    }
    console.log(req.query);
});

app.listen(3000, () => {
    console.log("Server is listening at http://localhost:3000/")
});
 


 
 












