const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',        // ton user PostgreSQL
  host: 'localhost',
  database: 'erp',         // ta base
  password: '123',         // mot de passe PostgreSQL
  port: 5434,              // ou 5434 selon ta config
});

pool.on('connect', () => {
  console.log('📡 Connecté à PostgreSQL');
});

pool.on('error', (err) => {
  console.error('❌ Erreur PostgreSQL:', err);
});

module.exports = pool;

