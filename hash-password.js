const bcrypt = require('bcryptjs');

const passwordToHash = 'user456';


bcrypt.hash(passwordToHash, 10, (err, hash) => {
  if (err) throw err;
  console.log('Mot de passe haché :', hash);
});
