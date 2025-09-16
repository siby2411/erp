// create_admin.js
const { Pool } = require('pg');
const bcrypt = require('bcrypt');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'erp',
  password: '123',
  port: 5434,
});

async function createAdmin() {
  try {
    const hashedPassword = await bcrypt.hash('admin123', 10);

    const res = await pool.query(
      `INSERT INTO utilisateurs 
        (nom, email, password_hash, primary_role_id, actif, created_at, updated_at)
       VALUES 
        ($1, $2, $3, (SELECT id FROM roles WHERE nom_role='admin'), true, NOW(), NOW())
       RETURNING *`,
      ['Admin', 'admin@erp.com', hashedPassword]
    );

    console.log('✅ Utilisateur admin créé :', res.rows[0]);
  } catch (err) {
    console.error('❌ Erreur lors de la création de l’utilisateur :', err);
  } finally {
    await pool.end();
  }
}

createAdmin();

