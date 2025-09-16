<!-- public/js/login.js -->
<script>
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        // décoder pour choisir la redirection (méthode simple)
        const payload = JSON.parse(atob(data.token.split('.')[1]));
        const roles = payload.roles.map(r => r.role_name);
        // rediriger vers premier rôle
        const role = roles[0] || 'gestion';
        window.location.href = `/${role}-dashboard.html`;
      } else {
        alert(data.message || 'Erreur de connexion');
      }
    } catch (err) {
      alert('Erreur réseau');
    }
  });
});
</script>

