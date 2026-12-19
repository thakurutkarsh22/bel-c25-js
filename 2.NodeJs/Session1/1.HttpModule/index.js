const http = require('node:http');
const PORT = 8089;

const server = http.createServer( (req, res) => {
    const url = req.url;

    if(url === "/") {
        res.end("Hello World");
    } else if(url === "/about") {
        res.end("About Page");
    } else {
        res.end("404 Not Found");
    }

});

server.listen(PORT, () => {
    console.log("Server is running on port 8089");
})


//**
// READS: 
// https://datatracker.ietf.org/doc/rfc9110/
// 
//  */