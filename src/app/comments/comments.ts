import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-comments',
  templateUrl: './comments.html',
  styleUrl: './comments.css',
  imports:[CommonModule,FormsModule]
})
export class Comments {

}
