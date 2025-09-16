const express = require('express');
const router = express.Router();
const authorize = require('../middlewares/authMiddleware');

router.get('/dashboard', authorize(['gestion']), (req, res) => {
    res.json({ message: 'Accès au tableau de bord de gestion autorisé', data: { kpi_financiers: '...' } });
});

router.post('/invoices', authorize(['gestion']), (req, res) => {
    // Logique de création de facture
    res.status(201).json({ message: 'Facture créée avec succès.' });
});

module.exports = router;
