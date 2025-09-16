document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const contentDiv = document.getElementById('content');
    const logoutBtn = document.getElementById('logoutBtn');

    if (!token) {
        window.location.href = '/index.html'; // Redirige si non connecté
        return;
    }

    // Décodage du token (méthode simplifiée, non sécurisée pour la production)
    const payload = JSON.parse(atob(token.split('.')[1]));
    const userRoles = payload.roles.map(role => role.role_name);

    // Fonction pour charger le tableau de bord
    const loadDashboard = async (role) => {
        let url = '';
        switch (role) {
            case 'gestion':
                url = 'http://localhost:3000/api/gestion/dashboard';
                break;
            case 'marketing':
                url = 'http://localhost:3000/api/marketing/dashboard';
                break;
            case 'secretariat':
                url = 'http://localhost:3000/api/secretariat/directory';
                break;
            default:
                contentDiv.innerHTML = '<p>Accès non autorisé.</p>';
                return;
        }

        try {
            const response = await fetch(url, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                const data = await response.json();
                contentDiv.innerHTML = `<h2>Tableau de bord ${role.toUpperCase()}</h2><p>${data.message}</p>`;
                // Ici, vous pouvez afficher les données spécifiques reçues de l'API
            } else {
                contentDiv.innerHTML = `<p>Erreur lors du chargement du tableau de bord: ${response.statusText}</p>`;
            }
        } catch (error) {
            contentDiv.innerHTML = `<p>Impossible de se connecter au serveur.</p>`;
        }
    };

    // Charge le tableau de bord en fonction du premier rôle de l'utilisateur
    if (userRoles.length > 0) {
        loadDashboard(userRoles[0]);
    } else {
        contentDiv.innerHTML = '<p>Aucun rôle assigné. Accès refusé.</p>';
    }

    // Gestion de la déconnexion
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('token');
        window.location.href = '/index.html';
    });
});
