const jwt = require('jsonwebtoken');
const SECRET_KEY = 'votre_cle_secrete_ultra_securisee';

const authorize = (requiredRoles = []) => (req, res, next) => {
  try {
    if (!req.headers || !req.headers.authorization) {
      return res.status(401).json({ success: false, message: 'Token manquant' });
    }
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    if (requiredRoles.length && !requiredRoles.includes(decoded.nom_role)) {
      return res.status(403).json({ success: false, message: 'Rôle non autorisé' });
    }
    next();
  } catch (error) {
    console.log('[AUTH] Middleware error:', error.message);
    return res.status(401).json({ success: false, message: 'Authentification échouée' });
  }
};

module.exports = authorize;

