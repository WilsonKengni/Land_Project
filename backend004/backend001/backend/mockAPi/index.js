const express = require('express');
const app = express();
require('dotenv').config();
const cors = require('cors');
const db_init = require('./migraton/initMigration');
const geometreRoute = require('./routes/geometreRoute');
const titreFoncierRoute = require('./routes/titreFoncierRoute');
const historiqueRoute = require('./routes/historiqueRoute');
const notaireRoute = require('./routes/notairesRoute');


const PORT = process.env.MOCK_PORT;

app.use(express.json());
app.use(cors());
db_init();

app.use('/geometres', geometreRoute);
app.use('/notaires', notaireRoute);
app.use('/historiques', historiqueRoute);
app.use('/titres', titreFoncierRoute);

app.listen(PORT, () => {
    console.log(`Mock server is running on port ${PORT}`);
});

