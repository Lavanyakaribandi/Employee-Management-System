// src/app/regulation-management/regulation-management.ts

import { Component, OnInit, ChangeDetectorRef, Input, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepartmentService } from '../services/department.service';
import { Regulation } from '../models/regulation';
import { Department } from '../models/department';
import { RegulationService } from '../services/RegulationService ';

@Component({
  selector: 'app-regulation-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './regulation-management.html',
  styleUrl: './regulation-management.css'
})
export class RegulationManagementComponent implements OnInit { // Renamed class
  departments: Department[] = [];

  @Input() departmentId!: number; 
  @Output() close = new EventEmitter<void>();
  @Output() regulationSaved = new EventEmitter<void>();

  regulationForm: Partial<Regulation> = {
    rlType: '',
    rlDetails: '',
    creationDate: '',
    status: '',
    department: { id: undefined, name: '' }
  };

  constructor(
    private regulationService: RegulationService,
    private departmentService: DepartmentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments(): void {
    this.departmentService.getAllDepartments().subscribe({
      next: (data: Department[]) => {
        this.departments = data;
        if (this.departmentId) {
          const department = this.departments.find(d => d.id === this.departmentId);
          if (department) {
            this.regulationForm.department = department;
          }
        }
      },
      error: (err: any) => {
        console.error('Failed to load departments:', err);
      }
    });
  }

  // The `openAddRegulationModal()` method is not needed here since the parent component controls the modal's visibility.

  saveRegulation(): void {
    const finalRegulation = {
      rlType: this.regulationForm.rlType,
      rlDetails: this.regulationForm.rlDetails,
      creationDate: this.regulationForm.creationDate,
      status: this.regulationForm.status,
      department: {
        id: this.regulationForm.department?.id
      }
    } as Regulation;

    this.regulationService.createRegulation(finalRegulation).subscribe({
      next: () => {
        alert('Regulation added successfully!');
        this.regulationSaved.emit(); 
      },
      error: (err: any) => console.error('Failed to add regulation:', err)
    });
  }

  // The method name `closeRegulationModal` is now `closeModal` to match the `@Output()` event name `close`.
  closeModal(): void {
    this.close.emit();
  }
}