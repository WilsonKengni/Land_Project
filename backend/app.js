const express = require('express');
const app = express();
require('dotenv').config();
const userAccRoute = require('./routes/userAccountRoute');
const initMigration = require('./migrations/init');

app.use(express.json());
initMigration();
app.use('/users', userAccRoute);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`le serveur a démarré sur http://localhost:${PORT}`);
});
