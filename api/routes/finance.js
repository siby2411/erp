const express = require('express');
const router = express.Router();

// Exemple route GET journal comptable
router.get('/journal', (req, res) => {
    res.json({ message: 'Liste du journal comptable' });
});

// TODO: ajouter toutes les routes CRUD pour trésorerie, budgets, déclarations fiscales

module.exports = router;

