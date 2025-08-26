// src/app/models/employee.ts
import { Department } from './department';

export interface Employee {
  id?: number;
  firstName: string;
  lastName: string;
  dob: string; // Represent LocalDate as a string
  email: string;
  department: Department;
}