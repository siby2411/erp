// Récupérer le token et les infos utilisateur depuis localStorage
const token = localStorage.getItem('token');
const userRole = localStorage.getItem('role'); // ex: admin, marketing, commercial, logistique, finance, gestion, secretariat

// Vérifier si l'utilisateur est connecté
if (!token) {
    window.location.href = '/login.html';
}

// Gestion des redirections selon rôle
function redirectDashboard() {
    switch (userRole) {
        case 'admin':
        case 'gestion':
            window.location.href = '/dashboard.html';
            break;
        case 'marketing':
            window.location.href = '/marketing-dashboard.html';
            break;
        case 'commercial':
            window.location.href = '/commercial-dashboard.html';
            break;
        case 'logistique':
            window.location.href = '/logistique-dashboard.html';
            break;
        case 'finance':
            window.location.href = '/finance-dashboard.html';
            break;
        case 'secretariat':
            window.location.href = '/secretariat-dashboard.html';
            break;
        default:
            alert('Rôle inconnu. Contactez l’administrateur.');
            localStorage.clear();
            window.location.href = '/login.html';
    }
}

// Déconnexion
document.getElementById('logoutBtn')?.addEventListener('click', () => {
    localStorage.clear();
    window.location.href = '/login.html';
});

// Fonction helper pour fetch API sécurisée
async function apiFetch(url, options = {}) {
    options.headers = {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    };
    const res = await fetch(url, options);
    if (res.status === 401) {
        // Token invalide ou expiré
        alert('Session expirée. Veuillez vous reconnecter.');
        localStorage.clear();
        window.location.href = '/login.html';
    }
    return res.json();
}

// Redirection vers dashboard après login
if (window.location.pathname === '/index.html') {
    redirectDashboard();
}

// Exemple global : affichage du nom utilisateur sur toutes les pages
const username = localStorage.getItem('username');
if (username) {
    const userSpan = document.getElementById('usernameDisplay');
    if (userSpan) userSpan.textContent = username;
}

// Exemples d'utilisation pour fetch API
// apiFetch('/api/utilisateurs').then(data => console.log(data));

