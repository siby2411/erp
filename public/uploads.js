document.addEventListener("DOMContentLoaded", () => {
  const uploadForm = document.getElementById("uploadForm");
  const userSelect = document.getElementById("user_id");
  const filesList = document.getElementById("filesList");

  // Charger liste utilisateurs
  async function loadUsers() {
    try {
      const res = await fetch("/api/uploads/users");
      const users = await res.json();
      console.log("✅ Users récupérés :", users);
      userSelect.innerHTML = '<option value="">-- Sélectionner --</option>';
      users.forEach(u => {
        userSelect.innerHTML += `<option value="${u.id}">${u.email}</option>`;
      });
    } catch (err) {
      console.error("❌ Erreur loadUsers :", err);
    }
  }

  // Charger fichiers uploadés
  async function loadFiles() {
    try {
      const res = await fetch("/api/uploads");
      const files = await res.json();
      console.log("✅ Fichiers récupérés :", files);
      filesList.innerHTML = "";
      files.forEach(f => {
        filesList.innerHTML += `
          <tr>
            <td>${f.filename_original}</td>
            <td>${f.email || '-'}</td>
            <td>${f.service}</td>
            <td>${new Date(f.date_upload).toLocaleString()}</td>
            <td><a href="/uploads/${f.filename_stored}" class="btn btn-sm btn-success" download>Télécharger</a></td>
          </tr>
        `;
      });
    } catch (err) {
      console.error("❌ Erreur loadFiles :", err);
    }
  }

  // Upload fichier
  uploadForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(uploadForm);

    console.log('Service:', formData.get('service'));
    console.log('User ID:', formData.get('user_id'));
    console.log('Fichier:', formData.get('file'));

    try {
      const res = await fetch("/api/uploads", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      console.log("✅ Upload réussi :", data);
      alert("Fichier uploadé avec succès !");
      loadFiles();
    } catch (err) {
      console.error("❌ Erreur upload :", err);
      alert("Erreur upload, voir console");
    }
  });

  loadUsers();
  loadFiles();
});

