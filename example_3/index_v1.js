const express = require('express');

const app = express();


app.all('/ab?cd',(request, response, next) => {
    response.send('hello world from / page with get');
    
});

app.post('/',(request, response, next) => {
    response.send('hello world from / page with post');
    
});

// /path/param1/param2. ==> params

// /path?var1=val1&var=val2 ==> query


// app.get('/home',(request, response, next) => {
//     // response.send(`hello world from home page : ${request.query['firstname']} ${request.query['secondname']}`);
//     response.send(`hello world from home page : ${request.query.names.firstname} ${request.query.names.secondname}`);
    
// });

app.get('/home/:firstname?/:secondname?',(request, response, next) => {
    // response.send(`hello world from home page : ${request.query['firstname']} ${request.query['secondname']}`);
    const firstname = request.params['firstname'] || 'adil';
    const secondname = request.params['secondname'] || 'karim';
    response
    .type('html')
    // .send(`<html> <body> <h1> ${firstname} ${secondname} </h1> </body> </html>`);
    .sendFile(__dirname + '/index.html')
    
});

app.get('*',(request, response) => {

    console.log("before midelware: ");
    response
    .status(505)
    .send('Not Found');
    
});

// app.use((request, response) => {
//     console.log("before midelware: ");
//     response.send('hello world from started page');
    
// });


app.listen(3000, () => {
    console.log("server started at : http://localhost:3000");
});