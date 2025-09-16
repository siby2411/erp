document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formStock');
  const tableBody = document.querySelector('#tableStocks tbody');
  const produitSelect = document.getElementById('produit');

  // Charger les produits
  fetch('/api/gestion/produits')
    .then(res => res.json())
    .then(data => {
      data.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.nom;
        produitSelect.appendChild(opt);
      });
    });

  // Ajouter / mettre à jour stock
  form.addEventListener('submit', e => {
    e.preventDefault();
    const payload = {
      produit_id: produitSelect.value,
      stock_initial: parseFloat(document.getElementById('stock_initial').value),
      stock_actuel: parseFloat(document.getElementById('stock_actuel').value),
      seuil_alerte: parseFloat(document.getElementById('seuil_alerte').value)
    };
    fetch('/api/logistique/stocks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(() => loadStocks());
  });

  function loadStocks() {
    fetch('/api/logistique/stocks')
      .then(res => res.json())
      .then(data => {
        tableBody.innerHTML = '';
        data.forEach(s => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>${s.nom_produit}</td>
            <td>${s.stock_initial}</td>
            <td>${s.stock_actuel}</td>
            <td>${s.seuil_alerte}</td>
            <td>
              <button class="btn btn-sm btn-danger" onclick="deleteStock(${s.id})">Supprimer</button>
            </td>`;
          tableBody.appendChild(tr);
        });
      });
  }

  window.deleteStock = id => {
    fetch(`/api/logistique/stocks/${id}`, { method: 'DELETE' })
      .then(() => loadStocks());
  }

  loadStocks();
});

