// routes/devis.js
const express = require('express');
const router = express.Router();
const pool = require('../db'); // votre pool PostgreSQL

router.post('/api/devis', async (req, res) => {
  const { client_id, date_envoi, lignes } = req.body;
  console.log('Requête reçue:', req.body);

  if (!client_id || !date_envoi || !Array.isArray(lignes) || lignes.length === 0) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires et au moins une ligne doit être remplie.' });
  }

  try {
    // 1. Créer le devis
    const devisResult = await pool.query(
      `INSERT INTO devis (client_id, date_envoi) VALUES ($1, $2) RETURNING id`,
      [client_id, date_envoi]
    );
    const devisId = devisResult.rows[0].id;
    console.log('Devis créé avec ID:', devisId);

    // 2. Insérer les lignes
    for (const ligne of lignes) {
      const { produit_id, quantite, prix_unitaire } = ligne;
      const montant = quantite * prix_unitaire;
      await pool.query(
        `INSERT INTO devis_lignes (devis_id, produit_id, quantite, prix_unitaire, montant)
         VALUES ($1,$2,$3,$4,$5)`,
        [devisId, produit_id, quantite, prix_unitaire, montant]
      );
    }

    // 3. Retourner l'ID du devis créé
    res.json({ id: devisId, message: 'Devis créé avec succès' });

  } catch (err) {
    console.error('Erreur création devis:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

