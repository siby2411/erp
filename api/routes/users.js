const express = require("express");
const pool = require("../../config/db");
const router = express.Router();

// Liste des utilisateurs
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT id, email FROM users ORDER BY email");
    console.log("✅ Users envoyés :", result.rows);
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Erreur users :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;

