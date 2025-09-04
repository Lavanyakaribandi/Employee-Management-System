// src/app/models/user-comment.ts
import { Regulation } from './regulation';
import { Employee } from './employee';

export interface UserComment {
  id?: number;
  commentText: string;
  commentDate: string; // Or a Date object if you prefer
  regulation: Regulation;
  employee: Employee;
  isEditable?: boolean;
  _uniqueId?: number;
}