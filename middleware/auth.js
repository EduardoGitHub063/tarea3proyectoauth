const passport = require('passport');

// Middleware para verificar autenticación de sesión
const isAuthenticated = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    }
    req.flash('error', 'Por favor inicia sesión primero');
    res.redirect('/login');
};

// Middleware para verificar JWT
const authenticateJWT = passport.authenticate('jwt', { session: false });

module.exports = { isAuthenticated, authenticateJWT };