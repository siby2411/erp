document.getElementById("reportForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const type = document.getElementById("type").value;
  const periode = document.getElementById("periode").value;

  try {
    const response = await fetch("/api/rapports/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, periode }),
    });

    const data = await response.json();

    if (data.success) {
      document.getElementById("result").innerHTML = `
        <h3>Rapport généré :</h3>
        <pre>${JSON.stringify(data.rapport, null, 2)}</pre>
      `;
    } else {
      document.getElementById("result").innerText = "Erreur : " + data.message;
    }
  } catch (err) {
    document.getElementById("result").innerText = "Erreur serveur.";
    console.error(err);
  }
});

