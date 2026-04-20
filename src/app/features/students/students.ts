import { Component, inject } from '@angular/core';
import { MyData } from '../../service/my-data';
import { Subscribable } from 'rxjs';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { StudentTable } from '../student-table/student-table';
// import { Service } from '../../service/service';

@Component({
  selector: 'app-students',
  imports: [StudentTable],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  private readonly myData = inject(MyData);
  data: any;
  router = inject(Router);

  ngOnInit() {
    this.myData.data$.subscribe((data) => {
      if (data) {
        this.data = data;
      } else {
        console.log('not found');
      }
    });
  }
  deleteProduct(index: number): void {
    this.myData.deleteData(index);
  }
  navigate(id: number): void {
    this.router.navigate(['student-details', id]);
  }
  navigateToAdd(){
    this.router.navigate(["/add-students"])
  }
}
