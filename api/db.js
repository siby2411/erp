// ./api/db.js
const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'erp',
    password: '123', // ton mot de passe PostgreSQL
    port: 5434,
});

module.exports = pool;

