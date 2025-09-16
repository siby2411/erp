// api/routes/produits.js
const express = require("express");
const router = express.Router();
const pool = require("../../config/db");

// Récupérer tous les produits
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM produits ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("Erreur GET produits :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// Ajouter un produit
router.post("/", async (req, res) => {
  try {
    const { code, nom, description, prix_unitaire, stock_disponible } = req.body;

    if (!code || !nom || !prix_unitaire) {
      return res.status(400).json({ error: "Champs obligatoires manquants" });
    }

    const result = await pool.query(
      `INSERT INTO produits (code, nom, description, prix_unitaire, stock_disponible)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [code, nom, description || "", prix_unitaire, stock_disponible || 0]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Erreur POST produits :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});







// liste produits
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT id, code, nom, prix_unitaire FROM produits ORDER BY nom");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Erreur serveur");
  }
});
module.exports = router;

