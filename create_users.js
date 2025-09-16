// create_users.js
const { Pool } = require('pg');
const bcrypt = require('bcrypt');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'erp',
  password: '123',   // adapte si besoin
  port: 5434,        // adapte si besoin
});

async function createUsers() {
  const users = [
    { nom: 'Commercial', email: 'commercial@erp.com', password: 'test123', role: 'commercial' },
    { nom: 'Finance', email: 'finance@erp.com', password: 'test123', role: 'finance' },
    { nom: 'Logistique', email: 'logistique@erp.com', password: 'test123', role: 'logistique' },
    { nom: 'Marketing', email: 'marketing@erp.com', password: 'test123', role: 'marketing' },
    { nom: 'Secrétariat', email: 'secretariat@erp.com', password: 'test123', role: 'secretariat' },
  ];

  try {
    for (const user of users) {
      const hashedPassword = await bcrypt.hash(user.password, 10);

      const res = await pool.query(
        `INSERT INTO utilisateurs
          (nom, email, password_hash, primary_role_id, actif, created_at, updated_at)
         VALUES
          ($1, $2, $3, (SELECT id FROM roles WHERE nom_role = $4), true, NOW(), NOW())
         RETURNING id, nom, email, primary_role_id`,
        [user.nom, user.email, hashedPassword, user.role]
      );

      console.log(`✅ Utilisateur ${user.role} créé :`, res.rows[0]);
    }
  } catch (err) {
    console.error('❌ Erreur lors de la création des utilisateurs :', err);
  } finally {
    await pool.end();
  }
}

createUsers();

