const express = require('express');
const router = express.Router();
const Sensor = require('../models/sensorModel');

// ✅ POST → Add new sensor data
router.post('/', async (req, res) => {
  try {
    const newSensor = new Sensor(req.body);
    await newSensor.save();
    res.status(201).json({ message: 'Sensor data saved successfully!', data: newSensor });
  } catch (error) {
    res.status(500).json({ message: 'Error saving sensor data', error });
  }
});

// ✅ GET → Fetch all sensor data
router.get('/', async (req, res) => {
  try {
    const sensors = await Sensor.find();
    res.json(sensors);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching sensor data', error });
  }
});

module.exports = router;