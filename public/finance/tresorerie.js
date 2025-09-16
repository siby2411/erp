// tresorerie.js
document.addEventListener('DOMContentLoaded', () => {
  const form=document.getElementById('formTresor');
  const tableBody=document.querySelector('#tableTresor tbody');

  form.addEventListener('submit', e=>{
    e.preventDefault();
    const payload={
      type_operation: document.getElementById('type_operation').value,
      montant: parseFloat(document.getElementById('montant').value),
      moyen_paiement: document.getElementById('moyen_paiement').value
    };
    fetch('/api/finance/tresorerie',{method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)})
      .then(()=>loadTresorerie());
  });

  function loadTresorerie() {
    fetch('/api/finance/tresorerie')
      .then(res=>res.json())
      .then(data=>{
        tableBody.innerHTML='';
        data.forEach(t=>{
          const tr=document.createElement('tr');
          tr.innerHTML=`<td>${new Date(t.date).toLocaleString()}</td><td>${t.type_operation}</td><td>${t.montant}</td><td>${t.moyen_paiement}</td>`;
          tableBody.appendChild(tr);
        });
      });
  }

  loadTresorerie();
});

