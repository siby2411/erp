document.addEventListener("DOMContentLoaded", async () => {
  const clientSelect = document.getElementById("client_id");
  const produitSelect = document.getElementById("produit_id");
  const commandesTable = document.getElementById("commandesTable").querySelector("tbody");

  // Charger les clients
  try {
    const resClients = await fetch("/api/clients");
    const clients = await resClients.json();

    if (clients.length === 0) {
      // Aucun client, on met une option vide
      const option = document.createElement("option");
      option.textContent = "Aucun client disponible";
      option.value = "";
      clientSelect.appendChild(option);
      clientSelect.disabled = true; // On désactive le select
    } else {
      clients.forEach(c => {
        const option = document.createElement("option");
        option.value = c.id;
        option.textContent = c.nom;
        clientSelect.appendChild(option);
      });
    }
  } catch (err) {
    console.error("Erreur chargement clients :", err);
    const option = document.createElement("option");
    option.textContent = "Erreur chargement clients";
    option.value = "";
    clientSelect.appendChild(option);
    clientSelect.disabled = true;
  }

  // Charger les produits
  try {
    const resProduits = await fetch("/api/produits");
    const produits = await resProduits.json();

    if (produits.length === 0) {
      const option = document.createElement("option");
      option.textContent = "Aucun produit disponible";
      option.value = "";
      produitSelect.appendChild(option);
      produitSelect.disabled = true;
    } else {
      produits.forEach(p => {
        const option = document.createElement("option");
        option.value = p.id;
        option.textContent = p.nom;
        produitSelect.appendChild(option);
      });
    }
  } catch (err) {
    console.error("Erreur chargement produits :", err);
    const option = document.createElement("option");
    option.textContent = "Erreur chargement produits";
    option.value = "";
    produitSelect.appendChild(option);
    produitSelect.disabled = true;
  }

  // Soumission du formulaire
  document.getElementById("commandeForm").addEventListener("submit", async e => {
    e.preventDefault();

    if (!clientSelect.value || !produitSelect.value) {
      alert("⚠️ Veuillez sélectionner un client et un produit valides");
      return;
    }

    const commande = {
      client_id: parseInt(clientSelect.value),
      produit_id: parseInt(produitSelect.value),
      quantite: parseFloat(document.getElementById("quantite").value)
    };

    try {
      const res = await fetch("/api/commandes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(commande)
      });

      const data = await res.json();
      if (res.ok) {
        alert(`✅ Commande ajoutée : ${data.id}`);
        chargerCommandes(); // Rafraîchir le tableau
        document.getElementById("commandeForm").reset();
      } else {
        alert(`❌ Erreur : ${data.error || "Impossible d’ajouter la commande"}`);
      }
    } catch (err) {
      console.error("Erreur POST commande :", err);
      alert("⚠️ Erreur serveur");
    }
  });

  // Fonction pour charger les commandes existantes
  async function chargerCommandes() {
    try {
      const res = await fetch("/api/commandes");
      const commandes = await res.json();
      commandesTable.innerHTML = "";

      commandes.forEach(c => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${c.client_nom || "N/A"}</td>
          <td>${c.produit_nom || "N/A"}</td>
          <td>${c.quantite}</td>
          <td>${new Date(c.created_at).toLocaleString()}</td>
          <td>${c.statut || "brouillon"}</td>
        `;
        commandesTable.appendChild(tr);
      });
    } catch (err) {
      console.error("Erreur chargement commandes :", err);
      commandesTable.innerHTML = "<tr><td colspan='5'>Erreur chargement commandes</td></tr>";
    }
  }

  // Initialisation
  chargerCommandes();
});

