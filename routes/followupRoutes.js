const express = require('express');
const router = express.Router();
const { 
  createFollowup, 
  getFollowupsList, 
  getFollowupById, 
  updateFollowup, 
  deleteFollowup,
  completeFollowup,
} = require('../controllers/followupController');

// 1. GET LIST
router.get('/', getFollowupsList);

// 2. CREATE
router.post('/', createFollowup);

// Dedicated complete (before /:id GET)
router.patch('/:id/complete', completeFollowup);

// 3. GET BY ID
router.get('/:id', getFollowupById);

// 4. UPDATE
router.put('/:id', updateFollowup);

// 5. DELETE
router.delete('/:id', deleteFollowup);

module.exports = router;