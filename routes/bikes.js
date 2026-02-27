const express = require('express');
const router = express.Router();
const bikeController = require('../controllers/bikeController');
const { authenticateJWT } = require('../middleware/auth');

// Todas las rutas de bikes requieren autenticación JWT
router.get('/api/bikes', authenticateJWT, bikeController.getBikes);
router.post('/api/bikes', authenticateJWT, bikeController.createBike);

module.exports = router;