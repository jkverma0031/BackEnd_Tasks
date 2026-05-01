const express = require('express');
const app = express();
const {resultFilter, logFile} = require('./middleware');

// viewengine is used to render the html file in the browser
app.set('view engine', 'ejs');


app.use(resultFilter);
app.use(logFile);
app.use((req, res, next) => {
    console.log("This is the second middleware function");
    console.log("name :" + req.name);
    console.log("-------------------------------------------------------");
    next();
});


//creating routes
app.get('', (req, res) => {
    let student = {
    name:"Named", age:"20", rollno:"1", email:"email@gmail.com", hobbies:["coding", "reading", "gaming"]
    }
    // res.render('home', { student }); // one way -  should use student.name iin the ejs file
    res.render('home', {stu : student }); // another way - should use stu.name in the ejs file
});

app.listen(9000, () => {
    console.log("Server is running on port http://localhost:9000");
})












