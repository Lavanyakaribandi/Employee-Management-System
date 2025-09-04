import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserCommentService } from '../services/UserCommentService .service';
import { UserComment } from '../models/UserComment';

@Component({
  selector: 'app-user-comments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-comments-component.html',
  styleUrls: ['./user-comments-component.css']
})
export class UserCommentsComponent implements OnInit {
  employeeId!: number;
  employeeComments: UserComment[] = [];
  errorMessage: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private userCommentService: UserCommentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('employeeId');
      if (id) {
        this.employeeId = +id;
        this.getEmployeeComments();
      } else {
        this.errorMessage = 'Employee not found or invalid ID.';
      }
    });
  }

  getEmployeeComments(): void {
    this.userCommentService.getCommentsByEmployee(this.employeeId).subscribe({
      next: (data) => {
        this.employeeComments = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load comments:', err);
        this.errorMessage = 'Could not load comments for this employee.';
      }
    });
  }
}