document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = '/';
});

document.getElementById('uploadDocumentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const file = document.getElementById('documentFile').files[0];

    alert(`Fonctionnalité d'upload de fichier pour ${file.name} à implémenter.`);
});
