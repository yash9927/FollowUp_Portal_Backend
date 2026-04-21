/**
 * List/table metadata for the Employee module — reuse this pattern for other modules.
 * Headers drive columns dynamically; add or remove fields without changing response utilities.
 */

const EMPLOYEE_HEADERS = [
  { field: 'EmployeeID', header: 'Employee ID' },
  { field: 'EmployeeCode', header: 'Employee Code' },
  { field: 'FirstName', header: 'First Name' },
  { field: 'LastName', header: 'Last Name' },
  { field: 'Email', header: 'Email' },
  { field: 'Department', header: 'Department' },
  { field: 'IsActive', header: 'Active' },
  { field: 'CreatedAt', header: 'Created On' },
  { field: 'UpdatedAt', header: 'Updated On' },
];

const EMPLOYEE_IDENTITY = [{ IdentityColName: 'EmployeeID' }];

/** API list field name -> Prisma model property */
const FIELD_MAP = {
  EmployeeID: 'employeeId',
  EmployeeCode: 'employeeCode',
  FirstName: 'firstName',
  LastName: 'lastName',
  Email: 'email',
  Department: 'department',
  IsActive: 'isActive',
  CreatedAt: 'createdAt',
  UpdatedAt: 'updatedAt',
};

const DATE_FIELDS = ['CreatedAt', 'UpdatedAt'];

module.exports = {
  headers: EMPLOYEE_HEADERS,
  identityCol: EMPLOYEE_IDENTITY,
  fieldMap: FIELD_MAP,
  dateFields: DATE_FIELDS,
};
