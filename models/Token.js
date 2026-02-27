const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    token: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 3600 // Token expira en 1 hora
    }
});

module.exports = mongoose.model('Token', tokenSchema);