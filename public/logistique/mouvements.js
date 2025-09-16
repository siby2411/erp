document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formMouv');
  const tableBody = document.querySelector('#tableMouv tbody');
  const produitSelect = document.getElementById('produit');

  fetch('/api/gestion/produits')
    .then(res => res.json())
    .then(data => data.forEach(p => {
      const opt = document.createElement('option'); opt.value=p.id; opt.textContent=p.nom; produitSelect.appendChild(opt);
    }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const payload = {
      produit_id: produitSelect.value,
      type_mouvement: document.getElementById('type_mouvement').value,
      quantite: parseFloat(document.getElementById('quantite').value)
    };
    fetch('/api/logistique/mouvements', {
      method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)
    }).then(() => loadMouvements());
  });

  function loadMouvements() {
    fetch('/api/logistique/mouvements')
      .then(res => res.json())
      .then(data => {
        tableBody.innerHTML = '';
        data.forEach(m => {
          const tr = document.createElement('tr');
          tr.innerHTML = `<td>${m.nom_produit}</td><td>${m.type_mouvement}</td><td>${m.quantite}</td><td>${new Date(m.date_mouvement).toLocaleString()}</td>
          <td><button class="btn btn-sm btn-danger" onclick="deleteMouv(${m.id})">Supprimer</button></td>`;
          tableBody.appendChild(tr);
        });
      });
  }

  window.deleteMouv = id => fetch(`/api/logistique/mouvements/${id}`, {method:'DELETE'}).then(()=>loadMouvements());

  loadMouvements();
});

