// journal.js
document.addEventListener('DOMContentLoaded', () => {
  const tableBody = document.querySelector('#tableJournal tbody');
  fetch('/api/finance/journal')
    .then(res=>res.json())
    .then(data=>{
      tableBody.innerHTML='';
      data.forEach(j=>{
        const tr=document.createElement('tr');
        tr.innerHTML=`<td>${new Date(j.date_ecrit).toLocaleString()}</td><td>${j.libelle}</td><td>${j.debit}</td><td>${j.credit}</td><td>${j.compte_id}</td><td>${j.reference||''}</td>`;
        tableBody.appendChild(tr);
      });
    });
});

