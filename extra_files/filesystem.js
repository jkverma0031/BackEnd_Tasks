const fs = require("fs")

const fd = fs.openSync("test.txt", "w")
fs.writeSync(fd, "hello this is the new content \n this is the next line part!")




//    all sync function like
// wirtefile sync
//  appendsync
//  copy sync
// rename sync
// readsync

