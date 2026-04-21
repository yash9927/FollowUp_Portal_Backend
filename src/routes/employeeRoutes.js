const express = require('express');
const router = express.Router();
const { validateRequest } = require('../middlewares/validateRequest');
const {
  employeeListQuerySchema,
  employeeIdParamSchema,
  employeeCreateSchema,
  employeeUpdateSchema,
} = require('../validations/employee.validation');
const employeeController = require('../controllers/employeeController');

router.get(
  '/',
  validateRequest('query', employeeListQuerySchema, 'validatedQuery'),
  employeeController.list
);

router.post(
  '/',
  validateRequest('body', employeeCreateSchema, 'validatedBody'),
  employeeController.create
);

router.get(
  '/:id',
  validateRequest('params', employeeIdParamSchema, 'validatedParams'),
  employeeController.getById
);

router.put(
  '/:id',
  validateRequest('params', employeeIdParamSchema, 'validatedParams'),
  validateRequest('body', employeeUpdateSchema, 'validatedBody'),
  employeeController.update
);

router.delete(
  '/:id',
  validateRequest('params', employeeIdParamSchema, 'validatedParams'),
  employeeController.remove
);

module.exports = router;
