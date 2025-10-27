const express = require('express');
const router = express.Router();

// Example GET route
router.get('/', (req, res) => {
  res.json({
    message: "Sensor data fetched successfully",
    data: {
      temperature: 28.5,
      humidity: 65,
      soilMoisture: 45
    }
  });
});

module.exports = router;