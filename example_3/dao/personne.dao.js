const connection = require('../config/connection');

exports.getAll = () => { 
    return new Promise((resolve, reject) => {
        const query = connection.query("select * from personnes", (err, result) => {
        console.log(query.sql);
        err ? reject(err) : resolve(result) ;
    });
     });
}
exports.getOneByID  = (id) => { 
    return new Promise((resolve, reject) => {
        const query = connection.query("select * from personnes where num = ?",id, (err, result) => {
        console.log(query.sql);
        err || result.length ==0 ? reject(err) : resolve(result) ;
    });
     });
}
exports.add = (p) => { 
    return new Promise((resolve, reject) => {
        const query = connection.query("insert into personnes set nom = ?, prenom = ?",[p.nom, p.prenom], (err, result) => {
        console.log(query.sql);
        err || result.affectedRows == 0 ? reject(err) : resolve(result) ;
    });
     });
}


exports.edit = (id,p) => { 
    return new Promise((resolve, reject) => {
        const query = connection.query("update  personnes set ? where num = ?",[p,id], (err, result) => {
        console.log(query.sql);
        err || result.affectedRows == 0 ? reject(err) : resolve(result) ;
    });
     });
}


exports.delete = (id) => { 
    return new Promise((resolve, reject) => {
        const query = connection.query("delete from  personnes where num = ?",id, (err, result) => {
        console.log(query.sql);
        err || result.affectedRows == 0 ? reject(err) : resolve(result) ;
    });
     });
}