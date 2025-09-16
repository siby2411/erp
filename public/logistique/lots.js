document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formLots');
  const tableBody = document.querySelector('#tableLots tbody');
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
      numero_lot: document.getElementById('numero_lot').value,
      date_expiration: document.getElementById('date_expiration').value,
      quantite: parseFloat(document.getElementById('quantite').value)
    };
    fetch('/api/logistique/lots', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)})
      .then(()=>loadLots());
  });

  function loadLots() {
    fetch('/api/logistique/lots')
      .then(res=>res.json())
      .then(data=>{
        tableBody.innerHTML='';
        data.forEach(l=>{
          const tr=document.createElement('tr');
          tr.innerHTML=`<td>${l.nom_produit}</td><td>${l.numero_lot}</td><td>${l.date_expiration||''}</td><td>${l.quantite}</td>
          <td><button class="btn btn-sm btn-danger" onclick="deleteLot(${l.id})">Supprimer</button></td>`;
          tableBody.appendChild(tr);
        });
      });
  }

  window.deleteLot=id=>fetch(`/api/logistique/lots/${id}`,{method:'DELETE'}).then(()=>loadLots());

  loadLots();
});

