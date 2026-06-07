const express = require('express');
const router = express.Router();
const sensorController = require('../controllers/sensorController');

router.get('/sensor/latest', sensorController.getLatest);
router.get('/sensor/history', sensorController.getHistory);
router.post('/sensor/data', sensorController.postData);
router.get('/health', (req, res) => res.json({ status: 'OK' }));

module.exports = router;