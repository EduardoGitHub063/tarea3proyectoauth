const Bike = require('../models/Bike');

// Obtener todas las bicicletas (requiere autenticación)
exports.getBikes = async (req, res) => {
    try {
        const bikes = await Bike.find();
        res.json({
            success: true,
            count: bikes.length,
            data: bikes
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error al obtener bicicletas' 
        });
    }
};

// Crear bicicleta (requiere autenticación)
exports.createBike = async (req, res) => {
    try {
        const bike = await Bike.create({
            ...req.body,
            usuario: req.user._id
        });
        res.status(201).json({
            success: true,
            data: bike
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error al crear bicicleta' 
        });
    }
};