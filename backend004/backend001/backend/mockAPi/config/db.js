const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.MOCK_DB_HOST,
  port: process.env.MOCK_DB_PORT,
  user: process.env.MOCK_DB_USER,
  database: process.env.MOCK_DB_NAME,
  password: process.env.MOCK_DB_PASSWORD,
});

module.exports = pool;