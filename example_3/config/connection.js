const mysql = require('mysql');


const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password : 'baddiroot',
    database: 'ensak_nodejs'
});

connection.connect((err) => {
    if(err) console.log("connection error " + err);
    console.log("connection success " );

});

module.exports = connection;