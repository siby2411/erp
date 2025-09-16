document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = '/';
});

document.getElementById('addCustomerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const customerName = document.getElementById('customerName').value;
    const customerEmail = document.getElementById('customerEmail').value;

    alert(`Fonctionnalité d'ajout de client pour ${customerName} (${customerEmail}) à implémenter.`);
});
