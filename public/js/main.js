const loginForm = document.getElementById('loginForm');

loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (!res.ok) throw new Error('Email ou mot de passe invalide');

        const data = await res.json();
        // data doit contenir token, role, username
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        localStorage.setItem('username', data.username);

        redirectDashboard(data.role);

    } catch (err) {
        alert(err.message);
    }
});

function redirectDashboard(role) {
    switch (role) {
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
            window.location.href = '/index.html';
    }
}

// Fonction helper fetch sécurisée
async function apiFetch(url, options = {}) {
    const token = localStorage.getItem('token');
    options.headers = {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    };

    const res = await fetch(url, options);
    if (res.status === 401) {
        alert('Session expirée. Veuillez vous reconnecter.');
        localStorage.clear();
        window.location.href = '/index.html';
    }
    return res.json();
}

