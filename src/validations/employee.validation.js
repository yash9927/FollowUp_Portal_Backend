const { z } = require('zod');

const idParam = z.object({
  id: z.coerce.number().int().positive(),
});

const listQuery = z.object({
  pageIndex: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(10),
  search: z.string().trim().max(200).optional().default(''),
  department: z.string().trim().max(100).optional().default(''),
  isActive: z.enum(['true', 'false', '']).optional().default(''),
});

const createBody = z.object({
  employeeCode: z.string().min(1).max(32),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.string().email().max(255),
  department: z.string().max(100).optional().nullable(),
  isActive: z.boolean().optional().default(true),
});

const updateBody = createBody
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field is required for update',
  });

module.exports = {
  employeeIdParamSchema: idParam,
  employeeListQuerySchema: listQuery,
  employeeCreateSchema: createBody,
  employeeUpdateSchema: updateBody,
};
