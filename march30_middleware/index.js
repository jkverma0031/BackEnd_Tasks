const express = require('express');
const app = express();
const reqAge = require('./middleware/middleware').reqAge;
const router = express.Router();

// app.use(reqAge);
router.use(reqAge);

app.get('', (req,res)=>{
    res.end("Welcome to home page");
})
app.get('/about', reqAge, (req,res)=>{
    res.end("Welcome to about page");
})
router.get('/contact', (req,res)=>{
    res.end("Welcome to contact page");
})

app.use( router);

app.listen(3000, () => {
    console.log("Server is running on port - http://localhost:3000");
});


