const fs = require("fs")


const out_fws = fs.writeFileSync("syncfuncs.txt", "This is the content of this file \nwith newline.");

console.log(fs.readFileSync("syncfuncs.txt", "utf8"));

// console.log(out_fws);

fs.cpSync("syncfuncs.txt", "copiedsyncfuncs.txt");





