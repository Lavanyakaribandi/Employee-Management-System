// src/app/models/employee-creation-dto.model.ts

import { Employee } from './employee';

export interface EmployeeCreationDTO {
  employee: Employee;
  temporaryPassword: string;
}