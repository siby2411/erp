// index.js - Serveur Node.js / Express pour ERP

const express = require('express');
const path = require('path');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

// Import des routes
const authRoutes = require('./api/routes/auth');
const gestionRoutes = require('./api/routes/gestion');
const marketingRoutes = require('./api/routes/marketing');
const commercialRoutes = require('./api/routes/commercial');
const logistiqueRoutes = require('./api/routes/logistique');
const financeRoutes = require('./api/routes/finance');

// index.js
const produitsRoutes = require("./api/routes/produits");

const commandesRoutes = require("./api/routes/commandes");


const clientsRoutes = require("./api/routes/clients"); // ✅ ajout

const documentsRoutes = require('./api/routes/documents'); // route upload

const devisRoutes = require('./api/routes/devis');
const uploadsRouter = require('./api/routes/uploads');

const userRoutes = require("./api/routes/users");




// const secretariatRoutes = require('./api/routes/secretariat');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: '*' }
});

// Middlewares
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));





// Servir les fichiers statiques du frontend
app.use(express.static(path.join(__dirname, 'public')));


// Servir le dossier uploads pour pouvoir accéder aux fichiers
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes

app.use('/api/uploads', uploadsRouter);


app.use("/api/users", userRoutes);



// Routes API
app.use('/api/auth', authRoutes);
app.use('/api/gestion', gestionRoutes);
app.use('/api/marketing', marketingRoutes);
app.use('/api/commercial', commercialRoutes);
app.use('/api/logistique', logistiqueRoutes);
app.use('/api/finance', financeRoutes);
app.use('/api/documents', documentsRoutes);
app.use("/api/produits", produitsRoutes);
app.use("/api/commandes", commandesRoutes);

app.use("/api/clients", clientsRoutes); // ✅ montage de la route

app.use('/api/devis', devisRoutes);




// app.use('/api/secretariat', secretariatRoutes);

// Route par défaut (page d’accueil)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Middleware 404
app.use((req, res, next) => {
    res.status(404).json({ error: 'Route non trouvée' });
});

// Middleware erreur globale
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Erreur serveur interne' });
});

// Socket.IO - notifications en temps réel
io.on('connection', (socket) => {
    console.log('⚡ Un utilisateur est connecté', socket.id);

    // Exemple : broadcast d'une notification
    socket.on('notify', (data) => {
        io.emit('notification', data); // tous les clients
    });

    socket.on('disconnect', () => {
        console.log('Utilisateur déconnecté', socket.id);
    });
});












// Port
const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Serveur démarré sur le port ${PORT} - écoute sur 0.0.0.0`);
});

