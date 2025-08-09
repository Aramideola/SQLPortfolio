const express = require('express');
const router = express.Router();

const updateController = require('../controllers/updateController');

// Routes for updates
router.get('/:projectId', updateController.getUpdates);
router.post('/:projectId', updateController.createUpdate);

module.exports = router;
