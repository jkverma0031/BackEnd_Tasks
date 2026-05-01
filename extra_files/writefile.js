const fs = require("fs")

// asynchronous function
// fs.writeFile("asyncdummy.txt", "This is the content of this file \nwith newline.", (err)=>{
//     if(err)console.log(err);
//     console.log("file created successfully");
// });

// asynchronous function
fs.writeFile("asyncdummy.txt", "This is the content of this file \nwith newline.", (err)=>{
    if(err){
        console.log(err);
    }
    else{
        console.log("file created successfully");
    }
});


fs.readFile("asyncdummy.txt", "utf-8", (err, data)=>{
    if(err){
        console.log(err);
    }
    else{
        for (const ch of data){
            console.log(ch);
        }
    }
});

// chunks by chunks
//  character by character
//  word by word
//  line by line



// terminal readline
// process.stdin 
// process.stdout





