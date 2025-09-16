const express = require('express');
const router = express.Router();
const authorize = require('../middlewares/authMiddleware');

// Route pour l'annuaire d'entreprise
router.get('/directory', authorize(['secretariat', 'gestion', 'marketing']), (req, res) => {
    // La route est accessible à tous les départements pour l'annuaire
    // Logique pour récupérer les fiches de contact
    // Exemple de données fictives
    const contacts = [
        { id: 1, name: 'John Doe', department: 'Gestion' },
        { id: 2, name: 'Jane Smith', department: 'Marketing' }
    ];
    res.status(200).json({
        message: 'Annuaire d\'entreprise',
        data: contacts
    });
});

// Route pour la gestion des rendez-vous
router.get('/appointments', authorize(['secretariat']), (req, res) => {
    // Logique pour récupérer les rendez-vous partagés
    res.status(200).json({
        message: 'Calendrier des rendez-vous',
        data: {
            // Données de rendez-vous
        }
    });
});

// Route pour la gestion des courriers
router.get('/mail', authorize(['secretariat']), (req, res) => {
    // Logique pour le suivi du courrier (entrants/sortants)
    res.status(200).json({
        message: 'Suivi du courrier',
        data: {
            // Données de courrier
        }
    });
});

module.exports = router;
