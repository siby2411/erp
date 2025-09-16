// ~/erp1/api/routes/commandes.js
console.log('🟢 routes/commandes.js chargé');  // <-- Ajoute cette ligne

const express = require('express');
const router = express.Router();
const pool = require('../../config/db');

// Route /periode
router.get('/periode', async (req, res) => {
  try {
    const { debut, fin } = req.query;
    if (!debut || !fin) return res.status(400).json({ error: "Veuillez fournir les dates de début et de fin" });

    const { rows } = await pool.query(
      `SELECT c.id, cl.nom AS client_nom, SUM(l.quantite * l.prix_unitaire) AS montant_total, c.date_envoi
       FROM commandes c
       JOIN clients cl ON c.client_id = cl.id
       JOIN lignes_commandes l ON l.commande_id = c.id
       WHERE c.date_envoi::date BETWEEN $1 AND $2
       GROUP BY c.id, cl.nom, c.date_envoi
       ORDER BY c.date_envoi ASC`,
      [debut, fin]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});


// Commandes du jour
router.get('/jour', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT c.id, cl.nom AS client_nom, c.montant_total, c.date_envoi
      FROM commandes c
      JOIN clients cl ON c.client_id = cl.id
      WHERE c.date_envoi::date = CURRENT_DATE
      ORDER BY c.id DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: 'Erreur serveur' }); }
});

// Commandes du mois
router.get('/mois', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT c.id, cl.nom AS client_nom, c.montant_total, c.date_envoi
      FROM commandes c
      JOIN clients cl ON c.client_id = cl.id
      WHERE EXTRACT(MONTH FROM c.date_envoi) = EXTRACT(MONTH FROM CURRENT_DATE)
        AND EXTRACT(YEAR FROM c.date_envoi) = EXTRACT(YEAR FROM CURRENT_DATE)
      ORDER BY c.id DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: 'Erreur serveur' }); }
});

// Commandes de l'année
router.get('/annee', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT c.id, cl.nom AS client_nom, c.montant_total, c.date_envoi
      FROM commandes c
      JOIN clients cl ON c.client_id = cl.id
      WHERE EXTRACT(YEAR FROM c.date_envoi) = EXTRACT(YEAR FROM CURRENT_DATE)
      ORDER BY c.id DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: 'Erreur serveur' }); }
});


router.get('/meilleurs-produits', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT p.id, p.nom, SUM(l.quantite) AS total_vendu
      FROM lignes_commandes l
      JOIN produits p ON l.produit_id = p.id
      GROUP BY p.id, p.nom
      ORDER BY total_vendu DESC
      LIMIT 10
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: 'Erreur serveur' }); }
});








// Autres routes...
router.get('/', async (req, res) => { /* ... */ });
router.get('/:id', async (req, res) => { /* ... */ });

module.exports = router;

