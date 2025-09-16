const token = localStorage.getItem('token');

async function loadOKR(){
    const res = await fetch('/api/okr', { headers: { 'Authorization': `Bearer ${token}` } });
    const data = await res.json();
    const tbody = document.querySelector('#okrTable tbody');
    tbody.innerHTML = '';
    data.forEach(o => {
        tbody.innerHTML += `<tr>
            <td>${o.titre}</td>
            <td>${o.departement}</td>
            <td>${o.valeur_cible}</td>
            <td>${o.valeur_actuelle}</td>
            <td>${o.statut}</td>
        </tr>`;
    });
}

document.getElementById('okrForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = {
        titre: document.getElementById('titre').value,
        departement: document.getElementById('departement').value,
        valeur_cible: document.getElementById('valeur_cible').value,
        valeur_actuelle: document.getElementById('valeur_actuelle').value,
        statut: document.getElementById('statut').value
    };
    await fetch('/api/okr', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(body)
    });
    loadOKR();
});
loadOKR();

