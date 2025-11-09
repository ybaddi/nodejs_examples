const {createServer} = require('http');


const server = createServer((request, response) =>{
// response.write('hello world!');
// response.end();
response.writeHead(200, {'content-type': 'text/plain'});
response.end('hello world!');
});

server.listen(3000, () => {
    console.log("server started at : http://localhost:3000");
});