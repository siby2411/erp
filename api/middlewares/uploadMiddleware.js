// /api/middlewares/uploadMiddleware.js
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const service = req.user ? req.user.nom_role : 'default';
    const uploadPath = path.join(__dirname, '../../uploads', service);

    if (!fs.existsSync(uploadPath)) {
      console.log(`[UPLOAD] Création du dossier: ${uploadPath}`);
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ storage });
module.exports = upload;

