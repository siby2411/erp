// config/db.js
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'erp',
  password: '123',       // adapte selon ton mot de passe
  port: 5434,            // adapte selon ton port PostgreSQL
});

module.exports = pool;

