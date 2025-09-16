
// /api/routes/documents.js
const express = require('express');
const router = express.Router();
const authorize = require('../middlewares/authMiddleware'); // doit exister
const upload = require('../middlewares/uploadMiddleware');

router.post(
  '/upload',
  authorize(['secretariat','finance','commercial','logistique','marketing','gestion','admin']),
  upload.single('file'),
  (req, res) => {
    if (!req.file) {
      console.log('[UPLOAD] Aucun fichier reçu');
      return res.status(400).json({ success: false, message: 'Aucun fichier reçu' });
    }
    console.log('[UPLOAD] Fichier uploadé:', req.file);
    return res.json({ success: true, message: 'Fichier uploadé avec succès', file: req.file });
  }
);

module.exports = router;

