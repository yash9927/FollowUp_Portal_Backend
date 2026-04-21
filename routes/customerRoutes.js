const express = require('express');
const router = express.Router();
const { 
  createCustomer, 
  getCustomerById, 
  updateCustomer, 
  deleteCustomer, 
  getCustomersList,
  searchCustomers,
} = require('../controllers/customerController');

// Dedicated search (must be before /:id)
router.get('/search', searchCustomers);

// 5. GET LIST
router.get('/', getCustomersList);

// 1. CREATE
router.post('/', createCustomer);

// 2. GET BY ID
router.get('/:id', getCustomerById);

// 3. UPDATE
router.put('/:id', updateCustomer);

// 4. DELETE
router.delete('/:id', deleteCustomer);

module.exports = router;