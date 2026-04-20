import { Component, inject } from '@angular/core';
import { MyData } from '../../service/my-data';
import { Subscribable } from 'rxjs';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-table',
  imports: [CommonModule],
  templateUrl: './student-table.html',
  styleUrl: './student-table.css',
})
export class StudentTable {
  private readonly myData = inject(MyData);
  data$ = this.myData.data$;
  router = inject(Router);

  deleteProduct(index: number): void {
    this.myData.deleteData(index);
  }
  navigate(id: number): void {
    this.router.navigate(['student-details', id]);
  }
  edit(student: any, index: number) {
    this.myData.setSelected({ index, student });
    this.router.navigate(['/add-students']);
  }
}
