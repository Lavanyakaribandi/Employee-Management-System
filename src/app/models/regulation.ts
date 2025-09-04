// src/app/models/regulation.ts
import { Department } from './department';
import { UserComment } from './UserComment';

export interface Regulation {
  id?: number;
  rlType: string;
  rlDetails: string;
  creationDate: string; // Represent LocalDate as a string
  status: string;
  department: Department;

  comments: UserComment[];
  showComments?: boolean;
  
  newCommentText?: string; 
}