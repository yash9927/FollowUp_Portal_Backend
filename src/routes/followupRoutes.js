const express = require('express');
const router = express.Router();
const followupController = require('../controllers/followupController');

router.get('/', followupController.list);
router.post('/', followupController.create);
router.patch('/:id/complete', followupController.complete);
router.get('/:id', followupController.getById);
router.put('/:id', followupController.update);
router.delete('/:id', followupController.remove);

module.exports = router;
