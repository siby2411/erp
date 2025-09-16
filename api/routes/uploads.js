const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const pool = require('../config/db');

// Dossier uploads
const uploadDir = path.join(__dirname, '../../uploads');

// Multer config pour conserver le nom original
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname); // garde le nom original
  }
});

const upload = multer({ storage });

// GET /api/users → liste des utilisateurs
router.get('/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, email FROM users ORDER BY email');
    res.json(result.rows);
  } catch (err) {
    console.error('Erreur récupération users:', err);
    res.status(500).json({ error: 'Erreur récupération utilisateurs' });
  }
});

// GET /api/uploads → liste des fichiers uploadés
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT u.id, u.filename_original, u.service, u.date_upload, us.email
      FROM uploads u
      LEFT JOIN users us ON u.user_id = us.id
      ORDER BY u.date_upload DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error('Erreur liste uploads :', err);
    res.status(500).json({ error: 'Erreur récupération fichiers' });
  }
});

// POST /api/uploads → upload fichier
router.post('/', upload.single('file'), async (req, res) => {
  const { service, user_id } = req.body;

  if (!req.file) return res.status(400).json({ error: 'Aucun fichier envoyé' });
  if (!service) return res.status(400).json({ error: 'Service manquant' });

  try {
    const result = await pool.query(
      `INSERT INTO uploads (service, user_id, filename_original, filename_stored)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [service, user_id || null, req.file.originalname, req.file.originalname]
    );
    console.log('✅ Fichier uploadé :', result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erreur upload :', err);
    res.status(500).json({ error: 'Erreur insertion fichier' });
  }
});

module.exports = router;

