const fs = require('fs');

const resultFilter = (req, res, next) => {
    console.log("This is the first middleware function");
    req.name = "Named"; 
    // return res.json({data:"hello"})
    next();
}

const logFile = (req, res, next) => {
    console.log("Middleware 1.5 call....");
    const date = new Date();
    fs.appendFile('log.txt', `${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()} : ${req.method} : ${req.path}`, 
    (err) => {
        if(err)console.log(err);
        console.log("Log file generated....");
    });
    next();
}

module.exports = { resultFilter, logFile };







