import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  router = inject(Router);

  navigateToAdd(): void {
    this.router.navigate(['/add-students']);
  }
  viewAllStudents():void{
    this.router.navigate(['/students'])
  }

}
