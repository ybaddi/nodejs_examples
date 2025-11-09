const personne = require('../models/personne');

const personneDao = require('../dao/personne.dao')

exports.getAll = (req,res,next) => { 
    
    personneDao.getAll()
    .then(result => res.status(200).json(result))
    .catch(err => {
        return res.status(500).json({
            error: 'probleme de redupperation de donnee'
        })
    });
}

exports.getOneByID = (req,res,next) => {
    const id = parseInt(req.params.id); //  Number
    personneDao.getOneByID(id)
    .then(result => res.status(200).json(result))
    .catch(err => {
        if(!err){
            return res.status(404).json({
                error: `persoones avec l'id ${id} not found `
            });
        }
        return res.status(505).json({
                error: `probleme de redupperation de donnee `
            });
    });
}
exports.add = (req,res,next) => {
    console.log(req.body);
    const p = new personne.Personne(
        req.body.num,
        req.body.nom,
        req.body.prenom
    );

    personneDao.add(p)
    .then(result => res.status(200).json(result))
    .catch(err => {
        
        return res.status(500).json({
                error: `probleme insertion de donnee `
            });
    });

}
exports.edit = (req,res,next) => {
    const id = parseInt(req.params.id); //  Number
    console.log(id);
    const p = new personne.Personne(
        id,
        req.body.nom,
        req.body.prenom
    )

personneDao.edit(id,p)
    .then(result => res.status(200).json(result))
    .catch(err => {
        
        return res.status(500).json({
                error: `probleme insertion de donnee `
            });
    });

}
exports.delete = (req,res,next) => {
    const id = parseInt(req.params.id); //  Number
    personneDao.delete(id)
    .then(result => res.status(200).json(result))
    .catch(err => {
        
        return res.status(500).json({
                error: `probleme insertion de donnee `
            });
    });

    
}