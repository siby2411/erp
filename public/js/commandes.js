document.addEventListener('DOMContentLoaded', () => {
  const clientSelect = document.getElementById('client_id');
  const produitSelect = document.getElementById('produit_id');
  const commandeForm = document.getElementById('commandeForm');
  const commandesTable = document.getElementById('commandesTable').querySelector('tbody');




fetch('/api/clients')
  .then(res => res.json())
  .then(clients => {
    const clientSelect = document.getElementById('client_id');
    if (clients.length === 0) {
      clientSelect.innerHTML = '<option value="">Aucun client</option>';
      clientSelect.disabled = true;
    } else {
      clientSelect.innerHTML = clients.map(c => `<option value="${c.id}">${c.nom}</option>`).join('');
      clientSelect.disabled = false;
    }
  })
  .catch(err => console.error('Erreur clients:', err));





  // Charger les produits
  fetch('/api/produits')
    .then(res => res.json())
    .then(produits => {
      if (produits.length === 0) {
        produitSelect.innerHTML = '<option value="">Aucun produit</option>';
        produitSelect.disabled = true;
      } else {
        produitSelect.innerHTML = produits.map(p => `<option value="${p.id}">${p.nom}</option>`).join('');
        produitSelect.disabled = false;
      }
    })
    .catch(err => console.error('Erreur produits:', err));

  // Soumission du formulaire
  commandeForm.addEventListener('submit', e => {
    e.preventDefault();
    const data = {
      client_id: clientSelect.value || null,
      produit_id: produitSelect.value,
      quantite: parseFloat(document.getElementById('quantite').value)
    };

    fetch('/api/commandes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(res => res.json())
      .then(commande => {
        alert(`Commande ajoutée: ${commande.id}`);
        loadCommandes(); // recharger le tableau
      })
      .catch(err => console.error('Erreur POST commande:', err));
  });

  // Charger les commandes
  function loadCommandes() {
    fetch('/api/commandes')
      .then(res => res.json())
      .then(commandes => {
        commandesTable.innerHTML = commandes.map(c => `
          <tr>
            <td>${c.client_nom || 'N/A'}</td>
            <td>${c.produit_nom || 'N/A'}</td>
            <td>${c.quantite}</td>
            <td>${new Date(c.created_at).toLocaleString()}</td>
            <td>${c.statut}</td>
          </tr>
        `).join('');
      })
      .catch(err => console.error('Erreur GET commandes:', err));
  }

  loadCommandes();
});

