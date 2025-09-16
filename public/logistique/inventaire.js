document.addEventListener('DOMContentLoaded', () => {
  const tableBody = document.querySelector('#tableInventaire tbody');

  function loadInventaire() {
    fetch('/api/logistique/stocks')
      .then(res=>res.json())
      .then(data=>{
        tableBody.innerHTML='';
        data.forEach(s=>{
          const tr=document.createElement('tr');
          tr.innerHTML=`<td>${s.nom_produit}</td><td>${s.stock_initial}</td><td>${s.stock_actuel}</td><td>${s.seuil_alerte}</td>`;
          tableBody.appendChild(tr);
        });
      });
  }

  loadInventaire();
});

