const fs = require('node:fs');




fs.readFile("hello.txt", 'utf-8', (error, data) => {
    if(error) {
        console.log(error, "error");
    } else {
        console.log(data, "data");
    }
})