const express = require('express');

const app = express();

const middleWare1 = (request, response, next) => {
// response.write('hello world!');
// response.write('hello world!');

// response.end();
// response.writeHead(200, {'content-type': 'text/plain'});
// response.end('hello world!');
console.log("midelware1: ", request.url)
next();
}

const middleWare2 = (request, response, next) => {
// response.write('hello world!');
// response.write('hello world!');

// response.end();
// response.writeHead(200, {'content-type': 'text/plain'});
// response.end('hello world!');
console.log("midelware2: ", request.url)
next();
}

const middleWare3 = (request, response, next) => {
// response.write('hello world!');
// response.write('hello world!');

// response.end();
// response.writeHead(200, {'content-type': 'text/plain'});
// response.end('hello world!');
console.log("midelware3: ", request.url)
next();
}

app.use([middleWare3,middleWare2,middleWare1]);

app.get('/',(request, response, next) => {
    console.log("before midelware: ");
    response.send('hello world');
    
});



app.listen(3000, () => {
    console.log("server started at : http://localhost:3000");
});