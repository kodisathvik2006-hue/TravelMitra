const express = require('express');
const router = express.Router();
const Trip = require('../models/Trip');

router.get('/', async (req, res) => {
    try {
        const trips = await Trip.find().populate('authorId', 'name profilePic');
        res.json(trips);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const newTrip = new Trip({ ...req.body, authorId: req.user.id });
        const savedTrip = await newTrip.save();
        res.json(savedTrip);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id)
            .populate('authorId', 'name profilePic')
            .populate('currentTravelers', 'name profilePic');
        res.json(trip);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
