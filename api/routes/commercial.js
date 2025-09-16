const express = require('express');
const router = express.Router();
const pool = require('../db');

// 📌 Récupérer tous les produits
router.get('/produits', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM produits ORDER BY id DESC');
        res.json(result.rows);
    } catch (err) {
        console.error('Erreur SELECT produits:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// 📌 Ajouter un produit
router.post('/produits', async (req, res) => {
    try {
        const { code, nom, description, prix_unitaire, stock_disponible } = req.body;
        const result = await pool.query(
            `INSERT INTO produits (code, nom, description, prix_unitaire, stock_disponible) 
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [code, nom, description, prix_unitaire, stock_disponible]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Erreur INSERT produits:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;

