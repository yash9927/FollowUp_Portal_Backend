const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

router.get('/', analyticsController.full);
router.get('/metrics', analyticsController.full);
router.get('/charts', analyticsController.full);

module.exports = router;
