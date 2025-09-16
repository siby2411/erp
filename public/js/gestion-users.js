<!-- Ajout utilisateur -->
<form id="userForm">
  <input id="nom" required placeholder="Nom complet" />
  <input id="email" type="email" required placeholder="Email" />
  <input id="password" type="password" required placeholder="Mot de passe" />
  <select id="roleSelect"></select>
  <button type="submit">Créer</button>
</form>

<script>
async function loadRoles() {
  const res = await fetch('/api/roles'); // endpoint à créer: GET /api/roles
  const roles = await res.json();
  const sel = document.getElementById('roleSelect');
  roles.forEach(r => {
    const opt = document.createElement('option');
    opt.value = r.id; opt.textContent = r.nom_role;
    sel.appendChild(opt);
  });
}

document.getElementById('userForm').addEventListener('submit', async e => {
  e.preventDefault();
  const nom = document.getElementById('nom').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const primary_role_id = document.getElementById('roleSelect').value;

  const res = await fetch('/api/users', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ nom, email, password, primary_role_id })
  });
  const data = await res.json();
  if (res.ok) { alert('Utilisateur créé'); window.location.reload(); }
  else alert(data.message || 'Erreur');
});

loadRoles();
</script>

