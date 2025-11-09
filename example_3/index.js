const express = require('express')
const app = express();

const personneRoute = require('./routes/personne.route');
const addressRoute = require('./routes/address.route');

app.use(express.json()); // par json 
app.use(express.urlencoded({extended: true})) // parser form

app.use('/personne', personneRoute);
app.use('/address', addressRoute)


app.all('/*', (req, res) => {
res.status(404).send('NOT FOUND');
});


app.listen(3000, () => console.log('start server on http://localhost:3000')
);