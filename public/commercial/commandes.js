// commandes.js - Frontend Commandes

document.addEventListener("DOMContentLoaded", () => {
    const clientSelect = document.getElementById("client");
    const commandesTable = document.getElementById("commandesTable").getElementsByTagName("tbody")[0];
    const btnValider = document.getElementById("btnValider");

    // Charger les clients
    fetch("/api/clients")
        .then(res => res.json())
        .then(data => {
            clientSelect.innerHTML = '<option value="">-- Sélectionner un client --</option>';
            data.forEach(c => {
                clientSelect.innerHTML += `<option value="${c.id}">${c.nom}</option>`;
            });
        })
        .catch(err => console.error("Erreur chargement clients :", err));

    // Charger les produits pour chaque ligne
    function chargerProduits(selectProduit) {
        fetch("/api/produits")
            .then(res => res.json())
            .then(data => {
                selectProduit.innerHTML = '<option value="">-- Choisir produit --</option>';
                data.forEach(p => {
                    selectProduit.innerHTML += `<option value="${p.code}" data-prix="${p.prix_unitaire}">${p.nom}</option>`;
                });
            })
            .catch(err => console.error("Erreur chargement produits :", err));
    }

    // Initialiser 10 lignes fixes
    for (let i = 0; i < 10; i++) {
        const row = commandesTable.insertRow();

        // Produit
        const cellProduit = row.insertCell(0);
        const selectProduit = document.createElement("select");
        selectProduit.className = "form-select";
        selectProduit.name = `produit_${i}`;
        cellProduit.appendChild(selectProduit);
        chargerProduits(selectProduit);

        // Quantité
        const cellQuantite = row.insertCell(1);
        const inputQuantite = document.createElement("input");
        inputQuantite.type = "number";
        inputQuantite.min = "1";
        inputQuantite.value = "1";
        inputQuantite.className = "form-control";
        inputQuantite.name = `quantite_${i}`;
        cellQuantite.appendChild(inputQuantite);

        // Prix
        const cellPrix = row.insertCell(2);
        const inputPrix = document.createElement("input");
        inputPrix.type = "text";
        inputPrix.className = "form-control";
        inputPrix.name = `prix_${i}`;
        inputPrix.readOnly = true;
        cellPrix.appendChild(inputPrix);

        // Montant
        const cellMontant = row.insertCell(3);
        const inputMontant = document.createElement("input");
        inputMontant.type = "text";
        inputMontant.className = "form-control";
        inputMontant.name = `montant_${i}`;
        inputMontant.readOnly = true;
        cellMontant.appendChild(inputMontant);

        // Événements : mise à jour prix & montant
        selectProduit.addEventListener("change", () => {
            const prix = selectProduit.selectedOptions[0].getAttribute("data-prix") || 0;
            inputPrix.value = prix;
            inputMontant.value = prix * inputQuantite.value;
        });

        inputQuantite.addEventListener("input", () => {
            const prix = inputPrix.value || 0;
            inputMontant.value = prix * inputQuantite.value;
        });
    }

    // Envoi de la commande
    btnValider.addEventListener("click", () => {
        const clientId = clientSelect.value;
        if (!clientId) {
            alert("Veuillez choisir un client !");
            return;
        }

        const lignes = [];
        for (let i = 0; i < 10; i++) {
            const produit = document.getElementsByName(`produit_${i}`)[0].value;
            const quantite = document.getElementsByName(`quantite_${i}`)[0].value;
            const prix = document.getElementsByName(`prix_${i}`)[0].value;
            const montant = document.getElementsByName(`montant_${i}`)[0].value;

            if (produit) {
                lignes.push({ produit, quantite, prix, montant });
            }
        }

        if (lignes.length === 0) {
            alert("Veuillez sélectionner au moins un produit !");
            return;
        }

        fetch("/api/commandes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ clientId, lignes })
        })
            .then(res => res.json())
            .then(data => {
                alert("✅ Commande enregistrée !");
                console.log("Commande envoyée :", data);
            })
            .catch(err => console.error("Erreur enregistrement commande :", err));
    });
});

