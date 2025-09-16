const express = require('express');
const router = express.Router();

// Exemple route GET mouvements de stock
router.get('/mouvements', (req, res) => {
    res.json({ message: 'Liste des mouvements de stock' });
});

// TODO: ajouter toutes les routes CRUD pour stocks, approvisionnements, lots, inventaire

module.exports = router;

