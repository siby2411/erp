const token = localStorage.getItem('token');

async function loadProduitsSelect() {
    const res = await fetch('/api/produits', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const produits = await res.json();
    const select = document.getElementById('produit');
    select.innerHTML = '';
    produits.forEach(p => {
        select.innerHTML += `<option value="${p.id}">${p.nom} (${p.code})</option>`;
    });
}

document.addEventListener('DOMContentLoaded', loadProduitsSelect);

