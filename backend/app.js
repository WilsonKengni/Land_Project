const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();
const userAccRoute = require('./routes/userAccountRoute');
const userProfileRoute = require('./routes/userProfileRoute');
const initMigration = require('./migrations/init');


app.use(express.json());
app.use(cors());
initMigration();
app.use('/users', userAccRoute);
app.use('/users', userProfileRoute);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`le serveur a démarré sur http://localhost:${PORT}`);
});
