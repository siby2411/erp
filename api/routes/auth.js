// ./api/routes/auth.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../db'); // Assure-toi d’avoir un fichier db.js qui exporte le pool pg

// POST /api/auth/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    try {
        const result = await pool.query(
            'SELECT u.id, u.nom, u.email, u.password_hash, u.primary_role_id, r.nom_role, u.actif ' +
            'FROM utilisateurs u LEFT JOIN roles r ON u.primary_role_id = r.id ' +
            'WHERE u.email = $1',
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ message: 'Email ou mot de passe invalide' });
        }

        const user = result.rows[0];

        if (!user.actif) {
            return res.status(403).json({ message: 'Utilisateur désactivé' });
        }

        const validPassword = await bcrypt.compare(password, user.password_hash);
        if (!validPassword) {
            return res.status(401).json({ message: 'Email ou mot de passe invalide' });
        }

        // Générer token JWT
        const token = jwt.sign(
            { id: user.id, role: user.nom_role },
            process.env.JWT_SECRET || 'secret123',
            { expiresIn: '8h' }
        );

        res.json({
            token,
            role: user.nom_role, // ex: admin, marketing, commercial
            username: user.nom
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur' });
    }
});

module.exports = router;

