document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formAppro');
  const tableBody = document.querySelector('#tableAppro tbody');
  const fournisseurSelect = document.getElementById('fournisseur');
  const produitSelect = document.getElementById('produit');

  fetch('/api/logistique/fournisseurs')
    .then(res => res.json())
    .then(data => data.forEach(f => {
      const opt = document.createElement('option'); opt.value=f.id; opt.textContent=f.nom; fournisseurSelect.appendChild(opt);
    }));

  fetch('/api/gestion/produits')
    .then(res => res.json())
    .then(data => data.forEach(p => {
      const opt = document.createElement('option'); opt.value=p.id; opt.textContent=p.nom; produitSelect.appendChild(opt);
    }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const payload = {
      fournisseur_id: fournisseurSelect.value,
      produit_id: produitSelect.value,
      quantite: parseFloat(document.getElementById('quantite').value),
      prix_unitaire: parseFloat(document.getElementById('prix_unitaire').value)
    };
    fetch('/api/logistique/approvisionnements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(() => loadAppro());
  });

  function loadAppro() {
    fetch('/api/logistique/approvisionnements')
      .then(res => res.json())
      .then(data => {
        tableBody.innerHTML = '';
        data.forEach(a => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>${a.nom_fournisseur}</td>
            <td>${a.nom_produit}</td>
            <td>${a.quantite}</td>
            <td>${a.prix_unitaire}</td>
            <td>${a.montant}</td>
            <td><button class="btn btn-sm btn-danger" onclick="deleteAppro(${a.id})">Supprimer</button></td>`;
          tableBody.appendChild(tr);
        });
      });
  }

  window.deleteAppro = id => fetch(`/api/logistique/approvisionnements/${id}`, { method:'DELETE' }).then(()=>loadAppro());

  loadAppro();
});

