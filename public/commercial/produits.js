const token = localStorage.getItem('token');

async function loadProduits() {
    const res = await fetch('/api/produits', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const produits = await res.json();
    const tbody = document.querySelector('#produitsTable tbody');
    tbody.innerHTML = '';
    produits.forEach(p => {
        tbody.innerHTML += `<tr>
            <td>${p.code}</td>
            <td>${p.nom}</td>
            <td>${p.prix_unitaire}</td>
            <td>${p.stock_disponible}</td>
            <td>${p.description}</td>
        </tr>`;
    });
}

document.getElementById('produitForm').addEventListener('submit', async e => {
    e.preventDefault();
    const body = {
        code: document.getElementById('code').value,
        nom: document.getElementById('nom').value,
        prix_unitaire: parseFloat(document.getElementById('prix_unitaire').value),
        stock_disponible: parseFloat(document.getElementById('stock_disponible').value),
        description: document.getElementById('description').value
    };
    await fetch('/api/produits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(body)
    });
    loadProduits();
    document.getElementById('produitForm').reset();
});

loadProduits();

