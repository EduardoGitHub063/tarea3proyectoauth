const User = require('../models/User');
const Token = require('../models/Token');
const crypto = require('crypto');
const sendEmail = require('../utils/sendEmail');
const jwt = require('jsonwebtoken');
const passport = require('passport');

// Registro de usuario
exports.register = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Verificar si el usuario ya existe
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            req.flash('error', 'El email ya está registrado');
            return res.redirect('/register');
        }

        // Crear usuario
        const user = await User.create({ email, password });

        // Crear token de verificación
        const token = new Token({
            usuario: user._id,
            token: crypto.randomBytes(32).toString('hex')
        });
        await token.save();

        // Enviar email de bienvenida con link de verificación
        const verificationUrl = `${process.env.CLIENT_URL}/verify-email/${token.token}`;
        await sendEmail({
            email: user.email,
            subject: 'Bienvenido - Verifica tu cuenta',
            html: `
                <h1>Bienvenido!</h1>
                <p>Gracias por registrarte. Por favor verifica tu cuenta haciendo clic en el siguiente enlace:</p>
                <a href="${verificationUrl}">Verificar cuenta</a>
                <p>Este enlace expirará en 1 hora.</p>
            `
        });

        req.flash('success', 'Registro exitoso. Revisa tu email para verificar la cuenta');
        res.redirect('/login');
    } catch (error) {
        console.error(error);
        req.flash('error', 'Error en el registro');
        res.redirect('/register');
    }
};

// Verificar email
exports.verifyEmail = async (req, res) => {
    try {
        const token = await Token.findOne({ token: req.params.token }).populate('usuario');
        
        if (!token) {
            req.flash('error', 'Token inválido o expirado');
            return res.redirect('/login');
        }

        // Actualizar usuario como verificado
        token.usuario.verificado = true;
        await token.usuario.save();

        // Eliminar token usado
        await token.deleteOne();

        req.flash('success', 'Email verificado exitosamente');
        res.redirect('/login');
    } catch (error) {
        console.error(error);
        req.flash('error', 'Error al verificar email');
        res.redirect('/login');
    }
};

// Login con credenciales correctas e incorrectas
exports.login = (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return next(err);
        }
        if (!user) {
            req.flash('error', info.message);
            return res.redirect('/login');
        }
        req.logIn(user, (err) => {
            if (err) {
                return next(err);
            }
            req.flash('success', 'Login exitoso');
            return res.redirect('/dashboard');
        });
    })(req, res, next);
};

// Logout
exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) { return next(err); }
        req.flash('success', 'Sesión cerrada');
        res.redirect('/login');
    });
};

// Forgot password
exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            req.flash('error', 'No existe usuario con ese email');
            return res.redirect('/forgot-password');
        }

        // Crear token de reset
        const resetToken = crypto.randomBytes(32).toString('hex');
        user.passwordResetToken = resetToken;
        user.passwordResetTokenExpires = Date.now() + 3600000; // 1 hora
        await user.save();

        // Enviar email
        const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
        await sendEmail({
            email: user.email,
            subject: 'Recuperación de contraseña',
            html: `
                <h1>Recupera tu contraseña</h1>
                <p>Haz clic en el siguiente enlace para resetear tu contraseña:</p>
                <a href="${resetUrl}">Resetear contraseña</a>
                <p>Este enlace expirará en 1 hora.</p>
            `
        });

        req.flash('success', 'Email de recuperación enviado');
        res.redirect('/login');
    } catch (error) {
        console.error(error);
        req.flash('error', 'Error al enviar email');
        res.redirect('/forgot-password');
    }
};

// Reset password
exports.resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        const user = await User.findOne({
            passwordResetToken: token,
            passwordResetTokenExpires: { $gt: Date.now() }
        });

        if (!user) {
            req.flash('error', 'Token inválido o expirado');
            return res.redirect('/forgot-password');
        }

        user.password = password;
        user.passwordResetToken = undefined;
        user.passwordResetTokenExpires = undefined;
        await user.save();

        req.flash('success', 'Contraseña actualizada exitosamente');
        res.redirect('/login');
    } catch (error) {
        console.error(error);
        req.flash('error', 'Error al resetear contraseña');
        res.redirect('/forgot-password');
    }
};

// API: Login JWT
exports.loginJWT = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Buscar usuario
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ 
                success: false, 
                message: 'Credenciales incorrectas' 
            });
        }

        // Verificar contraseña
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ 
                success: false, 
                message: 'Credenciales incorrectas' 
            });
        }

        // Crear token JWT
        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                email: user.email,
                verificado: user.verificado
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            success: false, 
            message: 'Error en el servidor' 
        });
    }
};