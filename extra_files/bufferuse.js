const fs = require("fs")

const fd = fs.openSync("dummy.txt", "w+");
fs.writeSync(fd, "This is the content of dummy file \nwith newline.");

fs.close(fd)

const buffer = Buffer.alloc(50);

const databuf = buffer.toString("utf-8", 0, data);

const data = fs.readSync(fd, buffer, 0, buffer.length, 0);
for(const i=0; i<data.length(); i++){
    console.log(data.charAt(i));
}








