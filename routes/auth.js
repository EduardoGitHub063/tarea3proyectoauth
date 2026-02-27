const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { isAuthenticated } = require('../middleware/auth');

// Vistas
router.get('/login', (req, res) => {
    res.render('login', { 
        messages: {
            error: req.flash('error'),
            success: req.flash('success')
        }
    });
});

router.get('/register', (req, res) => {
    res.render('register', { 
        messages: {
            error: req.flash('error'),
            success: req.flash('success')
        }
    });
});

router.get('/forgot-password', (req, res) => {
    res.render('forgot-password', { 
        messages: {
            error: req.flash('error'),
            success: req.flash('success')
        }
    });
});

router.get('/reset-password/:token', (req, res) => {
    res.render('reset-password', { 
        token: req.params.token,
        messages: {
            error: req.flash('error'),
            success: req.flash('success')
        }
    });
});

router.get('/dashboard', isAuthenticated, (req, res) => {
    res.render('dashboard', { 
        user: req.user,
        messages: {
            error: req.flash('error'),
            success: req.flash('success')
        }
    });
});

// Acciones
router.post('/register', authController.register);
router.get('/verify-email/:token', authController.verifyEmail);
router.post('/login', authController.login);
router.get('/logout', authController.logout);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password/:token', authController.resetPassword);

// API JWT
router.post('/api/login', authController.loginJWT);

module.exports = router;