// public/js/produits.js

document.addEventListener("DOMContentLoaded", () => {
  const produitForm = document.getElementById("produitForm");
  const produitsTable = document.getElementById("produitsTable").querySelector("tbody");

  // Fonction pour charger les produits
  async function chargerProduits() {
    try {
      const response = await fetch("/api/produits");
      const produits = await response.json();

      // Vider le tableau avant de le remplir
      produitsTable.innerHTML = "";

      produits.forEach(p => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${p.code}</td>
          <td>${p.nom}</td>
          <td>${p.prix_unitaire} €</td>
          <td>${p.stock_disponible}</td>
          <td>${p.description || ""}</td>
        `;
        produitsTable.appendChild(row);
      });
    } catch (err) {
      console.error("Erreur lors du chargement des produits:", err);
    }
  }

  // Gestion de l'ajout produit
  produitForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const produit = {
      code: document.getElementById("code").value,
      nom: document.getElementById("nom").value,
      prix_unitaire: parseFloat(document.getElementById("prix_unitaire").value),
      stock_disponible: parseFloat(document.getElementById("stock_disponible").value),
      description: document.getElementById("description").value
    };

    try {
      const response = await fetch("/api/produits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(produit)
      });

      if (response.ok) {
        produitForm.reset();
        chargerProduits();
      } else {
        const errorData = await response.json();
        alert("Erreur: " + errorData.message);
      }
    } catch (err) {
      console.error("Erreur lors de l'ajout produit:", err);
    }
  });

  // Charger les produits au démarrage
  chargerProduits();
});

