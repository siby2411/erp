// Récupérer les clients
fetch('/api/clients')
  .then(res => res.json())
  .then(clients => {
    const clientSelect = document.getElementById('client_id');
    clientSelect.innerHTML = clients.map(c => `<option value="${c.id}">${c.nom}</option>`).join('');
  })
  .catch(err => console.error('Erreur récupération clients:', err));

// Récupérer les produits
let produits = [];
fetch('/api/produits')
  .then(res => res.json())
  .then(data => {
    produits = data;
    for (let i = 0; i < 10; i++) {
      const select = document.getElementById(`produit_${i}`);
      select.innerHTML = ['<option value="">-- Choisir --</option>'].concat(
        produits.map(p => `<option value="${p.id}" data-prix="${p.prix_unitaire}">${p.nom}</option>`)
      ).join('');
      
      // Quand on change de produit, mettre à jour le prix et le montant
      select.addEventListener('change', () => updateLigne(i));
      document.getElementById(`quantite_${i}`).addEventListener('input', () => updateLigne(i));
    }
  })
  .catch(err => console.error('Erreur récupération produits:', err));

function updateLigne(i) {
  const select = document.getElementById(`produit_${i}`);
  const quantiteInput = document.getElementById(`quantite_${i}`);
  const prixInput = document.getElementById(`prix_${i}`);
  const montantInput = document.getElementById(`montant_${i}`);

  const selectedOption = select.options[select.selectedIndex];
  const prix = parseFloat(selectedOption.dataset.prix || 0);
  const quantite = parseFloat(quantiteInput.value || 0);

  prixInput.value = prix.toFixed(2);
  montantInput.value = (prix * quantite).toFixed(2);

  updateMontantTotal();
}

function updateMontantTotal() {
  let total = 0;
  for (let i = 0; i < 10; i++) {
    const montant = parseFloat(document.getElementById(`montant_${i}`).value || 0);
    total += montant;
  }
  document.getElementById('montant_total').value = total.toFixed(2);
}

// Soumission du formulaire
const form = document.getElementById('devisForm');
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const client_id = document.getElementById('client_id').value;
  const date_envoi = document.getElementById('date_envoi').value;
  
  const lignes = [];
  for (let i = 0; i < 10; i++) {
    const produit_id = document.getElementById(`produit_${i}`).value;
    const quantite = parseFloat(document.getElementById(`quantite_${i}`).value || 0);
    const prix_unitaire = parseFloat(document.getElementById(`prix_${i}`).value || 0);

    if (produit_id && quantite > 0) {
      lignes.push({ produit_id, quantite, prix_unitaire });
    }
  }

  if (lignes.length === 0) {
    alert('Veuillez sélectionner au moins un produit avec quantité');
    return;
  }

  try {
    const res = await fetch('/api/devis', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ client_id, date_envoi, lignes })
    });
    const data = await res.json();
    console.log('Devis créé :', data);
    alert(`Devis créé avec succès ID: ${data.id}`);
    loadDevis();
  } catch (err) {
    console.error('Erreur création devis:', err);
    alert('Erreur création devis');
  }
});

// Charger les devis existants
async function loadDevis() {
  try {
    const res = await fetch('/api/devis');
    const devis = await res.json();
    const tbody = document.querySelector('#devisTable tbody');
    tbody.innerHTML = devis.map(d => `
      <tr>
        <td>${d.id}</td>
        <td>${d.client_nom}</td>
        <td>${new Date(d.date_envoi).toLocaleDateString()}</td>
        <td>${d.montant_total.toFixed(2)}</td>
      </tr>`).join('');
  } catch (err) {
    console.error('Erreur chargement devis:', err);
  }
}

// Chargement initial
loadDevis();

